import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import { mountApiRoutes } from './server/api.ts';
import {
  buildJsonLdForRoute,
  injectSeoIntoHtml,
  loadBlogPostsFromSource,
  normalizeHttpsOrigin,
  resolveBuildOrigin,
} from './scripts/seo-inject.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const seoMeta = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'src/data/seoMeta.json'), 'utf8'));
const LEGACY_REDIRECTS: Record<string, string> = seoMeta.legacyRedirects || {};
const TEMPORARY_REDIRECTS: Record<string, string> = seoMeta.temporaryRedirects || {};
const GONE_PATHS: ReadonlySet<string> = new Set<string>(seoMeta.gonePaths || []);

function isAssetOrInternalPath(reqPath: string): boolean {
  return (
    reqPath.startsWith('/api/') ||
    reqPath.startsWith('/@') ||
    reqPath.startsWith('/src/') ||
    reqPath.startsWith('/node_modules/') ||
    reqPath.startsWith('/assets/') ||
    reqPath === '/robots.txt' ||
    reqPath === '/sitemap.xml' ||
    path.extname(reqPath) !== ''
  );
}

function getRequestOrigin(req: Request): string {
  const envOrigin = resolveBuildOrigin(process.env);
  if (envOrigin) return envOrigin;
  const host = (req.get('x-forwarded-host') || req.get('host') || `localhost:${PORT}`)
    .split(',')[0]
    .trim();
  return normalizeHttpsOrigin(host) || `http://localhost:${PORT}`;
}

function resolveFinalRedirect(
  startPath: string,
  map: Record<string, string>
): string | null {
  const direct = map[startPath];
  if (!direct) return null;
  let target = direct;
  const visited = new Set<string>([startPath]);
  while (map[target] && !visited.has(target)) {
    visited.add(target);
    target = map[target];
  }
  return target === startPath ? null : target;
}

