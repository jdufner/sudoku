import { kandidaten, konflikte, ZELLEN, type Spielfeld } from './spielfeld';

/** Löst das Rätsel per Backtracking; null, wenn es keine Lösung gibt. */
export function loese(feld: Spielfeld): Spielfeld | null {
  if (konflikte(feld).size > 0) return null;
  const f = [...feld];
  return suche(f) ? f : null;
}

function suche(f: Spielfeld): boolean {
  // Die leere Zelle mit den wenigsten Kandidaten zuerst.
  let beste = -1;
  let besteKandidaten: number[] = [];
  for (let i = 0; i < ZELLEN; i++) {
    if (f[i] !== 0) continue;
    const k = kandidaten(f, i);
    if (k.length === 0) return false;
    if (beste === -1 || k.length < besteKandidaten.length) {
      beste = i;
      besteKandidaten = k;
    }
  }
  if (beste === -1) return true;
  for (const d of besteKandidaten) {
    f[beste] = d;
    if (suche(f)) return true;
  }
  f[beste] = 0;
  return false;
}
