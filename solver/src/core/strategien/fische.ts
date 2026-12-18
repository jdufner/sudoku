import { BLOECKE, entfernen, mitKandidat, ZEILEN_UND_SPALTEN, ZIFFERN, type Strategie } from './gemeinsam';

const ZEILEN = ZEILEN_UND_SPALTEN.slice(0, 9);
const SPALTEN = ZEILEN_UND_SPALTEN.slice(9);

/** Alle Auswahlen von n Elementen in ihrer Reihenfolge. */
export const auswahlen = <T>(alle: T[], n: number): T[][] =>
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

/**
 * Finned X-Wing und Finned Swordfish: wie der Fisch mit n Linien, aber einige Plätze der Ziffer, die Flossen, liegen außerhalb der n kreuzenden Linien,
 * alle in einem Block. Steht die Ziffer in keiner Flosse, gilt der Fisch; sonst steht sie in diesem Block. In beiden Fällen entfällt
 * sie dort, wo sich der Block und die kreuzenden Linien schneiden. Ecken dürfen fehlen (Sashimi).
 */
export const flossenfisch = (strategie: number, n: number): Strategie => ({ kandidaten }) => {
  for (const ziffer of ZIFFERN) {
    const m = 1 << ziffer;
    for (const [linien, quer] of [[ZEILEN, SPALTEN], [SPALTEN, ZEILEN]]) {
      for (const basis of auswahlen(linien.filter(l => mitKandidat(l, kandidaten, m).length >= 2), n)) {
        const zellen = basis.flatMap(l => mitKandidat(l, kandidaten, m)).sort((a, b) => a - b);
        for (const decke of auswahlen(quer.filter(q => q.some(i => zellen.includes(i))), n)) {
          const flossen = zellen.filter(i => !decke.some(q => q.includes(i)));
          const block = flossen.length > 0 && BLOECKE.find(b => flossen.every(i => b.includes(i)));
          if (!block) continue;
          const rest = decke.flat().filter(i => block.includes(i) && !zellen.includes(i));
          const schritt = entfernen({ strategie, haeuser: [...basis, ...decke, block], zellen, flossen, ziffern: [ziffer] }, rest, kandidaten, m);
          if (schritt) return schritt;
        }
      }
    }
  }
  return null;
};
