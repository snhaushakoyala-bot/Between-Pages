import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import esbuild from 'esbuild';

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function normalizeHttpsOrigin(rawOrigin) {
  const trimmed = String(rawOrigin || '').trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const u = new URL(withScheme);
    const isLocal = u.hostname === 'localhost' || u.hostname === '127.0.0.1';
    if (!isLocal && u.protocol === 'http:') {
      u.protocol = 'https:';
    }
    return u.origin;
  } catch {
    return '';
  }
}

export function resolveBuildOrigin(env = process.env) {
  const candidates = [env.APP_URL, env.VERCEL_PROJECT_PRODUCTION_URL, env.VERCEL_URL];
  for (const candidate of candidates) {
    const origin = normalizeHttpsOrigin(candidate);
    if (origin) return origin;
  }
  return '';
}

export async function loadBlogPostsFromSource(rootDir) {
  const entry = path.resolve(rootDir, 'src/data/blogPosts.ts');
  const result = await esbuild.build({
    entryPoints: [entry],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    plugins: [
      {
        name: 'stub-images',
        setup(build) {
          build.onLoad({ filter: /\.(avif|webp|png|jpe?g|gif|svg)$/i }, (args) => ({
            contents: `export default ${JSON.stringify(path.basename(args.path))};`,
            loader: 'js',
          }));
        },
      },
    ],
  });

  const code = result.outputFiles[0].text;
  const tmpFile = path.join(os.tmpdir(), `bp-blog-posts-${process.pid}-${Date.now()}.mjs`);
  fs.writeFileSync(tmpFile, code, 'utf8');
  try {
    const mod = await import(pathToFileURL(tmpFile).href);
    return mod.BLOG_POSTS || [];
  } finally {
    fs.rmSync(tmpFile, { force: true });
  }
}

export function resolveBundledAsset(distAssetsDir, baseFilename) {
  if (!fs.existsSync(distAssetsDir)) return null;
  const ext = path.extname(baseFilename);
  const stem = path.basename(baseFilename, ext);
  const files = fs.readdirSync(distAssetsDir);
  const match = files.find((f) => f === baseFilename || (f.startsWith(`${stem}-`) && f.endsWith(ext)));
  return match ? `/assets/${match}` : null;
}

export function injectSeoIntoHtml(baseHtml, routeSeo) {
  const {
    title,
    description,
    robots = 'index, follow',
    canonicalUrl,
    ogType = 'website',
    imageUrl,
    jsonLdScripts = [],
  } = routeSeo;

  let html = baseHtml;

  // Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);

  // Replace existing meta tags cleanly
  const replaceOrInsertMeta = (attrName, attrVal, content) => {
    const regex = new RegExp(`<meta\\s+[^>]*${attrName}=["']${attrVal}["'][^>]*>`, 'i');
    const tag = `<meta ${attrName}="${attrVal}" content="${escapeHtml(content)}" />`;
    if (regex.test(html)) {
      html = html.replace(regex, tag);
    } else {
      html = html.replace('</head>', `    ${tag}\n  </head>`);
    }
  };

  replaceOrInsertMeta('name', 'robots', robots);
  replaceOrInsertMeta('name', 'description', description);
  replaceOrInsertMeta('property', 'og:title', title);
  replaceOrInsertMeta('property', 'og:description', description);
  replaceOrInsertMeta('property', 'og:type', ogType);
  replaceOrInsertMeta('name', 'twitter:title', title);
  replaceOrInsertMeta('name', 'twitter:description', description);

  // Canonical + og:url
  html = html.replace(/\s*<link\s+[^>]*rel=["']canonical["'][^>]*>/gi, '');
  html = html.replace(/\s*<meta\s+[^>]*property=["']og:url["'][^>]*>/gi, '');
  if (canonicalUrl) {
    html = html.replace(
      '</head>',
      `    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />\n    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />\n  </head>`
    );
  }

  // og:image + twitter:image
  html = html.replace(/\s*<meta\s+[^>]*property=["']og:image["'][^>]*>/gi, '');
  html = html.replace(/\s*<meta\s+[^>]*name=["']twitter:image["'][^>]*>/gi, '');
  if (imageUrl) {
    html = html.replace(
      '</head>',
      `    <meta property="og:image" content="${escapeHtml(imageUrl)}" />\n    <meta name="twitter:image" content="${escapeHtml(imageUrl)}" />\n  </head>`
    );
  }

  // Replace dynamic JSON-LD blocks while preserving base Organization + WebSite script
  html = html.replace(/\s*<script[^>]*id=["'](blog-jsonld|blog-faq-jsonld|breadcrumb-jsonld)["'][^>]*>[\s\S]*?<\/script>/gi, '');
  if (jsonLdScripts.length > 0) {
    const blocks = jsonLdScripts
      .map(
        ({ id, data }) =>
          `    <script id="${id}" type="application/ld+json">${JSON.stringify(data)}</script>`
      )
      .join('\n');
    html = html.replace('</head>', `${blocks}\n  </head>`);
  }

  return html;
}

export function buildJsonLdForRoute({ origin, routePath, breadcrumbLabel, blogPost, blogImageUrl }) {
  const scripts = [];

  if (blogPost) {
    scripts.push({
      id: 'blog-jsonld',
      data: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: blogPost.title,
        description: blogPost.metaDescription,
        ...(blogImageUrl ? { image: blogImageUrl } : {}),
        datePublished: blogPost.publishedIso,
        dateModified: blogPost.publishedIso,
        author: { '@type': 'Person', name: blogPost.author },
        publisher: { '@type': 'Organization', name: 'Between Pages' },
        keywords: blogPost.keywords.join(', '),
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': origin ? `${origin}/blog/${blogPost.slug}` : `/blog/${blogPost.slug}`,
        },
      },
    });

    if (blogPost.faqs && blogPost.faqs.length > 0) {
      scripts.push({
        id: 'blog-faq-jsonld',
        data: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: blogPost.faqs.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        },
      });
    }

    scripts.push({
      id: 'breadcrumb-jsonld',
      data: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: origin ? `${origin}/` : '/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: origin ? `${origin}/blog` : '/blog' },
          {
            '@type': 'ListItem',
            position: 3,
            name: blogPost.title,
            item: origin ? `${origin}/blog/${blogPost.slug}` : `/blog/${blogPost.slug}`,
          },
        ],
      },
    });
  } else if (routePath && routePath !== '/' && breadcrumbLabel) {
    scripts.push({
      id: 'breadcrumb-jsonld',
      data: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: origin ? `${origin}/` : '/' },
          {
            '@type': 'ListItem',
            position: 2,
            name: breadcrumbLabel,
            item: origin ? `${origin}${routePath}` : routePath,
          },
        ],
      },
    });
  }

  return scripts;
}
