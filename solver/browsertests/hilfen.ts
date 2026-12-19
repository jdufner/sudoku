import { expect, type Page } from '@playwright/test';

export const RAETSEL = '3..967..1.4.3.2.8..2.....7..7.....9....873...5...1...3..47.51..9.5...2.78..621..4';
export const LOESUNG = '358967421741352689629184375173546892492873516586219743264795138915438267837621954';

const eintrag = { raetsel: RAETSEL };
const MONAT = { erzeugung: { startwert: '1', muster: 'symmetrisch' }, '2026-12-01': { leicht: eintrag, schwierig: eintrag }, '2026-12-13': { leicht: eintrag }, '2026-12-31': { leicht: eintrag } };

const BEREICHE = ['eingabereihenfolge', 'hilfe', 'kandidaten', 'hervorhebung', 'tagesraetsel', 'bisherige', 'import-export', 'aussehen'];

/** Öffnet die App am 14.12.2026 mit festen Rätseln; die meisten Bereiche sind aufgeklappt, außer mit offen = null wie beim ersten Besuch. */
export async function starte(page: Page, monat: object | null = MONAT, offen: string[] | null = BEREICHE) {
  if (offen) {
    await page.addInitScript(json => { if (!localStorage.getItem('sudoku.einstellungen')) localStorage.setItem('sudoku.einstellungen', json); },
      JSON.stringify({ aufgeklappt: offen }));
  }
  await page.clock.install({ time: new Date('2026-12-14T12:00:00+01:00') });
  await page.route('**/raetsel/*.json', r => (monat && r.request().url().endsWith('2026-12.json')
    ? r.fulfill({ json: monat }) : r.fulfill({ status: 404 })));
  await page.goto('/');
  await expect(page.getByRole('gridcell')).toHaveCount(81);
}

export const zelle = (page: Page, name: string) => page.getByRole('gridcell', { name, exact: true });
export const taste = (page: Page, d: number) => page.locator('#ziffernblock button').nth(d - 1);
export const modus = (page: Page, name: string) => page.locator('#modus').getByRole('button', { name, exact: true });
export const markiert = (page: Page) => page.locator('.zelle.auswahl').evaluateAll(z => z.map(e => e.getAttribute('aria-label')));

/** Zieht mit gedrückter Maustaste von einer Zelle zur anderen. */
export async function ziehe(page: Page, von: string, nach: string) {
  await zelle(page, von).hover();
  await page.mouse.down();
  await zelle(page, nach).hover();
  await page.mouse.up();
}

/** Setzt alle freien Zellen per Tastatur auf die Lösung. */
export async function loese(page: Page) {
  for (let i = 0; i < 81; i++) {
    if (RAETSEL[i] !== '.') continue;
    await zelle(page, 'ABCDEFGHI'[i % 9] + (Math.floor(i / 9) + 1)).click();
    await page.keyboard.press(LOESUNG[i]);
  }
}
