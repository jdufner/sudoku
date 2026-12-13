import { describe, expect, it } from 'vitest';
import { format, gesperrt, HAEUSER, kandidaten, konflikte, NACHBARN, parse, vollstaendig, zellname } from './spielfeld';

const BEISPIEL = '3..967..1.4.3.2.8..2.....7..7.....9....873...5...1...3..47.51..9.5...2.78..621..4';
const idx = (name: string) => 'ABCDEFGHI'.indexOf(name[0]) + (Number(name[1]) - 1) * 9;

describe('Kurzschreibweise', () => {
  it('liest "." und "0" als leere Zelle', () => {
    expect(parse(BEISPIEL)).toEqual(parse(BEISPIEL.replaceAll('.', '0')));
    expect(parse(BEISPIEL)[0]).toBe(3);
    expect(parse(BEISPIEL)[1]).toBe(0);
  });
  it('schreibt leere Zellen als "."', () => {
    expect(format(parse(BEISPIEL.replaceAll('.', '0')))).toBe(BEISPIEL);
  });
  it('lehnt falsche Länge und fremde Zeichen ab', () => {
    expect(() => parse(BEISPIEL.slice(1))).toThrow();
    expect(() => parse('x' + BEISPIEL.slice(1))).toThrow();
  });
});

describe('Spielfeld', () => {
  it('bezeichnet Zellen wie im Wiki', () => {
    expect(zellname(0)).toBe('A1');
    expect(zellname(idx('C7'))).toBe('C7');
    expect(zellname(80)).toBe('I9');
  });
  it('hat 27 Häuser mit je 9 Zellen und je Zelle 20 Nachbarn', () => {
    expect(HAEUSER).toHaveLength(27);
    expect(HAEUSER.every(h => h.length === 9)).toBe(true);
    expect(NACHBARN.every(n => n.length === 20)).toBe(true);
  });
});

describe('Regeln', () => {
  it('findet keine Konflikte im Beispiel', () => {
    expect(konflikte(parse(BEISPIEL)).size).toBe(0);
  });
  it('meldet beide Zellen einer doppelten Ziffer im selben Haus', () => {
    const feld = parse(BEISPIEL);
    feld[idx('B1')] = 3; // A1 ist 3
    expect([...konflikte(feld)].map(zellname).sort()).toEqual(['A1', 'B1']);
  });
  it('ermittelt die Kandidaten einer leeren Zelle', () => {
    // B1: Zeile 1 hat 3,9,6,7,1; Spalte B hat 4,2,7; Block A1:C3 hat 3,4,2
    expect(kandidaten(parse(BEISPIEL), idx('B1'))).toEqual([5, 8]);
    expect(kandidaten(parse(BEISPIEL), idx('A1'))).toEqual([]);
  });
  it('sperrt nur leere Zellen, in denen die Ziffer nicht mehr stehen kann', () => {
    const feld = parse(BEISPIEL);
    expect(gesperrt(feld, idx('B1'), 3)).toBe(true); // 3 in A1
    expect(gesperrt(feld, idx('B1'), 5)).toBe(false);
    expect(gesperrt(feld, idx('A1'), 5)).toBe(false); // Zelle mit Ziffer
  });
});

describe('Vollständige Ziffern', () => {
  const LOESUNG = '358967421741352689629184375173546892492873516586219743264795138915438267837621954';
  it('erkennt eine Ziffer, die 9-mal ohne Konflikt steht', () => {
    expect(vollstaendig(parse(LOESUNG), 3)).toBe(true);
  });
  it('ist nicht erfüllt, solange eine Zelle fehlt', () => {
    const feld = parse(LOESUNG);
    feld[idx('A1')] = 0; // A1 ist 3
    expect(vollstaendig(feld, 3)).toBe(false);
    expect(vollstaendig(feld, 5)).toBe(true);
  });
  it('ist nicht erfüllt, wenn die 9 Ziffern in Konflikt stehen', () => {
    const feld = parse(LOESUNG);
    feld[idx('A1')] = 0;
    feld[idx('B1')] = 3; // 9-mal die 3, aber zweimal in Spalte B
    expect(vollstaendig(feld, 3)).toBe(false);
  });
  it('ist nicht erfüllt, wenn die Ziffer mehr als 9-mal steht', () => {
    const feld = parse(LOESUNG);
    feld[idx('B1')] = 3;
    expect(vollstaendig(feld, 3)).toBe(false);
  });
});
