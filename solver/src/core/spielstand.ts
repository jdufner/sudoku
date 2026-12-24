import { format, konflikte, parse, ZELLEN, type Spielfeld } from './spielfeld';
import { MAX_FARBEN, neuesSpiel, type Notizen, type Spiel } from './spiel';
import { mitHilfe, STUFEN, type Stufe } from './hilfe';
import { GRADE, type Grad, type Raetsel } from './raetsel';

/**
 * Version des Formats (OPL-0045). Nach einer Änderung, mit der ältere Stände nicht mehr lesbar wären,
 * erhöhen und die älteren in laden umwandeln.
 */
const VERSION = 2;

/** Namen der Grade in Version 1, die jetzt anders heißen (OPL-0067). */
const GRADE_V1: Record<string, Grad> = { schwierig: 'mittel', teuflisch: 'schwierig' };

/** Gespeichertes Spiel als JSON (REQ-0006); der Verlauf für „Rückgängig“ gehört nicht dazu. */
interface Spielstand {
  /** Fehlt in Ständen von vor der Einführung; sie entsprechen Version 1. */
  version?: number;
  raetsel: string;
  herkunft: Raetsel['herkunft'];
  /** Nur bei Tagesrätseln. */
  tag?: string;
  /** Fehlt bei importierten Rätseln, solange er unbekannt ist. */
  grad?: Grad;
  ziffern: string;
  kandidaten: Notizen;
  mittig: Notizen;
  /** Fehlt in Ständen von vor der Lösungshilfe. */
  ausgeschlossen?: Notizen;
  farben: number[][];
  kandidatenfarben: Record<number, number>;
  /** Spielzeit in ganzen Sekunden (REQ-0004). */
  zeit: number;
  /** Höchste Stufe der Lösungshilfe, die der Spieler gesehen hat; fehlt ohne Hilfe. */
  hilfestufe?: Stufe;
  status: Status;
  /** Zeitpunkt der letzten Änderung, ISO 8601. */
  datum: string;
  /** Nur noch in älteren Ständen: das erste bzw. beste Ergebnis; fehlt auch in gelösten Ständen von vor seiner Einführung. */
  ergebnis?: Ergebnis;
  /** Jede Lösung des Rätsels, älteste zuerst; fehlt in älteren Ständen (OPL-0093). */
  loesungen?: Ergebnis[];
}

/** Eine Lösung des Rätsels (OPL-0082, OPL-0093). */
export interface Ergebnis {
  /** Spielzeit in ganzen Sekunden. */
  zeit: number;
  hilfestufe?: Stufe;
  /** Zeitpunkt der Lösung, ISO 8601. */
  datum: string;
}

export type Status = 'begonnen' | 'geloest';

export interface Gespeichert {
  raetsel: Raetsel;
  spiel: Spiel;
  zeit: number;
  hilfestufe: Stufe | null;
  status: Status;
  datum: string;
  /** Jede Lösung, älteste zuerst; ein erneutes Spiel löscht sie nicht (OPL-0093). */
  loesungen: Ergebnis[];
  /** Die beste Lösung; null, solange das Rätsel nie gelöst war (OPL-0092). */
  ergebnis: Ergebnis | null;
}

/** Alle Zellen gesetzt und ohne Regelkonflikt. */
export const geloest = (werte: Spielfeld) => werte.every(d => d !== 0) && konflikte(werte).size === 0;

/** Kennung, unter der das Spiel gespeichert wird; je Rätsel eine. */
export const kennung = (r: Raetsel) => (r.herkunft === 'tagesraetsel' ? `${r.tag}.${r.grad}` : `import.${format(r.vorgaben)}`);

/** vorher ist der schon gespeicherte Stand; wird das Spiel mit diesem Stand gelöst, kommt die Lösung zu den bisherigen. */
export function speichern(raetsel: Raetsel, spiel: Spiel, zeit: number, hilfestufe: Stufe | null, datum: Date,
  vorher: Pick<Gespeichert, 'status' | 'loesungen'> | null = null): string {
  const { vorgaben, ...herkunft } = raetsel;
  const stand: Spielstand = {
    version: VERSION,
    raetsel: format(vorgaben),
    ...herkunft,
    ziffern: format(spiel.werte),
    kandidaten: spiel.kandidaten,
    mittig: spiel.mittig,
    ausgeschlossen: spiel.ausgeschlossen,
    farben: spiel.farben,
    kandidatenfarben: spiel.kandidatenfarben,
    zeit: Math.floor(zeit),
    hilfestufe: hilfestufe ?? undefined,
    status: geloest(spiel.werte) ? 'geloest' : 'begonnen',
    datum: datum.toISOString(),
  };
  const neu = vorher?.status === 'geloest' ? undefined : ergebnisAus(stand);
  stand.loesungen = [...(vorher?.loesungen ?? []), ...(neu ? [neu] : [])];
  return JSON.stringify(stand);
}

/** Die beste Lösung; null, wenn es keine gibt. */
export const beste = (loesungen: Ergebnis[]): Ergebnis | null =>
  loesungen.reduce<Ergebnis | null>((b, e) => (!b || besser(e, b) ? e : b), null);

