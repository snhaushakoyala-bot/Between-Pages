import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';

export interface StoredStory {
  id: string;
  readerName: string;
  city: string;
  favoriteBook: string;
  title: string;
  story: string;
  createdAt: string;
  status: 'published' | 'pending_review';
}

export interface StoredDiscussion {
  id: string;
  topicId: string;
  readerName: string;
  comment: string;
  createdAt: string;
}

export interface StoredSubscriber {
  id: string;
  email: string;
  consent: boolean;
  subscribedAt: string;
}

export interface StoredEnquiry {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  submittedAt: string;
}

export interface StoreData {
  stories: StoredStory[];
  discussions: StoredDiscussion[];
  subscribers: StoredSubscriber[];
  enquiries: StoredEnquiry[];
}

const INITIAL_STORE: StoreData = {
  stories: [
    {
      id: 'story-1',
      readerName: 'Meera Kapoor',
      city: 'Bengaluru',
      favoriteBook: 'The Shadow of the Wind',
      title: 'A Rainy Monsoon Afternoon & a Borrowed Paperback',
      story:
        'I picked up a battered copy from a neighbourhood bookstall while waiting out a July downpour. Three hours later the rain had stopped, my tea had gone cold, and I was standing on a cobblestone street in 1945 Barcelona. That afternoon reminded me that the right story finds you precisely when you slow down.',
      createdAt: '2026-10-12T14:20:00.000Z',
      status: 'published',
    },
    {
      id: 'story-2',
      readerName: 'Julian Vance',
      city: 'Edinburgh',
      favoriteBook: 'Piranesi',
      title: 'Reading in Pencil on Sunday Mornings',
      story:
        'For years I rushed through reading lists like chores. Last winter I started keeping a mechanical pencil beside my mug and underlining sentences that felt like quiet companions. Reading slowly turned solitary Sunday mornings into my favourite ritual of the week.',
      createdAt: '2026-10-28T09:45:00.000Z',
      status: 'published',
    },
    {
      id: 'story-3',
      readerName: 'Claire Moreau',
      city: 'Lyon',
      favoriteBook: '84, Charing Cross Road',
      title: 'The Margin Note from a Stranger',
      story:
        'Inside a second-hand hardcover I found a receipt from 1994 and two lines written in blue fountain ink: "For long train rides home." I left a note of my own before passing it to a friend. Books carry the quiet fingerprints of everyone who loved them before us.',
      createdAt: '2026-11-05T18:10:00.000Z',
      status: 'published',
    },
  ],
  discussions: [
    {
      id: 'disc-1',
      topicId: 'circle-october',
      readerName: 'Ananya R.',
      comment:
        'What struck me most in Piranesi was how solitude is framed not as emptiness, but as deep attentiveness to the world around you.',
      createdAt: '2026-11-08T16:15:00.000Z',
    },
    {
      id: 'disc-2',
      topicId: 'circle-october',
      readerName: 'Daniel Brooks',
      comment:
        'The journal entries give the whole novel an intimate rhythm—like reading letters written purely to remember oneself.',
      createdAt: '2026-11-11T20:40:00.000Z',
    },
    {
      id: 'disc-3',
      topicId: 'circle-rituals',
      readerName: 'Hannah Lin',
      comment:
        'Ten quiet pages before sleep with my phone left in another room completely changed how I unwind at midnight.',
      createdAt: '2026-11-14T22:05:00.000Z',
    },
  ],
  subscribers: [],
  enquiries: [],
};

const DATA_DIR = process.env.VERCEL
  ? path.resolve('/tmp', 'between-pages-data')
  : path.resolve(process.cwd(), 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');

let memoryFallbackStore: StoreData = structuredClone(INITIAL_STORE);

function ensureStore(): StoreData {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_PATH)) {
      fs.writeFileSync(STORE_PATH, JSON.stringify(INITIAL_STORE, null, 2), 'utf8');
      return structuredClone(INITIAL_STORE);
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      stories: Array.isArray(parsed.stories) ? parsed.stories : INITIAL_STORE.stories,
      discussions: Array.isArray(parsed.discussions) ? parsed.discussions : INITIAL_STORE.discussions,
      subscribers: Array.isArray(parsed.subscribers) ? parsed.subscribers : [],
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    return memoryFallbackStore;
  }
}

