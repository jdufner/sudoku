import { describe, expect, it } from 'vitest';
import { hilfe } from '../core/hilfe';
import { eingeben, kandidatSchluessel, neuesSpiel } from '../core/spiel';
import { hauszellen, parse, zellindex } from '../core/spielfeld';
import { beginnen, hilfeansicht, hilfetext, knopftext, type Stufe } from './hilfe';

const TESTFAELLE = import.meta.glob<{ ausgangsstand: { ziffern: string } }>('../../../testdaten/strategien/*.json', { eager: true, import: 'default' });
const spielZu = (name: string) => neuesSpiel(parse(TESTFAELLE[`../../../testdaten/strategien/${name}.json`].ausgangsstand.ziffern));
const texte = (name: string) => (['name', 'ort', 'muster', 'fertig'] as Stufe[]).map(stufe => hilfetext({ hilfe: hilfe(spielZu(name)), stufe }));

describe('Hilfetexte', () => {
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
    expect(knopftext(null)).toBe('Nächster Schritt');
    expect((['name', 'ort', 'muster', 'fertig'] as Stufe[]).map(stufe => knopftext({ hilfe: h, stufe })))
      .toEqual(['Mehr Hilfe', 'Mehr Hilfe', 'Kandidaten entfernen', 'Nächster Schritt']);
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
});
