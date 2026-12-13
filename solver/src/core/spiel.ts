import type { Spielfeld } from './spielfeld';

/** Spielstand: Vorgaben des Rätsels und die Ziffern des Spielers. */
export interface Spiel {
  vorgaben: Spielfeld;
  werte: Spielfeld;
}

export function neuesSpiel(vorgaben: Spielfeld): Spiel {
  return { vorgaben, werte: [...vorgaben] };
}

/** Setzt eine Ziffer (0 leert die Zelle); vorgegebene Zellen bleiben unverändert. */
export function setzeZiffer(spiel: Spiel, i: number, ziffer: number): Spiel {
  if (spiel.vorgaben[i] !== 0) return spiel;
  const werte = [...spiel.werte];
  werte[i] = ziffer;
  return { ...spiel, werte };
}
