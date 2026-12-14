import { ALLE_ZELLEN, entfernen, mitKandidat, sieht, ZIFFERN, type Strategie } from './gemeinsam';
import { HAEUSER } from '../spielfeld';

/**
 * Simple Colouring: Zellen, die sich als einzige zwei Plätze einer Ziffer in einem Haus gegenüberstehen, werden
 * abwechselnd gefärbt. Eine Farbe ist ganz richtig, die andere ganz falsch.
 */
export const simpleColouring: Strategie = ({ kandidaten }) => {
  for (const ziffer of ZIFFERN) {
    const m = 1 << ziffer;
    const paare = HAEUSER.map(haus => mitKandidat(haus, kandidaten, m)).filter(p => p.length === 2);
    const gefaerbt = new Set<number>();
    for (const start of ALLE_ZELLEN) {
      if (gefaerbt.has(start) || !paare.some(p => p.includes(start))) continue;
      const farben = faerbe(start, paare);
      const zellen = farben.flat().sort((a, b) => a - b);
      zellen.forEach(i => gefaerbt.add(i));
      const muster = { strategie: 13, zellen, farben, ziffern: [ziffer] };
      // Regel 2: Eine Farbe kommt in einem Haus doppelt vor und ist deshalb falsch.
      for (const farbe of farben) {
        const haus = HAEUSER.find(h => farbe.filter(i => h.includes(i)).length > 1);
        if (haus) return entfernen({ ...muster, haeuser: [haus] }, farbe, kandidaten, m);
      }
      // Regel 4: Eine Zelle sieht beide Farben, von denen eine richtig ist.
      const ziele = ALLE_ZELLEN.filter(i => !zellen.includes(i) && farben.every(farbe => farbe.some(j => sieht(i, j))));
      const schritt = entfernen({ ...muster, haeuser: [] }, ziele, kandidaten, m);
      if (schritt) return schritt;
    }
  }
  return null;
};

/** Färbt die Kette ab der Startzelle; die erste Farbe ist die der Startzelle. */
function faerbe(start: number, paare: number[][]): [number[], number[]] {
  const farbe = new Map([[start, 0]]);
  for (const i of farbe.keys()) { // Die Map wächst beim Durchlaufen.
    for (const p of paare.filter(p => p.includes(i))) {
      const j = p.find(k => k !== i)!;
      if (!farbe.has(j)) farbe.set(j, 1 - farbe.get(i)!);
    }
  }
  const zellen = (f: number) => [...farbe.keys()].filter(i => farbe.get(i) === f).sort((a, b) => a - b);
  return [zellen(0), zellen(1)];
}
