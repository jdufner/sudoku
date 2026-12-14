import { describe, expect, it } from 'vitest';
import { loese, loesungen } from './backtracking';
import { konflikte, parse } from './spielfeld';
import { raetselAus, type Monatsdatei } from './raetsel';
import beispiel from '../../public/raetsel/2026-12.json';

describe('Backtracking', () => {
  it('löst das Beispielrätsel', () => {
    const r = raetselAus(beispiel as Monatsdatei, '2026-12-01', 'leicht')!;
    expect(loesungen(r.vorgaben, 2)).toEqual([parse('358967421741352689629184375173546892492873516586219743264795138915438267837621954')]);
  });
  it('liefert eine vollständige, konfliktfreie Lösung, die die Vorgaben enthält', () => {
    const r = raetselAus(beispiel as Monatsdatei, '2026-12-01', 'leicht')!;
    const l = loese(r.vorgaben)!;
    expect(l.every(d => d >= 1 && d <= 9)).toBe(true);
    expect(konflikte(l).size).toBe(0);
    expect(r.vorgaben.every((d, i) => d === 0 || d === l[i])).toBe(true);
  });
  it('löst ein leeres Spielfeld', () => {
    expect(konflikte(loese(parse('.'.repeat(81)))!).size).toBe(0);
  });
  it('findet bei mehrdeutigen Rätseln höchstens so viele Lösungen wie verlangt', () => {
    const [a, b, ...rest] = loesungen(parse('.'.repeat(81)), 2)!;
    expect(rest).toEqual([]);
    expect(a).not.toEqual(b);
  });
  it('gibt null zurück, wenn die erlaubten Schritte nicht reichen', () => {
    expect(loesungen(parse('.'.repeat(81)), 2, 10)).toBeNull();
  });
  it('gibt null bei einem Regelkonflikt zurück', () => {
    expect(loese(parse('11' + '.'.repeat(79)))).toBeNull();
  });
  it('gibt null zurück, wenn es keine Lösung gibt', () => {
    // A1 hat keinen Kandidaten mehr: 1–8 in Zeile 1, 9 in Spalte A.
    expect(loese(parse('.12345678' + '9' + '.'.repeat(71)))).toBeNull();
  });
});
