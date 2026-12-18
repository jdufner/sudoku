import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { strategieseitenPlugin } from './strategieseiten.plugin.ts';

export default defineConfig({
  // Relative Pfade, damit die App auch unter einem Unterpfad (GitHub Pages) läuft.
  base: './',
  // Die Erklärungsseiten lesen Wiki-Artikel und Testfälle außerhalb von solver (REQ-0030).
  server: { fs: { allow: ['..'] } },
  plugins: [
    strategieseitenPlugin(),
    // Service Worker für den Offline-Betrieb (REQ-0003): hält alle Dateien der App samt Rätseln vor.
    VitePWA({
      // Eine neue Version wartet, bis die App ganz geschlossen wurde, und gilt beim nächsten Start.
      registerType: 'prompt',
      injectRegister: 'script-defer',
      manifest: false, // liegt in public/manifest.webmanifest
      workbox: { globPatterns: ['**/*.{html,js,css,json,svg,png,webmanifest}'] },
    }),
  ],
});
