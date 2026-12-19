import { expect, test } from '@playwright/test';
import { starte, taste, zelle } from './hilfen';

const reiter = (name: string) => `#reiter button:has-text("${name}")`;

test.beforeEach(({ page }) => starte(page));

test('setzt per Antippen', async ({ page }) => {
  await zelle(page, 'B1').tap();
  await taste(page, 5).tap();
  await expect(zelle(page, 'B1')).toHaveText('5');
});

test('zeigt je Reiter die passenden Bereiche', async ({ page }) => {
  await expect(page.locator('.leiste')).toBeHidden();
  await page.locator(reiter('Hilfe')).tap();
  await expect(page.getByRole('button', { name: 'Kandidaten ermitteln' })).toBeVisible();
  await expect(page.getByRole('grid')).toBeVisible();
  await page.locator(reiter('Ansicht')).tap();
  await expect(page.locator('#darstellung')).toBeVisible();
  await expect(page.getByRole('grid')).toBeHidden();
});

test('hält den Timer bei Ansicht und Spiele an', async ({ page }) => {
  await page.locator(reiter('Ansicht')).tap();
  await expect(page.locator('#zeit')).toHaveText(/^⏸ /);
  const stand = (await page.locator('#zeit').textContent())!;
  await page.clock.runFor(10_000);
  await expect(page.locator('#zeit')).toHaveText(stand);
  await page.locator(reiter('Eingabe')).tap();
  await page.clock.runFor(10_000);
  await expect(page.locator('#zeit')).toHaveText(/^00:1\d$/);
});

test('zeigt die Version nur unter Ansicht', async ({ page }) => {
  await expect(page.locator('#version')).toBeHidden();
  await page.locator('#reiter').getByRole('button', { name: 'Ansicht' }).tap();
  await expect(page.locator('#version')).toHaveText(/^Version 20\d\d\.\d+\.\d+$/);
  await expect(page.locator('#version')).toBeVisible();
});

test('öffnet ein Tagesrätsel aus der Detailansicht und wechselt zur Eingabe', async ({ page }) => {
  await page.locator(reiter('Spiele')).tap();
  await page.locator('#tagesraetsel .mehr').tap();
  await expect(page.locator('#bisherige')).toBeHidden();
  await page.locator('.tag').last().getByRole('button', { name: 'Schwierig' }).tap();
  await expect(page.locator('#raetsel')).toHaveText('Tagesrätsel 1.12.2026 · Schwierig');
  await expect(page.getByRole('grid')).toBeVisible();
});

test('zeigt die Lösungshilfe unter dem Spielfeld und schließt sie beim Setzen', async ({ page }) => {
  await page.locator(reiter('Hilfe')).tap();
  for (let n = 0; n < 3; n++) await page.locator('#naechster-schritt').tap();
  await expect(page.locator('#hilfetext')).toBeVisible();
  await expect(page.locator('.zelle.hilfe').first()).toBeVisible();
  await page.locator('#naechster-schritt').tap();
  await page.locator(reiter('Eingabe')).tap();
  await page.getByRole('button', { name: 'Rückgängig' }).tap();
  await expect(page.locator('.zelle.hilfe')).toHaveCount(0);
});

test('zeigt das Spielfeld über die volle Breite und die Eingabe mit Symbolen ohne Scrollen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 }); // Höhe mit Adressleiste des Browsers
  expect((await page.getByRole('grid').boundingBox())!.width).toBe(390);
  expect(await page.locator('.spiel').evaluate(s => s.scrollHeight - s.clientHeight)).toBe(0);
  for (const name of ['Ziffer', 'Kandidat', 'Farbe', 'Rückgängig', 'Löschen', 'Mehrfachauswahl']) {
    await expect(page.locator('.eingabe').getByRole('button', { name, exact: true }).locator('svg')).toBeVisible();
  }
});

test('klappt Bereiche auf und zu und führt aus der Detailansicht zurück', async ({ page }) => {
  await page.locator(reiter('Spiele')).tap();
  await page.locator('#tagesraetsel .mehr').tap();
  await page.getByRole('button', { name: '‹ Tagesrätsel Dezember 2026' }).tap();
  await expect(page.locator('#bisherige')).toBeVisible();
  await page.locator('#tagesraetsel .klappe').tap();
  await expect(page.locator('#tagesraetsel .inhalt')).toBeHidden();
});

test('zeigt den Desktop-Aufbau untereinander in voller Breite', async ({ page }) => {
  await page.locator(reiter('Ansicht')).tap();
  await page.getByRole('button', { name: 'Zum Desktop-Aufbau' }).tap();
  await expect(page.locator('#reiter')).toBeHidden();
  await expect(page.locator('.eingabe')).toBeVisible();
  await expect(page.locator('#hilfe')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test('vergrößert und verkleinert, ohne dass gescrollt werden muss', async ({ page }) => {
  const breite = async () => (await page.getByRole('grid').boundingBox())!.width;
  const hoehe = async () => (await taste(page, 1).boundingBox())!.height;
  const groesse = async (name: string) => {
    await page.locator(reiter('Ansicht')).tap();
    const knopf = page.getByRole('button', { name, exact: true });
    while (await knopf.isEnabled()) await knopf.tap();
    await page.locator(reiter('Eingabe')).tap();
    expect(await page.locator('.spiel').evaluate(s => [s.scrollHeight - s.clientHeight, s.scrollWidth - s.clientWidth])).toEqual([0, 0]);
  };
  await page.keyboard.press('d'); // fünf statt vier Modi
  const normal = await hoehe();
  await groesse('Größer');
  expect(await breite()).toBe(390);
  expect(await hoehe()).toBeGreaterThan(normal * 1.5);
  expect(await page.locator('#modus').evaluate(m => m.scrollWidth - m.clientWidth)).toBe(0);
  await groesse('Kleiner');
  expect(await breite()).toBeCloseTo(273, 0);
  expect(await hoehe()).toBeLessThan(normal);
});
