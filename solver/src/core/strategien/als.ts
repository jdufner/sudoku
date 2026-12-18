import type { Notizen } from '../spiel';
import { HAEUSER, NACHBARN } from '../spielfeld';
import { ALLE_ZELLEN, anzahl, entferneWerte, ZIFFERN, type Schritt, type Strategie } from './gemeinsam';

/** Menge von Zellen als Bits, je Etage eine Zahl mit 27 Bits; so bleibt der Vergleich aller Paare von Gruppen schnell. */
type Zellmenge = readonly [number, number, number];

const ALLE: Zellmenge = [2 ** 27 - 1, 2 ** 27 - 1, 2 ** 27 - 1];
const menge = (zellen: number[]): Zellmenge => {
  const m: [number, number, number] = [0, 0, 0];
  for (const i of zellen) m[Math.floor(i / 27)] |= 1 << (i % 27);
  return m;
};
const schnitt = (a: Zellmenge, b: Zellmenge): Zellmenge => [a[0] & b[0], a[1] & b[1], a[2] & b[2]];
const leer = (a: Zellmenge) => (a[0] | a[1] | a[2]) === 0;
const enthaelt = (a: Zellmenge, b: Zellmenge) => (b[0] & ~a[0] | b[1] & ~a[1] | b[2] & ~a[2]) === 0;
const zellenIn = (a: Zellmenge) => ALLE_ZELLEN.filter(i => a[Math.floor(i / 27)] & (1 << (i % 27)));

const SICHT = NACHBARN.map(n => menge([...n]));

/** Almost Locked Set: n Zellen eines Hauses mit zusammen n+1 Kandidaten. */
interface Gruppe {
  haus: number[];
  zellen: number[];
  m: number;
  menge: Zellmenge;
  /** Je Ziffer ihre Plätze in der Gruppe und die Zellen, die alle diese Plätze sehen. */
  plaetze: Zellmenge[];
  sicht: Zellmenge[];
}

/** Alle Almost Locked Sets nach Größe, dann nach ihren Zellen. */
function gruppen(kandidaten: Notizen): Gruppe[] {
  const alle = new Map<string, Gruppe>();
  for (const haus of HAEUSER) {
    const frei = haus.filter(i => kandidaten[i]);
    for (let auswahl = 1; auswahl < 1 << frei.length; auswahl++) {
      const zellen = frei.filter((_, k) => auswahl & (1 << k)).sort((a, b) => a - b);
      const m = zellen.reduce((u, i) => u | kandidaten[i], 0);
      const schluessel = zellen.join();
      if (anzahl(m) !== zellen.length + 1 || alle.has(schluessel)) continue;
      const mit = [0, ...ZIFFERN].map(d => zellen.filter(i => kandidaten[i] & (1 << d)));
      alle.set(schluessel, {
        haus, zellen, m, menge: menge(zellen), plaetze: mit.map(menge),
        sicht: mit.map(p => p.reduce((s, i) => schnitt(s, SICHT[i]), ALLE)),
      });
    }
  }
  const vergleich = (a: number[], b: number[]) => {
    const k = a.findIndex((i, n) => i !== b[n]);
    return a.length - b.length || a[k] - b[k];
  };
  return [...alle.values()].sort((a, b) => vergleich(a.zellen, b.zellen));
}

/**
 * Almost Locked Sets nach der Regel ALS-XZ: Zwei Gruppen ohne gemeinsame Zelle haben die Ziffern X und Z gemeinsam, und alle Plätze
 * von X in der einen sehen alle in der anderen. X fehlt also in einer Gruppe, und dort stehen alle übrigen Ziffern, auch Z. Z
 * entfällt in allen Zellen, die jeden Platz von Z in beiden sehen. Es gilt das Paar mit den wenigsten Zellen, dann das erste.
 */
export const almostLockedSets: Strategie = ({ kandidaten }) => {
  const alle = gruppen(kandidaten);
  let beste: { zellen: number; schritt: Schritt } | null = null;
  for (const [k, a] of alle.entries()) {
    for (let n = k + 1; n < alle.length; n++) {
      const b = alle[n];
      const zellen = a.zellen.length + b.zellen.length;
      if (beste && zellen >= beste.zellen) break;
      const gemeinsam = a.m & b.m;
      if (!(gemeinsam & (gemeinsam - 1)) || !leer(schnitt(a.menge, b.menge))) continue;
      const ziffern = ZIFFERN.filter(d => gemeinsam & (1 << d));
      for (const x of ziffern) {
        if (!enthaelt(a.sicht[x], b.plaetze[x])) continue;
        const werte = ziffern.filter(z => z !== x).flatMap(z => zellenIn(schnitt(a.sicht[z], b.sicht[z])).filter(i => kandidaten[i] & (1 << z)).map((i): [number, number] => [i, z]));
        if (!werte.length) continue;
        const schritt = entferneWerte({
          strategie: 33, haeuser: [a, b].filter(g => g.zellen.length > 1).map(g => g.haus), zellen: [...a.zellen, ...b.zellen],
          gruppen: [a.zellen, b.zellen], ziffern: ZIFFERN.filter(d => d === x || werte.some(([, z]) => z === d)),
        }, werte, kandidaten)!;
        beste = { zellen, schritt };
        break;
      }
    }
  }
  return beste?.schritt ?? null;
};
