import { describe, expect, it } from 'vitest';
import { eingeben, neuesSpiel, type Modus, type Spiel } from './spiel';
import { laden, speichern } from './spielstand';
import { parse } from './spielfeld';

const LOESUNG = '358967421741352689629184375173546892492873516586219743264795138915438267837621954';
const vorgaben = parse('.' + LOESUNG.slice(1, 80) + '.');
const datum = new Date('2026-12-13T10:00:00Z');
const json = (s = neuesSpiel(vorgaben)) => speichern(s, '2026-12-01', 'leicht', datum);

const ein = (s: Spiel, i: number, modus: Exclude<Modus, 'kandidatenfarbe'>, wert: number) => eingeben(s, [i], { modus, wert });

describe('Spielstand', () => {
  it('stellt Ziffern, beide Kandidatengruppen und Farben wieder her', () => {
    let s = ein(neuesSpiel(vorgaben), 0, 'ziffer', 3);
    s = ein(ein(s, 80, 'kandidat', 9), 80, 'mittig', 4);
    s = ein(ein(s, 0, 'farbe', 9), 0, 'farbe', 1);
    s = eingeben(s, [80], { modus: 'kandidatenfarbe', wert: 4, farbe: 7 });
    expect(laden(json(s), vorgaben)).toEqual(s);
  });
  it('hält Herkunft, Datum und Status fest', () => {
    const s = ein(neuesSpiel(vorgaben), 0, 'ziffer', 3);
    expect(JSON.parse(json(s))).toMatchObject({
      herkunft: 'tagesraetsel', tag: '2026-12-01', grad: 'leicht', status: 'begonnen', datum: '2026-12-13T10:00:00.000Z',
    });
    expect(JSON.parse(json(ein(s, 80, 'ziffer', 4))).status).toBe('geloest');
    expect(JSON.parse(json(ein(s, 80, 'ziffer', 5))).status).toBe('begonnen');
  });
  it('liest Stände ohne Farben', () => {
    const { farben: _, kandidatenfarben: __, ...alt } = JSON.parse(json());
    expect(laden(JSON.stringify(alt), vorgaben)).toEqual(neuesSpiel(vorgaben));
  });
  it('verwirft Unlesbares und Stände anderer Rätsel', () => {
    expect(laden('kaputt', vorgaben)).toBeNull();
    expect(laden('null', vorgaben)).toBeNull();
    expect(laden(json(), parse('.'.repeat(81)))).toBeNull();
    expect(laden(JSON.stringify({ ...JSON.parse(json()), kandidaten: [1] }), vorgaben)).toBeNull();
    expect(laden(JSON.stringify({ ...JSON.parse(json()), farben: Array(81).fill([1, 2, 3]) }), vorgaben)).toBeNull();
    expect(laden(JSON.stringify({ ...JSON.parse(json()), ziffern: '.'.repeat(81) }), vorgaben)).toBeNull();
  });
});
