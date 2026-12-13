import { NACHBARN, ZELLEN, type Spielfeld } from './spielfeld';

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
}

export type Modus = 'ziffer' | 'kandidat' | 'mittig';

const leer = (): number[] => Array(ZELLEN).fill(0);

export function neuesSpiel(vorgaben: Spielfeld): Spiel {
  return { vorgaben, werte: [...vorgaben], kandidaten: leer(), mittig: leer() };
}

export const notiert = (notizen: Notizen, i: number): number[] =>
  [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(d => notizen[i] & (1 << d));

/** Gibt Ziffer oder Kandidat je nach Modus ein; ist sie schon gesetzt, wird sie entfernt. */
export function eingeben(spiel: Spiel, i: number, modus: Modus, ziffer: number): Spiel {
  if (modus === 'ziffer') return setzeZiffer(spiel, i, spiel.werte[i] === ziffer ? 0 : ziffer);
  if (spiel.werte[i] !== 0) return spiel;
  const gruppe = modus === 'kandidat' ? 'kandidaten' : 'mittig';
  return { ...spiel, [gruppe]: spiel[gruppe].with(i, spiel[gruppe][i] ^ (1 << ziffer)) };
}

/**
 * Setzt eine Ziffer (0 entfernt sie); vorgegebene Zellen bleiben unverändert.
 * Eine gesetzte Ziffer entfernt die Kandidaten der Zelle und sich selbst aus den Kandidaten der Nachbarn.
 */
function setzeZiffer(spiel: Spiel, i: number, ziffer: number): Spiel {
  if (spiel.vorgaben[i] !== 0) return spiel;
  const werte = spiel.werte.with(i, ziffer);
  if (ziffer === 0) return { ...spiel, werte };
  const bereinigt = (notizen: Notizen) => {
    const n = notizen.with(i, 0);
    for (const j of NACHBARN[i]) n[j] &= ~(1 << ziffer);
    return n;
  };
  return { ...spiel, werte, kandidaten: bereinigt(spiel.kandidaten), mittig: bereinigt(spiel.mittig) };
}

/** Entfernt Ziffer und alle Kandidaten der Zelle (REQ-0025). */
export function leeren(spiel: Spiel, i: number): Spiel {
  if (spiel.vorgaben[i] !== 0 || (!spiel.werte[i] && !spiel.kandidaten[i] && !spiel.mittig[i])) return spiel;
  return {
    ...spiel,
    werte: spiel.werte.with(i, 0),
    kandidaten: spiel.kandidaten.with(i, 0),
    mittig: spiel.mittig.with(i, 0),
  };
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