function saveStore(data: StoreData): void {
  memoryFallbackStore = data;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tempPath = path.resolve(DATA_DIR, `store.${crypto.randomUUID()}.tmp`);
    fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf8');
    fs.renameSync(tempPath, STORE_PATH);
  } catch {
    // Keep memoryFallbackStore updated if filesystem is ephemeral/read-only
  }
}

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

function cleanMultilineText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
}

export function mountApiRoutes(app: express.Express): void {
  app.use(express.json({ limit: '64kb' }));
  app.use(
    (
      err: unknown,
      _req: Request,
      res: Response,
      next: express.NextFunction
    ) => {
      if (
        err instanceof SyntaxError &&
        'status' in err &&
        (err as { status?: number }).status === 400
      ) {
        res.status(400).json({ error: 'Invalid JSON request body.' });
        return;
      }
      next(err);
    }
  );

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // Publicly return only published stories
  app.get('/api/stories', (_req: Request, res: Response) => {
    const store = ensureStore();
    const published = store.stories
      .filter((s) => s.status === 'published')
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    res.json({ stories: published });
  });

  // Moderated reader story submission flow
  app.post('/api/stories', (req: Request, res: Response) => {
    const readerName = cleanText(req.body?.readerName, 80);
    const city = cleanText(req.body?.city, 80);
    const favoriteBook = cleanText(req.body?.favoriteBook, 120);
    const title = cleanText(req.body?.title, 120);
    const story = cleanMultilineText(req.body?.story, 1600);

    if (readerName.length < 2) {
      res.status(400).json({ error: 'Please share your name (at least 2 characters).' });
      return;
    }
    if (title.length < 4) {
      res.status(400).json({ error: 'Please give your reading story a short title.' });
      return;
    }
    if (story.length < 24) {
      res.status(400).json({
        error: 'Please write at least a few sentences (24+ characters) for your story.',
      });
      return;
    }

    const store = ensureStore();
    const newStory: StoredStory = {
      id: `story-${crypto.randomUUID()}`,
      readerName,
      city: city || 'Reader Community',
      favoriteBook: favoriteBook || 'A beloved paperback',
      title,
      story,
      createdAt: new Date().toISOString(),
      status: 'pending_review',
    };

    store.stories.unshift(newStory);
    saveStore(store);

    res.status(201).json({
      message:
        "Thank you for sharing your story. It has been received for editorial review before appearing in Reader's Corner.",
      submission: newStory,
    });
  });

  app.get('/api/discussions', (_req: Request, res: Response) => {
    const store = ensureStore();
    const sorted = [...store.discussions].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    res.json({ discussions: sorted });
  });

  app.post('/api/discussions', (req: Request, res: Response) => {
    const topicId = cleanText(req.body?.topicId, 60);
    const readerName = cleanText(req.body?.readerName, 80);
    const comment = cleanMultilineText(req.body?.comment, 800);

    const allowedTopics = new Set(['circle-october', 'circle-rituals', 'circle-letters']);
    if (!allowedTopics.has(topicId)) {
      res.status(400).json({ error: 'Invalid Reading Circle topic selected.' });
      return;
    }
    if (readerName.length < 2) {
      res.status(400).json({ error: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (comment.length < 8) {
      res.status(400).json({ error: 'Please share a thoughtful note (at least 8 characters).' });
      return;
    }

    const store = ensureStore();
    const note: StoredDiscussion = {
      id: `disc-${crypto.randomUUID()}`,
      topicId,
      readerName,
      comment,
      createdAt: new Date().toISOString(),
    };
    store.discussions.unshift(note);
    saveStore(store);

    res.status(201).json({
      message: 'Your note has been added to the Reading Circle.',
      note,
    });
  });

  app.post('/api/newsletter', (req: Request, res: Response) => {
    const email = cleanText(req.body?.email, 160).toLowerCase();
    const consent = Boolean(req.body?.consent);

    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (!consent) {
      res.status(400).json({ error: 'Please confirm consent to receive our editorial letters.' });
      return;
    }

    const store = ensureStore();
    const exists = store.subscribers.some((s) => s.email === email);
    if (exists) {
      res.status(200).json({
        message: 'You are already subscribed to our letters. Thank you for reading with us.',
        alreadySubscribed: true,
      });
      return;
    }

    store.subscribers.push({
      id: `sub-${crypto.randomUUID()}`,
      email,
      consent: true,
      subscribedAt: new Date().toISOString(),
    });
    saveStore(store);

    res.status(201).json({
      message: 'Welcome to Between Pages. A little letter will arrive in your inbox soon.',
      alreadySubscribed: false,
    });
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const name = cleanText(req.body?.name, 80);
    const email = cleanText(req.body?.email, 160).toLowerCase();
    const topic = cleanText(req.body?.topic, 80);
    const message = cleanMultilineText(req.body?.message, 2000);

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your name.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address so we can reply.' });
      return;
    }
    if (message.length < 12) {
      res.status(400).json({ error: 'Please share a brief message (at least 12 characters).' });
      return;
    }

    const store = ensureStore();
    store.enquiries.push({
      id: `enq-${crypto.randomUUID()}`,
      name,
      email,
      topic: topic || 'General Enquiry',
      message,
      submittedAt: new Date().toISOString(),
    });
    saveStore(store);

    res.status(201).json({
      message:
        'Your note has reached our editorial desk. We respond to every message within two reading days.',
    });
  });

  const resolveOrigin = (req: Request): string => {
    const candidates = [
      process.env.APP_URL,
      process.env.VERCEL_PROJECT_PRODUCTION_URL,
      process.env.VERCEL_URL,
    ];
    for (const raw of candidates) {
      const trimmed = raw?.trim().replace(/\/+$/, '');
      if (!trimmed) continue;
      const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
      try {
        const u = new URL(withScheme);
        const isLocal = u.hostname === 'localhost' || u.hostname === '127.0.0.1';
        if (!isLocal && u.protocol === 'http:') u.protocol = 'https:';
        return u.origin;
      } catch {
        continue;
      }
    }
    const rawHost = (req.get('x-forwarded-host') || req.get('host') || 'localhost:3000')
      .split(',')[0]
      .trim();
    const safeHost = rawHost.replace(/[^a-zA-Z0-9.-:]/g, '');
    const isLocalHost = /^localhost(?::|$)|^127\.0\.0\.1(?::|$)/i.test(safeHost);
    return `${isLocalHost ? 'http' : 'https'}://${safeHost}`;
  };

  app.get('/robots.txt', (req: Request, res: Response) => {
    const origin = resolveOrigin(req);
    const rules = [
      'User-agent: *',
      'Allow: /',
      'Allow: /assets/',
      'Allow: /src/assets/',
      'Disallow: /api/',
      '',
      '# Search engine and AI-powered search crawlers',
      'User-agent: Googlebot',
      'Allow: /',
      'Allow: /assets/',
      'Allow: /src/assets/',
      'Disallow: /api/',
      '',
      'User-agent: Bingbot',
      'Allow: /',
      'Allow: /assets/',
      'Allow: /src/assets/',
      'Disallow: /api/',
      '',
      'User-agent: OAI-SearchBot',
      'Allow: /',
      'Allow: /assets/',
      'Allow: /src/assets/',
      'Disallow: /api/',
      '',
      'User-agent: GPTBot',
      'Allow: /',
      'Allow: /assets/',
      'Allow: /src/assets/',
      'Disallow: /api/',
      '',
      'User-agent: PerplexityBot',
      'Allow: /',
      'Allow: /assets/',
      'Allow: /src/assets/',
      'Disallow: /api/',
      '',
      'User-agent: ClaudeBot',
      'Allow: /',
      'Allow: /assets/',
      'Allow: /src/assets/',
      'Disallow: /api/',
      '',
      'User-agent: Applebot-Extended',
      'Allow: /',
      'Allow: /assets/',
      'Allow: /src/assets/',
      'Disallow: /api/',
      '',
      `Sitemap: ${origin}/sitemap.xml`,
      '',
    ].join('\n');

    res
      .status(200)
      .set('Cache-Control', 'public, max-age=3600, s-maxage=86400')
      .type('text/plain; charset=utf-8')
      .send(rules);
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const origin = resolveOrigin(req);

    type SitemapEntry = {
      loc: string;
      lastmod: string;
      changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
      priority: string;
    };

    const candidateUrls: SitemapEntry[] = [
      { loc: '/', lastmod: '2026-12-15', priority: '1.0', changefreq: 'weekly' },
      { loc: '/discover', lastmod: '2026-12-15', priority: '0.9', changefreq: 'weekly' },
      { loc: '/journal', lastmod: '2026-12-15', priority: '0.8', changefreq: 'weekly' },
      { loc: '/blog', lastmod: '2026-12-10', priority: '0.9', changefreq: 'weekly' },
      {
        loc: '/blog/how-to-develop-a-reading-habit',
        lastmod: '2026-12-10',
        priority: '0.8',
        changefreq: 'monthly',
      },
      {
        loc: '/blog/benefits-of-reading-books',
        lastmod: '2026-11-28',
        priority: '0.8',
        changefreq: 'monthly',
      },
      {
        loc: '/blog/start-a-reading-community',
        lastmod: '2026-11-14',
        priority: '0.8',
        changefreq: 'monthly',
      },
      { loc: '/readers-corner', lastmod: '2026-12-15', priority: '0.8', changefreq: 'weekly' },
      { loc: '/our-story', lastmod: '2026-12-15', priority: '0.7', changefreq: 'monthly' },
      { loc: '/contact', lastmod: '2026-12-15', priority: '0.6', changefreq: 'monthly' },
    ];

    // Cross-check seoMeta.json to exclude any noindex, redirected, or gone paths
    const excludedPaths = new Set<string>();
    try {
      const metaPath = path.resolve(process.cwd(), 'src/data/seoMeta.json');
      if (fs.existsSync(metaPath)) {
        const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8')) as {
          pages?: Record<string, { robots?: string }>;
          legacyRedirects?: Record<string, string>;
          temporaryRedirects?: Record<string, string>;
          gonePaths?: string[];
        };
        for (const [p, cfg] of Object.entries(meta.pages || {})) {
          if (typeof cfg.robots === 'string' && /noindex/i.test(cfg.robots)) {
            excludedPaths.add(p);
          }
        }
        for (const p of Object.keys(meta.legacyRedirects || {})) excludedPaths.add(p);
        for (const p of Object.keys(meta.temporaryRedirects || {})) excludedPaths.add(p);
        for (const p of meta.gonePaths || []) excludedPaths.add(p);
      }
    } catch {
      // Proceed with curated canonical list if seoMeta.json is unavailable in runtime bundle
    }

    const seen = new Set<string>();
    const urls = candidateUrls.filter((entry) => {
      if (excludedPaths.has(entry.loc) || seen.has(entry.loc)) return false;
      seen.add(entry.loc);
      return true;
    });

    const escapeXml = (str: string) =>
      str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');

    const body = urls
      .map(
        (u) =>
          `  <url>\n    <loc>${escapeXml(origin + u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
      )
      .join('\n');

    res
      .status(200)
      .set('Cache-Control', 'public, max-age=3600, s-maxage=86400')
      .type('application/xml; charset=utf-8')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
      );
  });

  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });
}

export function createApiApp(): express.Express {
  const app = express();
  mountApiRoutes(app);
  return app;
}
