import { HAEUSER } from '../spielfeld';
import { anzahl, entfernen, ZIFFERN, type Strategie } from './gemeinsam';

/** Stellen einer Linie in einem Block: zwei Basiszellen und die freie Zelle dazwischen oder daneben. */
const BASIS = [[0, 1, 2], [0, 2, 1], [1, 2, 0]];

/**
 * Exocet: Zwei Basiszellen einer Linie in einem Block haben zusammen drei oder vier Kandidaten. In den anderen beiden Blöcken des
 * Bands liegt je eine Zielzelle, beide in verschiedenen Linien neben der Basislinie. Drei Querlinien laufen durch die Zielzellen und
 * die freie Zelle neben der Basis. Im Band haben die Basisziffern dort nur in den Zielzellen Platz, außerhalb jede höchstens zweimal.
 * Jede der beiden Ziffern der Basis steht aber in allen drei Querlinien, also auch in einer Zielzelle; alles andere entfällt dort.
 * Es gilt das erste Muster, das etwas entfernt: nach Basislinie, Basiszellen, dann Zielzellen (OPL-0079).
 */
export const exocet: Strategie = ({ werte, kandidaten }) => {
  // Ob in der Zelle eine Ziffer der Maske steht oder stehen kann.
  const hat = (i: number, m: number) => ((kandidaten[i] | (1 << werte[i])) & m) !== 0;
  for (let linie = 0; linie < 18; linie++) {
    // Zellen nach Linie und Querlinie; die Linien sind erst Zeilen, dann Spalten.
    const richtung = linie < 9 ? 0 : 9;
    const zelle = (l: number, quer: number) => HAEUSER[richtung + l][quer];
    const r = linie % 9;
    const band = Math.floor(r / 3);
    const neben = [0, 1, 2].map(k => band * 3 + k).filter(l => l !== r);
    for (const b of [0, 1, 2]) {
      const [quer1, quer2] = [0, 1, 2].filter(x => x !== b).map(x => [0, 1, 2].map(k => x * 3 + k));
      for (const [p, q, frei] of BASIS.map(stellen => stellen.map(k => b * 3 + k))) {
        const basis = [zelle(r, p), zelle(r, q)];
        const m = kandidaten[basis[0]] | kandidaten[basis[1]];
        if (basis.some(i => werte[i]) || anzahl(m) < 3 || anzahl(m) > 4) continue;
        for (const [l1, l2] of [neben, [...neben].reverse()]) {
          for (const q1 of quer1) {
            for (const q2 of quer2) {
              const ziele = [zelle(l1, q1), zelle(l2, q2)];
              if (ziele.some(i => werte[i]) || hat(zelle(l2, q1), m) || hat(zelle(l1, q2), m)) continue;
              // Außerhalb des Bands je Querlinie die Linien, in denen die Ziffer steht oder stehen kann.
              const dreimal = (d: number) => {
                const [x, y, z] = [frei, q1, q2].map(k => [...Array(9).keys()].filter(l => Math.floor(l / 3) !== band && hat(zelle(l, k), 1 << d)));
                return x.some(a => y.some(c => a !== c && z.some(e => e !== a && e !== c)));
              };
              if (ZIFFERN.some(d => m & (1 << d) && dreimal(d))) continue;
              const schritt = entfernen({
                strategie: 29, haeuser: [frei, q1, q2].map(k => HAEUSER[9 - richtung + k]), zellen: [...basis, ...ziele],
                ziffern: ZIFFERN.filter(d => m & (1 << d)),
              }, ziele, kandidaten, ~m);
              if (schritt) return schritt;
            }
          }
        }
      }
    }
  }
  return null;
};
