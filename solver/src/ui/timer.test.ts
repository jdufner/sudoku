import { expect, it } from 'vitest';
import { Timer } from './timer';

it('zählt nur, solange der Timer läuft und das Spiel offen ist', () => {
  const t = new Timer();
  t.ticken(50_000, true, true); // Start: davor lief nichts
  expect(t.sekunden).toBe(0);
  t.ticken(51_000, true, false); // ab jetzt Pause
  expect(t.sekunden).toBe(1);
  t.ticken(52_000, true, true);
  expect(t.sekunden).toBe(1);
  t.ticken(53_000, false, true); // gelöst
  expect(t.sekunden).toBe(1);
});

it('zählt einen Ruhezustand des Geräts nicht mit', () => {
  const t = new Timer();
  t.ticken(0, true, true);
  t.ticken(3_600_000, true, true);
  expect(t.sekunden).toBe(2);
});
