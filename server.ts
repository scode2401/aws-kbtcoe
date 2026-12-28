import 'dotenv/config';
import path from 'node:path';
import fs from 'node:fs';
import express from 'express';
import { attachErrorHandler, createBaseApp } from './backend/app.ts';
import { readStore, STORE_PATH } from './backend/store.ts';
import { getAuthMode } from './backend/auth.ts';

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

async function startServer(): Promise<void> {
  // Ensure backend/data/store.json exists with seed data on boot
  await readStore();
  const authMode = await getAuthMode();

  const app = createBaseApp();

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    } else {
      app.get('*', (_req, res) => {
        res
          .status(503)
          .send('Production build missing. Run "npm run build" before starting in production mode.');
      });
    }
  }

  attachErrorHandler(app);

  app.listen(PORT, () => {
    console.log('');
    console.log("  AWS Student Builder Group — MVP's KBTCOE");
    console.log(`  Server:  http://localhost:${PORT}`);
    console.log(`  Mode:    ${isProd ? 'production' : 'development (Vite middleware)'}`);
    console.log(`  Store:   ${STORE_PATH}`);
    console.log(
      `  Admin:   ${
        authMode === 'env'
          ? 'ADMIN_PASSCODE env var active'
          : authMode === 'password'
          ? 'Configured password active'
          : 'First-run password setup enabled'
      }`
    );
    console.log('');
  });
}

startServer().catch((err) => {
  console.error('[aws-sbg] Fatal startup error:', err);
  process.exit(1);
});
