import { describe, expect, it } from 'vitest';
import type { Stufe } from './hilfe';
import { eingeben, neuesSpiel, type Modus, type Spiel } from './spiel';
import { formatDauer, formatZeit, fuellgrad, kennung, laden, speichern } from './spielstand';
import type { Raetsel } from './raetsel';
import { format, parse } from './spielfeld';

const LOESUNG = '358967421741352689629184375173546892492873516586219743264795138915438267837621954';
const vorgaben = parse('.' + LOESUNG.slice(1, 80) + '.');
const tages: Raetsel = { herkunft: 'tagesraetsel', tag: '2026-12-01', grad: 'leicht', vorgaben };
const datum = new Date('2026-12-13T10:00:00Z');
const json = (s = neuesSpiel(vorgaben), r: Raetsel = tages, hilfestufe: Stufe | null = null) => speichern(r, s, 75.9, hilfestufe, datum);
const mit = (felder: object) => JSON.stringify({ ...JSON.parse(json()), ...felder });

const ein = (s: Spiel, i: number, modus: Exclude<Modus, 'kandidatenfarbe'>, wert: number) => eingeben(s, [i], { modus, wert });

describe('Spielstand', () => {
  it('stellt Ziffern, beide Kandidatengruppen, Ausschlüsse und Farben wieder her', () => {
    let s = ein(neuesSpiel(vorgaben), 0, 'ziffer', 3);
    s = ein(ein(s, 80, 'kandidat', 9), 80, 'mittig', 4);
    s = ein(ein(s, 0, 'farbe', 9), 0, 'farbe', 1);
    s = eingeben(s, [80], { modus: 'kandidatenfarbe', wert: 4, farbe: 7 });
    s = { ...s, ausgeschlossen: s.ausgeschlossen.with(80, 1 << 5) };
    expect(laden(json(s))!.spiel).toEqual(s);
  });
  it('hält Rätsel, Zeit, Datum und Status fest', () => {
    const s = ein(neuesSpiel(vorgaben), 0, 'ziffer', 3);
    expect(laden(json(s))).toMatchObject({ raetsel: tages, zeit: 75, status: 'begonnen', datum: '2026-12-13T10:00:00.000Z' });
    expect(laden(json(ein(s, 80, 'ziffer', 4)))!.status).toBe('geloest');
    expect(laden(json(ein(s, 80, 'ziffer', 5)))!.status).toBe('begonnen');
  });
  it('hält die höchste Stufe der Hilfe fest', () => {
    expect(laden(json())!.hilfestufe).toBeNull();
    expect(laden(json(undefined, undefined, 'muster'))!.hilfestufe).toBe('muster');
  });
  it('sammelt jede Lösung und nennt die beste, wenn das Rätsel noch einmal gespielt wird', () => {
    const fertig = ein(ein(neuesSpiel(vorgaben), 0, 'ziffer', 3), 80, 'ziffer', 4);
    const erstes = { zeit: 75, hilfestufe: 'muster', datum: '2026-12-13T10:00:00.000Z' };
    expect(laden(json())).toMatchObject({ loesungen: [], ergebnis: null });
    let g = laden(json(fertig, tages, 'muster'))!;
    expect(g).toMatchObject({ loesungen: [erstes], ergebnis: erstes });
    // Erneutes Speichern des gelösten Stands zählt nicht als neue Lösung.
    expect(laden(speichern(tages, fertig, 75, 'muster', new Date(erstes.datum), g))!.loesungen).toEqual([erstes]);
    const spiele = (zeit: number, hilfestufe: 'fertig' | null, datum: string) => {
      g = laden(speichern(tages, neuesSpiel(vorgaben), 0, null, new Date(datum), g))!;
      expect(g).toMatchObject({ status: 'begonnen', loesungen: g.loesungen });
      g = laden(speichern(tages, fertig, zeit, hilfestufe, new Date(datum), g))!;
      return { zeit, ...(hilfestufe && { hilfestufe }), datum: new Date(datum).toISOString() };
    };
    // Ohne Hilfe schlägt mit Hilfe, auch wenn es länger dauert; danach zählt nur eine kürzere Dauer ohne Hilfe.
    const ohneHilfe = spiele(90, null, '2026-12-20T10:00:00Z');
    expect(g.ergebnis).toEqual(ohneHilfe);
    const schnellMitHilfe = spiele(9, 'fertig', '2026-12-21T10:00:00Z');
    const gleich = spiele(90, null, '2026-12-22T10:00:00Z');
    expect(g.ergebnis).toEqual(ohneHilfe);
    const schneller = spiele(89, null, '2026-12-23T10:00:00Z');
    expect(g).toMatchObject({ loesungen: [erstes, ohneHilfe, schnellMitHilfe, gleich, schneller], ergebnis: schneller });
  });
  it('liest das Ergebnis gelöster Stände von vor der Einführung aus dem Stand', () => {
    const { ergebnis: _, ...alt } = JSON.parse(json(ein(ein(neuesSpiel(vorgaben), 0, 'ziffer', 3), 80, 'ziffer', 4)));
    expect(laden(JSON.stringify(alt))!.ergebnis).toMatchObject({ zeit: 75, datum: '2026-12-13T10:00:00.000Z' });
  });
  it('speichert importierte Rätsel unter eigener Kennung', () => {
    const r: Raetsel = { herkunft: 'import', vorgaben };
    expect(laden(json(undefined, r))!.raetsel).toEqual(r);
    expect(laden(json(undefined, { ...r, grad: 'schwierig' }))!.raetsel).toEqual({ ...r, grad: 'schwierig' });
    expect(kennung(r)).toBe(`import.${format(vorgaben)}`);
    expect(kennung(tages)).toBe('2026-12-01.leicht');
  });
  it('liest ältere Stände ohne Farben, Ausschlüsse und Zeit', () => {
    const { farben: _, kandidatenfarben: __, zeit: ___, ausgeschlossen: ____, ...alt } = JSON.parse(json());
    expect(laden(JSON.stringify(alt))).toMatchObject({ spiel: neuesSpiel(vorgaben), zeit: 0 });
  });
  it('hält die Version fest und liest Stände von vor der Einführung', () => {
    expect(JSON.parse(json()).version).toBe(2);
    expect(laden(mit({ version: undefined }))).toEqual(laden(json()));
  });
  it('übersetzt die Grade der Version 1 und nur diese', () => {
    const grad = (felder: object) => laden(mit(felder))?.raetsel.grad;
    expect(grad({ version: 1, grad: 'schwierig' })).toBe('mittel');
    expect(grad({ version: undefined, grad: 'teuflisch' })).toBe('schwierig');
    expect(grad({ version: 1, grad: 'leicht' })).toBe('leicht');
    expect(grad({ version: 2, grad: 'schwierig' })).toBe('schwierig');
    expect(grad({ version: 2, grad: 'teuflisch' })).toBeUndefined();
  });
  it('verwirft Stände einer neueren oder ungültigen Version', () => {
    for (const version of [3, 0, 1.5, '1', null]) expect(laden(mit({ version }))).toBeNull();
  });
  it('verwirft Unlesbares', () => {
    for (const kaputt of ['kaputt', 'null', mit({ kandidaten: [1] }), mit({ ausgeschlossen: [1] }), mit({ farben: Array(81).fill([1, 2, 3]) }),
      mit({ ziffern: '.'.repeat(81) }), mit({ zeit: 'x' }), mit({ hilfestufe: 'x' }), mit({ datum: 'x' }), mit({ tag: '<b>' }), mit({ grad: 'x' }), mit({ herkunft: 'x' }), mit({ ergebnis: { zeit: 'x', datum: '2026-12-13' }, loesungen: undefined }), mit({ loesungen: [null] }), mit({ loesungen: {} })]) {
      expect(laden(kaputt)).toBeNull();
    }
  });
  it('berechnet den Füllgrad aus den freien Zellen', () => {
    expect(fuellgrad(neuesSpiel(vorgaben))).toBe(0);
    expect(fuellgrad(ein(neuesSpiel(vorgaben), 0, 'ziffer', 3))).toBe(50);
  });
  it('nennt zur Dauer die Einheit', () => {
    expect([754, 3754].map(formatDauer)).toEqual(['12:34\u00a0min', '1:02:34\u00a0h']);
  });
  it('formatiert die Zeit', () => {
    expect([0, 59.9, 75, 3599, 3600, 36061].map(formatZeit)).toEqual(['00:00', '00:59', '01:15', '59:59', '1:00:00', '10:01:01']);
  });
});
