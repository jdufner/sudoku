import { expect, it } from 'vitest';
import { einstellungenAus } from './einstellungen';

const vorgaben = einstellungenAus(null);

it('liest gespeicherte Einstellungen', () => {
  const e = {
    darstellung: 'gruppen', reihenfolge: 'ziffer', aufgeklappt: ['hilfe'], aufbau: 'handy', groesse: 1.2, pruefen: true,
    hervorhebung: { haus: false, festhalten: true, gleiche: true, kandidaten: false, gesperrt: true },
  };
  expect(einstellungenAus(JSON.stringify(e))).toEqual(e);
});

it('klappt anfangs alle Bereiche zu, auch bei Einstellungen von vor der Umstellung', () => {
  expect(einstellungenAus('{"zugeklappt":[]}').aufgeklappt).toEqual([]);
});

it('behält die Vorgaben für Unlesbares und Unbekanntes', () => {
  for (const json of ['kaputt', 'null', '{}', '{"darstellung":"x","hervorhebung":{"haus":"ja","x":true},"aufgeklappt":1,"aufbau":"x","groesse":9,"pruefen":1}']) {
    expect(einstellungenAus(json)).toEqual(vorgaben);
  }
});
