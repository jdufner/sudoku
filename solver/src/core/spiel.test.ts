import { describe, expect, it } from 'vitest';
import { eingeben, ermitteln, kandidatSchluessel, leeren, neuesSpiel, notiert, rueckgaengig, wirdEntfernt, ziehen, zuruecksetzen, type Modus, type Partie, type Spiel } from './spiel';
import { parse } from './spielfeld';

// A1 = 3 ist vorgegeben; Index 1 = B1, 2 = C1 (Nachbarn), 80 = I9 (kein Nachbar von B1)
const spiel = neuesSpiel(parse('3' + '.'.repeat(80)));

/** Eingabe in eine einzelne Zelle. */
const ein = (s: Spiel, i: number, modus: Exclude<Modus, 'kandidatenfarbe'>, wert: number) => eingeben(s, [i], { modus, wert });

describe('Ziffern', () => {
  it('setzt eine Ziffer und entfernt sie bei erneuter Eingabe', () => {
    const s = ein(spiel, 1, 'ziffer', 5);
    expect(s.werte[1]).toBe(5);
    expect(ein(s, 1, 'ziffer', 6).werte[1]).toBe(6);
    expect(ein(s, 1, 'ziffer', 5).werte[1]).toBe(0);
    expect(spiel.werte[1]).toBe(0);
  });
  it('lässt vorgegebene Zellen unverändert', () => {
    expect(ein(spiel, 0, 'ziffer', 5)).toBe(spiel);
    expect(ein(spiel, 0, 'ziffer', 3)).toBe(spiel);
    expect(leeren(spiel, [0])).toBe(spiel);
  });
});

describe('Kandidaten', () => {
  it('notiert beide Gruppen unabhängig und entfernt bei erneuter Eingabe', () => {
    let s = ein(spiel, 1, 'kandidat', 5);
    s = ein(s, 1, 'kandidat', 9);
    s = ein(s, 1, 'mittig', 5);
    expect(notiert(s.kandidaten, 1)).toEqual([5, 9]);
    expect(notiert(s.mittig, 1)).toEqual([5]);
    s = ein(s, 1, 'kandidat', 5);
    expect(notiert(s.kandidaten, 1)).toEqual([9]);
    expect(notiert(s.mittig, 1)).toEqual([5]);
  });
  it('notiert nichts in Zellen mit Ziffer', () => {
    expect(ein(spiel, 0, 'kandidat', 5)).toBe(spiel);
  });
  it('entfernt beim Setzen die Kandidaten der Zelle und die Ziffer bei den Nachbarn', () => {
    let s = spiel;
    for (const i of [1, 2, 80]) for (const d of [5, 6]) for (const m of ['kandidat', 'mittig'] as const) s = ein(s, i, m, d);
    s = ein(s, 1, 'ziffer', 5);
    for (const gruppe of [s.kandidaten, s.mittig]) {
      expect(notiert(gruppe, 1)).toEqual([]);
      expect(notiert(gruppe, 2)).toEqual([6]);
      expect(notiert(gruppe, 80)).toEqual([5, 6]);
    }
  });
});

describe('Leeren', () => {
  it('entfernt Ziffer und Kandidaten', () => {
    expect(leeren(ein(spiel, 1, 'ziffer', 5), [1])).toEqual(spiel);
    expect(leeren(ein(ein(spiel, 1, 'kandidat', 5), 1, 'mittig', 6), [1])).toEqual(spiel);
  });
});

describe('Rückgängig', () => {
  it('nimmt mehrere Schritte zurück, samt entfernter Kandidaten', () => {
    let p: Partie = { spiel, verlauf: [] };
    p = ziehen(p, ein(p.spiel, 2, 'kandidat', 5));
    p = ziehen(p, ein(p.spiel, 1, 'ziffer', 5));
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
    expect(ziehen(p, ein(spiel, 0, 'ziffer', 5))).toBe(p);
  });
});

