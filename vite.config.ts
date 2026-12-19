import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ["icons/*.png"],
      manifest: {
        name: 'Dapur Kita',
        short_name: 'Dapur Kita',
        description: 'Buku resepi halal keluarga kita',
        lang: 'ms',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        // Muncul dalam menu "Kongsi" telefon Android (cth. dari TikTok)
        share_target: {
          action: './',
          method: 'GET',
          params: { title: 'tajuk', text: 'teks', url: 'url' }
        },
        background_color: '#F7F0E1',
        theme_color: '#2F5D3A',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,woff2,png,webp,svg}'],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024
      }
    })
  ]
});
