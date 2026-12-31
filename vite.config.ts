import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.ts',
      registerType: 'autoUpdate',
      injectManifest: { globPatterns: ['**/*.{js,css,html,svg,woff2}'] },
      manifest: {
        name: 'Cortate Bien',
        short_name: 'Cortate Bien',
        description: 'Sacá turnos sin vueltas en las barberías cerca tuyo.',
        lang: 'es-AR',
        theme_color: '#111828',
        background_color: '#111828',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/512x512.png', sizes: '512x512', type: 'image/png' },
          { src: '/mascara-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
        shortcuts: [
          { name: 'Buscar barbería', url: '/barberias', icons: [{ src: '/192x192.png', sizes: '192x192' }] },
          { name: 'Mis turnos', url: '/turnos', icons: [{ src: '/192x192.png', sizes: '192x192' }] },
        ],
      },
    }),
  ],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { port: 5173, strictPort: true },
  test: { environment: 'jsdom', setupFiles: './src/pruebas.ts', restoreMocks: true, css: false },
});