describe('Mehrere Zellen', () => {
  it('setzt überall, wenn nicht alle die Eingabe haben, und entfernt sie sonst', () => {
    let s = ein(spiel, 1, 'kandidat', 5);
    s = eingeben(s, [1, 2, 80], { modus: 'kandidat', wert: 5 });
    expect([1, 2, 80].map(i => notiert(s.kandidaten, i))).toEqual([[5], [5], [5]]);
    s = eingeben(s, [1, 2, 80], { modus: 'kandidat', wert: 5 });
    expect([1, 2, 80].map(i => notiert(s.kandidaten, i))).toEqual([[], [], []]);
  });
  it('übergeht vorgegebene Zellen, auch beim Entfernen', () => {
    let s = eingeben(spiel, [0, 80], { modus: 'ziffer', wert: 5 });
    expect([s.werte[0], s.werte[80]]).toEqual([3, 5]);
    s = eingeben(s, [0, 80], { modus: 'ziffer', wert: 5 });
    expect([s.werte[0], s.werte[80]]).toEqual([3, 0]);
  });
  it('leert alle Zellen, vorgegebene Ziffern bleiben', () => {
    let s = eingeben(spiel, [0, 1, 80], { modus: 'farbe', wert: 2 });
    s = ein(s, 80, 'ziffer', 5);
    expect(leeren(s, [0, 1, 80])).toEqual(spiel);
    expect(leeren(spiel, [0, 1, 80])).toBe(spiel);
  });
});

describe('Farben', () => {
  it('färbt auch vorgegebene Zellen, höchstens 2 Farben; die dritte ersetzt die älteste', () => {
    let s = spiel;
    for (const f of [1, 2]) s = ein(s, 0, 'farbe', f);
    expect(s.farben[0]).toEqual([1, 2]);
    s = ein(s, 0, 'farbe', 3);
    expect(s.farben[0]).toEqual([2, 3]);
    expect(ein(s, 0, 'farbe', 2).farben[0]).toEqual([3]);
  });
});

describe('Kandidatenfarben', () => {
  const faerben = (s: Spiel, zellen: number[], wert: number, farbe: number) => eingeben(s, zellen, { modus: 'kandidatenfarbe', wert, farbe });
  const k = kandidatSchluessel;
  const mit5 = eingeben(spiel, [1, 80], { modus: 'kandidat', wert: 5 });

  it('färbt nur Zellen, die den Kandidaten enthalten', () => {
    expect(faerben(mit5, [1, 2, 80], 5, 4).kandidatenfarben).toEqual({ [k(1, 5)]: 4, [k(80, 5)]: 4 });
    expect(faerben(mit5, [2], 5, 4)).toBe(mit5);
  });
  it('ersetzt die alte Farbe und entfernt dieselbe', () => {
    const s = faerben(mit5, [1], 5, 4);
    expect(faerben(s, [1], 5, 7).kandidatenfarben).toEqual({ [k(1, 5)]: 7 });
    expect(faerben(s, [1], 5, 4).kandidatenfarben).toEqual({});
  });
  it('entfällt mit dem Kandidaten', () => {
    const s = faerben(mit5, [1, 80], 5, 4);
    const nur80 = { [k(80, 5)]: 4 };
    expect(ein(s, 1, 'kandidat', 5).kandidatenfarben).toEqual(nur80);
    expect(ein(s, 2, 'ziffer', 5).kandidatenfarben).toEqual(nur80);
    expect(leeren(s, [1]).kandidatenfarben).toEqual(nur80);
  });
  it('bleibt, solange der Kandidat in der anderen Gruppe steht', () => {
    const s = faerben(ein(mit5, 1, 'mittig', 5), [1], 5, 4);
    expect(ein(s, 1, 'kandidat', 5).kandidatenfarben).toEqual({ [k(1, 5)]: 4 });
  });
});

