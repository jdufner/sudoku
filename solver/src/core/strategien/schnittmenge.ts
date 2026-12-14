import { BLOECKE, entfernen, gemeinsameHaeuser, mitKandidat, ZEILEN_UND_SPALTEN, ZIFFERN, type Strategie } from './gemeinsam';

/** Eine Ziffer liegt in einem Haus auf der Schnittmenge mit einem zweiten fest und entfällt in dessen Rest. */
const schnittmenge = (strategie: number, haeuser: number[][]): Strategie => ({ kandidaten }) => {
  for (const ziffer of ZIFFERN) {
    for (const haus of haeuser) {
      const zellen = mitKandidat(haus, kandidaten, 1 << ziffer);
      if (zellen.length < 2) continue;
      const anderes = gemeinsameHaeuser(zellen).find(h => h !== haus);
      if (!anderes) continue;
      const rest = anderes.filter(i => !zellen.includes(i));
      const schritt = entfernen({ strategie, haeuser: [haus, anderes], zellen, ziffern: [ziffer] }, rest, kandidaten, 1 << ziffer);
      if (schritt) return schritt;
    }
  }
  return null;
};

export const pointingPairs = schnittmenge(3, BLOECKE);
export const boxLineReduction = schnittmenge(4, ZEILEN_UND_SPALTEN);
