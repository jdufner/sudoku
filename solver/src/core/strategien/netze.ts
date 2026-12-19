import type { Notizen } from '../spiel';
import { HAEUSER, hausname, zellname } from '../spielfeld';
import { ALLE_ZELLEN, entferneWerte, mitKandidat, sieht, ZIFFERN, type Folge, type Strategie, type Widerspruch } from './gemeinsam';

/** Wo eine Ziffer stehen muss: in einer Zelle oder, wenn d angegeben ist, mit dieser Ziffer in einem Haus. */
interface Ort { nr: number; d?: number }
type Kandidat = [zelle: number, ziffer: number];
type Netz = { folgen: { kandidat: Kandidat; ort: Ort }[]; ort: Ort };

const kandidatenAn = ({ nr, d }: Ort, kandidaten: Notizen): Kandidat[] =>
  d ? mitKandidat(HAEUSER[nr], kandidaten, 1 << d).map(i => [i, d]) : ZIFFERN.filter(e => kandidaten[nr] & (1 << e)).map(e => [nr, e]);

/** Verfolgt, was gilt, wenn die Ziffer in der Zelle steht, und liefert die wenigsten Folgen bis zu einem Widerspruch. */
function widerspruch(stand: Notizen, start: Kandidat): Netz | null {
  const kandidaten = [...stand];
  // Kandidaten, die stünden, je mit dem Ort, an dem nur noch dieser übrig ist; an erster Stelle die Annahme.
  const folgen: Netz['folgen'] = [{ kandidat: start, ort: { nr: start[0] } }];
  const steht = new Set([start[0]]);
  // Je weggefallenem Kandidaten die Folge, durch die er wegfällt.
  const grund = new Map<number, number>();
  let bestes: { weg: number[]; ort: Ort } | null = null;

  /** Alle Folgen, durch die an diesem Ort nichts mehr übrig ist. */
  const weg = (ort: Ort) => {
    const noetig = new Set<number>();
    const offen: { ort: Ort; bleibt?: Kandidat }[] = [{ ort }];
    while (offen.length) {
      const { ort: hier, bleibt } = offen.pop()!;
      for (const [i, d] of kandidatenAn(hier, stand)) {
        if (bleibt && bleibt[0] === i && bleibt[1] === d) continue;
        const n = grund.get(i * 10 + d)!;
        if (noetig.has(n)) continue;
        noetig.add(n);
        if (n > 0) offen.push({ ort: folgen[n].ort, bleibt: folgen[n].kandidat });
      }
    }
    return [...noetig].filter(n => n > 0).sort((a, b) => a - b);
  };
  const entferne = (i: number, d: number, n: number) => {
    if (!(kandidaten[i] & (1 << d))) return;
    kandidaten[i] &= ~(1 << d);
    grund.set(i * 10 + d, n);
    const orte: Ort[] = [{ nr: i }, ...HAEUSER.flatMap((haus, nr) => haus.includes(i) ? [{ nr, d }] : [])];
    for (const ort of orte) {
      const uebrig = kandidatenAn(ort, kandidaten);
      if (uebrig.length === 0) {
        const w = weg(ort);
        if (!bestes || w.length < bestes.weg.length) bestes = { weg: w, ort };
      } else if (uebrig.length === 1 && !steht.has(uebrig[0][0])) {
        steht.add(uebrig[0][0]);
        folgen.push({ kandidat: uebrig[0], ort });
      }
    }
  };

  for (let n = 0; n < folgen.length; n++) {
    const [i, d] = folgen[n].kandidat;
    if (!(kandidaten[i] & (1 << d))) continue;
    for (const e of ZIFFERN) if (e !== d) entferne(i, e, n);
    for (const j of ALLE_ZELLEN) if (sieht(i, j)) entferne(j, d, n);
  }
  if (!bestes) return null;
  const { weg: w, ort } = bestes as { weg: number[]; ort: Ort };
  return { folgen: w.map(n => folgen[n]), ort };
}

/**
 * Forcing Nets: Ein Kandidat wird angenommen. Was er und seine Folgen ausschließen, lässt anderswo nur einen Kandidaten übrig, der
 * dann steht, bis für eine Zelle oder für eine Ziffer in einem Haus nichts mehr übrig ist. Der angenommene Kandidat entfällt. Es gilt
 * der Widerspruch mit den wenigsten Folgen, dann der erste Kandidat nach Ziffer, dann Zelle (OPL-0078).
 */
export const forcingNets: Strategie = ({ kandidaten }) => {
  let beste: { start: Kandidat; netz: Netz } | null = null;
  for (const d of ZIFFERN) {
    for (const i of mitKandidat(ALLE_ZELLEN, kandidaten, 1 << d)) {
      const netz = widerspruch(kandidaten, [i, d]);
      if (netz && (!beste || netz.folgen.length < beste.netz.folgen.length)) beste = { start: [i, d], netz };
    }
  }
  if (!beste) return null;
  const { start, netz: { folgen, ort } } = beste;
  const haus = ort.d ? hausname(ort.nr) : undefined;
  return entferneWerte({
    strategie: 28, haeuser: haus ? [HAEUSER[ort.nr]] : [],
    zellen: [...new Set([start[0], ...folgen.map(f => f.kandidat[0]), ...(haus ? [] : [ort.nr])])],
    folgen: folgen.map(({ kandidat: [i, ziffer], ort: o }): Folge => ({ zelle: zellname(i), ziffer, ...(o.d && { haus: hausname(o.nr) }) })),
    widerspruch: (haus ? { haus, ziffer: ort.d } : { zelle: zellname(ort.nr) }) as Widerspruch,
    ziffern: ZIFFERN.filter(d => d === start[1] || d === ort.d || folgen.some(f => f.kandidat[1] === d)),
  }, [start], kandidaten);
};
