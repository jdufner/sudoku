import { type Notizen } from '../spiel';
import { HAEUSER } from '../spielfeld';
import { ALLE_ZELLEN, anzahl, entferneWerte, sieht, ZIFFERN, type Strategie } from './gemeinsam';

/** Almost Locked Set: n Zellen eines Hauses mit zusammen n+1 Kandidaten; je Ziffer die Zellen, die alle Plätze der Ziffer darin sehen. */
interface Gruppe { zellen: number[]; m: number; sehen: boolean[][] }

/** Alle Gruppen bis 3 Zellen: erst einzelne Zellen mit zwei Kandidaten zeilenweise, dann je Haus Paare und Tripel. */
function gruppen(kandidaten: Notizen): Gruppe[] {
  const gesehen = new Set<string>();
  const alle: Gruppe[] = [];
  const neu = (zellen: number[]) => {
    const m = zellen.reduce((u, i) => u | kandidaten[i], 0);
    const schluessel = zellen.join();
    if (anzahl(m) !== zellen.length + 1 || gesehen.has(schluessel)) return;
    gesehen.add(schluessel);
    const sehen = ZIFFERN.map(d => {
      const plaetze = zellen.filter(i => kandidaten[i] & (1 << d));
      return ALLE_ZELLEN.map(j => plaetze.every(i => sieht(i, j)));
    });
    alle.push({ zellen, m, sehen: [[], ...sehen] });
  };
  for (const i of ALLE_ZELLEN) if (anzahl(kandidaten[i]) === 2) neu([i]);
  for (const n of [2, 3]) {
    for (const haus of HAEUSER) {
      const frei = haus.filter(i => kandidaten[i] && anzahl(kandidaten[i]) <= n + 1);
      const waehle = (ab: number, auswahl: number[]) => {
        if (auswahl.length === n) return neu([...auswahl].sort((a, b) => a - b));
        for (let k = ab; k < frei.length; k++) waehle(k + 1, [...auswahl, frei[k]]);
      };
      waehle(0, []);
    }
  }
  return alle;
}

/**
 * Aligned Pair Exclusion Typ 1: Zwei Zellen p und q eines Hauses. Eine Kombination x in p, y in q ist unmöglich, wenn x = y ist
 * oder wenn sie einer Gruppe beide Ziffern nähme: Die Gruppe enthält x und y, ihre Zellen mit x sehen p, die mit y sehen q.
 * Ein Kandidat, der mit keinem Kandidaten der anderen Zelle zusammenpasst, entfällt. Häuser und Paare der Reihe nach.
 */
export const alignedPairExclusion: Strategie = ({ kandidaten }) => {
  const alle = gruppen(kandidaten);
  const geprueft = new Set<string>();
  for (const haus of HAEUSER) {
    const frei = haus.filter(i => anzahl(kandidaten[i]) >= 2);
    for (const [a, p] of frei.entries()) {
      for (const q of frei.slice(a + 1)) {
        if (geprueft.has(`${p},${q}`)) continue;
        geprueft.add(`${p},${q}`);
        const relevant = alle.filter(g => !g.zellen.includes(p) && !g.zellen.includes(q));
        // Erste Gruppe, die x in p und y in q ausschließt; -1, wenn x = y; undefined, wenn die Kombination möglich ist.
        const grund = (x: number, y: number) => x === y ? -1
          : relevant.find(g => g.m & (1 << x) && g.m & (1 << y) && g.sehen[x][p] && g.sehen[y][q]);
        const werte: [number, number][] = [];
        const benutzt: Gruppe[] = [];
        const pruefe = (zelle: number, andere: number, umgekehrt: boolean) => {
          for (const x of ZIFFERN.filter(d => kandidaten[zelle] & (1 << d))) {
            const gruende = ZIFFERN.filter(d => kandidaten[andere] & (1 << d)).map(y => umgekehrt ? grund(y, x) : grund(x, y));
            if (gruende.some(g => g === undefined)) continue;
            werte.push([zelle, x]);
            for (const g of gruende) if (g !== -1 && !benutzt.includes(g!)) benutzt.push(g!);
          }
        };
        pruefe(p, q, false);
        pruefe(q, p, true);
        if (!werte.length) continue;
        const muster = {
          strategie: 26, haeuser: [haus], zellen: [p, q], gruppen: benutzt.map(g => g.zellen),
          ziffern: [...new Set(werte.map(([, d]) => d))].sort(),
        };
        return entferneWerte(muster, werte, kandidaten);
      }
    }
  }
  return null;
};
