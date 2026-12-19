/** Stufen, Texte und Hervorhebungen der Lösungshilfe (REQ-0014). Ohne DOM. */
import { hilfe, hilfskandidaten, type Hilfe, type Stufe } from '../core/hilfe';
import { kandidatSchluessel, notiert, type Notizen, type Spiel } from '../core/spiel';
import { block, hauszellen, zellindex, zellname } from '../core/spielfeld';
import type { Schritt, Wert } from '../core/strategien';
import { ZIFFERN } from '../core/strategien/gemeinsam';

export interface Hilfezustand {
  hilfe: Hilfe;
  stufe: Stufe;
}

/** Was das Spielfeld zur Hilfe zeigt. */
export interface Hilfeansicht {
  /** Hinterlegte Zellen. */
  zellen: Set<number>;
  /** Kandidaten der Hilfe, die in den hinterlegten Zellen statt der Notizen erscheinen; null = Notizen bleiben. */
  kandidaten: Notizen | null;
  /** Kandidaten des Musters und die zu entfernenden, Schlüssel siehe kandidatSchluessel. */
  muster: Set<number>;
  /** Bei Simple Colouring und 3D Medusa die Kandidaten der zweiten Farbe, bei Finned X-Wing und Finned Swordfish die Flossen, bei Alternating Inference Chains jedes zweite Glied, bei Cell, Unit und Quad Forcing Chains, was in einer Kette fehlte, bei Exocet die Plätze der Basisziffern in den Querlinien, bei Forcing Nets die Kandidaten, von denen keiner übrig bliebe, bei Almost Locked Sets die zweite Gruppe, bei Death Blossom die gemeinsame Ziffer der Blätter, bei Sue-De-Coq die Ziffern des Blocks. */
  zweiteFarbe: Set<number>;
  entfernt: Set<number>;
  /** Ob die hinterlegten Zellen falsche Ziffern enthalten. */
  fehler: boolean;
}

export const beginnen = (spiel: Spiel): Hilfezustand => ({ hilfe: hilfe(spiel), stufe: 'name' });

/** Beschriftung des Knopfs, der zur nächsten Stufe führt. */
export function knopftext(h: Hilfezustand | null): string {
  if (h?.hilfe.art !== 'schritt') return 'Tipp anzeigen';
  if (h.stufe === 'fertig') return 'Nächster Tipp';
  if (h.stufe !== 'muster') return 'Mehr Hilfe';
  return h.hilfe.schritt.gesetzt.length ? 'Ziffer setzen' : 'Kandidaten entfernen';
}

/** Aufzählung mit „und“. */
const liste = (teile: (string | number)[]) => (teile.length < 2 ? teile.join() : `${teile.slice(0, -1).join(', ')} und ${teile.at(-1)}`);

interface Texte {
  name: string;
  /** Wo zu suchen ist. */
  ort: string;
  /** Das ganze Muster und was daraus folgt. */
  muster: string;
  /** Zellen, die mit dem Ort hinterlegt werden. */
  ortszellen: number[];
  /** Zellen, die mit dem Muster zusätzlich zu den beteiligten hinterlegt werden; ohne Angabe die Häuser des Schritts. */
  umgebung?: number[];
}

