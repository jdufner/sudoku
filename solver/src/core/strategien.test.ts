import { describe, expect, it } from 'vitest';
import { loesungen } from './backtracking';
import { ermitteln, neuesSpiel, type Spiel } from './spiel';
import { parse, ZELLEN, zellname } from './spielfeld';
import { naechsterSchritt, type Schritt } from './strategien';

interface Testfall {
  ausgangsstand: { ziffern: string; kandidaten?: Record<string, number[]> };
  schritt: Schritt;
}

// Gemeinsame Testfälle von solver und generator (REQ-0016).
const TESTFAELLE = import.meta.glob<Testfall>('../../../testdaten/strategien/*.json', { eager: true, import: 'default' });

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
