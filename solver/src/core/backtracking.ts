import { kandidaten, konflikte, ZELLEN, type Spielfeld } from './spielfeld';

/** Löst das Rätsel per Backtracking; null, wenn es keine Lösung gibt. */
export function loese(feld: Spielfeld): Spielfeld | null {
  return loesungen(feld, 1)?.[0] ?? null;
}

interface Suche {
  gefunden: Spielfeld[];
  max: number;
  /** Noch erlaubte Suchschritte. */
  schritte: number;
}

/**
 * Sucht bis zu max Lösungen; mit max = 2 lässt sich die Eindeutigkeit prüfen.
 * null, wenn die erlaubten Schritte nicht reichen und das Ergebnis deshalb offen ist.
 */
export function loesungen(feld: Spielfeld, max: number, maxSchritte = Infinity): Spielfeld[] | null {
  const suche: Suche = { gefunden: [], max, schritte: maxSchritte };
  if (konflikte(feld).size === 0 && !sucheAb([...feld], suche)) return null;
  return suche.gefunden;
}

/** Liefert false, wenn die Suche wegen zu vieler Schritte abgebrochen wurde. */
function sucheAb(f: Spielfeld, suche: Suche): boolean {
  if (suche.schritte-- <= 0) return false;
  // Die leere Zelle mit den wenigsten Kandidaten zuerst.
  let beste = -1;
  let besteKandidaten: number[] = [];
  for (let i = 0; i < ZELLEN; i++) {
    if (f[i] !== 0) continue;
    const k = kandidaten(f, i);
    if (k.length === 0) return true;
    if (beste === -1 || k.length < besteKandidaten.length) {
      beste = i;
      besteKandidaten = k;
    }
  }
  if (beste === -1) {
    suche.gefunden.push([...f]);
    return true;
  }
  for (const d of besteKandidaten) {
    f[beste] = d;
    if (!sucheAb(f, suche)) return false;
    if (suche.gefunden.length >= suche.max) break;
  }
  f[beste] = 0;
  return true;
}
