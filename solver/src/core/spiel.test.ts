import { describe, expect, it } from 'vitest';
import { neuesSpiel, setzeZiffer } from './spiel';
import { parse } from './spielfeld';

describe('Spiel', () => {
  const spiel = neuesSpiel(parse('3' + '.'.repeat(80)));
  it('setzt und leert Ziffern in freien Zellen', () => {
    const s = setzeZiffer(spiel, 1, 5);
    expect(s.werte[1]).toBe(5);
    expect(setzeZiffer(s, 1, 0).werte[1]).toBe(0);
    expect(spiel.werte[1]).toBe(0);
  });
  it('lässt vorgegebene Zellen unverändert', () => {
    expect(setzeZiffer(spiel, 0, 5).werte[0]).toBe(3);
  });
});
