/** Platzbedarf in Pixeln bei Größe 1, passend zu style.css. */
const FELD = 480, FELD_MIT_EINGABE = 840, KOPF = 90;
const EINGABE = 320, LEISTE = 320, RAND = 56, RAND_NEBEN = 110;
const SCHMAL = 768;

export interface Aufteilung {
  /** Eingabe unter dem Spielfeld, daneben über der Seitenleiste oder in eigener Spalte zwischen beiden. */
  eingabe: 'unten' | 'neben' | 'spalte';
  /** Größte Vergrößerung, bei der Spielfeld und Eingabe noch in das Fenster passen; mindestens 1. */
  hoechstens: number;
}

/** Aufteilung des Desktop-Aufbaus: Passt die Eingabe nicht ganz unter das Spielfeld, rückt sie daneben (OPL-0084, OPL-0085). */
export function aufteilung(breite: number, hoehe: number, groesse: number): Aufteilung {
  const passtDarunter = (g: number) => hoehe >= KOPF + FELD_MIT_EINGABE * g;
  const passtDaneben = breite >= RAND_NEBEN + (FELD + EINGABE) * groesse;
  // Nur wegen der Vergrößerung rückt sie nicht daneben, wenn das Spielfeld dort kleiner würde.
  const neben = breite >= SCHMAL && !passtDarunter(groesse) && (passtDaneben || !passtDarunter(Math.min(groesse, 1)));
  if (!neben) {
    const hoch = breite < SCHMAL ? Infinity : (hoehe - KOPF) / FELD_MIT_EINGABE;
    return { eingabe: 'unten', hoechstens: Math.max(1, Math.min((breite - RAND) / FELD, hoch)) };
  }
  return {
    eingabe: breite >= RAND_NEBEN + (FELD + EINGABE) * groesse + LEISTE ? 'spalte' : 'neben',
    hoechstens: Math.max(1, Math.min((breite - RAND_NEBEN) / (FELD + EINGABE), (hoehe - KOPF) / FELD)),
  };
}

/** Höhe der Eingabe im Handy-Aufbau bei Größe 1. */
const EINGABE_HANDY = 184;

/**
 * Größte Vergrößerung im Handy-Aufbau, bei der alles ohne Scrollen passt; mindestens 1. Füllt das Spielfeld die Breite aus, wächst
 * nur noch die Eingabe.
 */
export function hoechstensAufHandy(breite: number, hoehe: number): number {
  const frei = hoehe - KOPF;
  return Math.max(1, (frei - breite) / EINGABE_HANDY, frei / (Math.min(FELD, breite) + EINGABE_HANDY));
}
