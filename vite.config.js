import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

import { BRAND } from './src/config/brand.js';

/** index.html içindeki %…% yer tutucularını marka bilgileriyle doldurur */
const brandHtml = () => {
  const tokens = {
    APP_NAME: BRAND.appName,
    APP_SHORT_NAME: BRAND.shortName,
    APP_DESCRIPTION: BRAND.description,
    THEME_COLOR: BRAND.colors.ink,
  };
  return {
    name: 'brand-html',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replace(/%(\w+)%/g, (match, key) => tokens[key] ?? match),
    },
  };
};

const manifest = {
  name: BRAND.appName,
  short_name: BRAND.shortName,
  description: BRAND.description,
  lang: 'tr',
  dir: 'ltr',
  start_url: './',
  scope: './',
  display: 'standalone',
  orientation: 'portrait',
  theme_color: BRAND.colors.ink,
  background_color: BRAND.colors.ink,
  categories: ['business', 'fitness', 'utilities'],
  icons: [
    { src: 'icons/pwa-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icons/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icons/maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
};

export default defineConfig({
  // Göreli base: uygulama alt klasörde (ör. GitHub Pages) de çalışır
  base: './',
  plugins: [
    brandHtml(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['favicon.ico', 'brand/*.webp', 'icons/apple-touch-icon-180x180.png'],
      manifest,
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,webp,woff2}'],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
});
