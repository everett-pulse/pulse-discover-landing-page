import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project sites live under /<repo-name>/; CI sets BASE_URL.
const base = process.env.BASE_URL ?? '/';

export default defineConfig({
  base,
  plugins: [
    react(),
    // GitHub Pages + browsers often cache index.html; stale HTML keeps an old
    // assets/index-*.js URL and your copy looks "stuck". Hint no-store + unique meta per build.
    {
      name: 'html-avoid-stale-document-cache',
      apply: 'build',
      transformIndexHtml() {
        return [
          {
            tag: 'meta',
            attrs: {
              'http-equiv': 'Cache-Control',
              content: 'no-cache, no-store, must-revalidate',
            },
            injectTo: 'head-prepend',
          },
          {
            tag: 'meta',
            attrs: { 'http-equiv': 'Pragma', content: 'no-cache' },
            injectTo: 'head-prepend',
          },
          {
            tag: 'meta',
            attrs: { name: 'deployed-at', content: new Date().toISOString() },
            injectTo: 'head-prepend',
          },
        ];
      },
    },
  ],
});
