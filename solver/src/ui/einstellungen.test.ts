import { expect, it } from 'vitest';
import { einstellungenAus } from './einstellungen';

const vorgaben = einstellungenAus(null);

it('liest gespeicherte Einstellungen', () => {
  const e = {
    darstellung: 'gruppen', reihenfolge: 'ziffer', zugeklappt: [],
    hervorhebung: { haus: false, gleiche: true, kandidaten: false, gesperrt: true },
  };
  expect(einstellungenAus(JSON.stringify(e))).toEqual(e);
});

it('behält die Vorgaben für Unlesbares und Unbekanntes', () => {
  for (const json of ['kaputt', 'null', '{}', '{"darstellung":"x","hervorhebung":{"haus":"ja","x":true},"zugeklappt":1}']) {
    expect(einstellungenAus(json)).toEqual(vorgaben);
  }
});
