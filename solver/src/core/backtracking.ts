import { kandidaten, konflikte, ZELLEN, type Spielfeld } from './spielfeld';

/** Löst das Rätsel per Backtracking; null, wenn es keine Lösung gibt. */
export function loese(feld: Spielfeld): Spielfeld | null {
  return loesungen(feld, 1)[0] ?? null;
}

/** Sucht bis zu max Lösungen; mit max = 2 lässt sich die Eindeutigkeit prüfen. */
export function loesungen(feld: Spielfeld, max: number): Spielfeld[] {
  const gefunden: Spielfeld[] = [];
  if (konflikte(feld).size === 0) suche([...feld], gefunden, max);
  return gefunden;
}

function suche(f: Spielfeld, gefunden: Spielfeld[], max: number) {
  // Die leere Zelle mit den wenigsten Kandidaten zuerst.
  let beste = -1;
  let besteKandidaten: number[] = [];
  for (let i = 0; i < ZELLEN; i++) {
    if (f[i] !== 0) continue;
    const k = kandidaten(f, i);
    if (k.length === 0) return;
    if (beste === -1 || k.length < besteKandidaten.length) {
      beste = i;
      besteKandidaten = k;
    }
  }
  if (beste === -1) {
    gefunden.push([...f]);
    return;
  }
  for (const d of besteKandidaten) {
    f[beste] = d;
    suche(f, gefunden, max);
    if (gefunden.length >= max) break;
  }
  f[beste] = 0;
}
