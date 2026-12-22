import { describe, expect, it } from 'vitest';
import { loese } from './backtracking';
import { anwenden, hilfe, hilfskandidaten, hoehereStufe, mitHilfe, STUFEN, type Hilfe } from './hilfe';
import { GRADE, raetselAus, tage, type Monatsdatei } from './raetsel';
import { eingeben, ermitteln, neuesSpiel, notiert, type Spiel } from './spiel';
import { parse, zellindex, zellname } from './spielfeld';
import { naechsterSchritt } from './strategien';

const MONATE = import.meta.glob<Monatsdatei>('../../public/raetsel/*.json', { eager: true, import: 'default' });

// Erster Schritt: Die 4 liegt in Block 4 auf A5 und B5 fest und entfällt in E5.
const pointing = neuesSpiel(parse('9625374817149682353584217691738.69.2..62.317882.71.3.6681372594..718.62323.6..817'));
const E5 = zellindex('E5');

const notiere = (s: Spiel, zelle: string, ziffern: number[], modus: 'kandidat' | 'mittig' = 'kandidat') =>
  ziffern.reduce((t, wert) => eingeben(t, [zellindex(zelle)], { modus, wert }), s);

function schrittVon(h: Hilfe) {
  if (h.art !== 'schritt') throw new Error(`Schritt erwartet, aber ${h.art}`);
  return h;
}

describe('hilfe', () => {
  it('braucht keine Notizen und ändert das Spiel nicht', () => {
    const vorher = structuredClone(pointing);
    expect(schrittVon(hilfe(pointing)).schritt).toMatchObject({ strategie: 3, zellen: ['A5', 'B5'], entfernt: [{ zelle: 'E5', ziffer: 4 }] });
    expect(pointing).toEqual(vorher);
  });

  it('lässt sich von unvollständigen Notizen nicht täuschen', () => {
    // Nur die 4 in A5 notiert: kein Naked Single und kein Fehler.
    expect(schrittVon(hilfe(notiere(pointing, 'A5', [4]))).schritt.strategie).toBe(3);
    // Auch nicht, wenn der richtige Kandidat fehlt.
    const richtig = loese(pointing.vorgaben)![E5];
    const andere = [4, 5, 9].filter(d => d !== richtig);
    expect(hilfe(notiere(pointing, 'E5', andere)).art).toBe('schritt');
  });

  it('meldet zuerst Ziffern, die von der Lösung abweichen', () => {
    const falsch = loese(pointing.vorgaben)![E5] === 5 ? 9 : 5;
    expect(hilfe(eingeben(pointing, [E5], { modus: 'ziffer', wert: falsch }))).toEqual({ art: 'fehler', zellen: [E5] });
  });

  it('überspringt Schritte, die der Spieler nach seinen Notizen kennt', () => {
    for (const modus of ['kandidat', 'mittig'] as const) {
      const spiel = notiere(pointing, 'E5', [5, 9], modus);
      const { schritt, spiel: stand } = schrittVon(hilfe(spiel));
      expect(schritt.entfernt).not.toContainEqual({ zelle: 'E5', ziffer: 4 });
      expect(notiert(stand.ausgeschlossen, E5)).toContain(4);
      expect(spiel.ausgeschlossen[E5]).toBe(0);
    }
  });

  it('erklärt einen Schritt, dessen Kandidat noch notiert ist', () => {
    expect(schrittVon(hilfe(notiere(pointing, 'E5', [4, 5]))).schritt.entfernt).toEqual([{ zelle: 'E5', ziffer: 4 }]);
  });

  it('meldet, wenn keine Strategie greift', () => {
    // Das ganze Rätsel ist gelöst.
    expect(hilfe(neuesSpiel(loese(pointing.vorgaben)!))).toEqual({ art: 'keine' });
  });
});

describe('mit Hilfe gelöst', () => {
  it('zählt, sobald ein Kandidat genannt wurde, die Strategie allein nicht', () => {
    expect(mitHilfe(null)).toBe(false);
    expect(STUFEN.filter(mitHilfe)).toEqual(['muster', 'fertig']);
  });
  it('merkt sich die höchste Stufe', () => {
    expect(hoehereStufe(null, 'name')).toBe('name');
    expect(hoehereStufe('muster', 'name')).toBe('muster');
    expect(hoehereStufe('ort', 'fertig')).toBe('fertig');
  });
});

describe('anwenden', () => {
  it('schließt Kandidaten aus und streicht sie aus beiden Gruppen der Notizen, ergänzt aber nichts', () => {
    const { schritt } = schrittVon(hilfe(pointing));
    const ohne = anwenden(pointing, schritt);
    expect(ohne).toEqual({ ...pointing, ausgeschlossen: pointing.ausgeschlossen.with(E5, 1 << 4) });
    const mit = anwenden(notiere(notiere(pointing, 'E5', [4, 5]), 'E5', [4, 9], 'mittig'), schritt);
    expect([notiert(mit.kandidaten, E5), notiert(mit.mittig, E5)]).toEqual([[5], [9]]);
    expect(notiert(hilfskandidaten(mit), E5)).toEqual([5, 9]);
  });

  it('setzt die Ziffer und entfernt sie bei den Nachbarn', () => {
    const spiel = ermitteln(neuesSpiel(parse('..59.......1.5.2.9.6...1.......15..31.3..9..7526873.41.5..628...1.5.....7........')));
    const neu = anwenden(spiel, schrittVon(hilfe(spiel)).schritt); // I7 = 4
    expect(neu.werte[zellindex('I7')]).toBe(4);
    expect(notiert(spiel.kandidaten, zellindex('I8'))).toContain(4);
    expect(notiert(neu.kandidaten, zellindex('I8'))).not.toContain(4);
  });
});

describe('Ablauf über ganze Rätsel', () => {
  // Die ersten sieben Tage der zwei neuesten Monate, damit die Laufzeit nicht mit jeder Monatsdatei wächst.
  const raetsel = Object.keys(MONATE).sort().slice(-2).map(datei => MONATE[datei]).flatMap(monat =>
    tage(monat).slice(0, 7).flatMap(tag => GRADE.flatMap(grad => raetselAus(monat, tag, grad) ?? [])));

  // Mit vollständigen Notizen muss die Hilfe denselben Weg gehen wie ohne.
  it.each([['ohne Notizen', (s: Spiel) => s], ['mit ermittelten Kandidaten', ermitteln]])('führt %s nie von der Lösung weg', (_, beginn) => {
    expect(raetsel.length).toBeGreaterThan(0);
    for (const { vorgaben } of raetsel) {
      const loesung = loese(vorgaben)!;
      let spiel = beginn(neuesSpiel(vorgaben));
      for (let h; (h = hilfe(spiel)).art === 'schritt';) {
        expect(h.schritt).toEqual(naechsterSchritt({ werte: spiel.werte, kandidaten: hilfskandidaten(spiel) }));
        const neu = anwenden(h.spiel, h.schritt);
        expect(neu).not.toEqual(spiel);
        spiel = neu;
        // Die Liste der Hilfe enthält immer die Lösung.
        hilfskandidaten(spiel).forEach((m, i) => expect(spiel.werte[i] === loesung[i] || (m & (1 << loesung[i])) !== 0, zellname(i)).toBe(true));
      }
    }
  }, 60_000);
});
