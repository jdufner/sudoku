import {
  ALLE_ZELLEN, anzahl, BLOECKE, entfernen, gemeinsameHaeuser, gemeinsameNachbarn, gruppen, maske, mitKandidat, sieht, ZIFFERN, type Strategie,
} from './gemeinsam';
import { block, HAEUSER, spalte, zeile } from '../spielfeld';

const PAARE = gruppen(2);
const TRIPEL = gruppen(3);

/** Zellen mit genau diesem Ziffernpaar, je zwei, die sich nicht sehen. */
const entfernteZellen = (kandidaten: number[], m: number): [number, number][] => {
  const zellen = ALLE_ZELLEN.filter(i => kandidaten[i] === m);
  return zellen.flatMap((p, k) => zellen.slice(k + 1).filter(q => !sieht(p, q)).map((q): [number, number] => [p, q]));
};

/**
 * Chute Remote Pairs: Zwei gleiche Ziffernpaare in einer Etage oder einem Turm, die sich nicht sehen. Fehlt a auf der
 * dritten Linie des dritten Blocks, können nicht beide Zellen a sein; eine ist also b.
 */
export const chuteRemotePairs: Strategie = ({ werte, kandidaten }) => {
  for (const ziffern of PAARE) {
    const m = maske(ziffern);
    for (const [p, q] of entfernteZellen(kandidaten, m)) {
      const dritte = dritterBlock(p, q);
      if (!dritte) continue;
      const vorhanden = (d: number) => dritte.zellen.some(i => werte[i] === d || kandidaten[i] & (1 << d));
      const [a, b] = ziffern;
      const entfaellt = maske([...(vorhanden(a) ? [] : [b]), ...(vorhanden(b) ? [] : [a])]);
      const haeuser = [BLOECKE[block(p)], BLOECKE[block(q)], BLOECKE[dritte.block]];
      const schritt = entfernen({ strategie: 9, haeuser, zellen: [p, q, ...dritte.zellen], ziffern }, gemeinsameNachbarn(p, q), kandidaten, entfaellt);
      if (schritt) return schritt;
    }
  }
  return null;
};

/** Dritter Block der gemeinsamen Etage bzw. des Turms und seine drei Zellen, die weder p noch q sehen. */
function dritterBlock(p: number, q: number) {
  const etage = (i: number) => Math.floor(zeile(i) / 3);
  const turm = (i: number) => Math.floor(spalte(i) / 3);
  if (etage(p) !== etage(q) && turm(p) !== turm(q)) return null;
  const nr = etage(p) === etage(q) ? etage(p) * 3 + 3 - turm(p) - turm(q) : (3 - etage(p) - etage(q)) * 3 + turm(p);
  return { block: nr, zellen: BLOECKE[nr].filter(i => !sieht(i, p) && !sieht(i, q)) };
}

/** W-Wing: Zwei gleiche Paare x/y, verbunden über ein Haus mit nur zwei Plätzen für y. Eine der beiden Zellen ist x. */
export const wWing: Strategie = ({ kandidaten }) => {
  for (const ziffern of PAARE) {
    const m = maske(ziffern);
    for (const [p, q] of entfernteZellen(kandidaten, m)) {
      for (const x of ziffern) {
        const y = m & ~(1 << x);
        for (const haus of HAEUSER) {
          const plaetze = mitKandidat(haus, kandidaten, y);
          if (plaetze.length !== 2 || plaetze.includes(p) || plaetze.includes(q)) continue;
          const [u, v] = sieht(plaetze[0], p) && sieht(plaetze[1], q) ? plaetze : plaetze.toReversed();
          if (!sieht(u, p) || !sieht(v, q)) continue;
          const schritt = entfernen({ strategie: 11, haeuser: [haus], zellen: [p, u, v, q], ziffern }, gemeinsameNachbarn(p, q), kandidaten, 1 << x);
          if (schritt) return schritt;
        }
      }
    }
  }
  return null;
};

