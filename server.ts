import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');

interface StoredStory {
  id: string;
  readerName: string;
  city: string;
  favoriteBook: string;
  title: string;
  story: string;
  createdAt: string;
  status: 'published' | 'pending_review';
}

interface StoredDiscussion {
  id: string;
  topicId: string;
  readerName: string;
  comment: string;
  createdAt: string;
}

interface StoredSubscriber {
  id: string;
  email: string;
  consent: boolean;
  subscribedAt: string;
}

interface StoredEnquiry {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  submittedAt: string;
}

interface StoreData {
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

function ensureStore(): StoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(INITIAL_STORE, null, 2), 'utf8');
    return structuredClone(INITIAL_STORE);
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      stories: Array.isArray(parsed.stories) ? parsed.stories : INITIAL_STORE.stories,
      discussions: Array.isArray(parsed.discussions) ? parsed.discussions : INITIAL_STORE.discussions,
      subscribers: Array.isArray(parsed.subscribers) ? parsed.subscribers : [],
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    return structuredClone(INITIAL_STORE);
  }
}

function saveStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tempPath = path.resolve(DATA_DIR, `store.${crypto.randomUUID()}.tmp`);
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tempPath, STORE_PATH);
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

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // Publicly return only published stories (never expose internal-only records)
  app.get('/api/stories', (_req: Request, res: Response) => {
    const store = ensureStore();
    const published = store.stories
      .filter((s) => s.status === 'published')
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    res.json({ stories: published });
  });

  // Moderated reader story submission flow (PRD Section 9 & 10)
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
      res.status(400).json({ error: 'Please write at least a few sentences (24+ characters) for your story.' });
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
      message: 'Thank you for sharing your story. It has been received for editorial review before appearing in Reader\'s Corner.',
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
      message: 'Your note has reached our editorial desk. We respond to every message within two reading days.',
    });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Between Pages server listening on http://localhost:${PORT}`);
  });
}

startServer();
