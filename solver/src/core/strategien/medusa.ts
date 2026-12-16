import { notiert, type Notizen } from '../spiel';
import { HAEUSER, NACHBARN, zellname } from '../spielfeld';
import { ALLE_ZELLEN, anzahl, entferneWerte, mitKandidat, type Schritt, type Strategie } from './gemeinsam';

const schluessel = (i: number, d: number) => i * 10 + d;

/** Färbt das Netz ab einem Kandidaten über starke Verbindungen: die beiden Kandidaten einer Zelle mit zwei, die beiden Plätze einer Ziffer in einem Haus. */
function faerbe(kandidaten: Notizen, i: number, d: number): Map<number, 0 | 1> {
  const farbe = new Map<number, 0 | 1>([[schluessel(i, d), 0]]);
  for (const [k, f] of farbe) { // Die Map wächst beim Durchlaufen.
    const [z, e] = [Math.floor(k / 10), k % 10];
    const nachbarn: [number, number][] = anzahl(kandidaten[z]) === 2 ? [[z, notiert(kandidaten, z).find(x => x !== e)!]] : [];
    for (const haus of HAEUSER.filter(h => h.includes(z))) {
      const plaetze = mitKandidat(haus, kandidaten, 1 << e);
      if (plaetze.length === 2) nachbarn.push([plaetze.find(x => x !== z)!, e]);
    }
    for (const [y, g] of nachbarn) if (!farbe.has(schluessel(y, g))) farbe.set(schluessel(y, g), (1 - f) as 0 | 1);
  }
  return farbe;
}

/**
 * 3D Medusa: Wie Simple Colouring, aber über Kandidaten verschiedener Ziffern. Eine Farbe ist ganz richtig, die andere ganz falsch.
 * Netze nach ihrem ersten Kandidaten (Zelle zeilenweise, dann Ziffer), je Netz die Regeln 1–6 der Reihe nach.
 */
export const medusa: Strategie = ({ kandidaten }) => {
  const gefaerbt = new Set<number>();
  for (const i of ALLE_ZELLEN) {
    for (const d of notiert(kandidaten, i)) {
      if (gefaerbt.has(schluessel(i, d))) continue;
      const farbe = faerbe(kandidaten, i, d);
      farbe.forEach((_, k) => gefaerbt.add(k));
      const schritt = pruefe(kandidaten, farbe);
      if (schritt) return schritt;
    }
  }
  return null;
};

function pruefe(kandidaten: Notizen, farbe: Map<number, 0 | 1>): Schritt | null {
  const von = (i: number, d: number) => farbe.get(schluessel(i, d));
  const alle = ALLE_ZELLEN.flatMap(i => notiert(kandidaten, i).map((d): [number, number] => [i, d]));
  const ungefaerbt = alle.filter(([i, d]) => von(i, d) === undefined);
  const werte = (f: 0 | 1) => alle.filter(([i, d]) => von(i, d) === f);
  const ziffern = [...new Set([...farbe.keys()].map(k => k % 10))].sort();
  const kandidatenfarben = ([0, 1] as const).map(f => werte(f).map(([i, ziffer]) => ({ zelle: zellname(i), ziffer })));
  const muster = (regel: number, zellen: number[] = [], haeuser: number[][] = []) => ({ strategie: 19, regel, haeuser, zellen, ziffern, kandidatenfarben });
  const sehen = (i: number, d: number, f: 0 | 1) => NACHBARN[i].some(j => von(j, d) === f);
  // Regel 1: eine Farbe zweimal in einer Zelle.
  for (const i of ALLE_ZELLEN) {
    for (const f of [0, 1] as const) {
      if (notiert(kandidaten, i).filter(d => von(i, d) === f).length > 1) return entferneWerte(muster(1, [i]), werte(f), kandidaten);
    }
  }
  // Regel 2: eine Ziffer zweimal in derselben Farbe in einem Haus.
  for (const haus of HAEUSER) {
    for (let d = 1; d <= 9; d++) {
      for (const f of [0, 1] as const) {
        if (haus.filter(i => von(i, d) === f).length > 1) return entferneWerte(muster(2, [], [haus]), werte(f), kandidaten);
      }
    }
  }
  // Regel 3: beide Farben in einer Zelle; die übrigen Kandidaten dort entfallen.
  const beide = ALLE_ZELLEN.filter(i => [0, 1].every(f => notiert(kandidaten, i).some(d => von(i, d) === f)));
  const regel3 = ungefaerbt.filter(([i]) => beide.includes(i));
  if (regel3.length) return entferneWerte(muster(3, [...new Set(regel3.map(([i]) => i))]), regel3, kandidaten);
  // Regel 4: ein Kandidat sieht seine Ziffer in beiden Farben.
  const regel4 = ungefaerbt.filter(([i, d]) => sehen(i, d, 0) && sehen(i, d, 1));
  if (regel4.length) return entferneWerte(muster(4), regel4, kandidaten);
  // Regel 5: ein Kandidat sieht seine Ziffer in einer Farbe, und seine Zelle hat einen Kandidaten der anderen.
  const regel5 = ungefaerbt.filter(([i, d]) => ([0, 1] as const).some(f => sehen(i, d, f) && notiert(kandidaten, i).some(e => von(i, e) === 1 - f)));
  if (regel5.length) return entferneWerte(muster(5), regel5, kandidaten);
  // Regel 6: In einer ungefärbten Zelle sieht jeder Kandidat seine Ziffer in derselben Farbe; diese Farbe ist falsch.
  for (const i of ALLE_ZELLEN.filter(z => kandidaten[z] && notiert(kandidaten, z).every(d => von(z, d) === undefined))) {
    for (const f of [0, 1] as const) {
      if (notiert(kandidaten, i).every(d => sehen(i, d, f))) return entferneWerte(muster(6, [i]), werte(f), kandidaten);
    }
  }
  return null;
}
