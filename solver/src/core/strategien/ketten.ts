import type { Notizen } from '../spiel';
import { HAEUSER, zellname } from '../spielfeld';
import { auswahlen } from './fische';
import { ALLE_ZELLEN, anzahl, BLOECKE, entfernen, entferneWerte, gemeinsameNachbarn, mitKandidat, setzen, sieht, ZEILEN_UND_SPALTEN, ZIFFERN, type Schritt, type Strategie } from './gemeinsam';

/**
 * Glieder einer Kette: die einzelnen Zellen mit der Ziffer, zeilenweise. Mit Gruppen danach auch je zwei oder drei solche Zellen
 * im Schnitt einer Linie mit einem Block, geordnet nach ihren Zellen.
 */
function kettenglieder(kandidaten: Notizen, m: number, mitGruppen: boolean): number[][] {
  const einzelne = mitKandidat(ALLE_ZELLEN, kandidaten, m).map(i => [i]);
  if (!mitGruppen) return einzelne;
  const gruppen = ZEILEN_UND_SPALTEN.flatMap(linie => BLOECKE.flatMap(block => {
    const schnitt = mitKandidat(linie.filter(i => block.includes(i)), kandidaten, m);
    return [...auswahlen(schnitt, 2), ...auswahlen(schnitt, 3)];
  }));
  const vergleich = (a: number[], b: number[]) => a[0] - b[0] || a[1] - b[1] || (a[2] ?? -1) - (b[2] ?? -1);
  return [...einzelne, ...gruppen.sort(vergleich)];
}

/** Ob das Haus mit diesen Plätzen die Ziffer nur in den beiden Gliedern hat. */
const istStark = (plaetze: number[], a: number[], b: number[]) =>
  plaetze.length === a.length + b.length && plaetze.every(i => a.includes(i) !== b.includes(i));

/** Verbindungen je Glied: stark, wenn ein Haus die Ziffer nur in beiden hat; schwach, wenn jede Zelle des einen jede des anderen sieht. */
function verbindungen(glieder: number[][], plaetze: number[][]) {
  const nummern = [...glieder.keys()];
  const schwach = glieder.map(a => nummern.filter(n => a.every(i => glieder[n].every(j => sieht(i, j)))));
  const stark = glieder.map((a, k) => schwach[k].filter(n => plaetze.some(p => istStark(p, a, glieder[n]))));
  return { stark, schwach };
}

/**
 * Kürzeste abwechselnde Kette als Breitensuche über Zustände: Glied und ob die Ziffer dort steht. Von „steht nicht“ führt eine
 * starke Verbindung zu „steht“, von „steht“ eine schwache zu „steht nicht“. Liefert die Glieder ab dem Start ohne dessen
 * Wiederholung am Ende. Mit erster ist der erste Schritt festgelegt, und die Kette darf nicht über ihn zurückführen.
 */
function suche({ stark, schwach }: { stark: number[][]; schwach: number[][] }, start: number, steht: boolean, zielSteht: boolean, erster?: number): number[] | null {
  const schluessel = (i: number, s: boolean) => i * 2 + (s ? 1 : 0);
  const ziel = schluessel(start, zielSteht);
  const vorher = new Map<number, number>();
  const startKey = schluessel(start, steht);
  let schlange = [startKey];
  const besucht = new Set([startKey]);
  if (erster !== undefined) {
    const k = schluessel(erster, true);
    vorher.set(k, startKey);
    besucht.add(k);
    schlange = [k];
  }
  const kette = (k: number) => {
    const glieder = [];
    for (let s: number | undefined = k; s !== undefined; s = vorher.get(s)) glieder.unshift(s >> 1);
    return glieder;
  };
  for (let n = 0; n < schlange.length; n++) {
    const k = schlange[n];
    const [i, s] = [k >> 1, (k & 1) === 1];
    for (const j of (s ? schwach : stark)[i]) {
      const t = schluessel(j, !s);
      if (t === ziel && !(erster !== undefined && n === 0)) return kette(k);
      if (besucht.has(t)) continue;
      besucht.add(t);
      vorher.set(t, k);
      schlange.push(t);
    }
  }
  return null;
}