/** Texte je Strategie; der Wortlaut steht auch in den Artikeln zu den Strategien. */
function texte(schritt: Schritt, spiel: Spiel): Texte {
  const { werte } = spiel;
  const { strategie, variante, haeuser, zellen, ziffern, entfernt } = schritt;
  const [z] = ziffern;
  const art = variante === 'naked' ? 'Naked' : 'Hidden';
  const haus = haeuser[0];
  const weg = [...new Set(entfernt.map(w => w.ziffer))].sort();
  const andere = ziffern.filter(d => !weg.includes(d));
  const beteiligt = haeuser.flatMap(hauszellen);
  switch (strategie) {
    case 1: {
      // Das Muster ist an kein Haus gebunden, deshalb beim Naked Single der Block der Zelle.
      const wo = haus ?? `Block ${block(zellindex(zellen[0])) + 1}`;
      return {
        name: `${art} Single`, ortszellen: hauszellen(wo), umgebung: hauszellen(wo),
        ...(variante === 'naked'
          ? { ort: `Eine Zelle in ${wo} hat nur noch einen Kandidaten.`, muster: `In ${zellen[0]} ist nur noch die ${z} möglich.` }
          : { ort: `In ${wo} hat eine Ziffer nur noch einen Platz.`, muster: `Die ${z} kann in ${wo} nur in ${zellen[0]} stehen.` }),
      };
    }
    case 2: case 5: case 14:
      return {
        name: `${art} ${{ 2: 'Pair', 5: 'Triple', 14: 'Quad' }[strategie]}`, ort: `Suche in ${haus}.`, ortszellen: hauszellen(haus),
        muster: variante === 'naked'
          ? `${liste(zellen)} enthalten nur ${liste(ziffern)}. Diese Ziffern entfallen im Rest von ${liste(haeuser)}.`
          : `${liste(ziffern)} können in ${haus} nur in ${liste(zellen)} stehen. Alle anderen Kandidaten dort entfallen.`,
      };
    case 3: case 4:
      return {
        name: strategie === 4 ? 'Box/Line Reduction' : zellen.length === 2 ? 'Pointing Pair' : 'Pointing Triple', ortszellen: hauszellen(haus),
        ort: `Suche in ${haus} nach einer Ziffer, die nur noch in ${strategie === 4 ? 'einem Block' : 'einer Zeile oder Spalte'} stehen kann.`,
        muster: `Die ${z} kann in ${haus} nur in ${liste(zellen)} stehen. Sie entfällt im Rest von ${haeuser[1]}.`,
      };
    case 6: {
      const leere = werte.flatMap((d, i) => (d === 0 ? [i] : []));
      return {
        name: 'BUG+1', ort: 'Alle leeren Zellen bis auf eine haben genau zwei Kandidaten.', ortszellen: leere, umgebung: leere,
        muster: `Die ${z} ist in ${liste(haeuser)} dreimal Kandidat. Entfiele sie in ${zellen[0]}, stünde jeder Kandidat in jedem Haus genau zweimal, und das Rätsel hätte zwei Lösungen. ${zellen[0]} ist also ${z}.`,
      };
    }
    case 7: case 15: case 20: {
      const n = haeuser.length / 2;
      const basis = haeuser.slice(0, n);
      const quer = liste(haeuser.slice(n));
      return {
        name: { 7: 'X-Wing', 15: 'Swordfish', 20: 'Jellyfish' }[strategie]!, ortszellen: basis.flatMap(hauszellen),
        ort: `Suche in ${liste(basis)} nach einer Ziffer, die dort nur in ${['zwei', 'drei', 'vier'][n - 2]} ${haeuser[n].startsWith('Spalte') ? 'Spalten' : 'Zeilen'} stehen kann.`,
        muster: `Die ${z} kann in ${liste(basis)} nur in ${quer} stehen. Sie entfällt im Rest von ${quer}.`,
      };
    }
    case 8:
      return {
        name: 'Unique Rectangle', ort: `Suche in ${liste(haeuser)} nach einem Rechteck mit denselben zwei Ziffern.`, ortszellen: beteiligt, umgebung: [],
        muster: `${liste(zellen.slice(0, 3))} enthalten nur ${liste(ziffern)}. Stünde auch in ${zellen[3]} eine davon, ließen sich beide vertauschen, und das Rätsel hätte zwei Lösungen. ${liste(ziffern)} entfallen in ${zellen[3]}.`,
      };
    case 9: {
      const [p, q, ...dritte] = zellen;
      const paar = `${p} und ${q} enthalten nur ${liste(ziffern)}. `;
      return {
        name: 'Chute Remote Pair', ort: `Suche in ${liste(haeuser)} zwei Zellen mit denselben zwei Kandidaten, die sich nicht sehen.`, ortszellen: beteiligt,
        muster: paar + (weg.length === 2
          ? `Beide Ziffern fehlen in ${liste(dritte)}, deshalb sind ${p} und ${q} verschieden. Beide Ziffern entfallen in allen Zellen, die ${p} und ${q} sehen.`
          : `Die ${andere[0]} fehlt in ${liste(dritte)}, deshalb können nicht beide ${andere[0]} sein, und eine ist ${weg[0]}. Die ${weg[0]} entfällt in allen Zellen, die ${p} und ${q} sehen.`),
      };
    }
    case 10: case 16: {
      const [angel, p, q] = zellen;
      return {
        name: strategie === 10 ? 'Y-Wing' : 'XYZ-Wing', ortszellen: beteiligt, umgebung: [],
        ...(strategie === 10 ? {
          ort: `Suche in ${liste(haeuser)} drei Zellen mit je zwei von drei Ziffern.`,
          muster: `${angel} ist ${andere.join(' oder ')}. In beiden Fällen ist ${p} oder ${q} eine ${weg[0]}. Die ${weg[0]} entfällt in allen Zellen, die ${p} und ${q} sehen.`,
        } : {
          ort: `Suche in ${liste(haeuser)} eine Zelle mit drei Kandidaten und zwei Zellen mit je zwei davon.`,
          muster: `Welche Ziffer auch in ${angel} steht: ${angel}, ${p} oder ${q} ist eine ${weg[0]}. Die ${weg[0]} entfällt in allen Zellen, die alle drei sehen.`,
        }),
      };
    }
    case 11: {
      const [p, u, v, q] = zellen;
      return {
        name: 'W-Wing', ort: `Suche in ${haus} nach einer Ziffer, die nur noch zwei Plätze hat.`, ortszellen: hauszellen(haus),
        muster: `Die ${andere[0]} steht in ${haus} in ${u} oder ${v}. Deshalb können ${p} und ${q} nicht beide ${andere[0]} sein, und eine ist ${weg[0]}. Die ${weg[0]} entfällt in allen Zellen, die ${p} und ${q} sehen.`,
      };
    }
    case 12: {
      const [partner, , ziel] = zellen;
      return {
        name: 'Rectangle Elimination', ort: `Suche in ${haus} nach einer Ziffer, die nur noch zwei Plätze hat.`, ortszellen: hauszellen(haus),
        muster: `Stünde die ${z} in ${ziel}, müsste sie in ${haus} in ${partner} stehen. Dann bliebe in ${haeuser[2]} kein Platz für sie. Sie entfällt in ${ziel}.`,
      };
    }
    case 13:
      return {
        name: 'Simple Colouring', ort: 'Hat eine Ziffer in einem Haus nur zwei Plätze, färbe beide verschieden. Daraus entsteht eine Kette.',
        ortszellen: zellen.map(zellindex), umgebung: [],
        muster: 'Von den beiden Farben ist eine ganz richtig und die andere ganz falsch. ' + (haus
          ? `In ${haus} kommt eine Farbe doppelt vor, sie ist also falsch. Die ${z} entfällt in allen Zellen dieser Farbe.`
          : `Die ${z} entfällt in allen Zellen, die beide Farben sehen.`),
      };
    case 17: {
      const [c, ...rest] = zellen;
      const ort = 'Suche eine geschlossene Kette für eine Ziffer. Sie führt abwechselnd durch ein Haus, in dem die Ziffer nur zwei Plätze hat, und eines, in dem sich zwei ihrer Plätze sehen.';
      const allgemein = { name: 'X-Cycle', ort, ortszellen: zellen.map(zellindex), umgebung: [] };
      if (schritt.gesetzt.length) return { ...allgemein, muster: `Fehlte die ${z} in ${c}, ${verlauf(rest, true)} und stünde damit doch in ${c}. ${c} ist also ${z}.` };
      if (entfernt.every(w => w.zelle === c)) return { ...allgemein, muster: `Stünde die ${z} in ${c}, ${verlauf(rest, false)} und fehlte damit auch in ${c}. Sie entfällt in ${c}.` };
      const jede = (ab: number) => liste(zellen.filter((_, k) => k % 2 === ab));
      return {
        ...allgemein,
        muster: `Die Kette ${liste(zellen)} schließt sich. Die ${z} steht deshalb entweder in ${jede(0)} oder in ${jede(1)}. Sie entfällt in allen anderen Zellen, die zwei benachbarte Zellen der Kette sehen.`,
      };
    }
    case 18: {
      const kandidaten = hilfskandidaten(spiel);
      const [start, ende] = [zellen[0], zellen.at(-1)!];
      // Jede Zelle nimmt die Ziffer an, die ihr bleibt, wenn die vorige feststeht.
      let wert = z;
      const werteDerKette = zellen.map(zelle => (wert = ZIFFERN.find(d => d !== wert && kandidaten[zellindex(zelle)] & (1 << d))!));
      return {
        name: 'XY-Chain', ortszellen: zellen.map(zellindex), umgebung: [],
        ort: 'Suche eine Kette aus Zellen mit je zwei Kandidaten. Benachbarte Zellen sehen sich und teilen eine Ziffer.',
        muster: `Fehlt die ${z} in ${start}, ist ${liste(zellen.map((zelle, k) => `${zelle} ${werteDerKette[k]}`))}. Also ist ${start} oder ${ende} eine ${z}. Die ${z} entfällt in allen Zellen, die ${start} und ${ende} sehen.`,
      };
    }
    case 19: {
      const farben = schritt.kandidatenfarben!;
      const falsch = farben.find(f => f.some(w => w.zelle === entfernt[0].zelle && w.ziffer === entfernt[0].ziffer));
      const doppelt = ZIFFERN.find(d => (falsch ?? []).filter(w => w.ziffer === d && hauszellen(haus ?? 'Zeile 1').includes(zellindex(w.zelle))).length > 1);
      const [c] = zellen;
      const regeln: Record<number, string> = {
        1: `In ${c} hat eine Farbe zwei Kandidaten, sie ist also falsch. Alle Kandidaten dieser Farbe entfallen.`,
        2: `In ${haus} steht die ${doppelt} zweimal in derselben Farbe, sie ist also falsch. Alle Kandidaten dieser Farbe entfallen.`,
        3: `${liste(zellen)} ${zellen.length === 1 ? 'enthält' : 'enthalten'} beide Farben, eine davon ist richtig. Die übrigen Kandidaten dort entfallen.`,
        4: 'Ein Kandidat, der dieselbe Ziffer in beiden Farben sieht, entfällt.',
        5: 'Ein Kandidat entfällt, wenn er dieselbe Ziffer in einer Farbe sieht und seine Zelle einen Kandidaten der anderen Farbe enthält.',
        6: `In ${c} sieht jeder Kandidat dieselbe Ziffer in einer Farbe. Wäre diese Farbe richtig, bliebe für ${c} keine Ziffer. Sie ist also falsch, und alle Kandidaten dieser Farbe entfallen.`,
      };
      return {
        name: '3D Medusa', ortszellen: [...new Set(farben.flat().map(w => zellindex(w.zelle)))], umgebung: schritt.regel === 2 ? hauszellen(haus) : [],
        ort: 'Färbe Kandidaten in zwei Farben: die beiden einer Zelle mit nur zwei Kandidaten verschieden, ebenso die beiden einzigen Plätze einer Ziffer in einem Haus.',
        muster: `Von den beiden Farben ist eine ganz richtig und die andere ganz falsch. ${regeln[schritt.regel!]}`,
      };
    }
    case 21: {
      const [f1, f2, d1, d2, partner] = zellen;
      const [a, b] = ziffern;
      const dach = `${d1} und ${d2}`;
      const geteilt = haeuser[2];
      const boden = `${f1} und ${f2} enthalten nur ${a} und ${b}. `;
      const extra = notiert(hilfskandidaten(spiel), zellindex(d1)).concat(notiert(hilfskandidaten(spiel), zellindex(d2)))
        .filter((d, k, alle) => !ziffern.includes(d) && alle.indexOf(d) === k).sort();
      const regeln: Record<number, string> = {
        2: `${dach} enthalten außer ${a} und ${b} nur die ${extra[0]}. Fehlte sie in beiden, ließen sich ${a} und ${b} im Rechteck vertauschen, und das Rätsel hätte zwei Lösungen. Die ${extra[0]} steht also in ${d1} oder ${d2} und entfällt in allen Zellen, die beide sehen.`,
        3: `${dach} enthalten außer ${a} und ${b} noch ${liste(extra)}. Eine davon steht in ${d1} oder ${d2}, sonst hätte das Rätsel zwei Lösungen. Zusammen mit ${partner}, das nur ${liste(extra)} enthält, bilden sie in ${geteilt} ein Paar. ${liste(extra)} entfallen im Rest von ${geteilt}.`,
        4: `In ${geteilt} kann die ${andere[0]} nur in ${dach} stehen. Stünde in der anderen Zelle die ${weg[0]}, ließen sich ${a} und ${b} im Rechteck vertauschen, und das Rätsel hätte zwei Lösungen. Die ${weg[0]} entfällt in ${dach}.`,
      };
      return {
        name: 'Unique Rectangle', ortszellen: haeuser.slice(0, 2).flatMap(hauszellen), umgebung: geteilt ? hauszellen(geteilt) : [],
        ort: `Suche in ${liste(haeuser.slice(0, 2))} nach einem Rechteck mit denselben zwei Ziffern, in dem zwei Ecken weitere Kandidaten haben.`,
        muster: boden + regeln[schritt.regel!],
      };
    }
    case 23: {
      const linien = haeuser.slice(0, 2);
      const x = zellen[5];
      const art = haeuser[2].startsWith('Spalte') ? 'Spalten' : 'Zeilen';
      return {
        name: 'Extended Unique Rectangle', ortszellen: linien.flatMap(hauszellen), umgebung: [],
        ort: `Suche in ${liste(linien)} sechs Zellen in drei ${art}, von denen fünf zusammen nur drei Ziffern enthalten.`,
        muster: `${liste(zellen.slice(0, 5))} enthalten nur ${liste(ziffern)}. Stünde auch in ${x} eine davon, ließen sich ${liste(linien)} in den sechs Zellen vertauschen, und das Rätsel hätte zwei Lösungen. ${liste(weg)} ${weg.length === 1 ? 'entfällt' : 'entfallen'} in ${x}.`,
      };
    }
    case 24: {
      const [d, e] = [andere[0], weg[0]];
      const [a, b] = ziffern;
      const tausch = `und ${a} und ${b} ließen sich im Rechteck vertauschen; das Rätsel hätte zwei Lösungen. Die ${e} entfällt in ${zellen[3]}.`;
      let muster: string;
      if (schritt.regel === 1) {
        const [p, r, s, q] = zellen;
        muster = `${p} enthält nur ${a} und ${b}. In ${haeuser[2]} kann die ${d} nur in ${q} und ${r} stehen, in ${haeuser[3]} nur in ${q} und ${s}. Stünde die ${e} in ${q}, stünde die ${d} in ${r} und ${s}, ${p} wäre ${e}, ${tausch}`;
      } else {
        const [f, g, dach, ziel] = zellen;
        muster = `${f} und ${g} enthalten nur ${a} und ${b}. In ${haeuser[2]} kann die ${d} nur in ${f} und ${dach} stehen. Stünde die ${e} in ${ziel}, wäre ${g} ${d}, ${f} also ${e} und ${dach} ${d}, ${tausch}`;
      }
      return {
        name: 'Hidden Unique Rectangle', ortszellen: haeuser.slice(0, 2).flatMap(hauszellen), umgebung: haeuser.slice(2).flatMap(hauszellen),
        ort: `Suche in ${liste(haeuser.slice(0, 2))} nach einem Rechteck mit denselben zwei Ziffern, in dem ${schritt.regel === 1 ? 'eine Ecke nur diese enthält' : 'zwei Ecken nur diese enthalten'}.`,
        muster,
      };
    }
    case 25:
      return {
        name: 'WXYZ-Wing', ortszellen: beteiligt, umgebung: [],
        ort: `Suche in ${liste(haeuser)} vier Zellen, die zusammen nur vier Ziffern enthalten.`,
        muster: `${liste(zellen)} enthalten zusammen nur ${liste(ziffern)}. ${liste(andere)} können darin je nur einmal stehen, weil sich ihre Plätze sehen. Also steht die ${weg[0]} in mindestens einer der vier Zellen und entfällt in allen Zellen, die jede ${weg[0]} des Musters sehen.`,
      };
    case 26: {
      const kandidaten = hilfskandidaten(spiel);
      const [p, q] = zellen;
      const gruppe = (g: string[]) => `${liste(g)} mit ${liste(ZIFFERN.filter(d => g.some(zelle => kandidaten[zellindex(zelle)] & (1 << d))))}`;
      const weg = liste(entfernt.map(w => `die ${w.ziffer} in ${w.zelle}`));
      const mehrere = entfernt.length > 1;
      return {
        name: 'Aligned Pair Exclusion', ortszellen: hauszellen(haus), umgebung: schritt.gruppen!.flat().map(zellindex),
        ort: `Suche in ${haus} zwei Zellen, deren Kandidaten nicht in jeder Kombination zusammenpassen.`,
        muster: `${p} und ${q} sehen sich, haben also verschiedene Ziffern. Zusammen dürfen sie außerdem keiner Gruppe aus n Zellen mit n+1 Kandidaten, die sie sehen, zwei Ziffern nehmen: ${liste(schritt.gruppen!.map(gruppe))}. Damit ${mehrere ? 'passen' : 'passt'} ${weg} zu keinem Kandidaten der anderen Zelle und ${mehrere ? 'entfallen' : 'entfällt'}.`,
      };
    }
    case 27: {
      const kette = schritt.kette!.map(glied => glied.join('/'));
      const [c, ...rest] = kette;
      const ort = 'Suche eine geschlossene Kette für eine Ziffer wie beim X-Cycle. Als ein Glied zählen auch zwei oder drei Zellen, die in einer Linie und im selben Block liegen.';
      const allgemein = { name: 'Grouped X-Cycle', ort, ortszellen: zellen.map(zellindex), umgebung: [] };
      if (schritt.gesetzt.length) return { ...allgemein, muster: `Fehlte die ${z} in ${c}, ${verlauf(rest, true)} und stünde damit doch in ${c}. ${c} ist also ${z}.` };
      if (kette.length % 2) return { ...allgemein, muster: `Stünde die ${z} in ${c}, ${verlauf(rest, false)} und fehlte damit auch in ${c}. Sie entfällt in ${c}.` };
      const jede = (ab: number) => liste(kette.filter((_, k) => k % 2 === ab));
      return {
        ...allgemein,
        muster: `Die Kette ${liste(kette)} schließt sich. Die ${z} steht deshalb entweder in ${jede(0)} oder in ${jede(1)}. Sie entfällt in allen Zellen, die zwei benachbarte Glieder der Kette ganz sehen.`,
      };
    }
    case 30: case 31: {
      const n = (haeuser.length - 1) / 2;
      const basis = haeuser.slice(0, n);
      const quer = haeuser.slice(n, 2 * n);
      const flossen = schritt.flossen!;
      const block = haeuser.at(-1)!;
      return {
        name: strategie === 30 ? 'Finned X-Wing' : 'Finned Swordfish', ortszellen: basis.flatMap(hauszellen), umgebung: [...basis, block].flatMap(hauszellen),
        ort: `Suche in ${liste(basis)} nach einer Ziffer, die dort fast nur in ${n === 2 ? 'zwei' : 'drei'} ${quer[0].startsWith('Spalte') ? 'Spalten' : 'Zeilen'} stehen kann. Alle übrigen Plätze, die Flossen, liegen in einem Block.`,
        muster: `Steht die ${z} nicht in ${flossen.length === 1 ? 'der Flosse' : 'den Flossen'} ${liste(flossen)}, steht sie in ${liste(basis)} nur in ${liste(quer)} und entfällt im Rest von ${liste(quer)}. Sonst steht sie in ${block} in einer Flosse. In beiden Fällen entfällt sie in ${liste(entfernt.map(w => w.zelle))}.`,
      };
    }
    case 32: {
      const kette = schritt.kandidatenkette!;
      const in_ = (w: Wert) => `${w.ziffer} in ${w.zelle}`;
      const folge = (steht: boolean) => kette.map((w, k) => `${(k % 2 === 0) === steht ? 'stünde' : 'fehlte'} die ${in_(w)}`).slice(1).join(', ');
      const allgemein = {
        name: 'Alternating Inference Chain', ortszellen: zellen.map(zellindex), umgebung: [],
        ort: 'Suche eine geschlossene Kette aus Kandidaten, auch mit verschiedenen Ziffern. Sie führt abwechselnd über zwei Kandidaten, von denen einer stimmen muss, und zwei, die nicht beide stimmen können.',
      };
      const c = kette[0];
      if (schritt.gesetzt.length) return { ...allgemein, muster: `Fehlte die ${in_(c)}, ${folge(false)} und stünde damit doch die ${in_(c)}. ${c.zelle} ist also ${c.ziffer}.` };
      if (kette.length % 2) return { ...allgemein, muster: `Stünde die ${in_(c)}, ${folge(true)} und fehlte damit auch die ${in_(c)}. Die ${c.ziffer} entfällt in ${c.zelle}.` };
      return {
        ...allgemein,
        muster: `Die Kette ${liste(kette.map(in_))} schließt sich. Von zwei benachbarten Gliedern stimmt also genau eines. Was sich mit beiden nicht verträgt, entfällt: ${liste(entfernt.map(in_))}.`,
      };
    }
    case 33: {
      const kandidaten = hilfskandidaten(spiel);
      const gruppe = (g: string[]) => `${liste(g)} ${g.length === 1 ? 'enthält' : 'enthalten'} nur ${liste(ZIFFERN.filter(d => g.some(zelle => kandidaten[zellindex(zelle)] & (1 << d))))}`;
      const zs = ZIFFERN.filter(d => entfernt.some(w => w.ziffer === d));
      const x = ziffern.find(d => !zs.includes(d));
      return {
        name: 'Almost Locked Sets', ortszellen: beteiligt, umgebung: [],
        ort: 'Suche zwei Gruppen von Zellen, jede in einem Haus und mit genau einem Kandidaten mehr als Zellen. Eine gemeinsame Ziffer darf nur in einer der beiden Gruppen stehen können.',
        muster: `${schritt.gruppen!.map(gruppe).join('; ')}. Die ${x} kann nur in einer der beiden Gruppen stehen, weil sich ihre Plätze sehen. In der anderen stehen dann alle übrigen Ziffern. Also steht ${zs.length === 1 ? `die ${zs[0]}` : `jede der Ziffern ${liste(zs)}`} in mindestens einer der Gruppen und entfällt in allen Zellen, die alle ihre Plätze in beiden Gruppen sehen.`,
      };
    }
    case 34: {
      const kandidaten = hilfskandidaten(spiel);
      const ziffernIn = (g: string[]) => ZIFFERN.filter(d => g.some(zelle => kandidaten[zellindex(zelle)] & (1 << d)));
      const c = zellen[0];
      const stamm = ziffernIn([c]);
      const blaetter = schritt.gruppen!.map((g, k) => `zur ${stamm[k]} ${liste(g)} mit nur ${liste(ziffernIn(g))}`);
      return {
        name: 'Death Blossom', ortszellen: [zellindex(c)], umgebung: [],
        ort: `Suche zu jedem Kandidaten von ${c} eine Gruppe von Zellen in einem Haus, die genau einen Kandidaten mehr als Zellen hat. ${c} muss darin alle Plätze dieses Kandidaten sehen.`,
        muster: `${c} ist ${stamm.slice(0, -1).join(', ')} oder ${stamm.at(-1)}. Zu jedem Kandidaten gehört eine Gruppe: ${blaetter.join('; ')}. Alle Gruppen enthalten ${weg.length === 1 ? `die ${weg[0]}` : liste(weg)}. `
          + `Stünde ${weg.length === 1 ? `die ${weg[0]}` : 'eine dieser Ziffern'} in einer Zelle, die alle ihre Plätze in den Gruppen sieht, stünden dort alle übrigen Ziffern, und für ${c} bliebe keine. Deshalb ${entfernt.length === 1 ? 'entfällt' : 'entfallen'} ${liste(entfernt.map(w => `${w.ziffer} in ${w.zelle}`))}.`,
      };
    }
    case 35: {
      const kandidaten = hilfskandidaten(spiel);
      const [linie, block] = haeuser;
      const [, inLinie, imBlock] = schritt.gruppen!.map(g => ZIFFERN.filter(d => g.some(zelle => kandidaten[zellindex(zelle)] & (1 << d))));
      const nurSchnitt = ziffern.filter(d => !inLinie.includes(d) && !imBlock.includes(d));
      const n = zellen.length;
      return {
        name: 'Sue-De-Coq', ortszellen: beteiligt,
        ort: `Suche in ${linie} und ${block} Zellen, die zusammen genau so viele Ziffern wie Zellen enthalten: zwei oder drei im Schnitt von ${linie} und ${block}, dazu weitere nur in ${linie} und nur in ${block}.`,
        muster: `${liste(zellen)} sind ${n} Zellen mit genau ${n} Ziffern. Keine Ziffer kann darin doppelt stehen: ${liste(inLinie)} liegen alle in ${linie}; ${liste(imBlock)} liegen alle in ${block}${nurSchnitt.length ? `; ${liste(nurSchnitt)} nur im Schnitt` : ''}. Jede steht also genau einmal darin. Deshalb entfallen ${liste(inLinie)} im Rest von ${linie} sowie ${liste(imBlock)} im Rest von ${block}${nurSchnitt.length ? `, außerdem ${liste(nurSchnitt)} in beiden` : ''}.`,
      };
    }
    case 28: {
      const { zelle, ziffer } = entfernt[0];
      const w = schritt.widerspruch!;
      const folgen = schritt.folgen!.map(f => `${f.ziffer} in ${f.zelle} (${f.haus ? `einziger Platz in ${f.haus}` : 'einziger Kandidat'})`);
      return {
        name: 'Forcing Net', ortszellen: [zellindex(zelle)],
        ort: `Ein Kandidat in ${zelle} führt zu einem Widerspruch. Nimm an, er stimmt, und verfolge alles, was daraus folgt.`,
        muster: `Stünde die ${ziffer} in ${zelle}, folgte der Reihe nach: ${folgen.join(', ')}. `
          + ('haus' in w ? `Dann hätte die ${w.ziffer} in ${w.haus} keinen Platz mehr.` : `Dann bliebe für ${w.zelle} kein Kandidat.`)
          + ` Deshalb entfällt die ${ziffer} in ${zelle}.`,
      };
    }
    case 29: {
      const [b1, b2, z1, z2] = zellen;
      const ziffern = `${schritt.ziffern.slice(0, -1).join(', ')} und ${schritt.ziffern.at(-1)}`;
      return {
        name: 'Exocet', ortszellen: [b1, b2].map(zellindex),
        ort: `${b1} und ${b2} enthalten zusammen nur ${ziffern}. Suche in den beiden anderen Blöcken daneben je eine Zelle, in der eine ihrer Ziffern stehen muss.`,
        muster: `In ${b1} und ${b2} stehen zwei der Ziffern ${ziffern}. Jede der beiden steht auch in ${liste(schritt.haeuser)} je einmal. `
          + `In den drei Blöcken von ${liste(zellen)} ist dort nur in ${z1} oder ${z2} Platz dafür, außerhalb kann jede höchstens zweimal stehen. `
          + `Deshalb stehen die beiden Ziffern in ${z1} und ${z2}, und dort ${entfernt.length === 1 ? 'entfällt' : 'entfallen'} ${liste(entfernt.map(w => `${w.ziffer} in ${w.zelle}`))}.`,
      };
    }
    case 38: case 39: case 41: {
      const ketten = schritt.ketten!;
      const in_ = (w: Wert) => `${w.ziffer} in ${w.zelle}`;
      const c = zellen[0];
      const [start] = ketten[0];
      const n = ketten.length === 3 ? 'drei' : 'vier';
      const starts = ketten.map(k => k[0]);
      const oder = (teile: (string | number)[]) => `${teile.slice(0, -1).join(', ')} oder ${teile.at(-1)}`;
      const ziel = ketten[0].at(-1)!;
      const gesetzt = schritt.gesetzt.length > 0;
      const folge = (kette: Wert[]) => {
        const glieder = kette.map((w, k) => `${k % 2 ? 'fehlte' : 'stünde'} die ${in_(w)}`);
        return `Stünde die ${in_(kette[0])}, ${glieder.slice(1, -1).join(', ')}${kette.length > 2 ? ' und ' : ''}${gesetzt ? 'stünde' : 'fehlte'} damit die ${in_(ziel)}.`;
      };
      return {
        name: { 38: 'Cell Forcing Chain', 39: 'Unit Forcing Chain', 41: 'Quad Forcing Chain' }[strategie]!,
        ...(haus
          ? { ortszellen: hauszellen(haus), ort: `Die ${start.ziffer} hat in ${haus} ${n} Plätze. Verfolge für jeden, was folgt, wenn sie dort steht.` }
          : { ortszellen: [zellindex(c)], ort: `${c} hat ${n} Kandidaten. Verfolge für jeden, was folgt, wenn er stimmt.` }),
        umgebung: beteiligt,
        muster: `${haus ? `Die ${start.ziffer} steht in ${haus} in ${oder(starts.map(w => w.zelle))}` : `${c} ist ${oder(starts.map(w => w.ziffer))}`}. ${ketten.map(folge).join(' ')} `
          + (gesetzt ? `In jedem Fall ist ${ziel.zelle} also ${ziel.ziffer}.` : `Die ${ziel.ziffer} entfällt in ${ziel.zelle} also in jedem Fall.`),
      };
    }
    default: throw new Error(`Für Strategie ${strategie} fehlen die Hilfetexte.`);
  }
}

