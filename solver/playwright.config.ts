import { existsSync } from 'node:fs';
import { defineConfig } from '@playwright/test';

// Ein installiertes Chromium verwenden, sonst das von „npx playwright install chromium“.
const CHROMIUM = '/usr/bin/chromium';

export default defineConfig({
  testDir: 'browsertests',
  outputDir: 'node_modules/.playwright',
  fullyParallel: true,
  use: {
    baseURL: 'http://localhost:4173',
    locale: 'de-DE',
    timezoneId: 'Europe/Berlin',
    serviceWorkers: 'block', // sonst umgehen die Rätsel die Vorgabe der Tests
    launchOptions: { executablePath: existsSync(CHROMIUM) ? CHROMIUM : undefined },
  },
  projects: [
    { name: 'desktop', testMatch: 'desktop.spec.ts', use: { viewport: { width: 1280, height: 900 } } },
    { name: 'handy', testMatch: 'handy.spec.ts', use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
  ],
  webServer: { command: 'npm run build && npm run preview -- --port 4173 --strictPort', url: 'http://localhost:4173' },
});
