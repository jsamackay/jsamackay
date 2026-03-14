import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://jsamackay.me',
  output: 'static',
  server: { host: '0.0.0.0', port: 4321 },
  vite: {
    plugins: [tailwindcss()],
    server: { allowedHosts: ['jsamackay.local.com', 'localhost'] },
  },
});
