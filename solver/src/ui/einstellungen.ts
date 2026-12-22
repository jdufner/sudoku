import { lesen, schreiben } from './speicher';

/** Darstellung der Kandidaten (REQ-0011): 3x3-Raster oder mittig und rechts oben. */
export type Darstellung = 'raster' | 'gruppen';
export const DARSTELLUNGEN: Record<Darstellung, string> = { raster: '3×3-Raster', gruppen: 'Mittig / Rechts oben' };

/** Eingabereihenfolge (REQ-0022): was zuerst gewählt wird. */
export type Reihenfolge = 'zelle' | 'ziffer';
export const REIHENFOLGEN: Record<Reihenfolge, string> = { zelle: 'Zelle → Ziffer', ziffer: 'Ziffer → Zelle' };

/** Schaltbare Hervorhebungen (REQ-0009, REQ-0010, REQ-0021); festhalten: nur Zellen mit Ziffer verschieben sie (OPL-0089). */
export const HERVORHEBUNGEN = {
  haus: 'Zeile, Spalte und Block der Auswahl',
  festhalten: '… nur bei gesetzten Ziffern',
  gleiche: 'Gleiche Ziffern',
  kandidaten: '… auch in den Kandidaten',
  gesperrt: 'Gesperrte Bereiche der Ziffer',
};
export type Hervorhebung = keyof typeof HERVORHEBUNGEN;

export const GROESSE = { min: 0.7, max: 2, schritt: 0.1 };

export type Aufbau = 'desktop' | 'handy';

/** Vom Spieler gewählt und im Browser gespeichert (REQ-0006). */
export interface Einstellungen {
  darstellung: Darstellung;
  reihenfolge: Reihenfolge;
  hervorhebung: Record<Hervorhebung, boolean>;
  /** Aufgeklappte Bereiche, je id; alle anderen sind zu (OPL-0083). */
  aufgeklappt: string[];
  /** Vom Spieler gewählter Aufbau; null: nach der Breite des Fensters (OPL-0084). */
  aufbau: Aufbau | null;
  /** Vergrößerung von Spielfeld und Eingabe, 1 ist normal (OPL-0085). */
  groesse: number;
  /** Falsche Ziffern sofort zeigen (OPL-0086). */
  pruefen: boolean;
}

const SCHLUESSEL = 'sudoku.einstellungen';

const vorgaben = (): Einstellungen => ({
  darstellung: 'raster',
  reihenfolge: 'zelle',
  hervorhebung: { haus: true, festhalten: false, gleiche: true, kandidaten: true, gesperrt: true },
  aufgeklappt: [],
  aufbau: null,
  groesse: 1,
  pruefen: false,
});

export const speichereEinstellungen = (e: Einstellungen) => schreiben(SCHLUESSEL, JSON.stringify(e));

export const leseEinstellungen = () => einstellungenAus(lesen(SCHLUESSEL));

/** Übernimmt jede gültige Angabe; für alles andere gelten die Vorgaben. */
export function einstellungenAus(json: string | null): Einstellungen {
  const ergebnis = vorgaben();
  try {
    const e = JSON.parse(json ?? '{}');
    if (e.darstellung in DARSTELLUNGEN) ergebnis.darstellung = e.darstellung;
    if (e.reihenfolge in REIHENFOLGEN) ergebnis.reihenfolge = e.reihenfolge;
    for (const h of Object.keys(HERVORHEBUNGEN) as Hervorhebung[]) {
      if (typeof e.hervorhebung?.[h] === 'boolean') ergebnis.hervorhebung[h] = e.hervorhebung[h];
    }
    if (Array.isArray(e.aufgeklappt)) ergebnis.aufgeklappt = e.aufgeklappt;
    if (e.aufbau === 'desktop' || e.aufbau === 'handy') ergebnis.aufbau = e.aufbau;
    if (e.groesse >= GROESSE.min && e.groesse <= GROESSE.max) ergebnis.groesse = Number(e.groesse);
    if (typeof e.pruefen === 'boolean') ergebnis.pruefen = e.pruefen;
  } catch {
    // Unlesbare Einstellungen: Es bleibt bei den Vorgaben.
  }
  return ergebnis;
}
