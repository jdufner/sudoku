// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { erklaerungen } from '../ui/erklaerung';
import { kurzbeschreibung, strategieseiten } from './strategieseiten';

describe('Hilfe-Seiten', () => {
  const seiten = strategieseiten('../stil.css');

  it('gibt es je Strategie, als Index und für die Zuordnung zu SudokuWiki und Sudopedia', () => {
    expect(seiten.size).toBe(erklaerungen().size + 2);
    expect([...seiten.keys()]).toEqual(expect.arrayContaining(['index.html', 'x-wing.html', 'bug-plus-1.html']));
  });
  it('verweisen nur auf vorhandene Seiten', () => {
    for (const [name, html] of seiten) {
      const ziele = [...html.matchAll(/<a[^>]* href="([^"]+)"/g)].map(m => m[1]).filter(z => !z.startsWith('https://'));
      expect(ziele.length, name).toBeGreaterThan(1 - Number(name === 'index.html'));
      for (const ziel of ziele) expect(['../', './', ...seiten.keys()], `${name}: ${ziel}`).toContain(ziel);
    }
  });
  it('führen je Strategie zu SudokuWiki und Sudopedia, der Index zur Zuordnung', () => {
    for (const [name, html] of seiten) {
      if (name === 'index.html') expect(html).toContain('href="sudokuwiki-und-sudopedia.html"');
      else {
        expect(html, name).toContain('href="https://www.sudokuwiki.org/');
        // Sudopedia hat keine Seite zu Exocet.
        if (name !== 'exocet.html') expect(html, name).toContain('href="https://www.sudopedia.org/wiki/');
      }
    }
    expect(seiten.get('sudokuwiki-und-sudopedia.html')).toContain('<a href="x-wing.html">X-Wing</a>');
  });
  it('zeigen Beispiele mit Kandidaten', () => {
    const html = seiten.get('x-wing.html')!;
    expect(html).toContain('<title>X-Wing – Lösungsstrategie für Sudoku</title>');
    expect(html.match(/class="feld"/g)!.length).toBeGreaterThanOrEqual(2);
    expect(html).toMatch(/class="muster"[^>]*grid-area/);
  });
  it('beschreiben jede Strategie in einem Satz', () => {
    for (const { name, text } of erklaerungen().values()) expect(kurzbeschreibung(text), name).toMatch(/^(?!Strategie Nr)[^[\]]{20,}[.]$/);
  });
});