async function startServer() {
  const app = express();
  mountApiRoutes(app);

  const blogPosts = await loadBlogPostsFromSource(__dirname);
  const blogPostMap = new Map(blogPosts.map((p: { slug: string }) => [p.slug, p]));

  const isKnownCanonicalRoute = (cleanPath: string): boolean => {
    if (Object.prototype.hasOwnProperty.call(seoMeta.pages, cleanPath)) return true;
    if (cleanPath.startsWith('/blog/')) {
      const slug = cleanPath.slice('/blog/'.length).toLowerCase();
      return blogPostMap.has(slug);
    }
    return false;
  };

  // HTTP status handler for 301 permanent redirects, 302 temporary redirects,
  // trailing-slash canonicalisation (single hop, zero loops), and 410 Gone paths.
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    if (isAssetOrInternalPath(req.path)) {
      next();
      return;
    }

    const cleanPath = req.path.replace(/\/+$/, '') || '/';
    const queryIndex = req.originalUrl.indexOf('?');
    const query = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : '';

    // 1. Permanently moved URLs -> single-hop HTTP 301
    const permTarget = resolveFinalRedirect(cleanPath, LEGACY_REDIRECTS);
    if (permTarget) {
      res.redirect(301, `${permTarget}${query}`);
      return;
    }

    // 2. Temporarily moved URLs -> single-hop HTTP 302
    const tempTarget = resolveFinalRedirect(cleanPath, TEMPORARY_REDIRECTS);
    if (tempTarget) {
      res.redirect(302, `${tempTarget}${query}`);
      return;
    }

    // 3. Canonical trailing-slash normalization for known pages -> HTTP 301
    if (req.path.length > 1 && req.path.endsWith('/') && isKnownCanonicalRoute(cleanPath)) {
      res.redirect(301, `${cleanPath}${query}`);
      return;
    }

    next();
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    // SSR metadata injection & genuine HTTP 404/410 responses in dev
    app.get('*', async (req: Request, res: Response, next: NextFunction) => {
      if (isAssetOrInternalPath(req.path)) {
        next();
        return;
      }

      const cleanPath = req.path.replace(/\/+$/, '') || '/';
      const origin = getRequestOrigin(req);
      const rawHtml = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf8');
      const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);

      // Permanently deleted URLs -> HTTP 410 Gone
      if (GONE_PATHS.has(cleanPath)) {
        const goneHtml = injectSeoIntoHtml(transformed, {
          title: 'Page Removed – Between Pages',
          description:
            'This page has been permanently removed from Between Pages. Visit our homepage, Discover shelves, or Literary Blog to continue reading.',
          robots: 'noindex, nofollow',
          ogType: 'website',
          jsonLdScripts: [],
        });
        res
          .status(410)
          .set({ 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex, nofollow' })
          .end(goneHtml);
        return;
      }

      const pageMeta = (
        seoMeta.pages as Record<
          string,
          { title: string; description: string; breadcrumb: string; robots: string }
        >
      )[cleanPath];
      if (pageMeta) {
        const canonicalUrl = `${origin}${cleanPath}`;
        const html = injectSeoIntoHtml(transformed, {
          title: pageMeta.title,
          description: pageMeta.description,
          robots: pageMeta.robots,
          canonicalUrl,
          ogType: 'website',
          jsonLdScripts: buildJsonLdForRoute({
            origin,
            routePath: cleanPath,
            breadcrumbLabel: pageMeta.breadcrumb,
            blogPost: null,
            blogImageUrl: null,
          }),
        });
        res
          .status(200)
          .set({
            'Content-Type': 'text/html; charset=utf-8',
            Link: `<${canonicalUrl}>; rel="canonical"`,
          })
          .end(html);
        return;
      }

      if (cleanPath.startsWith('/blog/')) {
        const slug = cleanPath.slice('/blog/'.length).toLowerCase();
        const post = blogPostMap.get(slug) as
          | {
              slug: string;
              title: string;
              metaTitle: string;
              metaDescription: string;
              coverImage: string;
              publishedIso: string;
              author: string;
              keywords: string[];
              faqs?: { question: string; answer: string }[];
            }
          | undefined;
        if (post) {
          const imageUrl = `${origin}/src/assets/images/${post.coverImage}`;
          const canonicalUrl = `${origin}/blog/${post.slug}`;
          const html = injectSeoIntoHtml(transformed, {
            title: post.metaTitle,
            description: post.metaDescription,
            robots: 'index, follow',
            canonicalUrl,
            ogType: 'article',
            imageUrl,
            jsonLdScripts: buildJsonLdForRoute({
              origin,
              routePath: `/blog/${post.slug}`,
              breadcrumbLabel: null,
              blogPost: post,
              blogImageUrl: imageUrl,
            }),
          });
          res
            .status(200)
            .set({
              'Content-Type': 'text/html; charset=utf-8',
              Link: `<${canonicalUrl}>; rel="canonical"`,
            })
            .end(html);
          return;
        }
      }

      // Genuine HTTP 404 Not Found (never redirects to /)
      const notFoundHtml = injectSeoIntoHtml(transformed, {
        title: seoMeta.notFound.title,
        description: seoMeta.notFound.description,
        robots: seoMeta.notFound.robots,
        ogType: 'website',
        jsonLdScripts: [],
      });
      res
        .status(404)
        .set({ 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex, follow' })
        .end(notFoundHtml);
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { redirect: false }));

    app.get('*', (req: Request, res: Response) => {
      if (isAssetOrInternalPath(req.path)) {
        res.status(404).set({ 'X-Robots-Tag': 'noindex, follow' }).send('Not found');
        return;
      }

      const cleanPath = req.path.replace(/\/+$/, '') || '/';

      if (GONE_PATHS.has(cleanPath)) {
        const notFoundPath = path.resolve(distDir, '404.html');
        res.status(410).set({ 'X-Robots-Tag': 'noindex, nofollow' });
        if (fs.existsSync(notFoundPath)) {
          res.sendFile(notFoundPath);
        } else {
          res.send('This page has been permanently removed.');
        }
        return;
      }

      if (isKnownCanonicalRoute(cleanPath)) {
        const filePath =
          cleanPath === '/'
            ? path.resolve(distDir, 'index.html')
            : path.resolve(distDir, cleanPath.replace(/^\/+/, ''), 'index.html');
        if (fs.existsSync(filePath)) {
          const canonicalUrl = `${getRequestOrigin(req)}${cleanPath}`;
          res.status(200).set({ Link: `<${canonicalUrl}>; rel="canonical"` }).sendFile(filePath);
          return;
        }
      }

      const notFoundPath = path.resolve(distDir, '404.html');
      res.status(404).set({ 'X-Robots-Tag': 'noindex, follow' });
      if (fs.existsSync(notFoundPath)) {
        res.sendFile(notFoundPath);
      } else {
        res.send('Page not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Between Pages server listening on http://localhost:${PORT}`);
  });
}

startServer();
