import { describe, expect, it } from 'vitest';
import { hilfe, hilfskandidaten, type Stufe } from '../core/hilfe';
import { eingeben, kandidatSchluessel, neuesSpiel, type Spiel } from '../core/spiel';
import { hauszellen, parse, zellindex, zellname } from '../core/spielfeld';
import type { Schritt } from '../core/strategien';
import { beginnen, hilfeansicht, hilfetext, knopftext } from './hilfe';

type Testfall = { ausgangsstand: { ziffern: string; kandidaten?: Record<string, number[]> }; schritt: Schritt };
const TESTFAELLE = import.meta.glob<Testfall>('../../../testdaten/strategien/*.json', { eager: true, import: 'default' });

/** Spiel im Ausgangsstand; nennt der Testfall Kandidaten, gelten die übrigen als von der Lösungshilfe ausgeschlossen. */
function spielAus({ ziffern, kandidaten }: Testfall['ausgangsstand']): Spiel {
  const spiel = neuesSpiel(parse(ziffern));
  if (!kandidaten) return spiel;
  const bleiben = (i: number) => (kandidaten[zellname(i)] ?? []).reduce((m, d) => m | (1 << d), 0);
  return { ...spiel, ausgeschlossen: hilfskandidaten(spiel).map((m, i) => m & ~bleiben(i)) };
}
const spielZu = (name: string) => spielAus(TESTFAELLE[`../../../testdaten/strategien/${name}.json`].ausgangsstand);
const schrittZu = (name: string) => TESTFAELLE[`../../../testdaten/strategien/${name}.json`].schritt;
const texte = (name: string) => (['name', 'ort', 'muster', 'fertig'] as Stufe[])
  .map(stufe => hilfetext({ hilfe: { art: 'schritt', schritt: schrittZu(name), spiel: spielZu(name) }, stufe }));

const ort21 = (bloecke: string) => `Suche in ${bloecke} nach einem Rechteck mit denselben zwei Ziffern, in dem zwei Ecken weitere Kandidaten haben.`;
const ORT_19 = 'Färbe Kandidaten in zwei Farben: die beiden einer Zelle mit nur zwei Kandidaten verschieden, ebenso die beiden einzigen Plätze einer Ziffer in einem Haus.';
const ORT_17 = 'Suche eine geschlossene Kette für eine Ziffer. Sie führt abwechselnd durch ein Haus, in dem die Ziffer nur zwei Plätze hat, und eines, in dem sich zwei ihrer Plätze sehen.';
const ORT_27 = 'Suche eine geschlossene Kette für eine Ziffer wie beim X-Cycle. Als ein Glied zählen auch zwei oder drei Zellen, die in einer Linie und im selben Block liegen.';
const ORT_32 = 'Suche eine geschlossene Kette aus Kandidaten, auch mit verschiedenen Ziffern. Sie führt abwechselnd über zwei Kandidaten, von denen einer stimmen muss, und zwei, die nicht beide stimmen können.';
const ORT_33 = 'Suche zwei Gruppen von Zellen, jede in einem Haus und mit genau einem Kandidaten mehr als Zellen. Eine gemeinsame Ziffer darf nur in einer der beiden Gruppen stehen können.';

