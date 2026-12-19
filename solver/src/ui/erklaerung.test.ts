import { describe, expect, it } from 'vitest';
import { STRATEGIENAMEN } from '../core/strategien';
import { beispielnamen, erklaerungen, spielertext, strategienAus } from './erklaerung';

describe('Erklärungsseiten', () => {
  const alle = erklaerungen();

  it('gibt es für jede umgesetzte Strategie', () => {
    expect([...alle.keys()]).toEqual([...[...Array(26).keys()].map(k => k + 1).filter(n => n !== 22), 27, 28, 29, 30, 31, 32, 33, 34, 35, 38, 39, 41]);
  });

  it('heißen wie in der Liste der Lösungsstrategien', () => {
    expect(Object.fromEntries([...alle].map(([nummer, { name }]) => [nummer, name]))).toEqual(STRATEGIENAMEN);
  });

  it('haben mindestens zwei Beispiele, jedes mit einem Schritt ihrer Strategie', () => {
    for (const { nummer, beispiele } of alle.values()) {
      expect(beispiele.length, `Nr. ${nummer}`).toBeGreaterThanOrEqual(2);
      for (const b of beispiele) expect(b.schritt.strategie, `Nr. ${nummer}`).toBe(nummer);
    }
  });

  it('enthalten keine Abschnitte und Verweise für Entwickler', () => {
    for (const { nummer, text } of alle.values()) {
      expect(text, `Nr. ${nummer}`).not.toMatch(/## (Suchreihenfolge|Lösungshilfe|Testfälle|Siehe auch|Quellen)|OPL-|REQ-|\.md\b|testdaten|^---/m);
      expect(text, `Nr. ${nummer}`).toMatch(/^## Muster/m);
    }
  });
});

describe('spielertext', () => {
  const seiten = new Map([['x-wing.md', 7]]);
  const artikel = `---
titel: Test
---

# Test

Strategie Nr. 15, Grad [Mittel](schwierigkeitsgrade.md). Wie der [X-Wing](x-wing.md#muster) ([OPL-0055](../../ingest/opl-0055.md)).

## Muster

Ein [Kandidat](kandidat.md) (siehe [REQ-0008](../requirements/req-0008.md)).

## Suchreihenfolge

Zeilen zuerst.

## Begründung

Weil.
`;

  it('lässt Kopf, Titel und Abschnitte für Entwickler weg und ersetzt Verweise', () => {
    expect(spielertext(artikel, seiten)).toBe(`Strategie Nr. 15, Grad Mittel. Wie der [X-Wing](#strategie-7).

## Muster

Ein Kandidat.

## Begründung

Weil.`);
  });

  it('liest Strategien und Beispiele in der Reihenfolge der Quelle', () => {
    expect(strategienAus('| 7 | [X-Wing](x-wing.md) | Mittel |\n| 22 | Various | Schwierig |\n| 1 | [Singles](singles.md) | Leicht |'))
      .toEqual([{ nummer: 7, name: 'X-Wing', datei: 'x-wing.md' }, { nummer: 1, name: 'Singles', datei: 'singles.md' }]);
    expect(beispielnamen('[b.json](../../../testdaten/strategien/07-b.json) und [a](../../../testdaten/strategien/07-a.json), wieder 07-b: (../../../testdaten/strategien/07-b.json)'))
      .toEqual(['07-b', '07-a']);
  });
});
