import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';
import { mountApiRoutes } from './server/api.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;

const LEGACY_REDIRECTS: Record<string, string> = {
  '/home': '/',
  '/blog/art-of-slow-reading-building-a-cosy-ritual': '/blog/how-to-develop-a-reading-habit',
  '/blog/why-vintage-bookstores-and-classic-literature-endure': '/blog/benefits-of-reading-books',
  '/blog/how-to-start-a-thoughtful-reading-circle': '/blog/start-a-reading-community',
};

async function startServer() {
  const app = express();
  mountApiRoutes(app);

  app.use((req: Request, res: Response, next) => {
    const cleanPath = req.path.replace(/\/+$/, '') || '/';
    const target = LEGACY_REDIRECTS[cleanPath];
    if (target) {
      res.redirect(301, target);
      return;
    }
    next();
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
