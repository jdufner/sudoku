import { expect, it } from 'vitest';
import { aufteilung, hoechstensAufHandy } from './aufteilung';

it('stellt die Eingabe neben das Spielfeld, wenn sie darunter nicht ganz passt', () => {
  const eingabe = (...a: Parameters<typeof aufteilung>) => aufteilung(...a).eingabe;
  expect(eingabe(1280, 930, 1)).toBe('unten');
  expect(eingabe(1280, 929, 1)).toBe('spalte');
  expect(eingabe(1024, 700, 1)).toBe('neben');
  expect(eingabe(1024, 700, 0.7)).toBe('unten');
  expect(eingabe(390, 800, 1)).toBe('unten');
});

it('begrenzt die Vergrößerung auf das Fenster, ohne die Aufteilung zu verschlechtern', () => {
  expect(aufteilung(1920, 950, 1.5)).toMatchObject({ eingabe: 'spalte' });
  expect(aufteilung(1920, 950, 2).hoechstens).toBeCloseTo(1.79);
  expect(aufteilung(800, 1000, 1.5)).toMatchObject({ eingabe: 'unten' });
  expect(aufteilung(800, 1000, 1.5).hoechstens).toBeCloseTo(1.08);
  expect(aufteilung(390, 800, 2).hoechstens).toBe(1);
});

it('vergrößert auf dem Handy, solange alles ohne Scrollen passt', () => {
  expect(hoechstensAufHandy(390, 664)).toBe(1);
  expect(hoechstensAufHandy(412, 785)).toBeCloseTo(1.54);
  expect(hoechstensAufHandy(1280, 1000)).toBeCloseTo(1.37);
});