describe('Kandidaten ermitteln', () => {
  it('ersetzt die Kandidaten, lässt mittige und Farben gültiger Kandidaten stehen', () => {
    let s = ein(spiel, 1, 'kandidat', 3); // in B1 nicht möglich, A1 ist 3
    s = ein(ein(s, 1, 'kandidat', 5), 1, 'mittig', 7);
    for (const wert of [3, 5]) s = eingeben(s, [1], { modus: 'kandidatenfarbe', wert, farbe: 4 });
    const e = ermitteln(s);
    expect(notiert(e.kandidaten, 0)).toEqual([]);
    expect(notiert(e.kandidaten, 1)).toEqual([1, 2, 4, 5, 6, 7, 8, 9]);
    expect(notiert(e.kandidaten, 80)).toHaveLength(9);
    expect(notiert(e.mittig, 1)).toEqual([7]);
    expect(e.kandidatenfarben).toEqual({ [kandidatSchluessel(1, 5)]: 4 });
    expect(ermitteln(e)).toBe(e);
  });
});

describe('Überstreichen', () => {
  const e = { modus: 'ziffer', wert: 3 } as const;
  it('lässt Zellen aus, für die die festgelegte Richtung nichts ändert', () => {
    const s = eingeben(spiel, [80], e);
    expect(eingeben(s, [80], e, false)).toBe(s);
    expect(eingeben(s, [80], e, true).werte[80]).toBe(0);
    expect(eingeben(spiel, [80], e, true)).toBe(spiel);
  });
  it('entscheidet nicht anhand vorgegebener Zellen', () => {
    expect(wirdEntfernt(spiel, [0], e)).toBeNull(); // A1 ist als 3 vorgegeben
    expect(wirdEntfernt(spiel, [80], e)).toBe(false);
    expect(wirdEntfernt(eingeben(spiel, [80], e), [80], e)).toBe(true);
  });
});

describe('Zurücksetzen', () => {
  let s = ein(ein(ein(spiel, 80, 'ziffer', 5), 1, 'kandidat', 6), 2, 'mittig', 7);
  s = eingeben(ein(s, 1, 'farbe', 1), [1], { modus: 'kandidatenfarbe', wert: 6, farbe: 4 });
  it('löscht alle Kandidaten samt ihren Farben', () => {
    expect(zuruecksetzen(s, 'kandidaten')).toEqual({ ...spiel, werte: s.werte, farben: s.farben });
  });
  it('löscht zusätzlich gesetzte Ziffern; Vorgaben und Zellfarben bleiben', () => {
    expect(zuruecksetzen(s, 'kandidaten-und-ziffern')).toEqual({ ...spiel, farben: s.farben });
  });
  it('löscht die Farben von Zellen und Kandidaten', () => {
    expect(zuruecksetzen(s, 'farben')).toEqual({ ...s, farben: spiel.farben, kandidatenfarben: {} });
  });
  it('ändert nichts, wenn es nichts zu löschen gibt', () => {
    for (const was of ['kandidaten', 'kandidaten-und-ziffern', 'farben'] as const) expect(zuruecksetzen(spiel, was)).toBe(spiel);
  });
});

describe('Ausschlüsse der Hilfe', () => {
  const mit: Spiel = { ...spiel, ausgeschlossen: spiel.ausgeschlossen.with(1, (1 << 5) | (1 << 6)) };

  it('entfallen, wenn der Kandidat neu notiert wird', () => {
    for (const modus of ['kandidat', 'mittig'] as const) {
      const s = ein(mit, 1, modus, 5);
      expect(notiert(s.ausgeschlossen, 1)).toEqual([6]);
      expect(notiert(ein(s, 1, modus, 5).ausgeschlossen, 1)).toEqual([6]); // Entfernen schließt nichts aus
    }
  });
  it('entfallen beim Ermitteln und beim Löschen der Kandidaten, nicht bei den Farben', () => {
    expect(ermitteln(mit).ausgeschlossen).toEqual(spiel.ausgeschlossen);
    expect(zuruecksetzen(mit, 'kandidaten')).toEqual(spiel);
    expect(zuruecksetzen(mit, 'kandidaten-und-ziffern')).toEqual(spiel);
    expect(zuruecksetzen(mit, 'farben')).toBe(mit);
  });
});
