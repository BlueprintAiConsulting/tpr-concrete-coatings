/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function socialUrlPlugin(): Plugin {
  const customSiteUrl = process.env.VITE_SITE_URL?.replace(/\/+$/, '');
  return {
    name: 'tpr-social-site-url',
    transformIndexHtml(html) {
      if (!customSiteUrl) {
        return html;
      }
      return html.replaceAll('https://hiretprcc.com', customSiteUrl);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), socialUrlPlugin()],
  base: process.env.VITE_BASE_PATH ?? './',
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
    css: false,
  },
});
