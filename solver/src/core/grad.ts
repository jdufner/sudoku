import { anwenden, hilfskandidaten } from './hilfe';
import type { Grad } from './raetsel';
import { neuesSpiel } from './spiel';
import type { Spielfeld } from './spielfeld';
import { geloest } from './spielstand';
import { naechsterSchritt } from './strategien';

/** Höchste Nummer der Strategien je Grad. */
const BIS: [Grad, number][] = [['leicht', 5], ['mittel', 16], ['schwierig', 26], ['extrem', 41], ['letzter-ausweg', 42]];

/** Grad der Strategie mit dieser Nummer in der Übersicht. */
export const gradDerStrategie = (nummer: number): Grad => BIS.find(([, bis]) => nummer <= bis)![0];

/** Ergebnis des Lösens mit den Strategien, wie im generator (REQ-0019). */
export interface Bewertung {
  /** Grad der schwierigsten nötigen Strategie (OPL-0002); null, wenn die vorhandenen Strategien nicht bis zur Lösung führen. */
  grad: Grad | null;
  /** Nummer und Anzahl der Schritte je angewendeter Strategie, nach Nummer. */
  anwendungen: [nummer: number, anzahl: number][];
}

/** Löst das Rätsel mit den Strategien, immer mit der einfachsten, die greift. */
export function bewerte(vorgaben: Spielfeld): Bewertung {
  let spiel = neuesSpiel(vorgaben);
  const anzahl = new Map<number, number>();
  const ergebnis = (gefunden: boolean): Bewertung => {
    const anwendungen = [...anzahl].sort(([a], [b]) => a - b);
    const schwierigste = anwendungen.at(-1)?.[0] ?? 0;
    return { grad: gefunden ? gradDerStrategie(schwierigste) : null, anwendungen };
  };
  while (!geloest(spiel.werte)) {
    const schritt = naechsterSchritt({ werte: spiel.werte, kandidaten: hilfskandidaten(spiel) });
    if (!schritt) return ergebnis(false);
    anzahl.set(schritt.strategie, (anzahl.get(schritt.strategie) ?? 0) + 1);
    spiel = anwenden(spiel, schritt);
  }
  return ergebnis(true);
}
