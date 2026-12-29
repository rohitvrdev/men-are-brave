import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base ensures assets resolve properly on Vercel, Netlify,
// Cloudflare Pages, and GitHub Pages subpath deployments alike.
export default defineConfig({
  plugins: [react()],
  base: '/men-are-brave/',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
  server: {
    port: 5173,
    open: false,
  },
});