describe('Hilfetexte', () => {
  it('decken alle Testfälle ab', () => {
    for (const { ausgangsstand, schritt } of Object.values(TESTFAELLE)) {
      const spiel = spielAus(ausgangsstand);
      for (const stufe of ['name', 'ort', 'muster', 'fertig'] as Stufe[]) expect(hilfetext({ hilfe: { art: 'schritt', schritt, spiel }, stufe })).not.toContain('undefined');
    }
  });

  // Wortlaut wie in den Artikeln zu den Strategien.
  it.each([
    ['01-naked-single', 'Naked Single', 'Eine Zelle in Block 9 hat nur noch einen Kandidaten.', 'In I7 ist nur noch die 4 möglich.', 'I7 ist jetzt 4.'],
    ['01-hidden-single', 'Hidden Single', 'In Zeile 4 hat eine Ziffer nur noch einen Platz.', 'Die 5 kann in Zeile 4 nur in B4 stehen.', 'B4 ist jetzt 5.'],
    ['02-naked-pair', 'Naked Pair', 'Suche in Zeile 9.', 'D9 und I9 enthalten nur 6 und 8. Diese Ziffern entfallen im Rest von Zeile 9.', 'Ausgeschlossen: 6 in G9 und 8 in H9.'],
    ['02-naked-pair-zwei-haeuser', 'Naked Pair', 'Suche in Spalte G.', 'G7 und G8 enthalten nur 1 und 2. Diese Ziffern entfallen im Rest von Spalte G und Block 9.', 'Ausgeschlossen: 1 in G3, G9, I9 und 2 in G9.'],
    ['02-hidden-pair', 'Hidden Pair', 'Suche in Block 3.', '2 und 3 können in Block 3 nur in I2 und H3 stehen. Alle anderen Kandidaten dort entfallen.', 'Ausgeschlossen: 4 in H3 und 5 in I2.'],
    ['03-pointing-pair', 'Pointing Pair', 'Suche in Block 4 nach einer Ziffer, die nur noch in einer Zeile oder Spalte stehen kann.', 'Die 4 kann in Block 4 nur in A5 und B5 stehen. Sie entfällt im Rest von Zeile 5.', 'Ausgeschlossen: 4 in E5.'],
    ['03-pointing-triple', 'Pointing Triple', 'Suche in Block 1 nach einer Ziffer, die nur noch in einer Zeile oder Spalte stehen kann.', 'Die 1 kann in Block 1 nur in C1, C2 und C3 stehen. Sie entfällt im Rest von Spalte C.', 'Ausgeschlossen: 1 in C8.'],
    ['04-box-line-zwei-zellen', 'Box/Line Reduction', 'Suche in Spalte I nach einer Ziffer, die nur noch in einem Block stehen kann.', 'Die 1 kann in Spalte I nur in I4 und I6 stehen. Sie entfällt im Rest von Block 6.', 'Ausgeschlossen: 1 in H4, G5, H6.'],
    ['05-naked-triple', 'Naked Triple', 'Suche in Block 7.', 'A7, B7 und C9 enthalten nur 3, 8 und 9. Diese Ziffern entfallen im Rest von Block 7.', 'Ausgeschlossen: 3 in A8, A9 und 9 in B9.'],
    ['05-hidden-triple', 'Hidden Triple', 'Suche in Spalte E.', '4, 5 und 6 können in Spalte E nur in E1, E5 und E9 stehen. Alle anderen Kandidaten dort entfallen.', 'Ausgeschlossen: 1 in E5 und 3 in E1, E5.'],
    ['06-bug-plus-1', 'BUG+1', 'Alle leeren Zellen bis auf eine haben genau zwei Kandidaten.', 'Die 1 ist in Zeile 2, Spalte A und Block 1 dreimal Kandidat. Entfiele sie in A2, stünde jeder Kandidat in jedem Haus genau zweimal, und das Rätsel hätte zwei Lösungen. A2 ist also 1.', 'A2 ist jetzt 1.'],
    ['07-x-wing-spalten', 'X-Wing', 'Suche in Spalte C und Spalte E nach einer Ziffer, die dort nur in zwei Zeilen stehen kann.', 'Die 4 kann in Spalte C und Spalte E nur in Zeile 1 und Zeile 7 stehen. Sie entfällt im Rest von Zeile 1 und Zeile 7.', 'Ausgeschlossen: 4 in F1, D7.'],
    ['07-x-wing-zeilen', 'X-Wing', 'Suche in Zeile 6 und Zeile 7 nach einer Ziffer, die dort nur in zwei Spalten stehen kann.', 'Die 5 kann in Zeile 6 und Zeile 7 nur in Spalte A und Spalte I stehen. Sie entfällt im Rest von Spalte A und Spalte I.', 'Ausgeschlossen: 5 in I5, A8, I8, A9.'],
    ['08-unique-rectangle', 'Unique Rectangle', 'Suche in Block 1 und Block 4 nach einem Rechteck mit denselben zwei Ziffern.', 'A3, B3 und B5 enthalten nur 3 und 9. Stünde auch in A5 eine davon, ließen sich beide vertauschen, und das Rätsel hätte zwei Lösungen. 3 und 9 entfallen in A5.', 'Ausgeschlossen: 3 in A5 und 9 in A5.'],
    ['09-chute-beide-ziffern', 'Chute Remote Pair', 'Suche in Block 4, Block 7 und Block 1 zwei Zellen mit denselben zwei Kandidaten, die sich nicht sehen.', 'C6 und B9 enthalten nur 4 und 8. Beide Ziffern fehlen in A1, A2 und A3, deshalb sind C6 und B9 verschieden. Beide Ziffern entfallen in allen Zellen, die C6 und B9 sehen.', 'Ausgeschlossen: 4 in C7, C9 und 8 in C7, C9.'],
    ['09-chute-eine-ziffer', 'Chute Remote Pair', 'Suche in Block 7, Block 8 und Block 9 zwei Zellen mit denselben zwei Kandidaten, die sich nicht sehen.', 'C7 und F9 enthalten nur 5 und 9. Die 5 fehlt in G8, H8 und I8, deshalb können nicht beide 5 sein, und eine ist 9. Die 9 entfällt in allen Zellen, die C7 und F9 sehen.', 'Ausgeschlossen: 9 in F7.'],
    ['10-y-wing', 'Y-Wing', 'Suche in Zeile 8 und Block 7 drei Zellen mit je zwei von drei Ziffern.', 'C8 ist 3 oder 5. In beiden Fällen ist I8 oder B9 eine 4. Die 4 entfällt in allen Zellen, die I8 und B9 sehen.', 'Ausgeschlossen: 4 in A8, I9.'],
    ['11-w-wing', 'W-Wing', 'Suche in Zeile 5 nach einer Ziffer, die nur noch zwei Plätze hat.', 'Die 7 steht in Zeile 5 in E5 oder I5. Deshalb können E2 und I3 nicht beide 7 sein, und eine ist 1. Die 1 entfällt in allen Zellen, die E2 und I3 sehen.', 'Ausgeschlossen: 1 in H2, D3.'],
    ['12-rectangle-spalte', 'Rectangle Elimination', 'Suche in Spalte F nach einer Ziffer, die nur noch zwei Plätze hat.', 'Stünde die 4 in I3, müsste sie in Spalte F in F6 stehen. Dann bliebe in Block 6 kein Platz für sie. Sie entfällt in I3.', 'Ausgeschlossen: 4 in I3.'],
    ['12-rectangle-zeile', 'Rectangle Elimination', 'Suche in Zeile 7 nach einer Ziffer, die nur noch zwei Plätze hat.', 'Stünde die 6 in E2, müsste sie in Zeile 7 in H7 stehen. Dann bliebe in Block 3 kein Platz für sie. Sie entfällt in E2.', 'Ausgeschlossen: 6 in E2.'],
    ['13-colouring-beide-farben', 'Simple Colouring', 'Hat eine Ziffer in einem Haus nur zwei Plätze, färbe beide verschieden. Daraus entsteht eine Kette.', 'Von den beiden Farben ist eine ganz richtig und die andere ganz falsch. Die 9 entfällt in allen Zellen, die beide Farben sehen.', 'Ausgeschlossen: 9 in I3.'],
    ['13-colouring-farbe-doppelt', 'Simple Colouring', 'Hat eine Ziffer in einem Haus nur zwei Plätze, färbe beide verschieden. Daraus entsteht eine Kette.', 'Von den beiden Farben ist eine ganz richtig und die andere ganz falsch. In Spalte A kommt eine Farbe doppelt vor, sie ist also falsch. Die 8 entfällt in allen Zellen dieser Farbe.', 'Ausgeschlossen: 8 in B1, D2, A4, A7.'],
    ['14-hidden-quad', 'Hidden Quad', 'Suche in Block 9.', '2, 6, 8 und 9 können in Block 9 nur in G7, H7, G9 und H9 stehen. Alle anderen Kandidaten dort entfallen.', 'Ausgeschlossen: 1 in G7, G9, 3 in H9 und 5 in G7, H7, G9, H9.'],
    ['14-naked-quad', 'Naked Quad', 'Suche in Spalte D.', 'D1, D3, D8 und D9 enthalten nur 1, 3, 7 und 9. Diese Ziffern entfallen im Rest von Spalte D.', 'Ausgeschlossen: 3 in D4, 7 in D4 und 9 in D4, D5.'],
    ['15-swordfish', 'Swordfish', 'Suche in Zeile 1, Zeile 6 und Zeile 8 nach einer Ziffer, die dort nur in drei Spalten stehen kann.', 'Die 1 kann in Zeile 1, Zeile 6 und Zeile 8 nur in Spalte B, Spalte E und Spalte I stehen. Sie entfällt im Rest von Spalte B, Spalte E und Spalte I.', 'Ausgeschlossen: 1 in B2, B4, E4, E9, I9.'],
    ['17-x-cycles-schleife', 'X-Cycle', ORT_17, 'Die Kette B2, A3, E3, D1, D5 und B5 schließt sich. Die 3 steht deshalb entweder in B2, E3 und D5 oder in A3, D1 und B5. Sie entfällt in allen anderen Zellen, die zwei benachbarte Zellen der Kette sehen.', 'Ausgeschlossen: 3 in H3, I3, B8.'],
    ['17-x-cycles-ziffer-setzen', 'X-Cycle', ORT_17, 'Fehlte die 9 in D4, stünde sie in E6, fehlte in E1, stünde in C1, fehlte in B2, stünde in B8, fehlte in D8 und stünde damit doch in D4. D4 ist also 9.', 'D4 ist jetzt 9.'],
    ['17-x-cycles-kandidat-entfernen', 'X-Cycle', ORT_17, 'Stünde die 1 in B7, fehlte sie in D7, stünde in D1, fehlte in C1, stünde in C9 und fehlte damit auch in B7. Sie entfällt in B7.', 'Ausgeschlossen: 1 in B7.'],
    ['19-medusa-zelle-doppelt', '3D Medusa', ORT_19, 'Von den beiden Farben ist eine ganz richtig und die andere ganz falsch. In D6 hat eine Farbe zwei Kandidaten, sie ist also falsch. Alle Kandidaten dieser Farbe entfallen.', 'Ausgeschlossen: 1 in D6, F8, 4 in D3, E8 und 9 in E3, D6.'],
    ['19-medusa-haus-doppelt', '3D Medusa', ORT_19, 'Von den beiden Farben ist eine ganz richtig und die andere ganz falsch. In Spalte H steht die 8 zweimal in derselben Farbe, sie ist also falsch. Alle Kandidaten dieser Farbe entfallen.', 'Ausgeschlossen: 3 in A1, D2, B8, G9, 6 in D1, 7 in G8 und 8 in H1, H8.'],
    ['19-medusa-beide-farben-in-zelle', '3D Medusa', ORT_19, 'Von den beiden Farben ist eine ganz richtig und die andere ganz falsch. G4 enthält beide Farben, eine davon ist richtig. Die übrigen Kandidaten dort entfallen.', 'Ausgeschlossen: 7 in G4.'],
    ['19-medusa-beide-farben-gesehen', '3D Medusa', ORT_19, 'Von den beiden Farben ist eine ganz richtig und die andere ganz falsch. Ein Kandidat, der dieselbe Ziffer in beiden Farben sieht, entfällt.', 'Ausgeschlossen: 2 in B8.'],
    ['19-medusa-farbe-und-zelle', '3D Medusa', ORT_19, 'Von den beiden Farben ist eine ganz richtig und die andere ganz falsch. Ein Kandidat entfällt, wenn er dieselbe Ziffer in einer Farbe sieht und seine Zelle einen Kandidaten der anderen Farbe enthält.', 'Ausgeschlossen: 1 in D4.'],
    ['19-medusa-zelle-geleert', '3D Medusa', ORT_19, 'Von den beiden Farben ist eine ganz richtig und die andere ganz falsch. In A8 sieht jeder Kandidat dieselbe Ziffer in einer Farbe. Wäre diese Farbe richtig, bliebe für A8 keine Ziffer. Sie ist also falsch, und alle Kandidaten dieser Farbe entfallen.', 'Ausgeschlossen: 3 in A1, D2, F7, 4 in A9, 5 in A7, F9, 7 in F5, D9 und 8 in F1.'],
    ['20-jellyfish', 'Jellyfish', 'Suche in Zeile 3, Zeile 4, Zeile 7 und Zeile 9 nach einer Ziffer, die dort nur in vier Spalten stehen kann.', 'Die 6 kann in Zeile 3, Zeile 4, Zeile 7 und Zeile 9 nur in Spalte C, Spalte D, Spalte G und Spalte H stehen. Sie entfällt im Rest von Spalte C, Spalte D, Spalte G und Spalte H.', 'Ausgeschlossen: 6 in C1, G1, H1, C2, G2, H2, G5, H5, G6, H6.'],
    ['21-unique-rectangle-typ-2', 'Unique Rectangle', ort21('Block 8 und Block 9'), 'G7 und G8 enthalten nur 4 und 8. D7 und D8 enthalten außer 4 und 8 nur die 1. Fehlte sie in beiden, ließen sich 4 und 8 im Rechteck vertauschen, und das Rätsel hätte zwei Lösungen. Die 1 steht also in D7 oder D8 und entfällt in allen Zellen, die beide sehen.', 'Ausgeschlossen: 1 in D9.'],
    ['21-unique-rectangle-typ-2b', 'Unique Rectangle', ort21('Block 3 und Block 6'), 'H3 und H5 enthalten nur 1 und 8. G3 und G5 enthalten außer 1 und 8 nur die 9. Fehlte sie in beiden, ließen sich 1 und 8 im Rechteck vertauschen, und das Rätsel hätte zwei Lösungen. Die 9 steht also in G3 oder G5 und entfällt in allen Zellen, die beide sehen.', 'Ausgeschlossen: 9 in G1.'],
    ['21-unique-rectangle-typ-3', 'Unique Rectangle', ort21('Block 6 und Block 9'), 'G5 und H5 enthalten nur 2 und 5. G9 und H9 enthalten außer 2 und 5 noch 3 und 7. Eine davon steht in G9 oder H9, sonst hätte das Rätsel zwei Lösungen. Zusammen mit E9, das nur 3 und 7 enthält, bilden sie in Zeile 9 ein Paar. 3 und 7 entfallen im Rest von Zeile 9.', 'Ausgeschlossen: 7 in I9.'],
    ['21-unique-rectangle-typ-3b', 'Unique Rectangle', ort21('Block 4 und Block 7'), 'A6 und A9 enthalten nur 1 und 6. C6 und C9 enthalten außer 1 und 6 noch 3 und 5. Eine davon steht in C6 oder C9, sonst hätte das Rätsel zwei Lösungen. Zusammen mit C7, das nur 3 und 5 enthält, bilden sie in Spalte C ein Paar. 3 und 5 entfallen im Rest von Spalte C.', 'Ausgeschlossen: 5 in C1, C2.'],
    ['21-unique-rectangle-typ-4', 'Unique Rectangle', ort21('Block 7 und Block 8'), 'A7 und A9 enthalten nur 3 und 5. In Spalte E kann die 3 nur in E7 und E9 stehen. Stünde in der anderen Zelle die 5, ließen sich 3 und 5 im Rechteck vertauschen, und das Rätsel hätte zwei Lösungen. Die 5 entfällt in E7 und E9.', 'Ausgeschlossen: 5 in E7, E9.'],
    ['21-unique-rectangle-typ-4b', 'Unique Rectangle', ort21('Block 2 und Block 8'), 'F1 und F7 enthalten nur 1 und 8. In Spalte E kann die 8 nur in E1 und E7 stehen. Stünde in der anderen Zelle die 1, ließen sich 1 und 8 im Rechteck vertauschen, und das Rätsel hätte zwei Lösungen. Die 1 entfällt in E1 und E7.', 'Ausgeschlossen: 1 in E1, E7.'],
    ['23-extended-unique-rectangle', 'Extended Unique Rectangle', 'Suche in Spalte A und Spalte E sechs Zellen in drei Zeilen, von denen fünf zusammen nur drei Ziffern enthalten.', 'A7, E7, A8, E8 und E9 enthalten nur 1, 3 und 6. Stünde auch in A9 eine davon, ließen sich Spalte A und Spalte E in den sechs Zellen vertauschen, und das Rätsel hätte zwei Lösungen. 1 und 6 entfallen in A9.', 'Ausgeschlossen: 1 in A9 und 6 in A9.'],
    ['24-hidden-unique-rectangle-typ-1', 'Hidden Unique Rectangle', `Suche in Block 2 und Block 3 nach einem Rechteck mit denselben zwei Ziffern, in dem eine Ecke nur diese enthält.`, 'D3 enthält nur 1 und 9. In Zeile 2 kann die 9 nur in I2 und D2 stehen, in Spalte I nur in I2 und I3. Stünde die 1 in I2, stünde die 9 in D2 und I3, D3 wäre 1, und 1 und 9 ließen sich im Rechteck vertauschen; das Rätsel hätte zwei Lösungen. Die 1 entfällt in I2.', 'Ausgeschlossen: 1 in I2.'],
    ['24-hidden-unique-rectangle-typ-2', 'Hidden Unique Rectangle', `Suche in Block 3 und Block 6 nach einem Rechteck mit denselben zwei Ziffern, in dem zwei Ecken nur diese enthalten.`, 'I4 und H4 enthalten nur 1 und 2. In Spalte I kann die 1 nur in I4 und I3 stehen. Stünde die 2 in H3, wäre H4 1, I4 also 2 und I3 1, und 1 und 2 ließen sich im Rechteck vertauschen; das Rätsel hätte zwei Lösungen. Die 2 entfällt in H3.', 'Ausgeschlossen: 2 in H3.'],
    ['24-hidden-unique-rectangle-typ-2b', 'Hidden Unique Rectangle', `Suche in Block 7 und Block 8 nach einem Rechteck mit denselben zwei Ziffern, in dem zwei Ecken nur diese enthalten.`, 'E7 und C7 enthalten nur 1 und 8. In Spalte E kann die 1 nur in E7 und E8 stehen. Stünde die 8 in C8, wäre C7 1, E7 also 8 und E8 1, und 1 und 8 ließen sich im Rechteck vertauschen; das Rätsel hätte zwei Lösungen. Die 8 entfällt in C8.', 'Ausgeschlossen: 8 in C8.'],
    ['25-wxyz-wing-linie-und-block', 'WXYZ-Wing', 'Suche in Spalte F und Block 2 vier Zellen, die zusammen nur vier Ziffern enthalten.', 'F1, E2, E3 und F7 enthalten zusammen nur 1, 5, 6 und 8. 1, 5 und 6 können darin je nur einmal stehen, weil sich ihre Plätze sehen. Also steht die 8 in mindestens einer der vier Zellen und entfällt in allen Zellen, die jede 8 des Musters sehen.', 'Ausgeschlossen: 8 in F2.'],
    ['25-wxyz-wing-zeile-und-spalte', 'WXYZ-Wing', 'Suche in Zeile 9 und Spalte B vier Zellen, die zusammen nur vier Ziffern enthalten.', 'B6, B9, C9 und D9 enthalten zusammen nur 3, 4, 5 und 6. 4, 5 und 6 können darin je nur einmal stehen, weil sich ihre Plätze sehen. Also steht die 3 in mindestens einer der vier Zellen und entfällt in allen Zellen, die jede 3 des Musters sehen.', 'Ausgeschlossen: 3 in B7.'],
    ['26-ape-zellen-mit-zwei-kandidaten', 'Aligned Pair Exclusion', 'Suche in Zeile 5 zwei Zellen, deren Kandidaten nicht in jeder Kombination zusammenpassen.', 'G5 und I5 sehen sich, haben also verschiedene Ziffern. Zusammen dürfen sie außerdem keiner Gruppe aus n Zellen mit n+1 Kandidaten, die sie sehen, zwei Ziffern nehmen: H6 mit 1 und 8, H4 mit 2 und 8, A5 mit 3 und 8 und D5 mit 6 und 8. Damit passt die 8 in G5 zu keinem Kandidaten der anderen Zelle und entfällt.', 'Ausgeschlossen: 8 in G5.'],
    ['26-ape-almost-locked-set', 'Aligned Pair Exclusion', 'Suche in Zeile 7 zwei Zellen, deren Kandidaten nicht in jeder Kombination zusammenpassen.', 'A7 und C7 sehen sich, haben also verschiedene Ziffern. Zusammen dürfen sie außerdem keiner Gruppe aus n Zellen mit n+1 Kandidaten, die sie sehen, zwei Ziffern nehmen: G7, H7 und H8 mit 3, 5, 8 und 9. Damit passen die 5 in C7 und die 9 in C7 zu keinem Kandidaten der anderen Zelle und entfallen.', 'Ausgeschlossen: 5 in C7 und 9 in C7.'],
    ['06-bug-plus-1-2', 'BUG+1', 'Alle leeren Zellen bis auf eine haben genau zwei Kandidaten.', 'Die 1 ist in Zeile 6, Spalte G und Block 6 dreimal Kandidat. Entfiele sie in G6, stünde jeder Kandidat in jedem Haus genau zweimal, und das Rätsel hätte zwei Lösungen. G6 ist also 1.', 'G6 ist jetzt 1.'],
    ['08-unique-rectangle-2', 'Unique Rectangle', 'Suche in Block 5 und Block 6 nach einem Rechteck mit denselben zwei Ziffern.', 'F4, F5 und G5 enthalten nur 8 und 9. Stünde auch in G4 eine davon, ließen sich beide vertauschen, und das Rätsel hätte zwei Lösungen. 8 und 9 entfallen in G4.', 'Ausgeschlossen: 8 in G4 und 9 in G4.'],
    ['10-y-wing-2', 'Y-Wing', 'Suche in Zeile 5 und Block 5 drei Zellen mit je zwei von drei Ziffern.', 'D5 ist 1 oder 7. In beiden Fällen ist B5 oder F6 eine 4. Die 4 entfällt in allen Zellen, die B5 und F6 sehen.', 'Ausgeschlossen: 4 in B6.'],
    ['11-w-wing-2', 'W-Wing', 'Suche in Zeile 2 nach einer Ziffer, die nur noch zwei Plätze hat.', 'Die 1 steht in Zeile 2 in E2 oder I2. Deshalb können D1 und I5 nicht beide 1 sein, und eine ist 7. Die 7 entfällt in allen Zellen, die D1 und I5 sehen.', 'Ausgeschlossen: 7 in D5.'],
    ['15-swordfish-spalten', 'Swordfish', 'Suche in Spalte A, Spalte E und Spalte I nach einer Ziffer, die dort nur in drei Zeilen stehen kann.', 'Die 2 kann in Spalte A, Spalte E und Spalte I nur in Zeile 1, Zeile 6 und Zeile 9 stehen. Sie entfällt im Rest von Zeile 1, Zeile 6 und Zeile 9.', 'Ausgeschlossen: 2 in C1, G1, G6, C9.'],
    ['16-xyz-wing-2', 'XYZ-Wing', 'Suche in Zeile 7 und Block 8 eine Zelle mit drei Kandidaten und zwei Zellen mit je zwei davon.', 'Welche Ziffer auch in E7 steht: E7, A7 oder D8 ist eine 5. Die 5 entfällt in allen Zellen, die alle drei sehen.', 'Ausgeschlossen: 5 in F7.'],
    ['18-xy-chain-fuenf-zellen', 'XY-Chain', 'Suche eine Kette aus Zellen mit je zwei Kandidaten. Benachbarte Zellen sehen sich und teilen eine Ziffer.', 'Fehlt die 2 in F3, ist F3 8, F4 3, I4 7, I6 9 und E6 2. Also ist F3 oder E6 eine 2. Die 2 entfällt in allen Zellen, die F3 und E6 sehen.', 'Ausgeschlossen: 2 in E3, F5.'],
    ['20-jellyfish-2', 'Jellyfish', 'Suche in Zeile 1, Zeile 6, Zeile 8 und Zeile 9 nach einer Ziffer, die dort nur in vier Spalten stehen kann.', 'Die 8 kann in Zeile 1, Zeile 6, Zeile 8 und Zeile 9 nur in Spalte A, Spalte D, Spalte F und Spalte I stehen. Sie entfällt im Rest von Spalte A, Spalte D, Spalte F und Spalte I.', 'Ausgeschlossen: 8 in I2, I3, F5, I5.'],
    ['23-extended-unique-rectangle-zeilen', 'Extended Unique Rectangle', 'Suche in Zeile 8 und Zeile 9 sechs Zellen in drei Spalten, von denen fünf zusammen nur drei Ziffern enthalten.', 'B8, F8, B9, F9 und H9 enthalten nur 2, 3 und 6. Stünde auch in H8 eine davon, ließen sich Zeile 8 und Zeile 9 in den sechs Zellen vertauschen, und das Rätsel hätte zwei Lösungen. 3 und 6 entfallen in H8.', 'Ausgeschlossen: 3 in H8 und 6 in H8.'],
    ['27-grouped-x-cycles-schleife', 'Grouped X-Cycle', ORT_27, 'Die Kette B6, F6, E4/E5, E7, A7 und A5 schließt sich. Die 4 steht deshalb entweder in B6, E4/E5 und A7 oder in F6, E7 und A5. Sie entfällt in allen Zellen, die zwei benachbarte Glieder der Kette ganz sehen.', 'Ausgeschlossen: 4 in B5.'],
    ['27-grouped-x-cycles-ziffer-setzen', 'Grouped X-Cycle', ORT_27, 'Fehlte die 7 in C2, stünde sie in H2, fehlte in G3, stünde in G4, fehlte in E4/F4, stünde in E6, fehlte in C6 und stünde damit doch in C2. C2 ist also 7.', 'C2 ist jetzt 7.'],
    ['27-grouped-x-cycles-kandidat-entfernen', 'Grouped X-Cycle', ORT_27, 'Stünde die 6 in F3, fehlte sie in F7, stünde in E8, fehlte in B8, stünde in B1/B3, fehlte in A2, stünde in E2/F2 und fehlte damit auch in F3. Sie entfällt in F3.', 'Ausgeschlossen: 6 in F3.'],
    ['30-finned-x-wing', 'Finned X-Wing', 'Suche in Zeile 6 und Zeile 8 nach einer Ziffer, die dort fast nur in zwei Spalten stehen kann. Alle übrigen Plätze, die Flossen, liegen in einem Block.', 'Steht die 4 nicht in den Flossen G6 und I6, steht sie in Zeile 6 und Zeile 8 nur in Spalte E und Spalte H und entfällt im Rest von Spalte E und Spalte H. Sonst steht sie in Block 6 in einer Flosse. In beiden Fällen entfällt sie in H4.', 'Ausgeschlossen: 4 in H4.'],
    ['30-finned-x-wing-spalten', 'Finned X-Wing', 'Suche in Spalte B und Spalte D nach einer Ziffer, die dort fast nur in zwei Zeilen stehen kann. Alle übrigen Plätze, die Flossen, liegen in einem Block.', 'Steht die 3 nicht in der Flosse B4, steht sie in Spalte B und Spalte D nur in Zeile 2 und Zeile 6 und entfällt im Rest von Zeile 2 und Zeile 6. Sonst steht sie in Block 4 in einer Flosse. In beiden Fällen entfällt sie in A6.', 'Ausgeschlossen: 3 in A6.'],
    ['31-finned-swordfish', 'Finned Swordfish', 'Suche in Zeile 2, Zeile 6 und Zeile 8 nach einer Ziffer, die dort fast nur in drei Spalten stehen kann. Alle übrigen Plätze, die Flossen, liegen in einem Block.', 'Steht die 7 nicht in der Flosse I6, steht sie in Zeile 2, Zeile 6 und Zeile 8 nur in Spalte E, Spalte F und Spalte G und entfällt im Rest von Spalte E, Spalte F und Spalte G. Sonst steht sie in Block 6 in einer Flosse. In beiden Fällen entfällt sie in G4.', 'Ausgeschlossen: 7 in G4.'],
    ['31-finned-swordfish-spalten', 'Finned Swordfish', 'Suche in Spalte A, Spalte E und Spalte I nach einer Ziffer, die dort fast nur in drei Zeilen stehen kann. Alle übrigen Plätze, die Flossen, liegen in einem Block.', 'Steht die 3 nicht in der Flosse E9, steht sie in Spalte A, Spalte E und Spalte I nur in Zeile 3, Zeile 5 und Zeile 7 und entfällt im Rest von Zeile 3, Zeile 5 und Zeile 7. Sonst steht sie in Block 8 in einer Flosse. In beiden Fällen entfällt sie in D7.', 'Ausgeschlossen: 3 in D7.'],
    ['32-aic-schleife', 'Alternating Inference Chain', ORT_32, 'Die Kette 9 in I1, 9 in I6, 9 in H5, 3 in H5, 3 in H1 und 3 in I1 schließt sich. Von zwei benachbarten Gliedern stimmt also genau eines. Was sich mit beiden nicht verträgt, entfällt: 2 in I1, 9 in G6 und 9 in H6.', 'Ausgeschlossen: 2 in I1 und 9 in G6, H6.'],
    ['32-aic-ziffer-setzen', 'Alternating Inference Chain', ORT_32, 'Fehlte die 9 in C5, stünde die 9 in G5, fehlte die 1 in G5, stünde die 1 in G8, fehlte die 1 in B8, stünde die 9 in B8, fehlte die 9 in B6 und stünde damit doch die 9 in C5. C5 ist also 9.', 'C5 ist jetzt 9.'],
    ['32-aic-kandidat-entfernen', 'Alternating Inference Chain', ORT_32, 'Stünde die 1 in H4, fehlte die 1 in H1, stünde die 7 in H1, fehlte die 7 in G1, stünde die 7 in G4, fehlte die 9 in G4, stünde die 9 in H4 und fehlte damit auch die 1 in H4. Die 1 entfällt in H4.', 'Ausgeschlossen: 1 in H4.'],
    ['33-almost-locked-sets', 'Almost Locked Sets', ORT_33, 'C4 und C8 enthalten nur 1, 2 und 4; A2, A6, A7, A8 und A9 enthalten nur 1, 2, 4, 5, 8 und 9. Die 1 kann nur in einer der beiden Gruppen stehen, weil sich ihre Plätze sehen. In der anderen stehen dann alle übrigen Ziffern. Also steht die 4 in mindestens einer der Gruppen und entfällt in allen Zellen, die alle ihre Plätze in beiden Gruppen sehen.', 'Ausgeschlossen: 4 in C9.'],
    ['33-almost-locked-sets-eine-zelle', 'Almost Locked Sets', ORT_33, 'H1 enthält nur 6 und 7; B2, G2, H2 und I2 enthalten nur 1, 2, 3, 6 und 7. Die 6 kann nur in einer der beiden Gruppen stehen, weil sich ihre Plätze sehen. In der anderen stehen dann alle übrigen Ziffern. Also steht die 7 in mindestens einer der Gruppen und entfällt in allen Zellen, die alle ihre Plätze in beiden Gruppen sehen.', 'Ausgeschlossen: 7 in I1.'],
    ['33-almost-locked-sets-zwei-ziffern', 'Almost Locked Sets', ORT_33, 'I3 und I8 enthalten nur 4, 5 und 8; D9, E9, F9, G9 und H9 enthalten nur 2, 3, 4, 5, 7 und 8. Die 8 kann nur in einer der beiden Gruppen stehen, weil sich ihre Plätze sehen. In der anderen stehen dann alle übrigen Ziffern. Also steht jede der Ziffern 4 und 5 in mindestens einer der Gruppen und entfällt in allen Zellen, die alle ihre Plätze in beiden Gruppen sehen.', 'Ausgeschlossen: 4 in I9 und 5 in I9.'],
    ['35-sue-de-coq', 'Sue-De-Coq', 'Suche in Spalte B und Block 7 Zellen, die zusammen genau so viele Ziffern wie Zellen enthalten: zwei oder drei im Schnitt von Spalte B und Block 7, dazu weitere nur in Spalte B und nur in Block 7.', 'B7, B9, B6, A8 und C8 sind 5 Zellen mit genau 5 Ziffern. Keine Ziffer kann darin doppelt stehen: 6 und 7 liegen alle in Spalte B; 2, 4 und 8 liegen alle in Block 7. Jede steht also genau einmal darin. Deshalb entfallen 6 und 7 im Rest von Spalte B sowie 2, 4 und 8 im Rest von Block 7.', 'Ausgeschlossen: 2 in A7.'],
    ['35-sue-de-coq-drei-zellen-im-schnitt', 'Sue-De-Coq', 'Suche in Zeile 9 und Block 7 Zellen, die zusammen genau so viele Ziffern wie Zellen enthalten: zwei oder drei im Schnitt von Zeile 9 und Block 7, dazu weitere nur in Zeile 9 und nur in Block 7.', 'A9, B9, C9, E9 und C8 sind 5 Zellen mit genau 5 Ziffern. Keine Ziffer kann darin doppelt stehen: 1 und 8 liegen alle in Zeile 9; 6 und 7 liegen alle in Block 7; 5 nur im Schnitt. Jede steht also genau einmal darin. Deshalb entfallen 1 und 8 im Rest von Zeile 9 sowie 6 und 7 im Rest von Block 7, außerdem 5 in beiden.', 'Ausgeschlossen: 5 in C7, G9.'],
    ['38-cell-forcing-chain-kandidat-entfernen', 'Cell Forcing Chain', 'B4 hat drei Kandidaten. Verfolge für jeden, was folgt, wenn er stimmt.', 'B4 ist 1, 3 oder 8. Stünde die 1 in B4, fehlte damit die 1 in C4. Stünde die 3 in B4, fehlte die 3 in B9, stünde die 3 in C9, fehlte die 2 in C9, stünde die 2 in C8, fehlte die 7 in C8, stünde die 7 in C4 und fehlte damit die 1 in C4. Stünde die 8 in B4, fehlte die 8 in E4, stünde die 1 in E4 und fehlte damit die 1 in C4. Die 1 entfällt in C4 also in jedem Fall.', 'Ausgeschlossen: 1 in C4.'],
    ['38-cell-forcing-chain-ziffer-setzen', 'Cell Forcing Chain', 'I6 hat drei Kandidaten. Verfolge für jeden, was folgt, wenn er stimmt.', 'I6 ist 1, 4 oder 6. Stünde die 1 in I6, fehlte die 1 in F6, stünde die 1 in F7, fehlte die 4 in F7 und stünde damit die 4 in E9. Stünde die 4 in I6, fehlte die 4 in I9 und stünde damit die 4 in E9. Stünde die 6 in I6, fehlte die 6 in H6, stünde die 6 in H9, fehlte die 6 in E9 und stünde damit die 4 in E9. In jedem Fall ist E9 also 4.', 'E9 ist jetzt 4.'],
    ['39-unit-forcing-chain-kandidat-entfernen', 'Unit Forcing Chain', 'Die 6 hat in Spalte C drei Plätze. Verfolge für jeden, was folgt, wenn sie dort steht.', 'Die 6 steht in Spalte C in C2, C4 oder C9. Stünde die 6 in C2, fehlte die 6 in E2, stünde die 6 in E5 und fehlte damit die 6 in D4. Stünde die 6 in C4, fehlte damit die 6 in D4. Stünde die 6 in C9, fehlte die 6 in F9, stünde die 6 in D8 und fehlte damit die 6 in D4. Die 6 entfällt in D4 also in jedem Fall.', 'Ausgeschlossen: 6 in D4.'],
    ['39-unit-forcing-chain-ziffer-setzen', 'Unit Forcing Chain', 'Die 5 hat in Spalte D drei Plätze. Verfolge für jeden, was folgt, wenn sie dort steht.', 'Die 5 steht in Spalte D in D2, D4 oder D8. Stünde die 5 in D2, fehlte die 5 in C2 und stünde damit die 5 in C5. Stünde die 5 in D4, fehlte die 5 in B4 und stünde damit die 5 in C5. Stünde die 5 in D8, fehlte die 5 in H8, stünde die 5 in I9, fehlte die 5 in I1, stünde die 5 in G1, fehlte die 5 in G5 und stünde damit die 5 in C5. In jedem Fall ist C5 also 5.', 'C5 ist jetzt 5.'],
    ['41-quad-forcing-chain-haus', 'Quad Forcing Chain', 'Die 3 hat in Spalte G vier Plätze. Verfolge für jeden, was folgt, wenn sie dort steht.', 'Die 3 steht in Spalte G in G1, G2, G3 oder G6. Stünde die 3 in G1, fehlte damit die 3 in I2. Stünde die 3 in G2, fehlte damit die 3 in I2. Stünde die 3 in G3, fehlte damit die 3 in I2. Stünde die 3 in G6, fehlte die 6 in G6, stünde die 6 in I6, fehlte die 6 in I7, stünde die 3 in I7 und fehlte damit die 3 in I2. Die 3 entfällt in I2 also in jedem Fall.', 'Ausgeschlossen: 3 in I2.'],
    ['41-quad-forcing-chain-zelle', 'Quad Forcing Chain', 'G7 hat vier Kandidaten. Verfolge für jeden, was folgt, wenn er stimmt.', 'G7 ist 2, 4, 5 oder 7. Stünde die 2 in G7, fehlte damit die 2 in G8. Stünde die 4 in G7, fehlte die 4 in G3, stünde die 2 in G3 und fehlte damit die 2 in G8. Stünde die 5 in G7, fehlte die 5 in I8, stünde die 2 in I8 und fehlte damit die 2 in G8. Stünde die 7 in G7, fehlte die 7 in G1, stünde die 7 in I2, fehlte die 2 in I2, stünde die 2 in G3 und fehlte damit die 2 in G8. Die 2 entfällt in G8 also in jedem Fall.', 'Ausgeschlossen: 2 in G8.'],
    ['41-quad-forcing-chain-ziffer-setzen', 'Quad Forcing Chain', 'Die 4 hat in Spalte E vier Plätze. Verfolge für jeden, was folgt, wenn sie dort steht.', 'Die 4 steht in Spalte E in E2, E4, E7 oder E9. Stünde die 4 in E2, fehlte die 9 in E2, stünde die 9 in C2, fehlte die 9 in C5 und stünde damit die 1 in C5. Stünde die 4 in E4, fehlte die 4 in I4, stünde die 1 in I4, fehlte die 1 in A4 und stünde damit die 1 in C5. Stünde die 4 in E7, fehlte die 4 in F8, stünde die 4 in C8, fehlte die 1 in C8 und stünde damit die 1 in C5. Stünde die 4 in E9, fehlte die 4 in F8, stünde die 4 in C8, fehlte die 1 in C8 und stünde damit die 1 in C5. In jedem Fall ist C5 also 1.', 'C5 ist jetzt 1.'],
    ['34-death-blossom', 'Death Blossom', 'Suche zu jedem Kandidaten von A2 eine Gruppe von Zellen in einem Haus, die genau einen Kandidaten mehr als Zellen hat. A2 muss darin alle Plätze dieses Kandidaten sehen.', 'A2 ist 1 oder 2. Zu jedem Kandidaten gehört eine Gruppe: zur 1 H2 und H7 mit nur 1, 5 und 6; zur 2 C3 und C6 mit nur 2, 6 und 7. Alle Gruppen enthalten die 6. Stünde die 6 in einer Zelle, die alle ihre Plätze in den Gruppen sieht, stünden dort alle übrigen Ziffern, und für A2 bliebe keine. Deshalb entfällt 6 in H6.', 'Ausgeschlossen: 6 in H6.'],
    ['34-death-blossom-drei-blaetter', 'Death Blossom', 'Suche zu jedem Kandidaten von D8 eine Gruppe von Zellen in einem Haus, die genau einen Kandidaten mehr als Zellen hat. D8 muss darin alle Plätze dieses Kandidaten sehen.', 'D8 ist 2, 3 oder 7. Zu jedem Kandidaten gehört eine Gruppe: zur 2 C8 mit nur 2 und 9; zur 3 E6 und E8 mit nur 3, 6 und 9; zur 7 D6 mit nur 7 und 9. Alle Gruppen enthalten die 9. Stünde die 9 in einer Zelle, die alle ihre Plätze in den Gruppen sieht, stünden dort alle übrigen Ziffern, und für D8 bliebe keine. Deshalb entfällt 9 in C6.', 'Ausgeschlossen: 9 in C6.'],
    ['34-death-blossom-zwei-ziffern', 'Death Blossom', 'Suche zu jedem Kandidaten von F5 eine Gruppe von Zellen in einem Haus, die genau einen Kandidaten mehr als Zellen hat. F5 muss darin alle Plätze dieses Kandidaten sehen.', 'F5 ist 4 oder 8. Zu jedem Kandidaten gehört eine Gruppe: zur 4 D6 und D7 mit nur 2, 4 und 6; zur 8 A9, C9 und F9 mit nur 2, 4, 6 und 8. Alle Gruppen enthalten 2 und 6. Stünde eine dieser Ziffern in einer Zelle, die alle ihre Plätze in den Gruppen sieht, stünden dort alle übrigen Ziffern, und für F5 bliebe keine. Deshalb entfallen 2 in D9 und 6 in D9.', 'Ausgeschlossen: 2 in D9 und 6 in D9.'],
    ['28-forcing-net-fuenf-folgen', 'Forcing Net', 'Ein Kandidat in H6 führt zu einem Widerspruch. Nimm an, er stimmt, und verfolge alles, was daraus folgt.', 'Stünde die 1 in H6, folgte der Reihe nach: 2 in H7 (einziger Platz in Spalte H), 5 in H3 (einziger Kandidat), 4 in G4 (einziger Kandidat), 2 in B8 (einziger Platz in Spalte B), 5 in I5 (einziger Kandidat). Dann hätte die 5 in Spalte B keinen Platz mehr. Deshalb entfällt die 1 in H6.', 'Ausgeschlossen: 1 in H6.'],
    ['28-forcing-net-haus', 'Forcing Net', 'Ein Kandidat in G5 führt zu einem Widerspruch. Nimm an, er stimmt, und verfolge alles, was daraus folgt.', 'Stünde die 7 in G5, folgte der Reihe nach: 7 in I2 (einziger Platz in Spalte I), 7 in H9 (einziger Platz in Block 9). Dann hätte die 7 in Spalte A keinen Platz mehr. Deshalb entfällt die 7 in G5.', 'Ausgeschlossen: 7 in G5.'],
    ['28-forcing-net-zelle', 'Forcing Net', 'Ein Kandidat in C4 führt zu einem Widerspruch. Nimm an, er stimmt, und verfolge alles, was daraus folgt.', 'Stünde die 2 in C4, folgte der Reihe nach: 6 in D4 (einziger Platz in Zeile 4), 2 in D5 (einziger Platz in Zeile 5), 8 in E4 (einziger Platz in Zeile 4). Dann bliebe für D6 kein Kandidat. Deshalb entfällt die 2 in C4.', 'Ausgeschlossen: 2 in C4.'],
    ['29-exocet-drei-ziffern', 'Exocet', 'D5 und F5 enthalten zusammen nur 1, 3 und 6. Suche in den beiden anderen Blöcken daneben je eine Zelle, in der eine ihrer Ziffern stehen muss.', 'In D5 und F5 stehen zwei der Ziffern 1, 3 und 6. Jede der beiden steht auch in Spalte E, Spalte B und Spalte H je einmal. In den drei Blöcken von D5, F5, B4 und H6 ist dort nur in B4 oder H6 Platz dafür, außerhalb kann jede höchstens zweimal stehen. Deshalb stehen die beiden Ziffern in B4 und H6, und dort entfallen 2 in B4 und 4 in B4.', 'Ausgeschlossen: 2 in B4 und 4 in B4.'],
    ['29-exocet-vier-ziffern', 'Exocet', 'G4 und I4 enthalten zusammen nur 1, 3, 5 und 9. Suche in den beiden anderen Blöcken daneben je eine Zelle, in der eine ihrer Ziffern stehen muss.', 'In G4 und I4 stehen zwei der Ziffern 1, 3, 5 und 9. Jede der beiden steht auch in Spalte H, Spalte B und Spalte E je einmal. In den drei Blöcken von G4, I4, B5 und E6 ist dort nur in B5 oder E6 Platz dafür, außerhalb kann jede höchstens zweimal stehen. Deshalb stehen die beiden Ziffern in B5 und E6, und dort entfallen 2 in B5, 8 in B5 und 6 in E6.', 'Ausgeschlossen: 2 in B5, 6 in E6 und 8 in B5.'],
    ['29-exocet-spalte', 'Exocet', 'D2 und D3 enthalten zusammen nur 3, 4, 7 und 9. Suche in den beiden anderen Blöcken daneben je eine Zelle, in der eine ihrer Ziffern stehen muss.', 'In D2 und D3 stehen zwei der Ziffern 3, 4, 7 und 9. Jede der beiden steht auch in Zeile 1, Zeile 4 und Zeile 9 je einmal. In den drei Blöcken von D2, D3, E4 und F9 ist dort nur in E4 oder F9 Platz dafür, außerhalb kann jede höchstens zweimal stehen. Deshalb stehen die beiden Ziffern in E4 und F9, und dort entfallen 5 in E4 und 2 in F9.', 'Ausgeschlossen: 2 in F9 und 5 in E4.'],
    ['18-xy-chain', 'XY-Chain', 'Suche eine Kette aus Zellen mit je zwei Kandidaten. Benachbarte Zellen sehen sich und teilen eine Ziffer.', 'Fehlt die 5 in G6, ist G6 3, D6 8, D7 9 und E9 5. Also ist G6 oder E9 eine 5. Die 5 entfällt in allen Zellen, die G6 und E9 sehen.', 'Ausgeschlossen: 5 in G9.'],
    ['16-xyz-wing', 'XYZ-Wing', 'Suche in Spalte A und Block 7 eine Zelle mit drei Kandidaten und zwei Zellen mit je zwei davon.', 'Welche Ziffer auch in A9 steht: A9, A3 oder B8 ist eine 7. Die 7 entfällt in allen Zellen, die alle drei sehen.', 'Ausgeschlossen: 7 in A7.'],
  ])('%s', (datei, name, ...rest) => {
    expect(texte(datei)).toEqual([`Strategie: ${name}`, ...rest.map(t => `${name}: ${t}`)]);
  });

  it('nennt falsche Ziffern und wenn nichts greift', () => {
    const falsch = eingeben(spielZu('03-pointing-pair'), [zellindex('A5')], { modus: 'ziffer', wert: 9 });
    expect(hilfetext(beginnen(falsch))).toBe('Die Ziffer in A5 ist falsch.');
    expect(hilfetext({ hilfe: { art: 'fehler', zellen: [0, 1] }, stufe: 'name' })).toBe('Die Ziffern in A1 und B1 sind falsch.');
    expect(hilfetext({ hilfe: { art: 'keine' }, stufe: 'name' })).toMatch(/^Keine der Strategien/);
  });
});