/** Ohne Hilfe schlägt mit Hilfe, sonst zählt die kürzere Dauer (OPL-0092). */
function besser(a: Ergebnis, b: Ergebnis): boolean {
  const [ohneA, ohneB] = [a, b].map(e => !mitHilfe(e.hilfestufe ?? null));
  return ohneA !== ohneB ? ohneA : a.zeit < b.zeit;
}

const ergebnisAus = ({ status, zeit, hilfestufe, datum }: Pick<Spielstand, 'status' | 'zeit' | 'hilfestufe' | 'datum'>): Ergebnis | undefined =>
  (status === 'geloest' ? { zeit, hilfestufe, datum } : undefined);

/** Liest ein gespeichertes Spiel; null, wenn es unlesbar ist oder von einer neueren Version der App stammt. */
export function laden(json: string): Gespeichert | null {
  try {
    const stand = JSON.parse(json) as Spielstand;
    const { version = 1 } = stand;
    if (version !== 1 && version !== VERSION) return null;
    if (version === 1 && stand.grad) stand.grad = GRADE_V1[stand.grad] ?? stand.grad;
    const vorgaben = parse(stand.raetsel);
    const werte = parse(stand.ziffern);
    if (vorgaben.some((d, i) => d !== 0 && d !== werte[i])) return null;
    if (!istNotizen(stand.kandidaten) || !istNotizen(stand.mittig)) return null;
    // Ältere Stände haben weder Farben noch Zeit oder Ausschlüsse.
    const { farben, kandidatenfarben, ausgeschlossen } = { ...neuesSpiel(vorgaben), ...stand };
    const zeit = stand.zeit ?? 0;
    const hilfestufe = stand.hilfestufe ?? null;
    if (hilfestufe !== null && !STUFEN.includes(hilfestufe)) return null;
    if (!istNotizen(ausgeschlossen)) return null;
    if (!istFarben(farben) || !Object.values(kandidatenfarben).every(istFarbe)) return null;
    if (!Number.isFinite(zeit) || zeit < 0 || Number.isNaN(Date.parse(stand.datum))) return null;
    const status = geloest(werte) ? 'geloest' : 'begonnen';
    const altes = stand.ergebnis ?? ergebnisAus({ status, zeit, hilfestufe: hilfestufe ?? undefined, datum: stand.datum });
    const loesungen = stand.loesungen ?? (altes ? [altes] : []);
    if (!Array.isArray(loesungen) || !loesungen.every(istErgebnis)) return null;
    const raetsel = raetselVon(stand, vorgaben);
    return raetsel && {
      raetsel,
      spiel: { vorgaben, werte, kandidaten: stand.kandidaten, mittig: stand.mittig, ausgeschlossen, farben, kandidatenfarben },
      zeit,
      hilfestufe,
      status,
      datum: stand.datum,
      loesungen,
      ergebnis: beste(loesungen),
    };
  } catch {
    return null;
  }
}

function raetselVon({ herkunft, tag, grad }: Spielstand, vorgaben: Spielfeld): Raetsel | null {
  if (herkunft === 'import') return grad && !GRADE.includes(grad) ? null : { herkunft, ...(grad && { grad }), vorgaben };
  if (herkunft !== 'tagesraetsel' || !/^\d{4}-\d\d-\d\d$/.test(tag!) || !GRADE.includes(grad!)) return null;
  return { herkunft, tag: tag!, grad: grad!, vorgaben };
}

/** Anteil der vom Spieler gefüllten Zellen in Prozent, abgerundet. */
export function fuellgrad({ vorgaben, werte }: Spiel): number {
  const frei = vorgaben.filter(d => d === 0).length;
  const offen = werte.filter(d => d === 0).length;
  return frei === 0 ? 100 : Math.floor((100 * (frei - offen)) / frei);
}

/** Spielzeit als MM:SS, ab einer Stunde H:MM:SS. */
export function formatZeit(sekunden: number): string {
  const s = Math.floor(sekunden);
  const zwei = (n: number) => String(n).padStart(2, '0');
  const rest = `${zwei(Math.floor(s / 60) % 60)}:${zwei(s % 60)}`;
  return s < 3600 ? rest : `${Math.floor(s / 3600)}:${rest}`;
}

/** Spielzeit mit Einheit, damit sie nicht wie eine Uhrzeit aussieht (OPL-0081). */
export const formatDauer = (sekunden: number) => `${formatZeit(sekunden)}\u00a0${sekunden < 3600 ? 'min' : 'h'}`;

const istErgebnis = (e: Ergebnis) => typeof e === 'object' && e !== null && istGueltig(e);

const istGueltig = ({ zeit, hilfestufe, datum }: Ergebnis) =>
  Number.isFinite(zeit) && zeit >= 0 && !Number.isNaN(Date.parse(datum)) && (hilfestufe === undefined || STUFEN.includes(hilfestufe));

const istNotizen = (n: unknown): n is Notizen =>
  Array.isArray(n) && n.length === ZELLEN && n.every(m => Number.isInteger(m) && m >= 0 && m < 1 << 10);

const istFarbe = (f: unknown) => Number.isInteger(f) && (f as number) >= 1 && (f as number) <= 9;

const istFarben = (n: unknown): n is number[][] =>
  Array.isArray(n) && n.length === ZELLEN && n.every(f => Array.isArray(f) && f.length <= MAX_FARBEN && f.every(istFarbe));
