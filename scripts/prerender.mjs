import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildJsonLdForRoute,
  injectSeoIntoHtml,
  loadBlogPostsFromSource,
  resolveBundledAsset,
} from './seo-inject.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const distAssetsDir = path.resolve(distDir, 'assets');
const seoMeta = JSON.parse(fs.readFileSync(path.resolve(rootDir, 'src/data/seoMeta.json'), 'utf8'));

function writeRouteHtml(routePath, html) {
  const targetFile =
    routePath === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, routePath.replace(/^\/+/, ''), 'index.html');
  fs.mkdirSync(path.dirname(targetFile), { recursive: true });
  fs.writeFileSync(targetFile, html, 'utf8');
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }
  const baseHtml = fs.readFileSync(templatePath, 'utf8');
  const origin = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  const blogPosts = await loadBlogPostsFromSource(rootDir);

  let count = 0;

  // Prerender main pages
  for (const [routePath, meta] of Object.entries(seoMeta.pages)) {
    const canonicalUrl = origin ? `${origin}${routePath}` : routePath;
    const jsonLdScripts = buildJsonLdForRoute({
      origin,
      routePath,
      breadcrumbLabel: meta.breadcrumb,
    });
    const html = injectSeoIntoHtml(baseHtml, {
      title: meta.title,
      description: meta.description,
      robots: meta.robots,
      canonicalUrl: origin ? canonicalUrl : undefined,
      ogType: 'website',
      jsonLdScripts,
    });
    writeRouteHtml(routePath, html);
    count += 1;
  }

  // Prerender individual blog article pages with WebP og:image + BlogPosting + FAQPage + BreadcrumbList
  for (const post of blogPosts) {
    const routePath = `/blog/${post.slug}`;
    const bundledAsset = resolveBundledAsset(distAssetsDir, post.coverImage);
    const imageUrl = bundledAsset ? (origin ? `${origin}${bundledAsset}` : bundledAsset) : undefined;
    const canonicalUrl = origin ? `${origin}${routePath}` : routePath;
    const jsonLdScripts = buildJsonLdForRoute({
      origin,
      routePath,
      blogPost: post,
      blogImageUrl: imageUrl,
    });
    const html = injectSeoIntoHtml(baseHtml, {
      title: post.metaTitle,
      description: post.metaDescription,
      robots: 'index, follow',
      canonicalUrl: origin ? canonicalUrl : undefined,
      ogType: 'article',
      imageUrl,
      jsonLdScripts,
    });
    writeRouteHtml(routePath, html);
    count += 1;
  }

  // Generate real static 404.html (served with HTTP 404 by Vercel and Express)
  const notFoundHtml = injectSeoIntoHtml(baseHtml, {
    title: seoMeta.notFound.title,
    description: seoMeta.notFound.description,
    robots: seoMeta.notFound.robots,
    ogType: 'website',
    jsonLdScripts: [],
  });
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

  console.log(`Prerendered ${count} routes + dist/404.html`);
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
