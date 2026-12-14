import { anwenden, hilfskandidaten } from './hilfe';
import type { Grad } from './raetsel';
import { neuesSpiel } from './spiel';
import type { Spielfeld } from './spielfeld';
import { geloest } from './spielstand';
import { naechsterSchritt } from './strategien';

/** Höchste Nummer der Strategien je Grad. */
const BIS: [Grad, number][] = [['leicht', 5], ['schwierig', 16], ['teuflisch', 26], ['extrem', 41], ['letzter-ausweg', 42]];

/** Grad der schwierigsten nötigen Strategie (OPL-0002); null, wenn die vorhandenen Strategien nicht bis zur Lösung führen. */
export function ermittleGrad(vorgaben: Spielfeld): Grad | null {
  let spiel = neuesSpiel(vorgaben);
  let schwierigste = 0;
  while (!geloest(spiel.werte)) {
    const schritt = naechsterSchritt({ werte: spiel.werte, kandidaten: hilfskandidaten(spiel) });
    if (!schritt) return null;
    schwierigste = Math.max(schwierigste, schritt.strategie);
    spiel = anwenden(spiel, schritt);
  }
  return BIS.find(([, bis]) => schwierigste <= bis)![0];
}
