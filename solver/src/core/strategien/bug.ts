import { ALLE_ZELLEN, anzahl, gemeinsameHaeuser, mitKandidat, setzen, ZIFFERN, type Strategie } from './gemeinsam';
import { HAEUSER } from '../spielfeld';

/**
 * BUG+1: Alle leeren Zellen haben zwei Kandidaten, nur eine hat drei. Entfiele dort die Ziffer, die in ihren
 * Häusern dreimal vorkommt, stünde jeder Kandidat in jedem Haus genau zweimal, und das Rätsel hätte zwei Lösungen.
 */
export const bugPlus1: Strategie = ({ kandidaten }) => {
  const leere = ALLE_ZELLEN.filter(i => kandidaten[i]);
  const mehr = leere.filter(i => anzahl(kandidaten[i]) !== 2);
  if (mehr.length !== 1 || anzahl(kandidaten[mehr[0]]) !== 3) return null;
  const [zelle] = mehr;
  for (const ziffer of ZIFFERN.filter(d => kandidaten[zelle] & (1 << d))) {
    const ohne = kandidaten.with(zelle, kandidaten[zelle] & ~(1 << ziffer));
    const bug = HAEUSER.every(haus => ZIFFERN.every(d => [0, 2].includes(mitKandidat(haus, ohne, 1 << d).length)));
    if (bug) return setzen({ strategie: 6, haeuser: gemeinsameHaeuser([zelle]), zellen: [zelle], ziffern: [ziffer] }, zelle, ziffer);
  }
  return null;
};
