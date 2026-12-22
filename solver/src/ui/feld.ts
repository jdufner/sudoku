import { kandidatSchluessel, notiert, type Spiel } from '../core/spiel';
import { block, gesperrt, konflikte, NACHBARN, ZELLEN, zellname } from '../core/spielfeld';
import { el } from './dom';
import type { Darstellung, Hervorhebung } from './einstellungen';
import type { Hilfeansicht } from './hilfe';

const GRAUE_BLOECKE = new Set([1, 3, 5, 7]); // D1:F3, A4:C6, G4:I6, D7:F9

export interface Feldansicht {
  spiel: Spiel;
  /** Markierte Zellen; die letzte ist die ausgewählte. */
  markiert: number[];
  /** Zelle, deren Zeile, Spalte und Block hervorgehoben sind; null = keine. */
  hauszelle: number | null;
  /** Zellen mit Ziffern, die von der Lösung abweichen (OPL-0086). */
  irrtum: Set<number>;
  /** Ziffer für gleiche Ziffern und gesperrte Bereiche; 0 = keine. */
  ziffer: number;
  darstellung: Darstellung;
  hervorhebung: Record<Hervorhebung, boolean>;
  /** Hervorhebungen der Lösungshilfe; sie ersetzen die übrigen. */
  hilfe: Hilfeansicht | null;
}

/** Legt die 81 Zellen im Spielfeld an. */
export function baueFeld(feld: HTMLElement): HTMLElement[] {
  const zellen = Array.from({ length: ZELLEN }, (_, i) => {
    const z = el('div', 'zelle');
    z.setAttribute('role', 'gridcell');
    z.setAttribute('aria-label', zellname(i));
    return z;
  });
  feld.append(...zellen);
  return zellen;
}

export function zeichneFeld(zellen: HTMLElement[], { spiel, markiert, hauszelle, irrtum, ziffer: gewaehlt, darstellung, hervorhebung, hilfe }: Feldansicht) {
  const ziffer = hilfe ? 0 : gewaehlt;
  const { werte, vorgaben, farben } = spiel;
  const fehler = konflikte(werte);
  const nachbarn = new Set(hervorhebung.haus && !hilfe && hauszelle !== null ? NACHBARN[hauszelle] : []);
  const inKandidaten = hervorhebung.gleiche && hervorhebung.kandidaten ? ziffer : 0;
  zellen.forEach((z, i) => {
    z.innerHTML = hilfe?.kandidaten && hilfe.zellen.has(i) && !werte[i] ? hilfsinhalt(hilfe, i) : zellinhalt(spiel, i, darstellung, inKandidaten);
    z.style.setProperty('--zellfarbe', zellfarbe(farben[i]));
    z.classList.toggle('haus', nachbarn.has(i));
    z.classList.toggle('gleich', hervorhebung.gleiche && ziffer !== 0 && werte[i] === ziffer);
    z.classList.toggle('grau', GRAUE_BLOECKE.has(block(i)));
    z.classList.toggle('vorgabe', vorgaben[i] !== 0);
    z.classList.toggle('spieler', vorgaben[i] === 0 && werte[i] !== 0);
    z.classList.toggle('konflikt', fehler.has(i));
    z.classList.toggle('irrtum', irrtum.has(i));
    z.classList.toggle('auswahl', markiert.includes(i));
    z.classList.toggle('hilfe', hilfe !== null && !hilfe.fehler && hilfe.zellen.has(i));
    z.classList.toggle('falsch', hilfe !== null && hilfe.fehler && hilfe.zellen.has(i));
    z.classList.toggle('gesperrt', hervorhebung.gesperrt && ziffer !== 0 && gesperrt(werte, i, ziffer));
  });
}

/** Platz der Ziffer im 3x3-Raster. */
const rasterlage = (d: number) => `grid-area:${Math.ceil(d / 3)}/${(d - 1) % 3 + 1};`;

/** Kandidaten der Hilfe, immer im 3x3-Raster; Muster und zu entfernende sind gekennzeichnet. */
function hilfsinhalt({ kandidaten, muster, zweiteFarbe, entfernt }: Hilfeansicht, i: number): string {
  const klasse = (d: number) => {
    const k = kandidatSchluessel(i, d);
    return [muster.has(k) && 'muster', zweiteFarbe.has(k) && 'zweite-farbe', entfernt.has(k) && 'entfernt'].filter(Boolean).join(' ');
  };
  return `<div class="raster hilfskandidaten">${notiert(kandidaten!, i).map(d => `<span class="${klasse(d)}" style="${rasterlage(d)}">${d}</span>`).join('')}</div>`;
}

/** Inhalt der Zelle; hervor ist die Ziffer, die auch in den Kandidaten hervorgehoben wird (0 = keine). */
function zellinhalt({ werte, kandidaten, mittig, kandidatenfarben }: Spiel, i: number, darstellung: Darstellung, hervor: number): string {
  if (werte[i]) return String(werte[i]);
  const ziffer = (d: number, lage = '') => {
    const f = kandidatenfarben[kandidatSchluessel(i, d)];
    const klassen = `${f ? 'farbig ' : ''}${d === hervor ? 'hervor' : ''}`.trim();
    return `<span${klassen && ` class="${klassen}"`} style="${lage}${f ? `--farbe:var(--kraeftig-${f})` : ''}">${d}</span>`;
  };
  const k = notiert(kandidaten, i);
  if (darstellung === 'raster') {
    return k.length ? `<div class="raster">${k.map(d => ziffer(d, rasterlage(d))).join('')}</div>` : '';
  }
  const m = notiert(mittig, i);
  return k.length || m.length ? `<div class="gruppen"><div class="ecke">${k.map(d => ziffer(d)).join('')}</div><div class="mitte"><div>${m.map(d => ziffer(d)).join('')}</div></div></div>` : '';
}

/** Hintergrund einer eingefärbten Zelle; zwei Farben teilen sie diagonal. */
function zellfarbe(farben: number[]): string {
  if (farben.length === 0) return 'none';
  const [a, b] = [farben[0], farben.at(-1)];
  return `linear-gradient(135deg, var(--hell-${a}) 50%, var(--hell-${b}) 50%)`;
}
