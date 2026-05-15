import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project sites live under /<repo-name>/; CI sets BASE_URL.
const base = process.env.BASE_URL ?? '/';

export default defineConfig({
  base,
  plugins: [react()],
});