/** Häuser der Verbindungen zwischen benachbarten Gliedern der geschlossenen Kette; stark gibt an, ob die erste Verbindung stark ist. */
function verbindungshaeuser(kette: number[][], plaetze: number[][], stark: boolean): number[][] {
  return kette.map((a, k) => {
    const b = kette[(k + 1) % kette.length];
    const starkeVerbindung = (k % 2 === 0) === stark;
    return HAEUSER.find((haus, h) => starkeVerbindung ? istStark(plaetze[h], a, b) : [...a, ...b].every(i => haus.includes(i)))!;
  });
}

/**
 * X-Cycles und Grouped X-Cycles nach den Nice-Loop-Regeln: Regel 1, geschlossene Schleife: Von zwei benachbarten Gliedern ist
 * genau eines richtig. Regel 2: Fehlte die Ziffer im Startglied, stünde sie am Ende doch dort. Regel 3: Stünde sie dort, fehlte
 * sie am Ende. Regel 2 und 3 beginnen nur an einzelnen Zellen: Ab einer Gruppe brächten sie nichts, was nicht eine gleich kurze
 * Kette ab einer einzelnen Zelle ergibt.
 * Je Ziffer gilt die kürzeste Kette, bei gleicher Länge das erste Startglied, dort Regel 1 vor 2 vor 3 (OPL-0057).
 */
const zyklen = (strategie: number, mitGruppen: boolean): Strategie => ({ kandidaten }) => {
  for (const ziffer of ZIFFERN) {
    const m = 1 << ziffer;
    const glieder = kettenglieder(kandidaten, m, mitGruppen);
    const plaetze = HAEUSER.map(haus => mitKandidat(haus, kandidaten, m));
    const v = verbindungen(glieder, plaetze);
    let beste: { laenge: number; schritt: Schritt } | null = null;
    const nimm = (nummern: number[] | null, stark: boolean, schritt: (kette: number[][], muster: Parameters<typeof setzen>[0]) => Schritt | null) => {
      if (!nummern || (beste && beste.laenge <= nummern.length)) return;
      const kette = nummern.map(n => glieder[n]);
      const haeuser = verbindungshaeuser(kette, plaetze, stark);
      const gefunden = schritt(kette, { strategie, haeuser, zellen: [...new Set(kette.flat())], ...(mitGruppen && { kette }), ziffern: [ziffer] });
      if (gefunden) beste = { laenge: kette.length, schritt: gefunden };
    };
    for (const [c, start] of glieder.entries()) {
      for (const erster of v.stark[c]) {
        nimm(suche(v, c, false, false, erster), true, (kette, muster) =>
          entfernen(muster, kette.flatMap((a, k) => gemeinsameNachbarn(...a, ...kette[(k + 1) % kette.length])), kandidaten, m));
      }
      if (start.length > 1) continue;
      nimm(suche(v, c, false, true), true, (_, muster) => setzen(muster, start[0], ziffer));
      nimm(suche(v, c, true, false), false, (_, muster) => entfernen(muster, start, kandidaten, m));
    }
    if (beste) return (beste as { schritt: Schritt }).schritt;
  }
  return null;
};

export const xCycles = zyklen(17, false);
export const groupedXCycles = zyklen(27, true);

/** Die andere Ziffer einer Zelle mit zwei Kandidaten. */
const andere = (kandidaten: Notizen, i: number, d: number) => ZIFFERN.find(z => z !== d && kandidaten[i] & (1 << z))!;

/**
 * XY-Chain: Zellen mit je zwei Kandidaten, benachbarte sehen sich und teilen eine Ziffer. Fehlt x in der ersten Zelle, legt
 * jede Zelle die nächste fest, bis die letzte x ist. Die erste oder die letzte ist also x, und x entfällt in allen Zellen, die
 * beide sehen. Je Ziffer x gilt die kürzeste Kette, bei gleicher Länge die erste Startzelle (OPL-0057).
 */
