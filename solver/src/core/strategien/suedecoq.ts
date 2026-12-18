import { auswahlen } from './fische';
import { anzahl, BLOECKE, entferneWerte, ZEILEN_UND_SPALTEN, ZIFFERN, type Schritt, type Strategie } from './gemeinsam';

/**
 * Sue-De-Coq: zwei oder drei Zellen im Schnitt einer Linie mit einem Block, dazu je ein Almost Locked Set nur in der Linie und nur
 * im Block. Deren Ziffern kommen alle im Schnitt vor und sind verschieden, und insgesamt gibt es so viele Ziffern wie Zellen. Keine
 * Ziffer kann doppelt stehen, also steht jede genau einmal darin: Die der Linie entfallen im Rest der Linie, die des Blocks im Rest
 * des Blocks, die übrigen in beiden. Es gilt das Muster mit den wenigsten Zellen, dann das erste.
 */
export const sueDeCoq: Strategie = ({ kandidaten }) => {
  const maske = (zellen: number[]) => zellen.reduce((m, i) => m | kandidaten[i], 0);
  // Almost Locked Sets aus den Zellen, deren Ziffern alle in m liegen, nach Größe.
  const gruppen = (zellen: number[], m: number) => {
    const frei = zellen.filter(i => kandidaten[i] && !(kandidaten[i] & ~m));
    return frei.flatMap((_, k) => auswahlen(frei, k + 1)).filter(g => anzahl(maske(g)) === g.length + 1);
  };
  let beste: Schritt | null = null;
  for (const linie of ZEILEN_UND_SPALTEN) {
    for (const block of BLOECKE) {
      const schnitt = linie.filter(i => block.includes(i) && kandidaten[i]);
      for (const mitte of [...auswahlen(schnitt, 2), ...auswahlen(schnitt, 3)]) {
        const m = maske(mitte);
        if (anzahl(m) < mitte.length + 2) continue;
        const imBlock = gruppen(block.filter(i => !linie.includes(i)), m);
        for (const a of gruppen(linie.filter(i => !block.includes(i)), m)) {
          for (const b of imBlock) {
            const zellen = [...mitte, ...a, ...b];
            if ((maske(a) & maske(b)) || anzahl(m) !== zellen.length || (beste && beste.zellen.length <= zellen.length)) continue;
            const ziele = (haus: number[], ziffern: number) => haus.filter(i => !zellen.includes(i))
              .flatMap(i => ZIFFERN.filter(d => ziffern & (1 << d)).map((d): [number, number] => [i, d]));
            const schritt = entferneWerte(
              { strategie: 35, haeuser: [linie, block], zellen, gruppen: [mitte, a, b], ziffern: ZIFFERN.filter(d => m & (1 << d)) },
              [...ziele(linie, m & ~maske(b)), ...ziele(block, m & ~maske(a))], kandidaten,
            );
            if (schritt) beste = schritt;
          }
        }
      }
    }
  }
  return beste;
};
