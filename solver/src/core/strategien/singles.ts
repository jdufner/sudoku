import { ALLE_ZELLEN, mitKandidat, setzen, ZIFFERN, type Strategie } from './gemeinsam';
import { HAEUSER } from '../spielfeld';

/** Eine Zelle hat nur noch einen Kandidaten. */
export const nakedSingle: Strategie = ({ kandidaten }) => {
  for (const ziffer of ZIFFERN) {
    const i = ALLE_ZELLEN.find(z => kandidaten[z] === 1 << ziffer);
    if (i !== undefined) return setzen({ strategie: 1, variante: 'naked', haeuser: [], zellen: [i], ziffern: [ziffer] }, i, ziffer);
  }
  return null;
};

/** Eine Ziffer hat in einem Haus nur noch einen Platz. */
export const hiddenSingle: Strategie = ({ kandidaten }) => {
  for (const ziffer of ZIFFERN) {
    for (const haus of HAEUSER) {
      const zellen = mitKandidat(haus, kandidaten, 1 << ziffer);
      if (zellen.length === 1) return setzen({ strategie: 1, variante: 'hidden', haeuser: [haus], zellen, ziffern: [ziffer] }, zellen[0], ziffer);
    }
  }
  return null;
};
