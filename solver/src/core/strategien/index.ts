import { bugPlus1 } from './bug';
import { simpleColouring } from './faerbung';
import { fisch } from './fische';
import { xCycles, xyChain } from './ketten';
import { alignedPairExclusion } from './ape';
import { medusa } from './medusa';
import { chuteRemotePairs, wWing, wxyzWing, xyzWing, yWing } from './fluegel';
import type { Schritt, Stand, Strategie } from './gemeinsam';
import { extendedUniqueRectangle, hiddenUniqueRectangle, rectangleElimination, uniqueRectangle1, uniqueRectangles2 } from './rechtecke';
import { boxLineReduction, pointingPairs } from './schnittmenge';
import { hiddenSingle, nakedSingle } from './singles';
import { hidden, naked } from './zifferngruppen';

export type { Schritt, Stand, Wert } from './gemeinsam';

/** Reihenfolge der Übersicht, je Strategie Naked vor Hidden (OPL-0046). */
const STRATEGIEN: Strategie[] = [
  nakedSingle, hiddenSingle, // 1
  naked(2, 2), hidden(2, 2), // Pairs
  pointingPairs, // 3
  boxLineReduction, // 4
  naked(5, 3), hidden(5, 3), // Triples
  bugPlus1, // 6
  fisch(7, 2), // X-Wing
  uniqueRectangle1, // 8
  chuteRemotePairs, // 9
  yWing, // 10
  wWing, // 11
  rectangleElimination, // 12
  simpleColouring, // 13
  naked(14, 4), hidden(14, 4), // Quads
  fisch(15, 3), // Swordfish
  xyzWing, // 16
  xCycles, // 17
  xyChain, // 18
  medusa, // 19
  fisch(20, 4), // Jellyfish
  uniqueRectangles2, // 21
  extendedUniqueRectangle, // 23
  hiddenUniqueRectangle, // 24
  wxyzWing, // 25
  alignedPairExclusion, // 26
];

/** Der Schritt der einfachsten Strategie, die etwas findet; null, wenn keine greift. */
export function naechsterSchritt(stand: Stand): Schritt | null {
  for (const strategie of STRATEGIEN) {
    const schritt = strategie(stand);
    if (schritt) return schritt;
  }
  return null;
}
