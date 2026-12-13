import { parse, type Spielfeld } from './spielfeld';

export type Grad = 'leicht' | 'schwierig' | 'teuflisch' | 'extrem' | 'letzter-ausweg';

/** Ein Eintrag der Monatsdatei, Rätsel und Lösung in Kurzschreibweise. */
export interface RaetselEintrag {
  raetsel: string;
  loesung: string;
}

/** Monatsdatei raetsel/JJJJ-MM.json: je Tag (JJJJ-MM-TT) und Grad ein Rätsel. */
export type Monatsdatei = Record<string, Partial<Record<Grad, RaetselEintrag>>>;

export interface Raetsel {
  tag: string;
  grad: Grad;
  vorgaben: Spielfeld;
  loesung: Spielfeld;
}

export function raetselAus(datei: Monatsdatei, tag: string, grad: Grad): Raetsel | null {
  const eintrag = datei[tag]?.[grad];
  if (!eintrag) return null;
  return { tag, grad, vorgaben: parse(eintrag.raetsel), loesung: parse(eintrag.loesung) };
}
