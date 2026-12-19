import { notiert, type Notizen, type Spiel } from '../spiel';
import { HAEUSER, hausname, NACHBARN, ZELLEN, zellname } from '../spielfeld';

/** Was eine Strategie vom Spiel sieht: gesetzte Ziffern und Kandidaten, die schon reduziert sein können. */
export type Stand = Pick<Spiel, 'werte' | 'kandidaten'>;

export interface Wert {
  /** Bezeichnung der Zelle, z. B. "C7". */
  zelle: string;
  ziffer: number;
}

/** Bei Forcing Nets ein Kandidat, der als einziger übrig bliebe: in seiner Zelle oder als Platz der Ziffer im Haus. */
export interface Folge extends Wert {
  haus?: string;
}

/** Bei Forcing Nets die Zelle ohne Kandidaten oder das Haus, in dem die Ziffer keinen Platz mehr hätte. */
export type Widerspruch = { zelle: string } | { haus: string; ziffer: number };

/** Ein Lösungsschritt; Felder und Regeln in REQ-0016. */
export interface Schritt {
  /** Nummer in der Übersicht der Lösungsstrategien. */
  strategie: number;
  variante?: 'naked' | 'hidden';
  haeuser: string[];
  /** Zeilenweise sortiert oder, wenn die Zellen verschiedene Aufgaben haben, in der Reihenfolge aus dem Artikel. */
  zellen: string[];
  /** Nur bei Simple Colouring: die Zellen je Farbe. */
  farben?: string[][];
  /** Bei 3D Medusa die Nummer der Regel, bei Unique Rectangles 2+ der Typ. */
  regel?: number;
  /** Nur bei 3D Medusa: die Kandidaten je Farbe. */
  kandidatenfarben?: Wert[][];
  /** Bei Aligned Pair Exclusion die ausschließenden Gruppen, bei Almost Locked Sets die beiden Gruppen, bei Death Blossom je Kandidat der Stammzelle das Blatt, bei Sue-De-Coq Schnitt, Linie und Block. */
  gruppen?: string[][];
  /** Nur bei Finned X-Wing und Finned Swordfish: die Flossen, zeilenweise; sie stehen auch in zellen. */
  flossen?: string[];
  /** Nur bei Grouped X-Cycles: die Glieder der Kette ab dem Start, je zeilenweise; mehrere Zellen sind eine Gruppe. */
  kette?: string[][];
  /** Nur bei Alternating Inference Chains: die Kandidaten der Kette ab dem Start. */
  kandidatenkette?: Wert[];
  /** Nur bei Cell, Unit und Quad Forcing Chains: je Startkandidat die Kandidaten der Kette bis zur gemeinsamen Folge. */
  ketten?: Wert[][];
  /** Nur bei Forcing Nets: was der Reihe nach folgt, wenn der entfernte Kandidat stimmte, und wozu es führt. */
  folgen?: Folge[];
  widerspruch?: Widerspruch;
  ziffern: number[];
  gesetzt: Wert[];
  entfernt: Wert[];
}

/** Liefert den ersten Fund oder null; ändert den Stand nicht und setzt voraus, dass er fehlerfrei ist. */
export type Strategie = (stand: Stand) => Schritt | null;

export const ZIFFERN = [1, 2, 3, 4, 5, 6, 7, 8, 9];
export const ALLE_ZELLEN = [...Array(ZELLEN).keys()];
export const ZEILEN_UND_SPALTEN = HAEUSER.slice(0, 18);
export const BLOECKE = HAEUSER.slice(18);

export const maske = (ziffern: number[]) => ziffern.reduce((m, d) => m | (1 << d), 0);

/** Alle Gruppen aus n Ziffern, aufsteigend: 1/2, 1/3, …, 8/9. */
export const gruppen = (n: number, ab = 1): number[][] =>
  n === 0 ? [[]] : ZIFFERN.filter(d => d >= ab).flatMap(d => gruppen(n - 1, d + 1).map(rest => [d, ...rest]));

export const mitKandidat = (haus: number[], kandidaten: Notizen, m: number) => haus.filter(i => kandidaten[i] & m);

/** Häuser, die alle Zellen enthalten. */
export const gemeinsameHaeuser = (zellen: number[]) => HAEUSER.filter(haus => zellen.every(i => haus.includes(i)));

/** Kandidaten der Maske in den Zellen, zeilenweise sortiert. */
const kandidatenIn = (zellen: Iterable<number>, kandidaten: Notizen, m: number): Wert[] =>
  [...new Set(zellen)].sort((a, b) => a - b)
    .flatMap(i => notiert(kandidaten, i).filter(d => m & (1 << d)).map(ziffer => ({ zelle: zellname(i), ziffer })));

/** Anzahl der Ziffern in einer Maske. */
export const anzahl = (m: number) => ZIFFERN.filter(d => m & (1 << d)).length;

export const sieht = (i: number, j: number) => NACHBARN[i].includes(j);

/** Alle Zellen, die jede der angegebenen Zellen sehen. */
export const gemeinsameNachbarn = (...zellen: number[]) => ALLE_ZELLEN.filter(i => zellen.every(j => sieht(i, j)));

interface Muster {
  strategie: number;
  variante?: Schritt['variante'];
  haeuser: number[][];
  zellen: number[];
  farben?: number[][];
  regel?: number;
  kandidatenfarben?: Wert[][];
  gruppen?: number[][];
  flossen?: number[];
  kette?: number[][];
  kandidatenkette?: Wert[];
  ketten?: Wert[][];
  folgen?: Folge[];
  widerspruch?: Widerspruch;
  ziffern: number[];
}

const benannt = ({ haeuser, zellen, farben, gruppen, flossen, kette, ...rest }: Muster) => ({
  ...rest,
  haeuser: haeuser.map(haus => hausname(HAEUSER.indexOf(haus))),
  zellen: zellen.map(zellname),
  ...(farben && { farben: farben.map(f => f.map(zellname)) }),
  ...(gruppen && { gruppen: gruppen.map(g => g.map(zellname)) }),
  ...(flossen && { flossen: flossen.map(zellname) }),
  ...(kette && { kette: kette.map(g => g.map(zellname)) }),
});

/** Schritt, der eine Ziffer setzt. */
export const setzen = (muster: Muster, i: number, ziffer: number): Schritt =>
  ({ ...benannt(muster), gesetzt: [{ zelle: zellname(i), ziffer }], entfernt: [] });

/** Schritt, der die genannten Kandidaten entfernt, soweit vorhanden; null, wenn keiner da ist. */
export function entferneWerte(muster: Muster, werte: [number, number][], kandidaten: Notizen): Schritt | null {
  const entfernt = werte.filter(([i, d]) => kandidaten[i] & (1 << d)).sort(([i, d], [j, e]) => i - j || d - e)
    .filter(([i, d], k, alle) => k === 0 || alle[k - 1][0] !== i || alle[k - 1][1] !== d)
    .map(([i, ziffer]) => ({ zelle: zellname(i), ziffer }));
  return entfernt.length ? { ...benannt(muster), gesetzt: [], entfernt } : null;
}

/** Schritt, der die Ziffern der Maske aus den Zellen entfernt; null, wenn es dort nichts zu entfernen gibt. */
export function entfernen(muster: Muster, zellen: Iterable<number>, kandidaten: Notizen, m: number): Schritt | null {
  const entfernt = kandidatenIn(zellen, kandidaten, m);
  return entfernt.length ? { ...benannt(muster), gesetzt: [], entfernt } : null;
}