/** Die Kette in Worten: „stünde sie in E6, fehlte in E1, stünde in C1“. */
function verlauf(zellen: string[], stehtZuerst: boolean): string {
  return zellen.map((zelle, k) => `${(k % 2 === 0) === stehtZuerst ? 'stünde' : 'fehlte'}${k === 0 ? ' sie' : ''} in ${zelle}`).join(', ');
}

function fertigtext({ gesetzt, entfernt }: Schritt): string {
  if (gesetzt.length) return `${gesetzt[0].zelle} ist jetzt ${gesetzt[0].ziffer}.`;
  const ziffern = [...new Set(entfernt.map(w => w.ziffer))].sort();
  return `Ausgeschlossen: ${liste(ziffern.map(d => `${d} in ${entfernt.filter(w => w.ziffer === d).map(w => w.zelle).join(', ')}`))}.`;
}

/** Hinweis der erreichten Stufe. */
export function hilfetext({ hilfe: h, stufe }: Hilfezustand): string {
  if (h.art === 'keine') return 'Keine der Strategien, die die Hilfe kennt, führt hier weiter.';
  if (h.art === 'fehler') {
    const zellen = liste(h.zellen.map(zellname));
    return h.zellen.length === 1 ? `Die Ziffer in ${zellen} ist falsch.` : `Die Ziffern in ${zellen} sind falsch.`;
  }
  const { name, ort, muster } = texte(h.schritt, h.spiel);
  switch (stufe) {
    case 'name': return `Strategie: ${name}`;
    case 'ort': return `${name}: ${ort}`;
    case 'muster': return `${name}: ${muster}`;
    case 'fertig': return `${name}: ${fertigtext(h.schritt)}`;
  }
}

