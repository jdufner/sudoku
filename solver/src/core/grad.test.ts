import { describe, expect, it } from 'vitest';
import { bewerte } from './grad';
import type { Grad, Monatsdatei } from './raetsel';
import { parse } from './spielfeld';
import { STRATEGIENAMEN } from './strategien';

const [FEBRUAR] = Object.values(import.meta.glob<Monatsdatei>('../../public/raetsel/2027-02.json', { eager: true, import: 'default' }));

describe('bewerte', () => {
  it.each([
    ['leicht', '3..967..1.4.3.2.8..2.....7..7.....9....873...5...1...3..47.51..9.5...2.78..621..4'],
    ['mittel', '926851347..72436.9.43679.25439586271765412938281937564.7239.4.63981647526.472..93'], // BUG+1
    [null, '8..........36......7..9.2...5...7.......457.....1...3...1....68..85...1..9....4..'],
  ])('%s', (grad, raetsel) => {
    expect(bewerte(parse(raetsel)).grad).toBe(grad);
  });
  it('zählt die Schritte je Strategie wie der generator', () => {
    for (const tag of ['2027-02-01', '2027-02-02', '2027-02-03']) {
      for (const [grad, eintrag] of Object.entries(FEBRUAR[tag]) as [Grad, { raetsel: string; strategien: Record<string, number> }][]) {
        const { grad: ermittelt, anwendungen } = bewerte(parse(eintrag.raetsel));
        expect(ermittelt).toBe(grad);
        expect(anwendungen.map(([nummer, anzahl]) => [STRATEGIENAMEN[nummer], anzahl]), `${tag} ${grad}`).toEqual(Object.entries(eintrag.strategien));
      }
    }
  });
  it('nennt bei unbekanntem Grad die Schritte bis dahin', () => {
    expect(bewerte(parse('1....7.9..3..2...8..96..5....53..9...1..8...26....4...3......1..4......7..7...3..'))).toEqual({ grad: null, anwendungen: [[1, 1], [31, 1]] });
  });
});
