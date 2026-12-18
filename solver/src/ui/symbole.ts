import type { Modus } from '../core/spiel';
import type { Darstellung } from './einstellungen';

/** Jeder Modus als Zelle mit dem, was er einträgt. */
const zelle = (inhalt: string, fuellung = 'none') =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3" fill="${fuellung}"/>${inhalt}</svg>`;
const text = (x: number, y: number, groesse: number, inhalt: string | number) =>
  `<text x="${x}" y="${y}" font-size="${groesse}" text-anchor="middle">${inhalt}</text>`;
const RASTER = [1, 2, 3, 4, 5, 6].map((d, n) => text(6.5 + n % 3 * 5.5, 10.5 + Math.floor(n / 3) * 8, 7, d)).join('');

/** Symbole der Modi auf dem Handy; der Kandidat steht wie in der Darstellung im Raster oder rechts oben. */
export const modussymbole = (darstellung: Darstellung): Record<Modus, string> => ({
  ziffer: zelle(text(12, 17.5, 16, 5)),
  mittig: zelle(text(12, 15, 9, 12)),
  kandidat: zelle(darstellung === 'raster' ? RASTER : text(15.5, 10.5, 9, 12)),
  farbe: zelle('<path d="M21 3 3 21H19a2 2 0 0 0 2-2Z" fill="var(--kraeftig-3)" stroke="none"/>', 'var(--kraeftig-1)'),
  kandidatenfarbe: zelle(`<rect x="7" y="6.5" width="10" height="11" rx="2" fill="var(--kraeftig-1)" stroke="none"/><g class="dunkel">${text(12, 15.5, 10, 5)}</g>`),
});