describe('knopftext', () => {
  it('benennt, was der Knopf als Nächstes tut', () => {
    const h = hilfe(spielZu('03-pointing-pair'));
    expect(knopftext(null)).toBe('Tipp anzeigen');
    expect((['name', 'ort', 'muster', 'fertig'] as Stufe[]).map(stufe => knopftext({ hilfe: h, stufe })))
      .toEqual(['Mehr Hilfe', 'Mehr Hilfe', 'Kandidaten entfernen', 'Nächster Tipp']);
    expect(knopftext({ hilfe: hilfe(spielZu('01-naked-single')), stufe: 'muster' })).toBe('Ziffer setzen');
  });
});

describe('hilfeansicht', () => {
  const ansicht = (name: string, stufe: Stufe) => hilfeansicht({ hilfe: hilfe(spielZu(name)), stufe });
  const schluessel = (zelle: string, d: number) => kandidatSchluessel(zellindex(zelle), d);

  it('zeigt je Stufe mehr', () => {
    expect(ansicht('03-pointing-pair', 'name')).toBeNull();
    expect(ansicht('03-pointing-pair', 'ort')).toMatchObject({ zellen: new Set(hauszellen('Block 4')), muster: new Set(), entfernt: new Set() });
    expect(ansicht('03-pointing-pair', 'muster')).toMatchObject({
      zellen: new Set([...hauszellen('Block 4'), ...hauszellen('Zeile 5')]),
      muster: new Set([schluessel('A5', 4), schluessel('B5', 4)]),
      entfernt: new Set([schluessel('E5', 4)]),
    });
    expect(ansicht('03-pointing-pair', 'fertig')).toMatchObject({ zellen: new Set([zellindex('E5')]), kandidaten: null });
  });
  it('hinterlegt beim Naked Single den Block der Zelle', () => {
    expect(ansicht('01-naked-single', 'muster')).toMatchObject({ zellen: new Set(hauszellen('Block 9')), muster: new Set([schluessel('I7', 4)]) });
  });
  it('hinterlegt beim BUG+1 alle leeren Zellen', () => {
    const leere = spielZu('06-bug-plus-1').werte.filter(d => d === 0).length;
    expect(ansicht('06-bug-plus-1', 'muster')!.zellen.size).toBe(leere);
  });
  it('kennzeichnet beim W-Wing in den mittleren Zellen nur die verbindende Ziffer', () => {
    expect(ansicht('11-w-wing', 'muster')!.muster)
      .toEqual(new Set([schluessel('E2', 1), schluessel('E2', 7), schluessel('E5', 7), schluessel('I5', 7), schluessel('I3', 1), schluessel('I3', 7)]));
  });
  it('kennzeichnet bei der XY-Chain beide Kandidaten jeder Zelle', () => {
    expect(ansicht('18-xy-chain', 'muster')!.muster)
      .toEqual(new Set([['G6', 3], ['G6', 5], ['D6', 3], ['D6', 8], ['D7', 8], ['D7', 9], ['E9', 5], ['E9', 9]].map(([z, d]) => schluessel(z as string, d as number))));
  });
  it('trennt beim Finned X-Wing die Flossen von den Ecken', () => {
    const a = ansicht('30-finned-x-wing', 'muster')!;
    expect(a.muster).toEqual(new Set(['E6', 'H6', 'E8', 'H8'].map(z => schluessel(z, 4))));
    expect(a.zweiteFarbe).toEqual(new Set(['G6', 'I6'].map(z => schluessel(z, 4))));
    expect(a.entfernt).toEqual(new Set([schluessel('H4', 4)]));
  });
  it('färbt bei der Alternating Inference Chain die Glieder abwechselnd', () => {
    const a = ansicht('32-aic-kandidat-entfernen', 'muster')!;
    expect(a.muster).toEqual(new Set([['H4', 1], ['H1', 7], ['G4', 7], ['H4', 9]].map(([z, d]) => schluessel(z as string, d as number))));
    expect(a.zweiteFarbe).toEqual(new Set([['H1', 1], ['G1', 7], ['G4', 9]].map(([z, d]) => schluessel(z as string, d as number))));
  });
  it('trennt bei Almost Locked Sets die beiden Gruppen', () => {
    const a = ansicht('33-almost-locked-sets', 'muster')!;
    expect(a.muster).toEqual(new Set([['C4', 4], ['C8', 1], ['C8', 4]].map(([z, d]) => schluessel(z as string, d as number))));
    expect(a.zweiteFarbe).toEqual(new Set([['A7', 4], ['A8', 1], ['A8', 4], ['A9', 4]].map(([z, d]) => schluessel(z as string, d as number))));
  });
  it('trennt bei Sue-De-Coq die Ziffern der Linie von denen des Blocks', () => {
    const a = ansicht('35-sue-de-coq', 'muster')!;
    expect(a.muster).toEqual(new Set([['B7', 6], ['B7', 7], ['B9', 6], ['B9', 7], ['B6', 6], ['B6', 7]].map(([z, d]) => schluessel(z as string, d as number))));
    expect(a.zweiteFarbe).toEqual(new Set([['B7', 2], ['B7', 4], ['B9', 8], ['A8', 2], ['A8', 8], ['C8', 2], ['C8', 4]].map(([z, d]) => schluessel(z as string, d as number))));
  });
  it('trennt bei den Forcing Chains, was in einer Kette stünde, was nur fehlte und was entfällt', () => {
    const a = ansicht('39-unit-forcing-chain-kandidat-entfernen', 'muster')!;
    expect(a.muster).toEqual(new Set([['C2', 6], ['C4', 6], ['C9', 6], ['D8', 6], ['E5', 6]].map(([z, d]) => schluessel(z as string, d as number))));
    expect(a.zweiteFarbe).toEqual(new Set([['E2', 6], ['F9', 6]].map(([z, d]) => schluessel(z as string, d as number))));
    expect(a.entfernt).toEqual(new Set([schluessel('D4', 6)]));
  });
  it('trennt bei Death Blossom die Kandidaten der Stammzelle von der gemeinsamen Ziffer der Blätter', () => {
    const a = ansicht('34-death-blossom', 'muster')!;
    expect(a.muster).toEqual(new Set([['A2', 1], ['A2', 2], ['C3', 2], ['H2', 1]].map(([z, d]) => schluessel(z as string, d as number))));
    expect(a.zweiteFarbe).toEqual(new Set([['C6', 6], ['H2', 6], ['H7', 6]].map(([z, d]) => schluessel(z as string, d as number))));
  });
  it('trennt bei Forcing Nets die Folgen von den Kandidaten, von denen keiner übrig bliebe', () => {
    const a = ansicht('28-forcing-net-zelle', 'muster')!;
    expect(a.muster).toEqual(new Set([['D4', 6], ['D5', 2], ['E4', 8]].map(([z, d]) => schluessel(z as string, d as number))));
    expect(a.zweiteFarbe).toEqual(new Set([['D6', 2], ['D6', 6], ['D6', 8]].map(([z, d]) => schluessel(z as string, d as number))));
    expect(a.entfernt).toEqual(new Set([schluessel('C4', 2)]));
  });
  it('zeigt bei Exocet die Basisziffern in Basis und Zielzellen und in der zweiten Farbe nur außerhalb des Bands', () => {
    const a = ansicht('29-exocet-drei-ziffern', 'muster')!;
    expect([...new Set([...a.muster].map(k => Math.floor(k / 10)))].sort((x, y) => x - y)).toEqual(["D5", "F5", "B4", "H6"].map(zellindex).sort((x, y) => x - y));
    const band = ['Block 4', 'Block 5', 'Block 6'].flatMap(hauszellen);
    expect(a.zweiteFarbe.size).toBeGreaterThan(0);
    expect([...a.zweiteFarbe].some(k => band.includes(Math.floor(k / 10)))).toBe(false);
  });
  it('trennt beim Simple Colouring die beiden Farben', () => {
    const a = ansicht('13-colouring-farbe-doppelt', 'muster')!;
    expect(a.muster).toEqual(new Set(['B1', 'D2', 'A4', 'A7'].map(z => schluessel(z, 8))));
    expect(a.zweiteFarbe).toEqual(new Set(['E1', 'C2', 'B4', 'D7'].map(z => schluessel(z, 8))));
    expect(a.entfernt).toEqual(a.muster); // diese Farbe ist falsch
  });
});