export const xyChain: Strategie = ({ kandidaten }) => {
  const paare = ALLE_ZELLEN.filter(i => anzahl(kandidaten[i]) === 2);
  for (const x of ZIFFERN) {
    let beste: Schritt | null = null;
    for (const start of paare.filter(i => kandidaten[i] & (1 << x))) {
      const schritt = xyKette(kandidaten, paare, start, x);
      if (schritt && (!beste || schritt.zellen.length < beste.zellen.length)) beste = schritt;
    }
    if (beste) return beste;
  }
  return null;
};

/** Breitensuche ab der Startzelle über Zustände: Zelle und die Ziffer, die sie annimmt. */
function xyKette(kandidaten: Notizen, paare: number[], start: number, x: number): Schritt | null {
  const schluessel = (i: number, d: number) => i * 10 + d;
  const startKey = schluessel(start, andere(kandidaten, start, x));
  const vorher = new Map<number, number>();
  const besucht = new Set([startKey]);
  const schlange = [startKey];
  for (let n = 0; n < schlange.length; n++) {
    const k = schlange[n];
    const [i, d] = [Math.floor(k / 10), k % 10];
    for (const j of paare) {
      if (!sieht(i, j) || !(kandidaten[j] & (1 << d))) continue;
      const w = andere(kandidaten, j, d);
      const t = schluessel(j, w);
      if (besucht.has(t)) continue;
      besucht.add(t);
      vorher.set(t, k);
      schlange.push(t);
      if (w !== x || j === start) continue;
      const kette: number[] = [];
      for (let s: number | undefined = t; s !== undefined; s = vorher.get(s)) kette.unshift(Math.floor(s / 10));
      if (new Set(kette).size !== kette.length) continue;
      const haeuser = kette.slice(1).map((z, m) => HAEUSER.find(h => h.includes(kette[m]) && h.includes(z))!);
      const schritt = entfernen({ strategie: 18, haeuser, zellen: kette, ziffern: [x] }, gemeinsameNachbarn(start, j), kandidaten, 1 << x);
      if (schritt) return schritt;
    }
  }
  return null;
}

/**
 * Alle Kandidaten als Glieder (nach Ziffer, dann Zelle) und ihre Verbindungen: stark zwischen den beiden einzigen Plätzen einer
 * Ziffer in einem Haus und den beiden Kandidaten einer Zelle mit nur zweien, schwach zwischen Kandidaten, die sich ausschließen.
 */
function kandidatennetz(kandidaten: Notizen) {
  const glieder = ZIFFERN.flatMap(ziffer => mitKandidat(ALLE_ZELLEN, kandidaten, 1 << ziffer).map(zelle => ({ zelle, ziffer })));
  const nummer = new Map(glieder.map(({ zelle, ziffer }, n) => [zelle * 10 + ziffer, n]));
  const schwach = glieder.map(a => [...glieder.keys()].filter(n => {
    const b = glieder[n];
    return a.zelle === b.zelle ? a.ziffer !== b.ziffer : a.ziffer === b.ziffer && sieht(a.zelle, b.zelle);
  }));
  const stark = glieder.map(() => new Set<number>());
  const verbinde = (paar: number[]) => {
    if (paar.length !== 2) return;
    stark[paar[0]].add(paar[1]);
    stark[paar[1]].add(paar[0]);
  };
  for (const i of ALLE_ZELLEN) verbinde(ZIFFERN.filter(d => kandidaten[i] & (1 << d)).map(d => nummer.get(i * 10 + d)!));
  for (const d of ZIFFERN) for (const haus of HAEUSER) verbinde(mitKandidat(haus, kandidaten, 1 << d).map(i => nummer.get(i * 10 + d)!));
  return { glieder, v: { stark: stark.map(s => [...s].sort((a, b) => a - b)), schwach } };
}

