import { BLOECKE, entfernen, gemeinsameHaeuser, gruppen, maske, mitKandidat, ZEILEN_UND_SPALTEN, ZIFFERN, sieht, type Strategie } from './gemeinsam';
import { block } from '../spielfeld';

const PAARE = gruppen(2);

/** Alle Rechtecke aus zwei Zeilen und zwei Spalten in genau zwei Blöcken, Ecken zeilenweise. */
const RECHTECKE = [0, 1, 2, 3, 4, 5, 6, 7, 8].flatMap(z1 => [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(z2 => z2 > z1).flatMap(z2 =>
  gruppen(2).map(([s1, s2]) => [z1 * 9 + s1 - 1, z1 * 9 + s2 - 1, z2 * 9 + s1 - 1, z2 * 9 + s2 - 1])))
  .filter(ecken => new Set(ecken.map(block)).size === 2);

/** Unique Rectangle Typ 1: Drei Ecken enthalten nur a/b. Stünde a oder b auch in der vierten, gäbe es zwei Lösungen. */
export const uniqueRectangle1: Strategie = ({ kandidaten }) => {
  for (const ziffern of PAARE) {
    const m = maske(ziffern);
    for (const ecken of RECHTECKE) {
      const paare = ecken.filter(i => kandidaten[i] === m);
      const vierte = ecken.find(i => kandidaten[i] !== m && (kandidaten[i] & m) === m);
      if (paare.length !== 3 || vierte === undefined) continue;
      const haeuser = BLOECKE.filter(b => ecken.some(i => b.includes(i)));
      return entfernen({ strategie: 8, haeuser, zellen: [...paare, vierte], ziffern }, [vierte], kandidaten, m);
    }
  }
  return null;
};

/**
 * Rectangle Elimination: Die Ziffer hat auf einer Linie nur zwei Plätze, Partner und Angel. Stünde sie in einer dritten
 * Zelle auf der Querlinie der Angel, stünde sie auch im Partner, und im Block der vierten Ecke bliebe kein Platz für sie.
 */
export const rectangleElimination: Strategie = ({ kandidaten }) => {
  for (const ziffer of ZIFFERN) {
    const m = 1 << ziffer;
    for (const linie of ZEILEN_UND_SPALTEN) {
      const plaetze = mitKandidat(linie, kandidaten, m);
      if (plaetze.length !== 2 || block(plaetze[0]) === block(plaetze[1])) continue;
      for (const angel of plaetze) {
        const partner = plaetze.find(i => i !== angel)!;
        const querlinie = gemeinsameHaeuser([angel]).find(h => h !== linie && !BLOECKE.includes(h))!;
        for (const ziel of mitKandidat(querlinie, kandidaten, m)) {
          if (block(ziel) === block(angel)) continue;
          const ecke = BLOECKE[eckblock(angel, partner, ziel)];
          const imEckblock = mitKandidat(ecke, kandidaten, m);
          if (!imEckblock.length || !imEckblock.every(i => sieht(i, partner) || sieht(i, ziel))) continue;
          return entfernen({ strategie: 12, haeuser: [linie, querlinie, ecke], zellen: [partner, angel, ziel], ziffern: [ziffer] }, [ziel], kandidaten, m);
        }
      }
    }
  }
  return null;
};

/** Block, der mit denen der drei Zellen ein Rechteck bildet: Etage und Turm kommen je zweimal vor. */
const eckblock = (angel: number, partner: number, ziel: number) => block(partner) + block(ziel) - block(angel);
