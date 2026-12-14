import { kandidaten as moeglich, NACHBARN, ZELLEN, type Spielfeld } from './spielfeld';

/** Kandidaten je Zelle als Bitmaske: Bit d gesetzt = Ziffer d ist notiert. */
export type Notizen = number[];

/** Spielstand. Änderungen liefern ein neues Objekt; ohne Wirkung dasselbe. */
export interface Spiel {
  vorgaben: Spielfeld;
  werte: Spielfeld;
  /** Kandidaten im 3x3-Raster bzw. rechts oben (REQ-0011). */
  kandidaten: Notizen;
  /** Zusätzliche Kandidaten mittig in der Zelle (REQ-0011). */
  mittig: Notizen;
  /** Kandidaten, die Schritte der Lösungshilfe entfernt haben; unabhängig von den Notizen (REQ-0014). */
  ausgeschlossen: Notizen;
  /** Je Zelle höchstens 2 Farben 1–9, die ältere zuerst (REQ-0012). */
  farben: number[][];
  /** Farbe 1–9 einzelner Kandidaten, Schlüssel siehe kandidatSchluessel (REQ-0029). */
  kandidatenfarben: Record<number, number>;
}

/** Eine Eingabe; wert ist je nach Modus Ziffer, Kandidat oder Farbe. */
export type Eingabe =
  | { modus: 'ziffer' | 'kandidat' | 'mittig' | 'farbe'; wert: number }
  | { modus: 'kandidatenfarbe'; wert: number; farbe: number };

export type Modus = Eingabe['modus'];

export const MAX_FARBEN = 2;

const leer = (): number[] => Array(ZELLEN).fill(0);

export function neuesSpiel(vorgaben: Spielfeld): Spiel {
  return {
    vorgaben, werte: [...vorgaben], kandidaten: leer(), mittig: leer(), ausgeschlossen: leer(),
    farben: leer().map(() => []), kandidatenfarben: {},
  };
}