/**
 * Alternating Inference Chains: Nice Loops wie bei den X-Cycles, aber jedes Glied ist ein Kandidat, also Zelle und Ziffer. Stark
 * verbunden sind auch die beiden Kandidaten einer Zelle mit nur zweien, schwach alle Kandidaten einer Zelle. Es gilt die kürzeste
 * Kette über alle Ziffern, bei gleicher Länge die mit dem ersten Startglied (nach Ziffer, dann Zelle), dort Regel 1 vor 2 vor 3.
 */
export const alternatingInferenceChains: Strategie = ({ kandidaten }) => {
  const { glieder, v } = kandidatennetz(kandidaten);

  let beste: { laenge: number; schritt: Schritt } | null = null;
  const nimm = (nummern: number[] | null, ersteStark: boolean, schritt: (kette: typeof glieder, muster: Parameters<typeof setzen>[0]) => Schritt | null) => {
    if (!nummern || (beste && beste.laenge <= nummern.length)) return;
    const kette = nummern.map(n => glieder[n]);
    // Verbindungen innerhalb einer Zelle haben kein Haus.
    const haeuser = kette.flatMap((a, k) => {
      const b = kette[(k + 1) % kette.length];
      const starkeVerbindung = (k % 2 === 0) === ersteStark;
      return a.zelle === b.zelle ? [] : [HAEUSER.find(haus => haus.includes(a.zelle) && haus.includes(b.zelle)
        && (!starkeVerbindung || mitKandidat(haus, kandidaten, 1 << a.ziffer).length === 2))!];
    });
    const gefunden = schritt(kette, {
      strategie: 32, haeuser, zellen: [...new Set(kette.map(g => g.zelle))],
      kandidatenkette: kette.map(g => ({ zelle: zellname(g.zelle), ziffer: g.ziffer })),
      ziffern: ZIFFERN.filter(d => kette.some(g => g.ziffer === d)),
    });
    if (gefunden) beste = { laenge: kette.length, schritt: gefunden };
  };
  for (const [c, { zelle, ziffer }] of glieder.entries()) {
    for (const erster of v.stark[c]) {
      nimm(suche(v, c, false, false, erster), true, (kette, muster) => entferneWerte(muster, kette.flatMap((a, k): [number, number][] => {
        const b = kette[(k + 1) % kette.length];
        return a.zelle === b.zelle
          ? ZIFFERN.filter(d => d !== a.ziffer && d !== b.ziffer).map(d => [a.zelle, d])
          : gemeinsameNachbarn(a.zelle, b.zelle).map(i => [i, a.ziffer]);
      }), kandidaten));
    }
    nimm(suche(v, c, false, true), true, (_, muster) => setzen(muster, zelle, ziffer));
    nimm(suche(v, c, true, false), false, (_, muster) => entferneWerte(muster, [[zelle, ziffer]], kandidaten));
  }
  return (beste as { schritt: Schritt } | null)?.schritt ?? null;
};

/**
 * Forcing Chains: Von den Startkandidaten stimmt genau einer. Führt jeder über eine abwechselnde Kette zur selben Folge, gilt sie auf jeden
 * Fall. Es gilt die Folge mit den wenigsten Gliedern in allen Ketten zusammen, bei gleicher Zahl die ersten Startkandidaten, dort das
 * erste Ziel (nach Ziffer, dann Zelle), „steht“ vor „fehlt“ (OPL-0076).
 */
