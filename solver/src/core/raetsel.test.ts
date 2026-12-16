import { describe, expect, it } from 'vitest';
import { importiere, tage, type Monatsdatei } from './raetsel';
import { parse } from './spielfeld';

const RAETSEL = '3..967..1.4.3.2.8..2.....7..7.....9....873...5...1...3..47.51..9.5...2.78..621..4';
const fehler = (text: string) => (importiere(text) as { fehler: string }).fehler;

describe('tage', () => {
  it('liefert nur die Tage, aufsteigend, ohne die Angaben zur Erzeugung', () => {
    const datei = { erzeugung: { startwert: '1', muster: 'symmetrisch' }, '2027-01-02': {}, '2027-01-01': {} } as unknown as Monatsdatei;
    expect(tage(datei)).toEqual(['2027-01-01', '2027-01-02']);
  });
});

describe('Import', () => {
  it('nimmt ein eindeutiges Rätsel an, auch mit 0 und Zeilenumbrüchen', () => {
    const erwartet = { herkunft: 'import', vorgaben: parse(RAETSEL) };
    expect(importiere(RAETSEL)).toEqual(erwartet);
    expect(importiere(` ${RAETSEL.replaceAll('.', '0').replace(/(.{9})/g, '$1\n')}`)).toEqual(erwartet);
  });
  it('weist falsches Format ab', () => {
    expect(fehler('')).toContain('81 Zeichen');
    expect(fehler(RAETSEL + '1')).toContain('81 Zeichen');
    expect(fehler('x' + RAETSEL.slice(1))).toContain('81 Zeichen');
  });
  it('weist Regelkonflikte ab und nennt die Zellen', () => {
    expect(fehler('33' + RAETSEL.slice(2))).toContain('A1, B1');
  });
  it('weist unlösbare und mehrdeutige Rätsel ab', () => {
    expect(fehler('.12345678' + '9' + '.'.repeat(71))).toBe('Das Rätsel ist nicht lösbar.');
    expect(fehler('.'.repeat(81))).toBe('Das Rätsel hat mehrere Lösungen.');
  });
  it('bricht eine zu lange Suche ab', () => {
    expect(fehler('.....5.8....6.1.43..........1.5........1.6...3.......553.....61........4.........')).toContain('zu aufwendig');
  });
  it('nimmt auch ein eindeutiges Rätsel mit sehr langer Suche an', () => {
    expect(importiere('48.3............71.2.......7.5....6....2..8.............1.76...3.....4......5....')).toHaveProperty('vorgaben');
  });
});
