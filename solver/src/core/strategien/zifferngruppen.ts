import { entfernen, gemeinsameHaeuser, gruppen, maske, mitKandidat, type Strategie } from './gemeinsam';
import { HAEUSER } from '../spielfeld';

/** Naked Pair, Triple und Quad: n Zellen eines Hauses enthalten nur n verschiedene Ziffern. */
export function naked(strategie: number, n: number): Strategie {
  const zifferngruppen = gruppen(n);
  return ({ kandidaten }) => {
    for (const ziffern of zifferngruppen) {
      const m = maske(ziffern);
      for (const haus of HAEUSER) {
        const zellen = haus.filter(i => kandidaten[i] && !(kandidaten[i] & ~m));
        if (zellen.length !== n) continue;
        const haeuser = gemeinsameHaeuser(zellen);
        const rest = haeuser.flat().filter(i => !zellen.includes(i));
        const schritt = entfernen({ strategie, variante: 'naked', haeuser, zellen, ziffern }, rest, kandidaten, m);
        if (schritt) return schritt;
      }
    }
    return null;
  };
}

/** Hidden Pair, Triple und Quad: n Ziffern stehen in einem Haus nur noch in n Zellen. */
export function hidden(strategie: number, n: number): Strategie {
  const zifferngruppen = gruppen(n);
  return ({ kandidaten }) => {
    for (const ziffern of zifferngruppen) {
      const m = maske(ziffern);
      for (const haus of HAEUSER) {
        const zellen = mitKandidat(haus, kandidaten, m);
        // Eine im Haus schon gesetzte Ziffer gehört zu keinem Muster.
        if (zellen.length !== n || !ziffern.every(d => zellen.some(i => kandidaten[i] & (1 << d)))) continue;
        const schritt = entfernen({ strategie, variante: 'hidden', haeuser: [haus], zellen, ziffern }, zellen, kandidaten, ~m);
        if (schritt) return schritt;
      }
    }
    return null;
  };
}
