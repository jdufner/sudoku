import { describe, expect, it } from 'vitest';
import { eingeben, neuesSpiel } from '../core/spiel';
import { parse } from '../core/spielfeld';
import {
  aktiveEingabe, bewegen, druecken, eingabeziele, fuerDarstellung, hervorgehobeneZiffer, hinweis, markieren,
  mitModus, modiFuer, nachZug, neueEingabe, verworfen, zifferGesperrt, type Eingabezustand,
} from './eingabe';

const mit = (teil: Partial<Eingabezustand>): Eingabezustand => ({ ...neueEingabe(), ...teil });
const leer = neuesSpiel(parse('.'.repeat(81)));
const ALLE_EINSEN = parse('1........' + '...1.....' + '......1..' + '.1.......' + '....1....' + '.......1.' + '..1......' + '.....1...' + '........1');

describe('Markierung', () => {
  it('fügt als ausgewählte hinzu und behält die letzte Zelle', () => {
    expect(markieren(mit({ markiert: [1, 2] }), 1, true).markiert).toEqual([2, 1]);
    expect(markieren(mit({ markiert: [1, 2] }), 1, false).markiert).toEqual([2]);
    expect(markieren(mit({ markiert: [2] }), 2, false).markiert).toEqual([2]);
  });
  it('geht nicht über den Rand', () => {
    expect(bewegen(mit({ markiert: [8] }), 1, 0, false).markiert).toEqual([8]);
    expect(bewegen(mit({ markiert: [8] }), 0, 1, false).markiert).toEqual([17]);
    expect(bewegen(mit({ markiert: [8] }), -1, 0, true).markiert).toEqual([8, 7]);
  });
});

describe('Ziffernblock', () => {
  it('liefert bei „Zelle → Ziffer“ sofort eine Eingabe und keine Wahl', () => {
    expect(druecken(mit({}), 5, 'zelle')).toEqual({ zustand: mit({}), eingabe: { modus: 'ziffer', wert: 5 } });
  });
  it('schaltet bei „Ziffer → Zelle“ die Wahl ein und aus', () => {
    const { zustand, eingabe } = druecken(mit({}), 5, 'ziffer');
    expect(eingabe).toBeNull();
    expect(aktiveEingabe(zustand)).toEqual({ modus: 'ziffer', wert: 5 });
    expect(druecken(zustand, 5, 'ziffer').zustand.wahl).toBeNull();
  });
  it('braucht für Kandidatenfarben Kandidat und Farbe, auch wenn beide gleich sind', () => {
    const erst = druecken(mit({ modus: 'kandidatenfarbe' }), 3, 'zelle');
    expect(erst).toEqual({ zustand: mit({ modus: 'kandidatenfarbe', farbKandidat: 3 }), eingabe: null });
    expect(druecken(erst.zustand, 3, 'zelle')).toEqual({
      zustand: mit({ modus: 'kandidatenfarbe' }), eingabe: { modus: 'kandidatenfarbe', wert: 3, farbe: 3 },
    });
    expect(aktiveEingabe(druecken(erst.zustand, 3, 'ziffer').zustand)).toEqual({ modus: 'kandidatenfarbe', wert: 3, farbe: 3 });
  });
  it('sperrt vollständige Ziffern nur, wo Ziffern oder Kandidaten gesetzt werden', () => {
    const gesperrt = (['ziffer', 'kandidat', 'mittig', 'farbe', 'kandidatenfarbe'] as const).map(m => zifferGesperrt(ALLE_EINSEN, 1, m));
    expect(gesperrt).toEqual([true, true, true, false, false]);
  });
  it('verwirft die Wahl, sobald die Ziffer vollständig ist', () => {
    expect(nachZug(mit({ wahl: 1 }), ALLE_EINSEN).wahl).toBeNull();
    expect(nachZug(mit({ wahl: 2 }), ALLE_EINSEN).wahl).toBe(2);
    expect(nachZug(mit({ wahl: 1, modus: 'farbe' }), ALLE_EINSEN).wahl).toBe(1);
  });
});

describe('Modus', () => {
  it('gibt es „Mittig“ nur in der Darstellung mit Gruppen', () => {
    expect(Object.keys(modiFuer('raster'))).toEqual(['ziffer', 'kandidat', 'farbe', 'kandidatenfarbe']);
    expect(Object.keys(modiFuer('gruppen'))).toEqual(['ziffer', 'mittig', 'kandidat', 'farbe', 'kandidatenfarbe']);
    expect(mitModus(mit({}), 'mittig', 'raster').modus).toBe('ziffer');
    expect(fuerDarstellung(mit({ modus: 'mittig' }), 'raster').modus).toBe('kandidat');
  });
  it('verwirft beim Wechsel Wahl und Kandidat', () => {
    expect(mitModus(mit({ modus: 'kandidatenfarbe', farbKandidat: 3, wahl: 4 }), 'farbe', 'raster')).toEqual(mit({ modus: 'farbe' }));
    expect(verworfen(mit({ markiert: [1, 2, 3], farbKandidat: 3, wahl: 4 }))).toEqual(mit({ markiert: [3] }));
  });
});

describe('Anzeige', () => {
  const spiel = eingeben(leer, [0], { modus: 'mittig', wert: 5 });

  it('färbt im Raster keine ausgeblendeten mittigen Kandidaten', () => {
    const e = { modus: 'kandidatenfarbe', wert: 5, farbe: 1 } as const;
    expect(eingabeziele(spiel, [0, 1], e, 'raster')).toEqual([]);
    expect(eingabeziele(spiel, [0, 1], e, 'gruppen')).toEqual([0]);
  });
  it('hebt die Wahl hervor, sonst die Ziffer der ausgewählten Zelle, aber keine Farbe', () => {
    expect(hervorgehobeneZiffer(mit({ wahl: 7 }), ALLE_EINSEN)).toBe(7);
    expect(hervorgehobeneZiffer(mit({}), ALLE_EINSEN)).toBe(1);
    expect(hervorgehobeneZiffer(mit({ modus: 'farbe', wahl: 7 }), ALLE_EINSEN)).toBe(1);
    expect(hervorgehobeneZiffer(mit({}), ALLE_EINSEN, null)).toBe(0);
    expect(hervorgehobeneZiffer(mit({ wahl: 7 }), ALLE_EINSEN, null)).toBe(7);
  });
  it('erklärt den nächsten Schritt', () => {
    expect(hinweis(mit({ markiert: [1, 2] }), spiel, 'zelle', 'raster')).toBe('2 Zellen markiert, dann Ziffer wählen.');
    expect(hinweis(mit({ modus: 'farbe', wahl: 1 }), spiel, 'ziffer', 'raster')).toBe('Gelb ist aktiv: Zellen antippen oder überstreichen.');
    const z = mit({ modus: 'kandidatenfarbe', farbKandidat: 5 });
    expect(hinweis(z, spiel, 'zelle', 'gruppen')).toBe('Farbe für Kandidat 5 wählen.');
    expect(hinweis(z, spiel, 'zelle', 'raster')).toBe('Kandidat 5 kommt in der Markierung nicht vor.');
  });
});
