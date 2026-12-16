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
} from './scripts/seo-inject.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const seoMeta = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'src/data/seoMeta.json'), 'utf8'));
const LEGACY_REDIRECTS: Record<string, string> = seoMeta.legacyRedirects;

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
  const configured = process.env.APP_URL?.trim().replace(/\/+$/, '');
  if (configured && /^https?:\/\//i.test(configured)) return configured;
  const host = (req.get('x-forwarded-host') || req.get('host') || `localhost:${PORT}`)
    .split(',')[0]
    .trim();
  const proto = (req.get('x-forwarded-proto') || req.protocol || 'http').split(',')[0].trim();
  return `${proto === 'https' ? 'https' : 'http'}://${host}`;
}

async function startServer() {
  const app = express();
  mountApiRoutes(app);

  // Permanent 301 redirects for legacy routes & old blog slugs
  app.use((req: Request, res: Response, next: NextFunction) => {
    const cleanPath = req.path.replace(/\/+$/, '') || '/';
    const target = LEGACY_REDIRECTS[cleanPath];
    if (target) {
      res.redirect(301, target);
      return;
    }
    next();
  });

  const blogPosts = await loadBlogPostsFromSource(__dirname);
  const blogPostMap = new Map(blogPosts.map((p: { slug: string }) => [p.slug, p]));
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    // SSR metadata injection & real HTTP 404 for unknown routes in dev
    app.get('*', async (req: Request, res: Response, next: NextFunction) => {
      if (isAssetOrInternalPath(req.path)) {
        next();
        return;
      }

      const cleanPath = req.path.replace(/\/+$/, '') || '/';
      const origin = getRequestOrigin(req);
      const rawHtml = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf8');
      const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);

      const pageMeta = (seoMeta.pages as Record<string, { title: string; description: string; breadcrumb: string; robots: string }>)[cleanPath];
      if (pageMeta) {
        const html = injectSeoIntoHtml(transformed, {
          title: pageMeta.title,
          description: pageMeta.description,
          robots: pageMeta.robots,
          canonicalUrl: `${origin}${cleanPath}`,
          ogType: 'website',
          jsonLdScripts: buildJsonLdForRoute({
            origin,
            routePath: cleanPath,
            breadcrumbLabel: pageMeta.breadcrumb,
            blogPost: null,
            blogImageUrl: null,
          }),
        });
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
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
          const html = injectSeoIntoHtml(transformed, {
            title: post.metaTitle,
            description: post.metaDescription,
            robots: 'index, follow',
            canonicalUrl: `${origin}/blog/${post.slug}`,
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
          res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
          return;
        }
      }

      // True HTTP 404 for unknown URLs
      const notFoundHtml = injectSeoIntoHtml(transformed, {
        title: seoMeta.notFound.title,
        description: seoMeta.notFound.description,
        robots: seoMeta.notFound.robots,
        ogType: 'website',
        jsonLdScripts: [],
      });
      res.status(404).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(notFoundHtml);
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));

    app.get('*', (req: Request, res: Response) => {
      if (isAssetOrInternalPath(req.path)) {
        res.status(404).send('Not found');
        return;
      }

      const cleanPath = req.path.replace(/\/+$/, '') || '/';
      const isKnownPage = Object.prototype.hasOwnProperty.call(seoMeta.pages, cleanPath);
      const isKnownBlog =
        cleanPath.startsWith('/blog/') &&
        blogPostMap.has(cleanPath.slice('/blog/'.length).toLowerCase());

      if (isKnownPage || isKnownBlog) {
        const filePath =
          cleanPath === '/'
            ? path.resolve(distDir, 'index.html')
            : path.resolve(distDir, cleanPath.replace(/^\/+/, ''), 'index.html');
        if (fs.existsSync(filePath)) {
          res.status(200).sendFile(filePath);
          return;
        }
      }

      const notFoundPath = path.resolve(distDir, '404.html');
      if (fs.existsSync(notFoundPath)) {
        res.status(404).sendFile(notFoundPath);
      } else {
        res.status(404).send('Page not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Between Pages server listening on http://localhost:${PORT}`);
  });
}

startServer();
