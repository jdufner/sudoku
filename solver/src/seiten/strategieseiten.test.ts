// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { erklaerungen } from '../ui/erklaerung';
import { kurzbeschreibung, strategieseiten } from './strategieseiten';

describe('Hilfe-Seiten', () => {
  const seiten = strategieseiten('../stil.css');

  it('gibt es je Strategie und als Index', () => {
    expect(seiten.size).toBe(erklaerungen().size + 1);
    expect([...seiten.keys()]).toEqual(expect.arrayContaining(['index.html', 'x-wing.html', 'bug-plus-1.html']));
  });
  it('verweisen nur auf vorhandene Seiten', () => {
    for (const [name, html] of seiten) {
      const ziele = [...html.matchAll(/<a[^>]* href="([^"]+)"/g)].map(m => m[1]);
      expect(ziele.length, name).toBeGreaterThan(1 - Number(name === 'index.html'));
      for (const ziel of ziele) expect(['../', './', ...seiten.keys()], `${name}: ${ziel}`).toContain(ziel);
    }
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
