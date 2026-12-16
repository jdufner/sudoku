import { loesungen } from './backtracking';
import { konflikte, parse, zellname, type Spielfeld } from './spielfeld';

export const GRADE = ['leicht', 'schwierig', 'teuflisch', 'extrem', 'letzter-ausweg'] as const;
export type Grad = (typeof GRADE)[number];

/** Ein Eintrag der Monatsdatei, das Rätsel in Kurzschreibweise. */
export interface RaetselEintrag {
  raetsel: string;
}

/**
 * Monatsdatei raetsel/JJJJ-MM.json: je Tag (JJJJ-MM-TT) und Grad ein Rätsel. Andere Schlüssel, etwa „erzeugung“ mit Startwert und
 * Muster des generator, gehören nicht zu den Tagen.
 */
export type Monatsdatei = Record<string, Partial<Record<Grad, RaetselEintrag>>>;

/** Die Tage der Monatsdatei, aufsteigend. */
export const tage = (datei: Monatsdatei) => Object.keys(datei).filter(s => /^\d{4}-\d{2}-\d{2}$/.test(s)).sort();

export interface Tagesraetsel {
  herkunft: 'tagesraetsel';
  tag: string;
  grad: Grad;
  vorgaben: Spielfeld;
}

/** Vom Spieler importiert. */
export interface Importraetsel {
  herkunft: 'import';
  /** Fehlt, solange er nicht ermittelt ist oder die Strategien dafür nicht reichen (REQ-0008). */
  grad?: Grad;
  vorgaben: Spielfeld;
}

export type Raetsel = Tagesraetsel | Importraetsel;

export function raetselAus(datei: Monatsdatei, tag: string, grad: Grad): Tagesraetsel | null {
  const eintrag = datei[tag]?.[grad];
  return eintrag ? { herkunft: 'tagesraetsel', tag, grad, vorgaben: parse(eintrag.raetsel) } : null;
}

/**
 * Grenze für die Prüfung beim Import (OPL-0044), damit sie die Oberfläche nicht blockiert.
 * Übliche Rätsel brauchen unter 10.000 Schritte, das aufwendigste geprüfte eindeutige rund 120.000.
 */
const MAX_SCHRITTE = 200_000;

/** Prüft ein Rätsel in Kurzschreibweise; Leerzeichen und Zeilenumbrüche sind erlaubt (REQ-0008). */
export function importiere(text: string): Importraetsel | { fehler: string } {
  let vorgaben: Spielfeld;
  try {
    vorgaben = parse(text.replace(/\s/g, ''));
  } catch (e) {
    return { fehler: (e as Error).message };
  }
  const doppelt = [...konflikte(vorgaben)];
  if (doppelt.length) return { fehler: `Gleiche Ziffern im selben Haus: ${doppelt.map(zellname).join(', ')}.` };
  const gefunden = loesungen(vorgaben, 2, MAX_SCHRITTE);
  if (!gefunden) return { fehler: 'Die Prüfung ist zu aufwendig. Vermutlich ist das Rätsel nicht lösbar oder nicht eindeutig.' };
  if (gefunden.length === 0) return { fehler: 'Das Rätsel ist nicht lösbar.' };
  if (gefunden.length > 1) return { fehler: 'Das Rätsel hat mehrere Lösungen.' };
  return { herkunft: 'import', vorgaben };
}