/** Hervorhebungen der erreichten Stufe; null, wenn das Spielfeld unverändert bleibt. */
export function hilfeansicht({ hilfe: h, stufe }: Hilfezustand): Hilfeansicht | null {
  const leer = { kandidaten: null, muster: new Set<number>(), zweiteFarbe: new Set<number>(), entfernt: new Set<number>(), fehler: false };
  if (h.art === 'fehler') return { ...leer, zellen: new Set(h.zellen), fehler: true };
  if (h.art === 'keine' || stufe === 'name') return null;
  const { schritt, spiel } = h;
  const geaendert = [...schritt.gesetzt, ...schritt.entfernt].map(w => zellindex(w.zelle));
  if (stufe === 'fertig') return { ...leer, zellen: new Set(geaendert) };
  const kandidaten = hilfskandidaten(spiel);
  const { ortszellen, umgebung = schritt.haeuser.flatMap(hauszellen) } = texte(schritt, spiel);
  if (stufe === 'ort') return { ...leer, zellen: new Set(ortszellen), kandidaten };
  const gefaerbt = (werte: Wert[]) => new Set(werte.filter(w => kandidaten[zellindex(w.zelle)] & (1 << w.ziffer)).map(w => kandidatSchluessel(zellindex(w.zelle), w.ziffer)));
  const schluessel = (zellen: string[]) => new Set(zellen.flatMap(zelle => {
    const i = zellindex(zelle);
    return musterziffern(schritt, zelle).filter(d => kandidaten[i] & (1 << d)).map(d => kandidatSchluessel(i, d));
  }));
  const zellfarben = schritt.farben ?? (schritt.strategie === 33 ? schritt.gruppen : undefined);
  // Bei Sue-De-Coq bekommen die Ziffern, die an den Block gebunden sind, die zweite Farbe.
  const anBlock = schritt.strategie === 35 ? schritt.gruppen![2].reduce((m, zelle) => m | kandidaten[zellindex(zelle)], 0) : 0;
  const sueDeCoq = schritt.strategie === 35 && [false, true].map(zweite => schritt.zellen.flatMap(zelle =>
    schritt.ziffern.filter(d => !!(anBlock & (1 << d)) === zweite).map(ziffer => ({ zelle, ziffer }))));
  // Bei Death Blossom die Kandidaten der Stammzelle samt ihren Plätzen im jeweiligen Blatt, in der zweiten Farbe die gemeinsame Ziffer.
  const stammziffern = notiert(kandidaten, zellindex(schritt.zellen[0]));
  const bluete = schritt.strategie === 34 && [
    [...stammziffern.map(ziffer => ({ zelle: schritt.zellen[0], ziffer })), ...schritt.gruppen!.flatMap((g, k) => g.map(zelle => ({ zelle, ziffer: stammziffern[k] })))],
    schritt.gruppen!.flat().flatMap(zelle => schritt.ziffern.filter(d => !stammziffern.includes(d)).map(ziffer => ({ zelle, ziffer }))),
  ];
  // Bei Cell, Unit und Quad Forcing Chains, was in einer Kette stünde, und was nur fehlte; ein Kandidat, der entfällt, gehört zu keinem.
  const inKetten = (rest: number) => (schritt.ketten ?? []).flatMap(kette => kette.filter((w, k) => k % 2 === rest
    && !schritt.entfernt.some(e => e.zelle === w.zelle && e.ziffer === w.ziffer)));
  const forcingChains = schritt.ketten && [inKetten(0), inKetten(1).filter(w => !inKetten(0).some(s => s.zelle === w.zelle && s.ziffer === w.ziffer))];
  // Bei Forcing Nets, was der Reihe nach stünde, in der zweiten Farbe die Kandidaten, von denen am Ende keiner übrig ist.
  const w = schritt.widerspruch;
  const leerer = !w ? [] : 'haus' in w ? hauszellen(w.haus).map(i => ({ zelle: zellname(i), ziffer: w.ziffer })) : ZIFFERN.map(ziffer => ({ zelle: w.zelle, ziffer }));
  const netz = schritt.folgen && [schritt.folgen.filter(f => !leerer.some(l => l.zelle === f.zelle && l.ziffer === f.ziffer)), leerer];
  // Bei Exocet die Basisziffern in Basis und Zielzellen, in der zweiten Farbe ihre Plätze in den Querlinien außerhalb der drei Blöcke.
  const bloecke = schritt.zellen.map(zelle => block(zellindex(zelle)));
  const exocet = schritt.strategie === 29 && [schritt.zellen, schritt.haeuser.flatMap(hauszellen).filter(i => !bloecke.includes(block(i))).map(zellname)]
    .map(zellen => zellen.flatMap(zelle => schritt.ziffern.map(ziffer => ({ zelle, ziffer }))));
  const farben = sueDeCoq || bluete || netz || exocet || forcingChains || schritt.kandidatenfarben || (schritt.kandidatenkette && [0, 1].map(f => schritt.kandidatenkette!.filter((_, k) => k % 2 === f)));
  return {
    zellen: new Set([...umgebung, ...schritt.zellen.map(zellindex), ...geaendert]),
    kandidaten,
    // Bei BUG+1 gehören alle Plätze der Ziffer in den Häusern der Zelle zur Begründung.
    muster: farben ? gefaerbt(farben[0])
      : schluessel(schritt.strategie === 6 ? schritt.haeuser.flatMap(hauszellen).map(zellname)
        : zellfarben?.[0] ?? schritt.zellen.filter(zelle => !schritt.flossen?.includes(zelle))),
    zweiteFarbe: farben ? gefaerbt(farben[1]) : schluessel(zellfarben?.[1] ?? schritt.flossen ?? []),
    entfernt: new Set(schritt.entfernt.map(w => kandidatSchluessel(zellindex(w.zelle), w.ziffer))),
    fehler: false,
  };
}

/** Ziffern, die in der Zelle zum Muster gehören: beim W-Wing in den mittleren Zellen nur die verbindende, bei der XY-Chain beide. */
function musterziffern({ strategie, zellen, ziffern, entfernt }: Schritt, zelle: string): number[] {
  if (strategie === 18 || strategie === 21) return ZIFFERN;
  return strategie === 11 && zellen.slice(1, 3).includes(zelle) ? ziffern.filter(d => d !== entfernt[0].ziffer) : ziffern;
}
