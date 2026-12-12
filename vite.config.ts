import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * WhatsApp and other apps need an absolute address for the preview image. Set SITE_URL when building
 * (for example SITE_URL=https://nikah.example.com npm run build). Netlify and Vercel are picked up automatically.
 * Without one, the image tags are removed rather than left pointing nowhere.
 */
function siteUrl(): string {
  const env = (globalThis as typeof globalThis & { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};
  const raw = env.SITE_URL ?? env.URL ?? (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
  return raw.replace(/\/+$/, '');
}

function socialPreview(): Plugin {
  return {
    name: 'social-preview',
    transformIndexHtml(html) {
      const url = siteUrl();
      if (url) return html.split('%SITE_URL%').join(url);
      return html.replace(/^\s*<meta[^>]*%SITE_URL%[^>]*>\n?/gm, '');
    },
  };
}

/** Lets /reception open reception.html while developing and previewing. Hosts do the same through _redirects / vercel.json. */
function cleanUrls(): Plugin {
  const rewrite = (req: { url?: string }, _res: unknown, next: () => void) => {
    if (req.url && /^\/reception\/?(\?.*)?$/.test(req.url)) req.url = '/reception.html';
    next();
  };
  return {
    name: 'clean-urls',
    configureServer: (server) => void server.middlewares.use(rewrite),
    configurePreviewServer: (server) => void server.middlewares.use(rewrite),
  };
}

// base './' lets the built site work on Netlify, Vercel, GitHub Pages or any sub-folder.
export default defineConfig({
  base: './',
  plugins: [react(), socialPreview(), cleanUrls()],
  build: {
    // Two pages: the invitation (/) and the night-sky Walima page (/reception).
    rollupOptions: { input: { main: 'index.html', reception: 'reception.html' } },
  },
});
