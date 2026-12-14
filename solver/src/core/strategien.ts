import { eingeben, notiert, type Notizen, type Spiel } from './spiel';
import { HAEUSER, hausname, ZELLEN, zellname } from './spielfeld';

/** Was eine Strategie vom Spiel sieht: gesetzte Ziffern und Kandidaten, die schon reduziert sein können. */
export type Stand = Pick<Spiel, 'werte' | 'kandidaten'>;

export interface Wert {
  /** Bezeichnung der Zelle, z. B. "C7". */
  zelle: string;
  ziffer: number;
}

/** Ein Lösungsschritt; Felder und Regeln in REQ-0016. */
export interface Schritt {
  /** Nummer in der Übersicht der Lösungsstrategien. */
  strategie: number;
  variante?: 'naked' | 'hidden';
  haeuser: string[];
  zellen: string[];
  ziffern: number[];
  gesetzt: Wert[];
  entfernt: Wert[];
}

/** Liefert den ersten Fund oder null; ändert den Stand nicht und setzt voraus, dass er fehlerfrei ist. */
type Strategie = (stand: Stand) => Schritt | null;

const ZIFFERN = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const ALLE_ZELLEN = [...Array(ZELLEN).keys()];
const ZEILEN_UND_SPALTEN = HAEUSER.slice(0, 18);
const BLOECKE = HAEUSER.slice(18);

const maske = (ziffern: number[]) => ziffern.reduce((m, d) => m | (1 << d), 0);

/** Alle Gruppen aus n Ziffern, aufsteigend: 1/2, 1/3, …, 8/9. */
const gruppen = (n: number, ab = 1): number[][] =>
  n === 0 ? [[]] : ZIFFERN.filter(d => d >= ab).flatMap(d => gruppen(n - 1, d + 1).map(rest => [d, ...rest]));

const PAARE = gruppen(2);
const TRIPEL = gruppen(3);

const mitKandidat = (haus: number[], kandidaten: Notizen, m: number) => haus.filter(i => kandidaten[i] & m);

/** Häuser, die alle Zellen enthalten. */
const gemeinsameHaeuser = (zellen: number[]) => HAEUSER.filter(haus => zellen.every(i => haus.includes(i)));

/** Kandidaten der Maske in den Zellen, zeilenweise sortiert. */
const kandidatenIn = (zellen: Iterable<number>, kandidaten: Notizen, m: number): Wert[] =>
  [...new Set(zellen)].sort((a, b) => a - b)
    .flatMap(i => notiert(kandidaten, i).filter(d => m & (1 << d)).map(ziffer => ({ zelle: zellname(i), ziffer })));

const muster = (haeuser: number[][], zellen: number[], ziffern: number[]) => ({
  haeuser: haeuser.map(haus => hausname(HAEUSER.indexOf(haus))),
  zellen: zellen.toSorted((a, b) => a - b).map(zellname),
  ziffern,
});

const nakedSingle: Strategie = ({ kandidaten }) => {
  for (const ziffer of ZIFFERN) {
    const i = ALLE_ZELLEN.find(z => kandidaten[z] === 1 << ziffer);
    if (i === undefined) continue;
    return { strategie: 1, variante: 'naked', ...muster([], [i], [ziffer]), gesetzt: [{ zelle: zellname(i), ziffer }], entfernt: [] };
  }
  return null;
};

const hiddenSingle: Strategie = ({ kandidaten }) => {
  for (const ziffer of ZIFFERN) {
    for (const haus of HAEUSER) {
      const zellen = mitKandidat(haus, kandidaten, 1 << ziffer);
      if (zellen.length !== 1) continue;
      const gesetzt = [{ zelle: zellname(zellen[0]), ziffer }];
      return { strategie: 1, variante: 'hidden', ...muster([haus], zellen, [ziffer]), gesetzt, entfernt: [] };
    }
  }
  return null;
};

