import { format, konflikte, parse, ZELLEN, type Spielfeld } from './spielfeld';
import type { Notizen, Spiel } from './spiel';
import type { Grad } from './raetsel';

/** Gespeichertes Spiel (REQ-0006); der Verlauf für „Rückgängig“ gehört nicht dazu. */
export interface Spielstand {
  raetsel: string;
  herkunft: 'tagesraetsel';
  tag: string;
  grad: Grad;
  ziffern: string;
  kandidaten: Notizen;
  mittig: Notizen;
  status: 'begonnen' | 'geloest';
  /** Zeitpunkt der letzten Änderung, ISO 8601. */
  datum: string;
}

/** Alle Zellen gesetzt und ohne Regelkonflikt. */
export const geloest = (werte: Spielfeld) => werte.every(d => d !== 0) && konflikte(werte).size === 0;

export function speichern(spiel: Spiel, tag: string, grad: Grad, datum: Date): string {
  const stand: Spielstand = {
    raetsel: format(spiel.vorgaben),
    herkunft: 'tagesraetsel',
    tag,
    grad,
    ziffern: format(spiel.werte),
    kandidaten: spiel.kandidaten,
    mittig: spiel.mittig,
    status: geloest(spiel.werte) ? 'geloest' : 'begonnen',
    datum: datum.toISOString(),
  };
  return JSON.stringify(stand);
}

/** Liest ein gespeichertes Spiel; null, wenn es unlesbar ist oder zu einem anderen Rätsel gehört. */
export function laden(json: string, vorgaben: Spielfeld): Spiel | null {
  try {
    const stand = JSON.parse(json) as Spielstand;
    const werte = parse(stand.ziffern);
    if (stand.raetsel !== format(vorgaben) || vorgaben.some((d, i) => d !== 0 && d !== werte[i])) return null;
    if (!istNotizen(stand.kandidaten) || !istNotizen(stand.mittig)) return null;
    return { vorgaben, werte, kandidaten: stand.kandidaten, mittig: stand.mittig };
  } catch {
    return null;
  }
}

const istNotizen = (n: unknown): n is Notizen =>
  Array.isArray(n) && n.length === ZELLEN && n.every(m => Number.isInteger(m) && m >= 0 && m < 1 << 10);