/**
 * Y-Wing und XYZ-Wing: Die Angel sieht zwei Flügel, die sich eine Ziffer z teilen. Welche Ziffer auch in der Angel steht,
 * z steht in einer der Zellen des Musters. Beim XYZ-Wing kann das auch die Angel sein.
 */
const fluegel = (strategie: number, angelZiffern: 2 | 3): Strategie => ({ kandidaten }) => {
  for (const ziffern of TRIPEL) {
    const m = maske(ziffern);
    const passend = ALLE_ZELLEN.filter(i => kandidaten[i] && !(kandidaten[i] & ~m));
    const paare = passend.filter(i => anzahl(kandidaten[i]) === 2);
    for (const angel of passend.filter(i => anzahl(kandidaten[i]) === angelZiffern)) {
      const enden = paare.filter(i => sieht(i, angel) && kandidaten[i] !== kandidaten[angel]);
      for (const [k, p] of enden.entries()) {
        for (const q of enden.slice(k + 1)) {
          if (kandidaten[p] === kandidaten[q]) continue;
          const z = kandidaten[p] & kandidaten[q];
          const haeuser = [p, q].map(i => gemeinsameHaeuser([angel, i])[0]);
          const ziele = angelZiffern === 2 ? gemeinsameNachbarn(p, q) : gemeinsameNachbarn(angel, p, q);
          const schritt = entfernen({ strategie, haeuser, zellen: [angel, p, q], ziffern }, ziele, kandidaten, z);
          if (schritt) return schritt;
        }
      }
    }
  }
  return null;
};

export const yWing = fluegel(10, 2);
export const xyzWing = fluegel(16, 3);

/** Paare von Häusern, die sich schneiden: Zeile und Spalte, Zeile und Block, Spalte und Block, in der Reihenfolge der Häuser. */
const HAUSPAARE = HAEUSER.flatMap((h1, a) => HAEUSER.slice(a + 1).filter(h2 => h2.some(i => h1.includes(i))).map(h2 => [h1, h2]));

/**
 * WXYZ-Wing Typ 1 in der allgemeinen Form: Vier Zellen in zwei sich schneidenden Häusern enthalten zusammen vier Ziffern, und
 * nur bei einer, Z, sehen sich nicht alle Plätze im Muster. Die drei anderen stehen höchstens je einmal darin, also steht Z in
 * mindestens einer Zelle. Z entfällt in allen Zellen, die jedes Z des Musters sehen.
 */
export const wxyzWing: Strategie = ({ kandidaten }) => {
  for (const [h1, h2] of HAUSPAARE) {
    const zellen = [...new Set([...h1, ...h2])].filter(i => anzahl(kandidaten[i]) >= 2 && anzahl(kandidaten[i]) <= 4).sort((a, b) => a - b);
    const suche = (ab: number, auswahl: number[], m: number): ReturnType<Strategie> => {
      if (auswahl.length === 4) {
        if (anzahl(m) !== 4 || auswahl.every(i => h1.includes(i)) || auswahl.every(i => h2.includes(i))) return null;
        const frei = ZIFFERN.filter(d => m & (1 << d)).filter(d => {
          const plaetze = auswahl.filter(i => kandidaten[i] & (1 << d));
          return plaetze.some((i, k) => plaetze.slice(k + 1).some(j => !sieht(i, j)));
        });
        if (frei.length !== 1) return null;
        const z = 1 << frei[0];
        const ziele = gemeinsameNachbarn(...auswahl.filter(i => kandidaten[i] & z));
        return entfernen({ strategie: 25, haeuser: [h1, h2], zellen: auswahl, ziffern: ZIFFERN.filter(d => m & (1 << d)) }, ziele, kandidaten, z);
      }
      for (let k = ab; k < zellen.length; k++) {
        const neu = m | kandidaten[zellen[k]];
        if (anzahl(neu) > 4) continue;
        const schritt = suche(k + 1, [...auswahl, zellen[k]], neu);
        if (schritt) return schritt;
      }
      return null;
    };
    const schritt = suche(0, [], 0);
    if (schritt) return schritt;
  }
  return null;
};