/** Naked Pair bzw. Triple: So viele Zellen eines Hauses wie Ziffern enthalten nur diese Ziffern. */
const naked = (strategie: number, zifferngruppen: number[][]): Strategie => ({ kandidaten }) => {
  for (const ziffern of zifferngruppen) {
    const m = maske(ziffern);
    for (const haus of HAEUSER) {
      const zellen = haus.filter(i => kandidaten[i] && !(kandidaten[i] & ~m));
      if (zellen.length !== ziffern.length) continue;
      const haeuser = gemeinsameHaeuser(zellen);
      const entfernt = kandidatenIn(haeuser.flat().filter(i => !zellen.includes(i)), kandidaten, m);
      if (entfernt.length) return { strategie, variante: 'naked', ...muster(haeuser, zellen, ziffern), gesetzt: [], entfernt };
    }
  }
  return null;
};

/** Hidden Pair bzw. Triple: Die Ziffern stehen in einem Haus nur noch in ebenso vielen Zellen. */
const hidden = (strategie: number, zifferngruppen: number[][]): Strategie => ({ kandidaten }) => {
  for (const ziffern of zifferngruppen) {
    const m = maske(ziffern);
    for (const haus of HAEUSER) {
      const zellen = mitKandidat(haus, kandidaten, m);
      // Eine im Haus schon gesetzte Ziffer gehört zu keinem Muster.
      if (zellen.length !== ziffern.length || !ziffern.every(d => zellen.some(i => kandidaten[i] & (1 << d)))) continue;
      const entfernt = kandidatenIn(zellen, kandidaten, ~m);
      if (entfernt.length) return { strategie, variante: 'hidden', ...muster([haus], zellen, ziffern), gesetzt: [], entfernt };
    }
  }
  return null;
};

/** Eine Ziffer liegt in einem Haus auf der Schnittmenge mit einem zweiten fest und entfällt in dessen Rest. */
const schnittmenge = (strategie: number, haeuser: number[][]): Strategie => ({ kandidaten }) => {
  for (const ziffer of ZIFFERN) {
    for (const haus of haeuser) {
      const zellen = mitKandidat(haus, kandidaten, 1 << ziffer);
      if (zellen.length < 2) continue;
      const anderes = gemeinsameHaeuser(zellen).find(h => h !== haus);
      if (!anderes) continue;
      const entfernt = kandidatenIn(anderes.filter(i => !zellen.includes(i)), kandidaten, 1 << ziffer);
      if (entfernt.length) return { strategie, ...muster([haus, anderes], zellen, [ziffer]), gesetzt: [], entfernt };
    }
  }
  return null;
};

/** Reihenfolge der Übersicht, je Strategie Naked vor Hidden (OPL-0046). */
const STRATEGIEN: Strategie[] = [
  nakedSingle, hiddenSingle, // 1 Singles
  naked(2, PAARE), hidden(2, PAARE),
  schnittmenge(3, BLOECKE), // Pointing Pairs
  schnittmenge(4, ZEILEN_UND_SPALTEN), // Box/Line Reduction
  naked(5, TRIPEL), hidden(5, TRIPEL),
];

/** Der Schritt der einfachsten Strategie, die etwas findet; null, wenn keine greift. */
export function naechsterSchritt(stand: Stand): Schritt | null {
  for (const strategie of STRATEGIEN) {
    const schritt = strategie(stand);
    if (schritt) return schritt;
  }
  return null;
}

/** Führt den Schritt aus; eine gesetzte Ziffer entfällt auch als Kandidat der Nachbarn (OPL-0036). */
export function anwenden(spiel: Spiel, { gesetzt, entfernt }: Schritt): Spiel {
  const zelle = (w: Wert) => ALLE_ZELLEN.filter(i => zellname(i) === w.zelle);
  const mitZiffern = gesetzt.reduce((s, w) => eingeben(s, zelle(w), { modus: 'ziffer', wert: w.ziffer }, false), spiel);
  return entfernt.reduce((s, w) => eingeben(s, zelle(w), { modus: 'kandidat', wert: w.ziffer }, true), mitZiffern);
}
