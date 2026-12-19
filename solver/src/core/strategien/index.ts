import { bugPlus1 } from './bug';
import { exocet } from './exocet';
import { simpleColouring } from './faerbung';
import { fisch, flossenfisch } from './fische';
import { alternatingInferenceChains, cellForcingChains, groupedXCycles, quadForcingChains, unitForcingChains, xCycles, xyChain } from './ketten';
import { almostLockedSets, deathBlossom } from './als';
import { alignedPairExclusion } from './ape';
import { medusa } from './medusa';
import { forcingNets } from './netze';
import { chuteRemotePairs, wWing, wxyzWing, xyzWing, yWing } from './fluegel';
import type { Schritt, Stand, Strategie } from './gemeinsam';
import { extendedUniqueRectangle, hiddenUniqueRectangle, rectangleElimination, uniqueRectangle1, uniqueRectangles2 } from './rechtecke';
import { boxLineReduction, pointingPairs } from './schnittmenge';
import { hiddenSingle, nakedSingle } from './singles';
import { sueDeCoq } from './suedecoq';
import { hidden, naked } from './zifferngruppen';

export type { Folge, Schritt, Stand, Wert } from './gemeinsam';

/** Namen der umgesetzten Strategien nach ihrer Nummer in der Übersicht. */
export const STRATEGIENAMEN: Record<number, string> = {
  1: 'Singles', 2: 'Naked Pairs + Hidden Pairs', 3: 'Pointing Pairs', 4: 'Box/Line Reduction',
  5: 'Naked Triples + Hidden Triples', 6: 'BUG+1', 7: 'X-Wing', 8: 'Unique Rectangles 1',
  9: 'Chute Remote Pairs', 10: 'Y-Wing', 11: 'W-Wing', 12: 'Rectangle Elimination',
  13: 'Simple Colouring', 14: 'Naked Quads + Hidden Quads', 15: 'Swordfish', 16: 'XYZ-Wing',
  17: 'X-Cycles', 18: 'XY-Chain', 19: '3D Medusa', 20: 'Jellyfish',
  21: 'Unique Rectangles 2+', 23: 'Extended Unique Rectangles', 24: 'Hidden Unique Rectangles', 25: 'WXYZ-Wing',
  26: 'Aligned Pair Exclusion', 27: 'Grouped X-Cycles', 28: 'Forcing Nets', 29: 'Exocet', 30: 'Finned X-Wing', 31: 'Finned Swordfish', 32: 'Alternating Inference Chains', 33: 'Almost Locked Sets', 34: 'Death Blossom', 35: 'Sue-De-Coq',
  38: 'Cell Forcing Chains', 39: 'Unit Forcing Chains', 41: 'Quad Forcing Chains',
};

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
  flossenfisch(30, 2), // Finned X-Wing
  flossenfisch(31, 3), // Finned Swordfish
  groupedXCycles, // 27, erst nach 30 und 31 (OPL-0066)
  exocet, // 29
  alternatingInferenceChains, // 32
  almostLockedSets, // 33
  sueDeCoq, // 35
  deathBlossom, // 34, erst nach 35 (OPL-0077)
  cellForcingChains, // 38
  unitForcingChains, // 39
  quadForcingChains, // 41
  forcingNets, // 28, erst nach allen anderen extremen (OPL-0078)
];

/** Der Schritt der einfachsten Strategie, die etwas findet; null, wenn keine greift. */
export function naechsterSchritt(stand: Stand): Schritt | null {
  for (const strategie of STRATEGIEN) {
    const schritt = strategie(stand);
    if (schritt) return schritt;
  }
  return null;
}