function forcingChains(strategie: number, kandidaten: Notizen, starts: Start[]): Schritt | null {
  const { glieder, v } = kandidatennetz(kandidaten);
  const nummer = (zelle: number, ziffer: number) => glieder.findIndex(g => g.zelle === zelle && g.ziffer === ziffer);
  const folgen = new Map<number, Folgen>();
  const ab = (n: number) => folgen.get(n) ?? folgen.set(n, folgenAb(v, n)).get(n)!;
  let beste: { laenge: number; haeuser: number[][]; wege: Folgen[]; ziel: number } | null = null;
  for (const { haeuser, werte } of starts) {
    const wege = werte.map(([zelle, ziffer]) => ab(nummer(zelle, ziffer)));
    for (let k = 0; k < glieder.length * 2; k++) {
      const ziel = k ^ 1; // „steht“ ist der ungerade Zustand und kommt zuerst.
      const laenge = wege.reduce((summe, w) => summe + w.laenge[ziel], 0);
      if (laenge < (beste?.laenge ?? Infinity)) beste = { laenge, haeuser, wege, ziel };
    }
  }
  if (!beste) return null;
  const { haeuser, wege, ziel } = beste;
  const ketten = wege.map(({ vorher }) => {
    const kette = [];
    for (let k = ziel; k >= 0; k = vorher[k]) kette.unshift(glieder[k >> 1]);
    return kette;
  });
  const muster = {
    strategie, haeuser, zellen: [...new Set(ketten.flat().map(g => g.zelle))],
    ketten: ketten.map(kette => kette.map(g => ({ zelle: zellname(g.zelle), ziffer: g.ziffer }))),
    ziffern: ZIFFERN.filter(d => ketten.flat().some(g => g.ziffer === d)),
  };
  const { zelle, ziffer } = glieder[ziel >> 1];
  return ziel & 1 ? setzen(muster, zelle, ziffer) : entferneWerte(muster, [[zelle, ziffer]], kandidaten);
}

/** Kandidaten, von denen genau einer stimmt; bei einem Haus die Plätze einer Ziffer darin. */
interface Start { haeuser: number[][]; werte: [zelle: number, ziffer: number][] }

/** Je Zustand (Glied * 2, plus 1 für „steht“) die Zahl der Glieder der kürzesten Kette dorthin und der Zustand davor. */
interface Folgen { laenge: number[]; vorher: number[] }

/** Breitensuche über alles, was folgt, wenn der Kandidat stimmt; Übergänge wie bei suche. */
function folgenAb({ stark, schwach }: { stark: number[][]; schwach: number[][] }, start: number): Folgen {
  const laenge = Array<number>(stark.length * 2).fill(Infinity);
  const vorher = Array<number>(stark.length * 2).fill(-1);
  const schlange = [start * 2 + 1];
  laenge[schlange[0]] = 1;
  for (const k of schlange) {
    for (const j of (k & 1 ? schwach : stark)[k >> 1]) {
      const t = j * 2 + (k & 1 ? 0 : 1);
      if (laenge[t] < Infinity) continue;
      laenge[t] = laenge[k] + 1;
      vorher[t] = k;
      schlange.push(t);
    }
  }
  return { laenge, vorher };
}

/** Zellen mit n Kandidaten, zeilenweise; jeder Kandidat beginnt eine Kette. */
const zellstarts = (kandidaten: Notizen, n: number): Start[] =>
  ALLE_ZELLEN.filter(i => anzahl(kandidaten[i]) === n)
    .map(i => ({ haeuser: [], werte: ZIFFERN.filter(d => kandidaten[i] & (1 << d)).map(d => [i, d]) }));

/** Ziffern mit n Plätzen in einem Haus, nach Ziffer, dann Haus; jeder Platz beginnt eine Kette. */
const hausstarts = (kandidaten: Notizen, n: number): Start[] =>
  ZIFFERN.flatMap(d => HAEUSER.map(haus => ({ haus, plaetze: mitKandidat(haus, kandidaten, 1 << d) }))
    .filter(({ plaetze }) => plaetze.length === n)
    .map(({ haus, plaetze }) => ({ haeuser: [haus], werte: plaetze.map((i): [number, number] => [i, d]) })));

export const cellForcingChains: Strategie = ({ kandidaten }) => forcingChains(38, kandidaten, zellstarts(kandidaten, 3));
export const unitForcingChains: Strategie = ({ kandidaten }) => forcingChains(39, kandidaten, hausstarts(kandidaten, 3));
/** Wie Nr. 38 und 39 mit vier statt drei Möglichkeiten; bei gleicher Länge gelten Zellen vor Häusern. */
export const quadForcingChains: Strategie = ({ kandidaten }) =>
  forcingChains(41, kandidaten, [...zellstarts(kandidaten, 4), ...hausstarts(kandidaten, 4)]);
