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
  it('behält das beste Ergebnis, wenn das Rätsel noch einmal gespielt wird', () => {
    const fertig = ein(ein(neuesSpiel(vorgaben), 0, 'ziffer', 3), 80, 'ziffer', 4);
    const ergebnis = { zeit: 75, hilfestufe: 'muster', datum: '2026-12-13T10:00:00.000Z' };
    expect(laden(json())!.ergebnis).toBeNull();
    const erstes = laden(json(fertig, tages, 'muster'))!;
    expect(erstes.ergebnis).toEqual(ergebnis);
    const spaeter = new Date('2026-12-20T10:00:00Z');
    expect(laden(speichern(tages, neuesSpiel(vorgaben), 5, null, spaeter, erstes.ergebnis))).toMatchObject({ status: 'begonnen', zeit: 5, ergebnis });
    // Ohne Hilfe schlägt mit Hilfe, auch wenn es länger dauert.
    const ohneHilfe = { zeit: 90, datum: spaeter.toISOString() };
    const zweites = laden(speichern(tages, fertig, 90, null, spaeter, erstes.ergebnis))!;
    expect(zweites.ergebnis).toEqual(ohneHilfe);
    // Eine schnellere Lösung mit Hilfe oder eine langsamere ohne ersetzt es nicht, eine schnellere ohne Hilfe schon.
    const noch = new Date('2026-12-21T10:00:00Z');
    expect(laden(speichern(tages, fertig, 9, 'fertig', noch, zweites.ergebnis))!.ergebnis).toEqual(ohneHilfe);
    expect(laden(speichern(tages, fertig, 90, null, noch, zweites.ergebnis))!.ergebnis).toEqual(ohneHilfe);
    expect(laden(speichern(tages, fertig, 89, null, noch, zweites.ergebnis))!.ergebnis).toEqual({ zeit: 89, datum: noch.toISOString() });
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
      mit({ ziffern: '.'.repeat(81) }), mit({ zeit: 'x' }), mit({ hilfestufe: 'x' }), mit({ datum: 'x' }), mit({ tag: '<b>' }), mit({ grad: 'x' }), mit({ herkunft: 'x' }), mit({ ergebnis: { zeit: 'x', datum: '2026-12-13' } })]) {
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
