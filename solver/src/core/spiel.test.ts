import { describe, expect, it } from 'vitest';
import { eingeben, leeren, neuesSpiel, notiert, rueckgaengig, ziehen, type Partie } from './spiel';
import { parse } from './spielfeld';

// A1 = 3 ist vorgegeben; Index 1 = B1, 2 = C1 (Nachbarn), 80 = I9 (kein Nachbar von B1)
const spiel = neuesSpiel(parse('3' + '.'.repeat(80)));

describe('Ziffern', () => {
  it('setzt eine Ziffer und entfernt sie bei erneuter Eingabe', () => {
    const s = eingeben(spiel, 1, 'ziffer', 5);
    expect(s.werte[1]).toBe(5);
    expect(eingeben(s, 1, 'ziffer', 6).werte[1]).toBe(6);
    expect(eingeben(s, 1, 'ziffer', 5).werte[1]).toBe(0);
    expect(spiel.werte[1]).toBe(0);
  });
  it('lässt vorgegebene Zellen unverändert', () => {
    expect(eingeben(spiel, 0, 'ziffer', 5)).toBe(spiel);
    expect(eingeben(spiel, 0, 'ziffer', 3)).toBe(spiel);
    expect(leeren(spiel, 0)).toBe(spiel);
  });
});

describe('Kandidaten', () => {
  it('notiert beide Gruppen unabhängig und entfernt bei erneuter Eingabe', () => {
    let s = eingeben(spiel, 1, 'kandidat', 5);
    s = eingeben(s, 1, 'kandidat', 9);
    s = eingeben(s, 1, 'mittig', 5);
    expect(notiert(s.kandidaten, 1)).toEqual([5, 9]);
    expect(notiert(s.mittig, 1)).toEqual([5]);
    s = eingeben(s, 1, 'kandidat', 5);
    expect(notiert(s.kandidaten, 1)).toEqual([9]);
    expect(notiert(s.mittig, 1)).toEqual([5]);
  });
  it('notiert nichts in Zellen mit Ziffer', () => {
    expect(eingeben(spiel, 0, 'kandidat', 5)).toBe(spiel);
  });
  it('entfernt beim Setzen die Kandidaten der Zelle und die Ziffer bei den Nachbarn', () => {
    let s = spiel;
    for (const i of [1, 2, 80]) for (const d of [5, 6]) for (const m of ['kandidat', 'mittig'] as const) s = eingeben(s, i, m, d);
    s = eingeben(s, 1, 'ziffer', 5);
    for (const gruppe of [s.kandidaten, s.mittig]) {
      expect(notiert(gruppe, 1)).toEqual([]);
      expect(notiert(gruppe, 2)).toEqual([6]);
      expect(notiert(gruppe, 80)).toEqual([5, 6]);
    }
  });
});

describe('Leeren', () => {
  it('entfernt Ziffer und Kandidaten', () => {
    expect(leeren(eingeben(spiel, 1, 'ziffer', 5), 1)).toEqual(spiel);
    expect(leeren(eingeben(eingeben(spiel, 1, 'kandidat', 5), 1, 'mittig', 6), 1)).toEqual(spiel);
  });
});

describe('Rückgängig', () => {
  it('nimmt mehrere Schritte zurück, samt entfernter Kandidaten', () => {
    let p: Partie = { spiel, verlauf: [] };
    p = ziehen(p, eingeben(p.spiel, 2, 'kandidat', 5));
    p = ziehen(p, eingeben(p.spiel, 1, 'ziffer', 5));
    expect(notiert(p.spiel.kandidaten, 2)).toEqual([]);
    p = rueckgaengig(p);
    expect(notiert(p.spiel.kandidaten, 2)).toEqual([5]);
    expect(p.spiel.werte[1]).toBe(0);
    p = rueckgaengig(p);
    expect(p.spiel).toBe(spiel);
    expect(rueckgaengig(p)).toBe(p);
  });
  it('legt für Eingaben ohne Wirkung keinen Schritt an', () => {
    const p: Partie = { spiel, verlauf: [] };
    expect(ziehen(p, eingeben(spiel, 0, 'ziffer', 5))).toBe(p);
  });
});
