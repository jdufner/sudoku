import { anzahl, BLOECKE, entfernen, gemeinsameHaeuser, gemeinsameNachbarn, gruppen, maske, mitKandidat, ZEILEN_UND_SPALTEN, ZIFFERN, sieht, type Strategie } from './gemeinsam';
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
 * Unique Rectangles Typ 2–4: Der Boden sind zwei Ecken mit nur a/b auf einer Seite, das Dach die beiden anderen mit weiteren
 * Kandidaten. Eine der Ziffern außer a/b muss im Dach stehen, sonst gäbe es zwei Lösungen. Je Rechteck Typ 2, 3, 4 der Reihe nach;
 * das Dach liegt in einem Block (Typ 2, 3, 4) oder in zwei (2b, 3b, 4b), gesucht wird in allen Häusern, die es teilt.
 */
export const uniqueRectangles2: Strategie = ({ kandidaten }) => {
  for (const ziffern of PAARE) {
    const m = maske(ziffern);
    for (const ecken of RECHTECKE) {
      if (!ecken.every(i => (kandidaten[i] & m) === m)) continue;
      const boden = ecken.filter(i => kandidaten[i] === m);
      const dach = ecken.filter(i => kandidaten[i] !== m);
      if (boden.length !== 2 || !gemeinsameHaeuser(boden).length) continue;
      const bloecke = BLOECKE.filter(b => ecken.some(i => b.includes(i)));
      const muster = (regel: number, haeuser: number[][], zellen: number[] = []) =>
        ({ strategie: 21, regel, haeuser: [...bloecke, ...haeuser], zellen: [...boden, ...dach, ...zellen], ziffern });
      const extra = (kandidaten[dach[0]] | kandidaten[dach[1]]) & ~m;
      const geteilt = gemeinsameHaeuser(dach);
      // Typ 2: beide Dachzellen haben dieselbe eine Ziffer mehr.
      if (anzahl(extra) === 1 && dach.every(i => kandidaten[i] & extra)) {
        const schritt = entfernen(muster(2, []), gemeinsameNachbarn(...dach), kandidaten, extra);
        if (schritt) return schritt;
      }
      // Typ 3: Die weiteren Ziffern bilden mit einer Zelle eines geteilten Hauses ein Paar.
      if (anzahl(extra) === 2) {
        for (const haus of geteilt) {
          const partner = haus.find(i => kandidaten[i] === extra);
          if (partner === undefined) continue;
          const schritt = entfernen(muster(3, [haus], [partner]), haus.filter(i => !dach.includes(i) && i !== partner), kandidaten, extra);
          if (schritt) return schritt;
        }
      }
      // Typ 4: In einem geteilten Haus steht a nur im Dach; dann entfällt b dort.
      for (const haus of geteilt) {
        for (const d of ziffern) {
          if (mitKandidat(haus, kandidaten, 1 << d).length !== 2) continue;
          const schritt = entfernen(muster(4, [haus]), dach, kandidaten, m & ~(1 << d));
          if (schritt) return schritt;
        }
      }
    }
  }
  return null;
};

/**
 * Hidden Unique Rectangles: Alle vier Ecken enthalten a und b. Typ 1: Eine Ecke enthält nur a/b, und a ist mit der
 * gegenüberliegenden Ecke q in einem Haus mit jeder ihrer Nachbarecken das einzige Paar; dann entfällt b in q. Typ 2 und 2b: Zwei
 * Ecken auf einer Seite enthalten nur a/b, und a ist in einem Haus einer Bodenzelle und ihrer Dachzelle das einzige Paar; dann
 * entfällt b in der anderen Dachzelle. Je Rechteck erst Typ 1, dann 2; die Ziffer der Verbindung aufsteigend.
 */