export const notiert = (notizen: Notizen, i: number): number[] =>
  [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(d => notizen[i] & (1 << d));

export const kandidatSchluessel = (i: number, ziffer: number) => i * 10 + ziffer;

/**
 * Ob die Eingabe in den Zellen entfernt wird: Haben alle sie schon, wird sie entfernt,
 * sonst überall gesetzt (REQ-0023). null, wenn sie in keiner Zelle möglich ist.
 */
export function wirdEntfernt(spiel: Spiel, zellen: number[], eingabe: Eingabe): boolean | null {
  const ziele = zellen.filter(i => moeglichIn(spiel, i, eingabe));
  return ziele.length === 0 ? null : ziele.every(i => hat(spiel, i, eingabe));
}

/** Setzt oder entfernt die Eingabe in allen Zellen, in denen sie möglich ist. */
export function eingeben(spiel: Spiel, zellen: number[], eingabe: Eingabe, entfernen = wirdEntfernt(spiel, zellen, eingabe)): Spiel {
  if (entfernen === null) return spiel;
  return bereinigt(zellen
    .filter(i => moeglichIn(spiel, i, eingabe))
    .filter(i => hat(spiel, i, eingabe) === entfernen)
    .reduce((s, i) => umschalten(s, i, eingabe, entfernen), spiel));
}

function moeglichIn(s: Spiel, i: number, e: Eingabe): boolean {
  switch (e.modus) {
    case 'ziffer': return s.vorgaben[i] === 0;
    case 'kandidat':
    case 'mittig': return s.werte[i] === 0;
    case 'farbe': return true;
    case 'kandidatenfarbe': return istNotiert(s, i, e.wert);
  }
}

function hat(s: Spiel, i: number, e: Eingabe): boolean {
  switch (e.modus) {
    case 'ziffer': return s.werte[i] === e.wert;
    case 'kandidat': return (s.kandidaten[i] & (1 << e.wert)) !== 0;
    case 'mittig': return (s.mittig[i] & (1 << e.wert)) !== 0;
    case 'farbe': return s.farben[i].includes(e.wert);
    case 'kandidatenfarbe': return s.kandidatenfarben[kandidatSchluessel(i, e.wert)] === e.farbe;
  }
}

function umschalten(s: Spiel, i: number, e: Eingabe, entfernen: boolean): Spiel {
  switch (e.modus) {
    case 'ziffer': return setzeZiffer(s, i, entfernen ? 0 : e.wert);
    case 'kandidat':
    case 'mittig': {
      const gruppe = e.modus === 'kandidat' ? 'kandidaten' : 'mittig';
      // Ein neu notierter Kandidat ist nicht mehr ausgeschlossen (REQ-0014).
      const ausgeschlossen = entfernen ? s.ausgeschlossen : s.ausgeschlossen.with(i, s.ausgeschlossen[i] & ~(1 << e.wert));
      return { ...s, ausgeschlossen, [gruppe]: s[gruppe].with(i, s[gruppe][i] ^ (1 << e.wert)) };
    }
    case 'farbe': {
      const f = s.farben[i];
      // Eine dritte Farbe ersetzt die älteste.
      return { ...s, farben: s.farben.with(i, entfernen ? f.filter(x => x !== e.wert) : [...f, e.wert].slice(-MAX_FARBEN)) };
    }
    case 'kandidatenfarbe': {
      const { [kandidatSchluessel(i, e.wert)]: _, ...rest } = s.kandidatenfarben;
      return { ...s, kandidatenfarben: entfernen ? rest : { ...rest, [kandidatSchluessel(i, e.wert)]: e.farbe } };
    }
  }
}

/**
 * Setzt eine Ziffer (0 entfernt sie). Eine gesetzte Ziffer entfernt die Kandidaten
 * der Zelle und sich selbst aus den Kandidaten der Nachbarn (OPL-0036).
 */
function setzeZiffer(spiel: Spiel, i: number, ziffer: number): Spiel {
  const werte = spiel.werte.with(i, ziffer);
  if (ziffer === 0) return { ...spiel, werte };
  const ohneZiffer = (notizen: Notizen) => {
    const n = notizen.with(i, 0);
    for (const j of NACHBARN[i]) n[j] &= ~(1 << ziffer);
    return n;
  };
  return { ...spiel, werte, kandidaten: ohneZiffer(spiel.kandidaten), mittig: ohneZiffer(spiel.mittig) };
}

const istNotiert = (s: Spiel, i: number, ziffer: number) => ((s.kandidaten[i] | s.mittig[i]) & (1 << ziffer)) !== 0;

/** Mit einem Kandidaten entfällt auch seine Farbe. */
function bereinigt(spiel: Spiel): Spiel {
  const alle = Object.entries(spiel.kandidatenfarben);
  const gueltig = alle.filter(([k]) => istNotiert(spiel, Math.floor(Number(k) / 10), Number(k) % 10));
  return gueltig.length === alle.length ? spiel : { ...spiel, kandidatenfarben: Object.fromEntries(gueltig) };
}

/** Entfernt Ziffer, Kandidaten und Farben der Zellen; vorgegebene Ziffern bleiben (REQ-0025). */
export function leeren(spiel: Spiel, zellen: number[]): Spiel {
  const ziele = zellen.filter(i =>
    spiel.werte[i] !== spiel.vorgaben[i] || spiel.kandidaten[i] || spiel.mittig[i] || spiel.farben[i].length);
  if (ziele.length === 0) return spiel;
  return bereinigt(ziele.reduce((s, i) => ({
    ...s,
    werte: s.werte.with(i, s.vorgaben[i]),
    kandidaten: s.kandidaten.with(i, 0),
    mittig: s.mittig.with(i, 0),
    farben: s.farben.with(i, []),
  }), spiel));
}

/** Ersetzt die Kandidaten aller leeren Zellen durch die nach den Regeln möglichen und hebt die Ausschlüsse auf; mittige bleiben (REQ-0013). */
export function ermitteln(spiel: Spiel): Spiel {
  const neu = spiel.werte.map((_, i) => moeglich(spiel.werte, i).reduce((m, d) => m | (1 << d), 0));
  return neu.every((m, i) => m === spiel.kandidaten[i]) ? spiel : bereinigt({ ...spiel, kandidaten: neu, ausgeschlossen: leer() });
}

export type Reset = 'kandidaten' | 'kandidaten-und-ziffern' | 'farben';

/** Löscht auf dem ganzen Spielfeld; vorgegebene Ziffern bleiben (REQ-0024). */
export function zuruecksetzen(spiel: Spiel, was: Reset): Spiel {
  const { farben, kandidatenfarben, kandidaten, mittig, ausgeschlossen, werte } = neuesSpiel(spiel.vorgaben);
  const neu: Spiel = was === 'farben'
    ? { ...spiel, farben, kandidatenfarben }
    : { ...spiel, kandidaten, mittig, ausgeschlossen, kandidatenfarben, werte: was === 'kandidaten' ? spiel.werte : werte };
  return JSON.stringify(neu) === JSON.stringify(spiel) ? spiel : neu;
}

/** Spielstand mit den früheren Ständen für „Rückgängig“ (REQ-0005). */
export interface Partie {
  spiel: Spiel;
  verlauf: Spiel[];
}

/** Übernimmt den neuen Stand als einen Schritt; ohne Änderung entsteht kein Schritt. */
export function ziehen(partie: Partie, neu: Spiel): Partie {
  return neu === partie.spiel ? partie : { spiel: neu, verlauf: [...partie.verlauf, partie.spiel] };
}

export function rueckgaengig(partie: Partie): Partie {
  const spiel = partie.verlauf.at(-1);
  return spiel ? { spiel, verlauf: partie.verlauf.slice(0, -1) } : partie;
}
