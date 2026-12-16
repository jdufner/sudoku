import type { Notizen } from '../spiel';
import { HAEUSER } from '../spielfeld';
import { ALLE_ZELLEN, entfernen, gemeinsameNachbarn, mitKandidat, setzen, sieht, ZIFFERN, type Schritt, type Strategie } from './gemeinsam';

/** Zellen mit der Ziffer und ihre Verbindungen: stark, wenn ein Haus die Ziffer nur in beiden hat; schwach, wenn sie sich sehen. */
function verbindungen(kandidaten: Notizen, m: number) {
  const zellen = ALLE_ZELLEN.filter(i => kandidaten[i] & m);
  const stark = new Map(zellen.map(i => [i, new Set<number>()]));
  for (const haus of HAEUSER) {
    const plaetze = mitKandidat(haus, kandidaten, m);
    if (plaetze.length === 2) {
      stark.get(plaetze[0])!.add(plaetze[1]);
      stark.get(plaetze[1])!.add(plaetze[0]);
    }
  }
  return {
    zellen,
    stark: new Map([...stark].map(([i, s]) => [i, [...s].sort((a, b) => a - b)])),
    schwach: new Map(zellen.map(i => [i, zellen.filter(j => sieht(i, j))])),
  };
}

type Verbindungen = ReturnType<typeof verbindungen>;

/**
 * Kürzeste abwechselnde Kette als Breitensuche über Zustände: Zelle und ob die Ziffer dort steht. Von „steht nicht“ führt eine
 * starke Verbindung zu „steht“, von „steht“ eine schwache zu „steht nicht“. Liefert die Zellen ab der Startzelle ohne deren
 * Wiederholung am Ende. Mit erster ist der erste Schritt festgelegt, und die Kette darf nicht über ihn zurückführen.
 */
function suche({ stark, schwach }: Verbindungen, start: number, steht: boolean, zielSteht: boolean, erster?: number): number[] | null {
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
    const zellen = [];
    for (let s: number | undefined = k; s !== undefined; s = vorher.get(s)) zellen.unshift(s >> 1);
    return zellen;
  };
  for (let n = 0; n < schlange.length; n++) {
    const k = schlange[n];
    const [i, s] = [k >> 1, (k & 1) === 1];
    for (const j of (s ? schwach : stark).get(i)!) {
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

/** Häuser der Verbindungen zwischen benachbarten Zellen der geschlossenen Kette; stark gibt an, ob die erste Verbindung stark ist. */
function verbindungshaeuser(kette: number[], kandidaten: Notizen, m: number, stark: boolean): number[][] {
  return kette.map((i, k) => {
    const j = kette[(k + 1) % kette.length];
    const enthaelt = (haus: number[]) => haus.includes(i) && haus.includes(j);
    const istStark = (k % 2 === 0) === stark;
    return HAEUSER.find(haus => enthaelt(haus) && (!istStark || mitKandidat(haus, kandidaten, m).length === 2))!;
  });
}

/**
 * X-Cycles nach den Nice-Loop-Regeln: Regel 1, geschlossene Schleife: Von zwei benachbarten Zellen ist genau eine richtig.
 * Regel 2: Fehlte die Ziffer in der Startzelle, stünde sie am Ende doch dort. Regel 3: Stünde sie dort, fehlte sie am Ende.
 * Je Ziffer gilt die kürzeste Kette, bei gleicher Länge die erste Startzelle, dort Regel 1 vor 2 vor 3 (OPL-0057).
 */
export const xCycles: Strategie = ({ kandidaten }) => {
  for (const ziffer of ZIFFERN) {
    const m = 1 << ziffer;
    const v = verbindungen(kandidaten, m);
    let beste: { laenge: number; schritt: Schritt } | null = null;
    const nimm = (kette: number[] | null, stark: boolean, schritt: (kette: number[], muster: Parameters<typeof setzen>[0]) => Schritt | null) => {
      if (!kette || (beste && beste.laenge <= kette.length)) return;
      const muster = { strategie: 17, haeuser: verbindungshaeuser(kette, kandidaten, m, stark), zellen: kette, ziffern: [ziffer] };
      const gefunden = schritt(kette, muster);
      if (gefunden) beste = { laenge: kette.length, schritt: gefunden };
    };
    for (const c of v.zellen) {
      for (const erster of v.stark.get(c)!) {
        nimm(suche(v, c, false, false, erster), true, (kette, muster) => {
          const ziele = kette.flatMap((i, k) => gemeinsameNachbarn(i, kette[(k + 1) % kette.length])).filter(i => !kette.includes(i));
          return entfernen(muster, ziele, kandidaten, m);
        });
      }
      nimm(suche(v, c, false, true), true, (_, muster) => setzen(muster, c, ziffer));
      nimm(suche(v, c, true, false), false, (_, muster) => entfernen(muster, [c], kandidaten, m));
    }
    if (beste) return (beste as { schritt: Schritt }).schritt;
  }
  return null;
};