export const hiddenUniqueRectangle: Strategie = ({ kandidaten }) => {
  // Erstes gemeinsames Haus, in dem die Ziffer nur in beiden Zellen steht.
  const verbunden = (i: number, j: number, d: number) =>
    gemeinsameHaeuser([i, j]).find(h => mitKandidat(h, kandidaten, 1 << d).length === 2);
  for (const ziffern of PAARE) {
    const m = maske(ziffern);
    for (const ecken of RECHTECKE) {
      if (!ecken.every(i => (kandidaten[i] & m) === m)) continue;
      const bloecke = BLOECKE.filter(b => ecken.some(i => b.includes(i)));
      const gegenueber = (i: number) => ecken.find(j => !sieht(i, j) && j !== i)!;
      const nachbarn = (i: number) => ecken.filter(j => sieht(i, j));
      for (const p of ecken.filter(i => kandidaten[i] === m)) {
        const q = gegenueber(p);
        for (const d of ziffern) {
          const [r, s] = nachbarn(q);
          const [hr, hs] = [verbunden(q, r, d), verbunden(q, s, d)];
          if (!hr || !hs) continue;
          const schritt = entfernen({ strategie: 24, regel: 1, haeuser: [...bloecke, hr, hs], zellen: [p, r, s, q], ziffern }, [q], kandidaten, m & ~(1 << d));
          if (schritt) return schritt;
        }
      }
      const boden = ecken.filter(i => kandidaten[i] === m);
      if (boden.length !== 2 || !sieht(boden[0], boden[1])) continue;
      for (const f of boden) {
        const andere = boden.find(i => i !== f)!;
        const dach = nachbarn(f).find(i => i !== andere)!;
        const ziel = gegenueber(f);
        for (const d of ziffern) {
          const h = verbunden(f, dach, d);
          if (!h) continue;
          const schritt = entfernen({ strategie: 24, regel: 2, haeuser: [...bloecke, h], zellen: [f, andere, dach, ziel], ziffern }, [ziel], kandidaten, m & ~(1 << d));
          if (schritt) return schritt;
        }
      }
    }
  }
  return null;
};

/**
 * Muster aus zwei Linien und drei kreuzenden Linien, deren Inhalte sich vertauschen lassen, ohne ein Haus zu verletzen: Die
 * beiden Linien liegen in einer Etage bzw. einem Turm, oder die drei kreuzenden in einem. Erst Zeilenpaare, dann Spaltenpaare.
 */
const linien = (n: number) => gruppen(n).map(g => g.map(d => d - 1));
const ERWEITERT = [false, true].flatMap(spalten => linien(2).flatMap(([l1, l2]) => linien(3)
  .filter(([q1, , q3]) => Math.floor(l1 / 3) === Math.floor(l2 / 3) || Math.floor(q1 / 3) === Math.floor(q3 / 3))
  .map(quer => {
    const zelle = (l: number, q: number) => spalten ? q * 9 + l : l * 9 + q;
    const offset = spalten ? 9 : 0;
    return { linien: [l1, l2].map(l => l + offset), quer: quer.map(q => q + 9 - offset), zellen: [l1, l2].flatMap(l => quer.map(q => zelle(l, q))).sort((a, b) => a - b) };
  })));

/**
 * Extended Unique Rectangle Typ 1: Fünf der sechs Zellen enthalten zusammen nur drei Ziffern. Stünde auch in der sechsten
 * eine davon, ließen sich die beiden Linien in diesen Zellen vertauschen, und das Rätsel hätte zwei Lösungen.
 */
export const extendedUniqueRectangle: Strategie = ({ kandidaten }) => {
  for (const { linien, quer, zellen } of ERWEITERT) {
    if (zellen.some(i => !kandidaten[i])) continue;
    for (const x of zellen) {
      const fuenf = zellen.filter(i => i !== x);
      const m = fuenf.reduce((u, i) => u | kandidaten[i], 0);
      if (anzahl(m) !== 3 || !(kandidaten[x] & m) || !(kandidaten[x] & ~m)) continue;
      return entfernen({ strategie: 23, haeuser: [...linien, ...quer].map(h => ZEILEN_UND_SPALTEN[h]), zellen: [...fuenf, x], ziffern: ZIFFERN.filter(d => m & (1 << d)) }, [x], kandidaten, m);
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
