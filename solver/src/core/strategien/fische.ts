import { entfernen, mitKandidat, ZEILEN_UND_SPALTEN, ZIFFERN, type Strategie } from './gemeinsam';

const ZEILEN = ZEILEN_UND_SPALTEN.slice(0, 9);
const SPALTEN = ZEILEN_UND_SPALTEN.slice(9);

/** Alle Auswahlen von n Elementen in ihrer Reihenfolge. */
const auswahlen = <T>(alle: T[], n: number): T[][] =>
  n === 0 ? [[]] : alle.flatMap((x, k) => auswahlen(alle.slice(k + 1), n - 1).map(rest => [x, ...rest]));

/**
 * X-Wing, Swordfish und Jellyfish: Eine Ziffer steht in n Zeilen nur in n Spalten, also in diesen Spalten
 * nur in den n Zeilen; ebenso mit vertauschten Zeilen und Spalten.
 */
export const fisch = (strategie: number, n: number): Strategie => ({ kandidaten }) => {
  for (const ziffer of ZIFFERN) {
    const m = 1 << ziffer;
    for (const [linien, quer] of [[ZEILEN, SPALTEN], [SPALTEN, ZEILEN]]) {
      const moeglich = linien.filter(l => {
        const plaetze = mitKandidat(l, kandidaten, m).length;
        return plaetze >= 2 && plaetze <= n;
      });
      for (const basis of auswahlen(moeglich, n)) {
        const zellen = basis.flatMap(l => mitKandidat(l, kandidaten, m)).sort((a, b) => a - b);
        const decke = quer.filter(q => q.some(i => zellen.includes(i)));
        if (decke.length !== n) continue;
        const rest = decke.flat().filter(i => !zellen.includes(i));
        const schritt = entfernen({ strategie, haeuser: [...basis, ...decke], zellen, ziffern: [ziffer] }, rest, kandidaten, m);
        if (schritt) return schritt;
      }
    }
  }
  return null;
};
