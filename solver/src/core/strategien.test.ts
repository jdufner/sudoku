import { describe, expect, it } from 'vitest';
import { loese, loesungen } from './backtracking';
import { GRADE, raetselAus, type Monatsdatei } from './raetsel';
import { ermitteln, neuesSpiel, type Spiel } from './spiel';
import { parse, ZELLEN, zellname } from './spielfeld';
import { anwenden, naechsterSchritt, type Schritt } from './strategien';

interface Testfall {
  ausgangsstand: { ziffern: string; kandidaten?: Record<string, number[]> };
  schritt: Schritt;
}

// Gemeinsame Testfälle von solver und generator (REQ-0016).
const TESTFAELLE = import.meta.glob<Testfall>('../../../testdaten/strategien/*.json', { eager: true, import: 'default' });
const MONATE = import.meta.glob<Monatsdatei>('../../public/raetsel/*.json', { eager: true, import: 'default' });

const mitKandidaten = (ziffern: string) => ermitteln(neuesSpiel(parse(ziffern)));

function spielAus({ ziffern, kandidaten }: Testfall['ausgangsstand']): Spiel {
  const spiel = mitKandidaten(ziffern);
  if (!kandidaten) return spiel;
  return { ...spiel, kandidaten: spiel.werte.map((_, i) => (kandidaten[zellname(i)] ?? []).reduce((m, d) => m | (1 << d), 0)) };
}

/** Schritte, die der Lösung widersprechen. */
function falsch({ gesetzt, entfernt }: Schritt, loesung: number[]) {
  const ziffer = (zelle: string) => loesung.find((_, i) => zellname(i) === zelle);
  return [...gesetzt.filter(w => ziffer(w.zelle) !== w.ziffer), ...entfernt.filter(w => ziffer(w.zelle) === w.ziffer)];
}

describe('gemeinsame Testfälle', () => {
  it('sind vorhanden', () => expect(Object.keys(TESTFAELLE).length).toBeGreaterThan(0));

  it.each(Object.entries(TESTFAELLE).map(([pfad, t]) => [pfad.split('/').at(-1)!, t] as const))('%s', (_, { ausgangsstand, schritt }) => {
    const alle = loesungen(parse(ausgangsstand.ziffern), 2)!;
    expect(alle).toHaveLength(1);
    expect(falsch(schritt, alle[0])).toEqual([]);
    expect(naechsterSchritt(spielAus(ausgangsstand))).toEqual(schritt);
  });
});

describe('naechsterSchritt', () => {
  it('liefert null, wenn keine Strategie greift', () => {
    expect(naechsterSchritt(mitKandidaten('.'.repeat(ZELLEN)))).toBeNull();
  });

  it('ändert den Stand nicht', () => {
    const spiel = mitKandidaten('....2.....235..1.4......2.98.2....3.3..2.59...1.....5227.61...81.9..8.26...4.2...');
    const vorher = structuredClone(spiel);
    naechsterSchritt(spiel);
    expect(spiel).toEqual(vorher);
  });
});

describe('anwenden', () => {
  it('setzt die Ziffer und entfernt sie bei den Nachbarn', () => {
    const spiel = mitKandidaten('..59.......1.5.2.9.6...1.......15..31.3..9..7526873.41.5..628...1.5.....7........');
    const neu = anwenden(spiel, naechsterSchritt(spiel)!); // I7 = 4
    expect(neu.werte[62]).toBe(4);
    expect(neu.kandidaten[62]).toBe(0);
    expect(spiel.kandidaten[71] & (1 << 4)).not.toBe(0); // I8
    expect(neu.kandidaten[71] & (1 << 4)).toBe(0);
  });

  it('entfernt Kandidaten', () => {
    const spiel = mitKandidaten('9625374817149682353584217691738.69.2..62.317882.71.3.6681372594..718.62323.6..817');
    const neu = anwenden(spiel, naechsterSchritt(spiel)!); // E5 ohne 4
    expect(neu.kandidaten).toEqual(spiel.kandidaten.with(40, spiel.kandidaten[40] & ~(1 << 4)));
  });
});

describe('Ablauf über ganze Rätsel', () => {
  const raetsel = Object.values(MONATE).flatMap(monat =>
    Object.keys(monat).flatMap(tag => GRADE.flatMap(grad => raetselAus(monat, tag, grad) ?? [])));

  it('führt nie von der Lösung weg und jeder Schritt bewirkt etwas', () => {
    expect(raetsel.length).toBeGreaterThan(0);
    for (const { vorgaben } of raetsel) {
      const loesung = loese(vorgaben)!;
      let spiel = ermitteln(neuesSpiel(vorgaben));
      for (let schritt; (schritt = naechsterSchritt(spiel)); ) {
        expect(falsch(schritt, loesung)).toEqual([]);
        const neu = anwenden(spiel, schritt);
        expect(neu).not.toBe(spiel);
        spiel = neu;
      }
    }
  });
});
