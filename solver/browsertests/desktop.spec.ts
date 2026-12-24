import { expect, test } from '@playwright/test';
import { loese, markiert, modus, RAETSEL, starte, taste, zelle, ziehe } from './hilfen';

const raetsel = '#raetsel', zeit = '#zeit', meldung = '#meldung', hinweis = '#hinweis';

test.describe('Start', () => {
  test('öffnet das neueste ungelöste Tagesrätsel bis heute', async ({ page }) => {
    await starte(page);
    await expect(page.locator(raetsel)).toHaveText('Tagesrätsel 13.12.2026 · Leicht');
    await expect(zelle(page, 'A1')).toHaveText('3');
    await expect(zelle(page, 'B1')).toBeEmpty();
  });

  test('öffnet von sich aus nur leichte Rätsel', async ({ page }) => {
    const eintrag = { raetsel: RAETSEL };
    await starte(page, { '2026-12-01': { leicht: eintrag }, '2026-12-13': { schwierig: eintrag } });
    await expect(page.locator(raetsel)).toHaveText('Tagesrätsel 1.12.2026 · Leicht');
  });

  test('zeigt keine Tagesrätsel der Zukunft', async ({ page }) => {
    await starte(page);
    await page.locator('#tagesraetsel .mehr').click();
    await expect(page.locator('.tag')).toHaveCount(2);
    await expect(page.locator('#tagesraetsel')).not.toContainText('31.12.2026');
  });

  test('meldet fehlende Rätsel und nimmt dann keine Eingaben an', async ({ page }) => {
    await starte(page, null);
    await expect(page.locator(meldung)).toContainText('Es wurden keine Rätsel gefunden');
    await zelle(page, 'B1').click();
    await page.keyboard.press('5');
    await expect(zelle(page, 'B1')).toBeEmpty();
  });

  test('setzt das Spiel nach dem Neuladen mit Zeit und Einstellungen fort', async ({ page }) => {
    await starte(page);
    await zelle(page, 'B1').click();
    await page.clock.runFor(65_000);
    await taste(page, 5).click();
    await page.keyboard.press('d');
    await page.getByRole('button', { name: 'Ziffer → Zelle' }).click();
    await page.getByLabel('Gleiche Ziffern').uncheck();
    await page.locator('#hilfe .klappe').click();
    await page.reload();
    await expect(zelle(page, 'B1')).toHaveText('5');
    await expect(page.locator(zeit)).toHaveText(/^01:0\d$/);
    await expect(modus(page, 'Mittig')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Ziffer → Zelle' })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByLabel('Gleiche Ziffern')).not.toBeChecked();
    await expect(page.getByLabel('… auch in den Kandidaten')).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Kandidaten ermitteln' })).toBeHidden();
    await expect(page.getByRole('button', { name: 'Rückgängig' })).toBeDisabled();
  });
});

test.describe('Zelle → Ziffer', () => {
  test.beforeEach(({ page }) => starte(page));

  test('setzt, entfernt und nimmt zurück', async ({ page }) => {
    await zelle(page, 'B1').click();
    await taste(page, 5).click();
    await expect(zelle(page, 'B1')).toHaveText('5');
    await taste(page, 5).click();
    await expect(zelle(page, 'B1')).toBeEmpty();
    await page.getByRole('button', { name: 'Rückgängig' }).click();
    await expect(zelle(page, 'B1')).toHaveText('5');
    await page.keyboard.press('Control+z');
    await expect(zelle(page, 'B1')).toBeEmpty();
    await expect(page.getByRole('button', { name: 'Rückgängig' })).toBeDisabled();
  });

  test('lässt Vorgaben stehen und zeigt Regelkonflikte', async ({ page }) => {
    await zelle(page, 'A1').click();
    await page.keyboard.press('5');
    await expect(zelle(page, 'A1')).toHaveText('3');
    await zelle(page, 'B1').click();
    await page.keyboard.press('3');
    await expect(zelle(page, 'A1')).toHaveClass(/konflikt/);
    await expect(zelle(page, 'B1')).toHaveClass(/konflikt/);
  });

  test('markiert durch Ziehen, Strg+Klick und Mehrfachauswahl', async ({ page }) => {
    await ziehe(page, 'A1', 'D1');
    expect(await markiert(page)).toEqual(['A1', 'B1', 'C1', 'D1']);
    await zelle(page, 'B1').click({ modifiers: ['Control'] });
    expect(await markiert(page)).toEqual(['A1', 'C1', 'D1']);
    await page.getByRole('button', { name: 'Mehrfachauswahl' }).click();
    await zelle(page, 'E5').click();
    expect(await markiert(page)).toEqual(['A1', 'C1', 'D1', 'E5']);
    await page.keyboard.press('Escape');
    expect(await markiert(page)).toEqual(['E5']);
  });

  test('bewegt die Auswahl mit den Pfeiltasten und bleibt auf dem Spielfeld', async ({ page }) => {
    await zelle(page, 'A1').click();
    for (const t of ['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown']) await page.keyboard.press(t);
    expect(await markiert(page)).toEqual(['B2']);
    await page.keyboard.press('Shift+ArrowRight');
    expect(await markiert(page)).toEqual(['B2', 'C2']);
    await zelle(page, 'I9').click();
    for (const t of ['ArrowRight', 'ArrowDown']) await page.keyboard.press(t);
    expect(await markiert(page)).toEqual(['I9']);
  });

  test('notiert Kandidaten in mehreren Zellen; eine Ziffer entfernt sie bei den Nachbarn', async ({ page }) => {
    await ziehe(page, 'B1', 'C1');
    await page.keyboard.press('Shift+Digit5');
    await page.keyboard.press('n');
    await page.keyboard.press('8');
    await expect(zelle(page, 'B1')).toHaveText('58');
    await expect(zelle(page, 'C1')).toHaveText('58');
    await zelle(page, 'B1').click();
    await page.keyboard.press('w');
    await page.keyboard.press('5');
    await expect(zelle(page, 'C1')).toHaveText('8');
    await page.keyboard.press('Delete');
    await expect(zelle(page, 'B1')).toBeEmpty();
  });

  test('färbt Zellen mit höchstens zwei Farben', async ({ page }) => {
    await zelle(page, 'B1').click();
    await modus(page, 'Farbe').click();
    for (const d of [1, 2, 3]) await taste(page, d).click();
    await expect(zelle(page, 'B1')).toHaveAttribute('style', /--hell-2.*--hell-3/);
    await expect(taste(page, 1)).toHaveAccessibleName('Farbe Gelb');
  });

  test('färbt einen Kandidaten erst nach Wahl von Kandidat und Farbe', async ({ page }) => {
    await zelle(page, 'B1').click();
    await page.keyboard.press('Shift+Digit5');
    await page.keyboard.press('k');
    await expect(page.locator(hinweis)).toHaveText('Zellen markieren, dann Kandidat und Farbe wählen.');
    await page.keyboard.press('8');
    await expect(page.locator(hinweis)).toHaveText('Kandidat 8 kommt in der Markierung nicht vor.');
    await page.keyboard.press('Escape');
    await page.keyboard.press('5');
    await expect(page.locator(hinweis)).toHaveText('Farbe für Kandidat 5 wählen.');
    await page.keyboard.press('2');
    await expect(zelle(page, 'B1').locator('.farbig')).toHaveAttribute('style', /--kraeftig-2/);
    await expect(page.locator(hinweis)).toHaveText('Zellen markieren, dann Kandidat und Farbe wählen.');
  });

  test('wechselt vom Modus Mittig zu Kandidat, wenn das Raster gewählt wird', async ({ page }) => {
    await page.keyboard.press('d');
    await page.keyboard.press('m');
    await zelle(page, 'B1').click();
    await page.keyboard.press('5');
    await expect(zelle(page, 'B1').locator('.mitte')).toHaveText('5');
    await page.keyboard.press('d');
    await expect(modus(page, 'Kandidat')).toHaveAttribute('aria-pressed', 'true');
    await expect(zelle(page, 'B1')).toBeEmpty();
    await page.keyboard.press('m');
    await expect(modus(page, 'Kandidat')).toHaveAttribute('aria-pressed', 'true');
  });
});

test.describe('Ziffer → Zelle', () => {
  test.beforeEach(async ({ page }) => {
    await starte(page);
    await page.getByRole('button', { name: 'Ziffer → Zelle' }).click();
  });

  test('setzt beim Überstreichen; das ist ein Schritt für Rückgängig', async ({ page }) => {
    await taste(page, 5).click();
    await expect(page.locator(hinweis)).toHaveText('Ziffer 5 ist aktiv: Zellen antippen oder überstreichen.');
    await ziehe(page, 'A1', 'C1');
    await expect(zelle(page, 'A1')).toHaveText('3');
    await expect(zelle(page, 'B1')).toHaveText('5');
    await expect(zelle(page, 'C1')).toHaveText('5');
    await page.keyboard.press('Control+z');
    await expect(zelle(page, 'B1')).toBeEmpty();
    await expect(zelle(page, 'C1')).toBeEmpty();
    await expect(page.getByRole('button', { name: 'Rückgängig' })).toBeDisabled();
  });

  test('setzt die Wahl mit Leertaste und Enter', async ({ page }) => {
    await page.keyboard.press('5');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Space');
    await expect(zelle(page, 'B1')).toHaveText('5');
    await page.keyboard.press('Enter');
    await expect(zelle(page, 'B1')).toBeEmpty();
  });

  test('verwirft die Wahl bei erneuter Wahl, Esc, Moduswechsel und Wechsel der Reihenfolge', async ({ page }) => {
    const verwerfen = [
      () => taste(page, 5).click(),
      () => page.keyboard.press('Escape'),
      () => modus(page, 'Ziffer').click(),
      () => page.locator('#reihenfolge').getByRole('button', { name: 'Ziffer → Zelle' }).click(),
    ];
    for (const verwirf of verwerfen) {
      await taste(page, 5).click();
      await expect(taste(page, 5)).toHaveAttribute('aria-pressed', 'true');
      await verwirf();
      await expect(taste(page, 5)).toHaveAttribute('aria-pressed', 'false');
    }
  });

  test('färbt Kandidaten beim Überstreichen', async ({ page }) => {
    await modus(page, 'Kandidat').click();
    await taste(page, 5).click();
    await ziehe(page, 'B1', 'C1');
    await page.keyboard.press('k');
    await taste(page, 5).click();
    await taste(page, 3).click();
    await expect(page.locator(hinweis)).toHaveText('Kandidat 5 in Blau ist aktiv: Zellen antippen oder überstreichen.');
    await ziehe(page, 'B1', 'C1');
    await expect(page.locator('.zelle .farbig')).toHaveCount(2);
  });
});

const BUG = '926851347..72436.9.43679.25439586271765412938281937564.7239.4.63981647526.472..93'; // mittel

test.describe('Hilfe, Hervorhebung und Zurücksetzen', () => {
  test.beforeEach(({ page }) => starte(page));

  test('ermittelt Kandidaten und setzt sie zurück', async ({ page }) => {
    await page.getByRole('button', { name: 'Kandidaten ermitteln' }).click();
    await expect(zelle(page, 'B1')).toHaveText('58');
    await page.locator('#zuruecksetzen .klappe').click();
    await page.getByRole('button', { name: 'Alle Kandidaten löschen' }).click();
    await expect(page.locator('.raster')).toHaveCount(0);
  });

  test('schaltet Hervorhebungen', async ({ page }) => {
    await zelle(page, 'A1').click();
    await expect(page.locator('.zelle.haus')).toHaveCount(20);
    await expect(page.locator('.zelle.gleich')).toHaveCount(RAETSEL.split('3').length - 1);
    await expect(zelle(page, 'B1')).toHaveClass(/gesperrt/);
    await page.getByLabel('Zeile, Spalte und Block der Auswahl').uncheck();
    await page.getByLabel('Gleiche Ziffern').uncheck();
    await page.getByLabel('Gesperrte Bereiche der Ziffer').uncheck();
    await expect(page.locator('.zelle.haus, .zelle.gleich, .zelle.gesperrt')).toHaveCount(0);
  });

  test('hält die Hervorhebung auf Wunsch bei der zuletzt gewählten Ziffer fest', async ({ page }) => {
    await page.getByLabel('… nur bei gesetzten Ziffern').check();
    await zelle(page, 'B1').click();
    await expect(page.locator('.zelle.haus, .zelle.gleich')).toHaveCount(0);
    await zelle(page, 'A1').click();
    await expect(page.locator('.zelle.haus')).toHaveCount(20);
    await zelle(page, 'E4').click();
    await expect(page.locator('.zelle.haus')).toHaveCount(20);
    await expect(zelle(page, 'A9')).toHaveClass(/haus/);
    await expect(page.locator('.zelle.gleich')).toHaveCount(RAETSEL.split('3').length - 1);
    await page.getByLabel('Zeile, Spalte und Block der Auswahl').uncheck();
    await expect(page.getByLabel('… nur bei gesetzten Ziffern')).toBeDisabled();
    await expect(zelle(page, 'A9')).not.toHaveClass(/haus/);
  });

  test('zeigt auf den Tasten, wie oft eine Ziffer dasteht', async ({ page }) => {
    const anzahl = (d: number) => taste(page, d).locator('.anzahl');
    await expect(anzahl(5)).toHaveText(`${RAETSEL.split('5').length - 1}/9`);
    await zelle(page, 'B1').click();
    await page.keyboard.press('5');
    await expect(anzahl(5)).toHaveText(`${RAETSEL.split('5').length}/9`);
    await expect(taste(page, 5)).toHaveAccessibleName('5');
    await modus(page, 'Farbe').click();
    await expect(page.locator('#ziffernblock .anzahl')).toHaveCount(0);
  });

  test('zeigt falsche Ziffern auf Wunsch sofort und zählt das als Hilfe', async ({ page }) => {
    const stufe = () => page.evaluate(() => JSON.parse(localStorage.getItem('sudoku.spiel.2026-12-13.leicht') ?? '{}').hilfestufe);
    await zelle(page, 'C1').click();
    await page.keyboard.press('8'); // richtig
    await zelle(page, 'B1').click();
    await page.keyboard.press('1'); // falsch, richtig wäre 5
    await expect(page.locator('.zelle.irrtum')).toHaveCount(0);
    expect(await stufe()).toBeUndefined();
    await page.getByLabel('Falsche Ziffern sofort zeigen').check();
    await expect(page.locator('.zelle.irrtum')).toHaveCount(1);
    await expect(zelle(page, 'B1')).toHaveClass(/irrtum/);
    expect(await stufe()).toBe('muster');
    await page.keyboard.press('5');
    await expect(page.locator('.zelle.irrtum')).toHaveCount(0);
  });
});

test.describe('Erklärungsseiten', () => {
  const seite = '#erklaerung';

  test('öffnet sich aus dem Tipp, hält die Zeit an und führt zurück ins Spiel', async ({ page }) => {
    await starte(page);
    await zelle(page, 'B1').click();
    await page.keyboard.press('5');
    await page.locator('#naechster-schritt').click();
    await expect(page.locator('#hilfetext')).toHaveText('Strategie: Naked Single');
    await page.locator('#hilfetext').getByRole('link', { name: 'Naked Single' }).click();
    await expect(page.locator(seite)).toBeVisible();
    await expect(page.locator(seite).getByRole('heading', { level: 2 })).toHaveText('Singles');
    await expect(page.locator(`${seite} .erklaertext h3`).first()).toHaveText('Muster');
    await expect(page.locator(`${seite} .beispiel`)).toHaveCount(2);
    await expect(page.locator(`${seite} .beispiel .hilfskandidaten .muster`).first()).toBeVisible();
    await expect(page.locator(seite)).not.toContainText('Suchreihenfolge');
    const stand = (await page.locator(zeit).textContent())!;
    await page.clock.runFor(5_000);
    await expect(page.locator(zeit)).toHaveText(stand);
    await page.getByRole('button', { name: '‹ Zurück zum Spiel' }).click();
    await expect(page.locator(seite)).toBeHidden();
    await expect(zelle(page, 'B1')).toHaveText('5');
    expect(new URL(page.url()).hash).toBe('');
  });

  test('wechselt über Verweise zu anderen Strategien und schließt mit Esc', async ({ page }) => {
    await starte(page);
    await page.goto('/#strategie-15');
    await expect(page.locator(seite).getByRole('heading', { level: 2 })).toHaveText('Swordfish');
    await page.locator(seite).getByRole('link', { name: 'X-Wing' }).first().click();
    await expect(page.locator(seite).getByRole('heading', { level: 2 })).toHaveText('X-Wing');
    await page.keyboard.press('Escape');
    await expect(page.locator(seite)).toBeHidden();
  });
});

test.describe('Lösungshilfe', () => {
  const weiter = '#naechster-schritt', text = '#hilfetext';
  // Erster Schritt: Die 4 liegt in Block 4 auf A5 und B5 fest und entfällt in E5.
  const POINTING_PAIR = '9625374817149682353584217691738.69.2..62.317882.71.3.6681372594..718.62323.6..817';

  test.beforeEach(async ({ page }) => {
    await starte(page);
    if (!await page.locator('#kurzschrift').isVisible()) await page.locator('#import-export .klappe').click();
    await page.locator('#kurzschrift').fill(POINTING_PAIR);
    await page.locator('#importieren').click();
  });

  test('führt in Stufen zum Schritt, ohne Notizen zu ergänzen', async ({ page }) => {
    await page.locator(weiter).click();
    await expect(page.locator(text)).toHaveText('Strategie: Pointing Pair');
    await expect(page.locator('.zelle.hilfe')).toHaveCount(0);
    await page.locator(weiter).click();
    await expect(page.locator(text)).toContainText('Suche in Block 4');
    await expect(page.locator(text).getByRole('link')).toHaveText('Pointing Pair');
    await expect(page.locator('.zelle.hilfe')).toHaveCount(9);
    await page.locator(weiter).click();
    await expect(page.locator('.hilfskandidaten .muster')).toHaveText(['4', '4']);
    await expect(zelle(page, 'E5').locator('.entfernt')).toHaveText('4');
    await page.getByRole('button', { name: 'Kandidaten entfernen' }).click();
    await expect(page.locator(text)).toHaveText('Pointing Pair: Ausgeschlossen: 4 in E5.');
    await expect(page.locator(text).getByRole('link')).toHaveAttribute('href', /^#strategie-\d+$/);
    await expect(page.locator('.raster')).toHaveCount(0);
    // Der nächste Schritt baut darauf auf, auch nach dem Neuladen.
    await page.reload();
    for (let n = 0; n < 3; n++) await page.locator(weiter).click();
    await expect(page.locator('.zelle.hilfe').first()).toBeVisible();
    await expect(page.locator(text)).not.toContainText('Die 4 kann in Block 4 nur in A5 und B5 stehen');
  });

  test('entfernt einen notierten Kandidaten und lässt sich rückgängig machen', async ({ page }) => {
    await page.keyboard.press('a');
    await expect(zelle(page, 'E5')).toHaveText('459');
    for (let n = 0; n < 4; n++) await page.keyboard.press('h');
    await expect(zelle(page, 'E5')).toHaveText('59');
    await page.keyboard.press('Control+z');
    await expect(zelle(page, 'E5')).toHaveText('459');
    await expect(page.locator(text)).toBeHidden();
  });

  test('meldet eine falsche Ziffer und schließt mit Esc', async ({ page }) => {
    // A5 ist 4 oder 5; eine 9 lässt schon die Spalte nicht zu.
    await zelle(page, 'A5').click();
    await page.keyboard.press('9');
    await page.keyboard.press('h');
    await expect(page.locator(text)).toHaveText('Die Ziffer in A5 ist falsch.');
    await expect(page.locator('.zelle.falsch')).toHaveCount(1);
    await page.keyboard.press('Escape');
    await expect(page.locator(text)).toBeHidden();
    await expect(page.locator('.zelle.falsch')).toHaveCount(0);
  });

  test('hebt bei BUG+1 alle Plätze der Ziffer hervor', async ({ page }) => {
    await page.locator('#kurzschrift').fill(BUG);
    await page.keyboard.press('Enter');
    for (let n = 0; n < 3; n++) await page.keyboard.press('h');
    const muster = page.locator('.zelle', { has: page.locator('.muster') });
    expect(await muster.evaluateAll(z => z.map(e => e.getAttribute('aria-label')))).toEqual(['A2', 'B2', 'H2', 'A3', 'A7']);
  });

  test('öffnet mit H den zugeklappten Bereich', async ({ page }) => {
    await page.locator('#hilfe .klappe').click();
    await expect(page.locator(weiter)).toBeHidden();
    await page.keyboard.press('h');
    await expect(page.locator(text)).toBeVisible();
  });
});

test.describe('Mit Hilfe gelöst', () => {
  test('speichert jede neue Stufe sofort und behält die höchste', async ({ page }) => {
    await starte(page);
    const stufe = () => page.evaluate(() => JSON.parse(localStorage.getItem('sudoku.spiel.2026-12-13.leicht') ?? '{}').hilfestufe);
    expect(await stufe()).toBeUndefined();
    for (const erwartet of ['name', 'ort', 'muster', 'fertig', 'fertig']) {
      await page.keyboard.press('h');
      expect(await stufe()).toBe(erwartet);
    }
  });

  for (const [stufen, text, eintrag] of [[2, /^Gelöst in \d\d:\d\d\smin!$/, 'gelöst'], [3, /^Mit Hilfe gelöst in \d\d:\d\d\smin!$/, 'gelöst mit Hilfe']] as const) {
    test(`vermerkt nach ${stufen} Stufen: ${text}`, async ({ page }) => {
      await starte(page);
      for (let n = 0; n < stufen; n++) await page.keyboard.press('h');
      await page.reload();
      await loese(page);
      await expect(page.locator(meldung)).toHaveText(text);
      await page.reload();
      const spiel = page.locator('#bisherige .zeile', { hasText: '13.12.2026' });
      await expect(spiel.locator('span')).toHaveText(eintrag);
    });
  }
});

test.describe('Spiele', () => {
  test.beforeEach(({ page }) => starte(page));

  test('erkennt das gelöste Spiel, sperrt vollständige Ziffern und hält die Zeit an', async ({ page }) => {
    await loese(page);
    await expect(page.locator(meldung)).toHaveText(/^Gelöst in \d\d:\d\d\smin!$/);
    for (let d = 1; d <= 9; d++) await expect(taste(page, d)).toBeDisabled();
    const stand = (await page.locator(zeit).textContent())!;
    await page.clock.runFor(10_000);
    await expect(page.locator(zeit)).toHaveText(stand);
    await expect(page.locator('#bisherige')).toContainText('gelöst');
    await expect(page.locator('#tagesraetsel')).toContainText('1 von 1 gelöst');
    await page.reload();
    await expect(page.locator(raetsel)).toHaveText('Tagesrätsel 1.12.2026 · Leicht');
  });

  test('sperrt ein gelöstes Rätsel und behält das Ergebnis beim erneuten Spielen', async ({ page }) => {
    await loese(page);
    await expect(page.locator('#rueckgaengig')).toBeDisabled();
    await zelle(page, 'B1').click();
    await page.keyboard.press('Delete');
    await page.keyboard.press('Control+z');
    await expect(zelle(page, 'B1')).toHaveText('5');
    const nochmal = page.getByRole('button', { name: 'Nochmal spielen' });
    page.once('dialog', d => d.dismiss());
    await nochmal.click();
    await expect(zelle(page, 'B1')).toHaveText('5');
    page.once('dialog', d => d.accept());
    await nochmal.click();
    await expect(zelle(page, 'B1')).toBeEmpty();
    await expect(nochmal).toBeHidden();
    await expect(page.locator(zeit)).toHaveText('00:00');
    await page.reload();
    await expect(page.locator(raetsel)).toHaveText('Tagesrätsel 13.12.2026 · Leicht');
    await expect(zelle(page, 'B1')).toBeEmpty();
    await expect(page.locator('#tagesraetsel')).toContainText('1 von 1 gelöst');
    await page.locator('#tagesraetsel .mehr').click();
    await expect(page.locator('.grade .geloest')).toContainText(/✓ gelöst am 14\.12\. in \d\d:\d\d\smin · nochmal begonnen, bisher 00:0\d\smin/);
  });

  test('zeigt jede Lösung unter „Bisherige Spiele“ und die beste unter „Tagesrätsel“ (OPL-0092, OPL-0093)', async ({ page }) => {
    const nochmal = async () => {
      page.once('dialog', d => d.accept());
      await page.getByRole('button', { name: 'Nochmal spielen' }).click();
    };
    await page.clock.runFor(120_000);
    await loese(page);
    await nochmal();
    await loese(page);
    await nochmal();
    const kurz = page.locator('#bisherige .zeile');
    await expect(kurz).toHaveText(['13.12.2026 · Leichtnochmal begonnen', '13.12.2026 · Leichtgelöst', '13.12.2026 · Leichtgelöst']);
    await page.locator('#bisherige .mehr').click();
    await expect(page.locator('#bisherige .spiel-eintrag small')).toHaveText([
      /^nochmal begonnen, bisher 00:00\smin · 0 % gefüllt$/,
      /^gelöst am 14\.12\. in 00:0\d\smin · beste Zeit$/,
      /^gelöst am 14\.12\. in 02:\d\d\smin$/,
    ]);
    await page.locator('#tagesraetsel .mehr').click();
    await expect(page.locator('.grade .geloest')).toContainText(/✓ gelöst am 14\.12\. in 00:0\d\smin · nochmal begonnen/);
  });

  test('wechselt zwischen Spielen und behält beide Stände', async ({ page }) => {
    await zelle(page, 'B1').click();
    await page.keyboard.press('5');
    await page.locator('#tagesraetsel .mehr').click();
    await page.locator('.tag').last().getByRole('button', { name: 'Schwierig' }).click();
    await expect(page.locator(raetsel)).toHaveText('Tagesrätsel 1.12.2026 · Schwierig');
    await expect(zelle(page, 'B1')).toBeEmpty();
    await page.locator('#bisherige').getByRole('button', { name: '13.12.2026' }).click();
    await expect(zelle(page, 'B1')).toHaveText('5');
  });

  test('importiert, weist Fehler ab und exportiert nur die Vorgaben', async ({ page }) => {
    const feld = page.getByLabel('Rätsel in Kurzschreibweise');
    const importieren = page.getByRole('button', { name: 'Importieren' });
    await feld.fill('33');
    await importieren.click();
    await expect(page.locator('#importmeldung')).toContainText('81 Zeichen');
    await feld.fill(RAETSEL);
    await feld.press('Enter');
    await expect(page.locator(raetsel)).toHaveText('Import · Leicht');
    await expect(feld).toHaveValue('');
    await expect(page.locator('#bisherige')).toContainText('Import');
    await zelle(page, 'B1').click();
    await page.keyboard.press('5');
    await page.getByRole('button', { name: 'Aktuelles Rätsel exportieren' }).click();
    await expect(feld).toHaveValue(RAETSEL);
  });

  test('kopiert beim Export in die Zwischenablage, auch ohne sichere Verbindung', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const feld = page.getByLabel('Rätsel in Kurzschreibweise');
    for (const sicher of [true, false]) {
      await page.evaluate(() => navigator.clipboard.writeText('alt'));
      if (!sicher) await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
      await page.getByRole('button', { name: 'Aktuelles Rätsel exportieren' }).click();
      await expect(page.locator('#importmeldung')).toHaveText('Das Rätsel ist in die Zwischenablage kopiert.');
      await feld.fill('');
      await feld.press('Control+v');
      await expect(feld).toHaveValue(RAETSEL);
    }
  });

  test('ermittelt den Grad eines Imports und behält ihn', async ({ page }) => {
    const feld = page.getByLabel('Rätsel in Kurzschreibweise');
    await feld.fill(BUG);
    await feld.press('Enter');
    await expect(page.locator(raetsel)).toHaveText('Import · Mittel');
    await expect(page.locator('#bisherige')).toContainText('Import · Mittel');
    // Ein Stand ohne Grad, wie ihn ältere Versionen gespeichert haben, erhält ihn beim Öffnen; das Datum bleibt.
    const stand = () => page.evaluate(s => JSON.parse(localStorage.getItem(s)!), `sudoku.spiel.import.${BUG}`);
    await page.locator('#tagesraetsel .mehr').click();
    await page.locator('.tag').last().getByRole('button', { name: 'Leicht' }).click();
    const datum = '2026-12-02T10:00:00.000Z';
    const alt = JSON.stringify({ ...await stand(), grad: undefined, datum });
    await page.evaluate(([s, a]) => localStorage.setItem(s, a), [`sudoku.spiel.import.${BUG}`, alt]);
    await page.locator('#bisherige').getByRole('button', { name: 'Import' }).click();
    await expect.poll(stand).toMatchObject({ grad: 'mittel', datum });
  });

  test('blockiert unter der Content-Security-Policy nichts (OPL-0091)', async ({ page }) => {
    const verstoesse: string[] = [];
    page.on('console', m => { if (/Content.Security.Policy/i.test(m.text())) verstoesse.push(m.text()); });
    const feld = page.getByLabel('Rätsel in Kurzschreibweise');
    await feld.fill(BUG);
    await feld.press('Enter');
    await expect(page.locator(raetsel)).toHaveText('Import · Mittel'); // Der Grad kommt aus dem Web Worker.
    await page.keyboard.press('h');
    await page.locator('#hilfetext').getByRole('link').click();
    await expect(page.locator('#erklaerung .beispiel').first()).toBeVisible();
    await page.goto('./strategien/');
    await page.getByRole('link').filter({ hasText: 'X-Wing' }).first().click();
    await expect(page.locator('.beispiel').first()).toBeVisible();
    expect(verstoesse).toEqual([]);
  });

  test('zeigt auf Wunsch die nötigen Strategien mit Anzahl und Verweis', async ({ page }) => {
    const liste = page.locator('#strategienliste');
    await expect(liste).toBeHidden();
    await page.locator('#strategien .klappe').click();
    await expect(liste.getByRole('listitem')).toHaveText([/^Singles\d+$/]);
    const feld = page.getByLabel('Rätsel in Kurzschreibweise');
    await feld.fill(BUG);
    await feld.press('Enter');
    await expect(liste.getByRole('listitem')).toHaveText([/^Singles\d+$/, 'BUG+11']);
    await liste.getByRole('link', { name: 'BUG+1' }).click();
    await expect(page.locator('#erklaerung-titel')).toHaveText('BUG+1');
    await page.keyboard.press('Escape');
    await feld.fill('8..........36......7..9.2...5...7.......457.....1...3...1....68..85...1..9....4..');
    await feld.press('Enter');
    await expect(liste).toContainText('führen die vorhandenen Strategien nicht.');
  });

  test('führt zur Indexseite der Hilfe-Seiten und weiter zu Strategie und Spiel', async ({ page }) => {
    await page.locator('#strategien .klappe').click();
    const [seite] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link', { name: 'Alle Lösungsstrategien' }).click()]);
    await expect(seite).toHaveURL(/\/strategien\/$/);
    await expect(seite.getByRole('heading', { name: 'Schwierig' })).toBeVisible();
    await seite.getByRole('link', { name: 'XYZ-Wing', exact: true }).click();
    await expect(seite).toHaveURL(/\/strategien\/xyz-wing\.html$/);
    await expect(seite.locator('.beispiel').first().locator('.zelle')).toHaveCount(81);
    await expect(seite.locator('.beispiel .muster').first()).toHaveCSS('color', 'rgb(255, 255, 255)'); // Das Stylesheet wirkt.
    await seite.getByRole('link', { name: 'Y-Wing', exact: true }).first().click();
    await expect(seite).toHaveURL(/\/strategien\/y-wing\.html$/);
    await seite.getByRole('link', { name: 'Zum Spiel' }).click();
    await expect(seite.locator('#feld')).toBeVisible();
  });

  test('lässt den Grad offen, wenn die Strategien nicht reichen', async ({ page }) => {
    const feld = page.getByLabel('Rätsel in Kurzschreibweise');
    await feld.fill('8..........36......7..9.2...5...7.......457.....1...3...1....68..85...1..9....4..');
    await feld.press('Enter');
    await expect(page.locator(raetsel)).toHaveText('Import · Grad unbekannt');
  });

  test('bricht die Ermittlung des Grads nach 5 Sekunden ab und bleibt dabei bedienbar', async ({ page }) => {
    await page.evaluate(() => { window.Worker = class { postMessage() {} terminate() {} } as unknown as typeof Worker; });
    const feld = page.getByLabel('Rätsel in Kurzschreibweise');
    await feld.fill(RAETSEL);
    await feld.press('Enter');
    await expect(page.locator(raetsel)).toHaveText('Import · Grad wird ermittelt …');
    await zelle(page, 'B1').click();
    await page.keyboard.press('5');
    await expect(zelle(page, 'B1')).toHaveText('5');
    await page.clock.runFor(5_000);
    await expect(page.locator(raetsel)).toHaveText('Import · Grad unbekannt');
  });

  test('wandelt Spiele mit den alten Namen der Grade einmalig um', async ({ page }) => {
    await zelle(page, 'B1').click();
    await page.keyboard.press('5');
    await page.evaluate(() => {
      const stand = JSON.parse(localStorage.getItem('sudoku.spiel.2026-12-13.leicht')!);
      for (const [grad, zeit] of [['schwierig', 11], ['teuflisch', 22]] as const) {
        localStorage.setItem(`sudoku.spiel.2026-12-01.${grad}`, JSON.stringify({ ...stand, version: 1, tag: '2026-12-01', grad, zeit }));
      }
    });
    for (let i = 0; i < 2; i++) {
      await page.reload();
      await expect(page.getByRole('gridcell')).toHaveCount(81);
      const spiele = await page.evaluate(() => Object.keys(localStorage).filter(s => s.startsWith('sudoku.spiel.2026-12-01')).sort()
        .map(s => { const { version, grad, zeit } = JSON.parse(localStorage.getItem(s)!); return [s.split('.').at(-1), version, grad, zeit]; }));
      expect(spiele).toEqual([['mittel', 2, 'mittel', 11], ['schwierig', 2, 'schwierig', 22]]);
    }
  });

  test('meldet unlesbare Stände und lässt sie beim Ansehen des Rätsels stehen', async ({ page }) => {
    const schluessel = 'sudoku.spiel.2026-12-13.leicht';
    const bisherige = page.locator('#bisherige');
    await expect(bisherige).not.toContainText('nicht lesbar');
    await page.evaluate(s => localStorage.setItem(s, '{"version":99}'), schluessel);
    await page.reload();
    await expect(bisherige).toContainText('1 gespeichertes Spiel ist nicht lesbar.');
    await expect(page.locator(raetsel)).toHaveText('Tagesrätsel 13.12.2026 · Leicht');
    await page.locator('#tagesraetsel .mehr').click();
    await page.locator('.tag').last().getByRole('button', { name: 'Schwierig' }).click();
    expect(await page.evaluate(s => localStorage.getItem(s), schluessel)).toBe('{"version":99}');
    await page.evaluate(() => localStorage.setItem('sudoku.spiel.x', 'kaputt'));
    await page.reload();
    await expect(bisherige).toContainText('2 gespeicherte Spiele sind nicht lesbar.');
  });

  test('ersetzt einen unlesbaren Stand mit dem ersten Zug', async ({ page }) => {
    await page.evaluate(() => localStorage.setItem('sudoku.spiel.2026-12-13.leicht', 'kaputt'));
    await page.reload();
    await zelle(page, 'B1').click();
    await page.keyboard.press('5');
    await expect(page.locator('#bisherige')).not.toContainText('nicht lesbar');
    await expect(page.locator('#bisherige')).toContainText('begonnen');
    await page.reload();
    await expect(zelle(page, 'B1')).toHaveText('5');
  });

  test('lässt einen unlesbaren Stand bei der Lösungshilfe stehen und vermerkt sie mit dem ersten Zug', async ({ page }) => {
    const schluessel = 'sudoku.spiel.2026-12-13.leicht';
    const stand = () => page.evaluate(s => localStorage.getItem(s), schluessel);
    await page.evaluate(s => localStorage.setItem(s, 'kaputt'), schluessel);
    await page.reload();
    await expect(page.locator(raetsel)).toHaveText('Tagesrätsel 13.12.2026 · Leicht');
    await expect(page.getByRole('gridcell')).toHaveCount(81);
    for (let n = 0; n < 3; n++) await page.keyboard.press('h');
    await expect(page.locator('.hilfskandidaten .muster').first()).toBeVisible();
    expect(await stand()).toBe('kaputt');
    await page.keyboard.press('h');
    expect(JSON.parse((await stand())!)).toMatchObject({ version: 2, hilfestufe: 'fertig' });
  });

  test('lässt einen unlesbaren Stand beim Import bis zum ersten Zug stehen', async ({ page }) => {
    const schluessel = `sudoku.spiel.import.${RAETSEL}`;
    const stand = () => page.evaluate(s => localStorage.getItem(s), schluessel);
    await page.evaluate(s => localStorage.setItem(s, 'kaputt'), schluessel);
    await page.getByLabel('Rätsel in Kurzschreibweise').fill(RAETSEL);
    await page.getByRole('button', { name: 'Importieren' }).click();
    await expect(page.locator(raetsel)).toHaveText('Import · Leicht');
    expect(await stand()).toBe('kaputt');
    await zelle(page, 'B1').click();
    await page.keyboard.press('5');
    expect(JSON.parse((await stand())!)).toMatchObject({ version: 2, herkunft: 'import' });
  });

  test('behält den Stand eines ersetzten Tagesrätsels beim Ansehen des neuen', async ({ page }) => {
    const stand = () => page.evaluate(() => localStorage.getItem('sudoku.spiel.2026-12-13.leicht'));
    await zelle(page, 'B1').click();
    await page.keyboard.press('5');
    const alt = await stand();
    const neu = { '2026-12-13': { leicht: { raetsel: RAETSEL.replace('3', '.') } } };
    await page.route('**/raetsel/2026-12.json', r => r.fulfill({ json: neu }));
    await page.reload();
    await page.locator('#tagesraetsel .mehr').click();
    await page.locator('.tag').getByRole('button', { name: 'Leicht' }).click();
    await expect(zelle(page, 'A1')).toBeEmpty();
    await page.locator('#bisherige').getByRole('button', { name: '13.12.2026' }).click();
    await expect(zelle(page, 'A1')).toHaveText('3');
    expect(JSON.parse((await stand())!)).toMatchObject({ raetsel: JSON.parse(alt!).raetsel, ziffern: JSON.parse(alt!).ziffern });
  });

  test('meldet einen Import, dessen Prüfung zu aufwendig ist', async ({ page }) => {
    await page.getByLabel('Rätsel in Kurzschreibweise')
      .fill('.....5.8....6.1.43..........1.5........1.6...3.......553.....61........4.........');
    await page.getByRole('button', { name: 'Importieren' }).click();
    await expect(page.locator('#importmeldung')).toContainText('zu aufwendig');
  });
});

test.describe('Aufbau', () => {
  test('beginnt mit eingeklappten Bereichen und merkt sich aufgeklappte', async ({ page }) => {
    await starte(page, undefined, null);
    await expect(page.locator('.inhalt:visible')).toHaveCount(0);
    for (const id of ['hilfe', 'strategien']) await page.locator(`#${id} .klappe`).click();
    await page.reload();
    await expect(page.locator('#ermitteln')).toBeVisible();
    await expect(page.locator('#strategienliste')).toBeVisible();
    await expect(page.locator('.inhalt:visible')).toHaveCount(2);
  });

  test('schaltet zum Handy-Aufbau und zurück zur automatischen Wahl', async ({ page }) => {
    await starte(page);
    const aufbau = () => page.evaluate(() => JSON.parse(localStorage.getItem('sudoku.einstellungen')!).aufbau);
    await page.getByRole('button', { name: 'Zum Handy-Aufbau' }).click();
    await expect(page.locator('#reiter')).toBeVisible();
    await page.reload();
    await expect(page.locator('#reiter')).toBeVisible();
    expect(await aufbau()).toBe('handy');
    await page.locator('#reiter').getByRole('button', { name: 'Ansicht' }).click();
    await page.getByRole('button', { name: 'Zum Desktop-Aufbau' }).click();
    await expect(page.locator('#reiter')).toBeHidden();
    expect(await aufbau()).toBeNull();
  });

  test('rückt die Eingabe neben das Spielfeld, wenn sie darunter nicht ganz passt', async ({ page }) => {
    await starte(page);
    for (const [width, height, ort] of [[1280, 1000, 'unten'], [1280, 930, 'unten'], [1280, 929, 'spalte'], [1366, 650, 'spalte'], [1024, 700, 'neben'], [844, 390, 'neben']] as const) {
      await page.setViewportSize({ width, height });
      await expect(page.locator('html')).toHaveAttribute('data-eingabe', ort);
      const feld = (await page.getByRole('grid').boundingBox())!;
      const eingabe = (await page.locator('.eingabe').boundingBox())!;
      expect(eingabe.x > feld.x + feld.width, `${width}x${height}`).toBe(ort !== 'unten');
      expect(feld.y + feld.height).toBeLessThanOrEqual(height);
      if (height > 390) expect(eingabe.y + eingabe.height, `${width}x${height}`).toBeLessThanOrEqual(height);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    }
  });

  test('vergrößert und verkleinert Spielfeld und Eingabe und merkt sich die Größe', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 950 });
    await starte(page);
    const breite = async (ort: string) => (await page.locator(ort).boundingBox())!.width;
    const groesser = page.getByRole('button', { name: 'Größer' }), kleiner = page.getByRole('button', { name: 'Kleiner' });
    const taste1 = await breite('#ziffernblock button:first-child');
    for (let n = 0; n < 3; n++) await groesser.click();
    await page.reload();
    await expect(page.locator('#groesse')).toHaveText('130 %');
    expect(await breite('#feld')).toBeCloseTo(624, 0);
    expect((await breite('.eingabe'))).toBeCloseTo(416, 0);
    while (await groesser.isEnabled()) await groesser.click();
    const feld = (await page.locator('#feld').boundingBox())!;
    expect(feld.y + feld.height).toBeLessThanOrEqual(950);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    while (await kleiner.isEnabled()) await kleiner.click();
    await expect(page.locator('#groesse')).toHaveText('70 %');
    expect(await breite('#feld')).toBeCloseTo(336, 0);
    expect(await breite('#ziffernblock button:first-child')).toBeLessThan(taste1);
  });
});
