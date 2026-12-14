/** Stufen, Texte und Hervorhebungen der Lösungshilfe (REQ-0014). Ohne DOM. */
import { hilfe, hilfskandidaten, type Hilfe } from '../core/hilfe';
import { kandidatSchluessel, type Notizen, type Spiel } from '../core/spiel';
import { block, hauszellen, zellindex, zellname } from '../core/spielfeld';
import type { Schritt } from '../core/strategien';

/** name: nur die Strategie; ort: wo zu suchen ist; muster: alles; fertig: der Schritt ist ausgeführt. */
export type Stufe = 'name' | 'ort' | 'muster' | 'fertig';

export interface Hilfezustand {
  hilfe: Hilfe;
  stufe: Stufe;
}

/** Was das Spielfeld zur Hilfe zeigt. */
export interface Hilfeansicht {
  /** Hinterlegte Zellen. */
  zellen: Set<number>;
  /** Kandidaten der Hilfe, die in den hinterlegten Zellen statt der Notizen erscheinen; null = Notizen bleiben. */
  kandidaten: Notizen | null;
  /** Kandidaten des Musters und die zu entfernenden, Schlüssel siehe kandidatSchluessel. */
  muster: Set<number>;
  entfernt: Set<number>;
  /** Ob die hinterlegten Zellen falsche Ziffern enthalten. */
  fehler: boolean;
}

export const beginnen = (spiel: Spiel): Hilfezustand => ({ hilfe: hilfe(spiel), stufe: 'name' });

/** Beschriftung des Knopfs, der zur nächsten Stufe führt. */
export function knopftext(h: Hilfezustand | null): string {
  if (h?.hilfe.art !== 'schritt' || h.stufe === 'fertig') return 'Nächster Schritt';
  if (h.stufe !== 'muster') return 'Mehr Hilfe';
  return h.hilfe.schritt.gesetzt.length ? 'Ziffer setzen' : 'Kandidaten entfernen';
}

/** Aufzählung mit „und“. */
const liste = (teile: (string | number)[]) => (teile.length < 2 ? teile.join() : `${teile.slice(0, -1).join(', ')} und ${teile.at(-1)}`);

/** Bei einem Naked Single der Block der Zelle, sonst das Haus, in dem das Muster liegt. */
const ort = ({ haeuser, zellen }: Schritt) => haeuser[0] ?? `Block ${block(zellindex(zellen[0])) + 1}`;

function strategiename({ strategie, variante, zellen }: Schritt): string {
  const art = variante === 'naked' ? 'Naked' : 'Hidden';
  switch (strategie) {
    case 1: return `${art} Single`;
    case 2: return `${art} Pair`;
    case 3: return zellen.length === 2 ? 'Pointing Pair' : 'Pointing Triple';
    case 4: return 'Box/Line Reduction';
    case 5: return `${art} Triple`;
    default: throw new Error(`Für Strategie ${strategie} fehlen die Hilfetexte.`);
  }
}

function orttext(schritt: Schritt): string {
  const { strategie, variante } = schritt;
  const wo = ort(schritt);
  if (strategie === 1) return variante === 'naked' ? `Eine Zelle in ${wo} hat nur noch einen Kandidaten.` : `In ${wo} hat eine Ziffer nur noch einen Platz.`;
  if (strategie === 3) return `Suche in ${wo} nach einer Ziffer, die nur noch in einer Zeile oder Spalte stehen kann.`;
  if (strategie === 4) return `Suche in ${wo} nach einer Ziffer, die nur noch in einem Block stehen kann.`;
  return `Suche in ${wo}.`;
}

function mustertext(schritt: Schritt): string {
  const { strategie, variante, haeuser, ziffern } = schritt;
  const wo = ort(schritt);
  const zellen = liste(schritt.zellen);
  if (strategie === 1) return variante === 'naked' ? `In ${zellen} ist nur noch die ${ziffern[0]} möglich.` : `Die ${ziffern[0]} kann in ${wo} nur in ${zellen} stehen.`;
  if (strategie === 3 || strategie === 4) return `Die ${ziffern[0]} kann in ${wo} nur in ${zellen} stehen. Sie entfällt im Rest von ${haeuser[1]}.`;
  return variante === 'naked'
    ? `${zellen} enthalten nur ${liste(ziffern)}. Diese Ziffern entfallen im Rest von ${liste(haeuser)}.`
    : `${liste(ziffern)} können in ${wo} nur in ${zellen} stehen. Alle anderen Kandidaten dort entfallen.`;
}

function fertigtext({ gesetzt, entfernt }: Schritt): string {
  if (gesetzt.length) return `${gesetzt[0].zelle} ist jetzt ${gesetzt[0].ziffer}.`;
  const ziffern = [...new Set(entfernt.map(w => w.ziffer))].sort();
  return `Ausgeschlossen: ${liste(ziffern.map(d => `${d} in ${entfernt.filter(w => w.ziffer === d).map(w => w.zelle).join(', ')}`))}.`;
}

/** Hinweis der erreichten Stufe. */
export function hilfetext({ hilfe: h, stufe }: Hilfezustand): string {
  if (h.art === 'keine') return 'Keine der Strategien, die die Hilfe kennt, führt hier weiter.';
  if (h.art === 'fehler') {
    const zellen = liste(h.zellen.map(zellname));
    return h.zellen.length === 1 ? `Die Ziffer in ${zellen} ist falsch.` : `Die Ziffern in ${zellen} sind falsch.`;
  }
  const name = `${strategiename(h.schritt)}: `;
  switch (stufe) {
    case 'name': return `Strategie: ${strategiename(h.schritt)}`;
    case 'ort': return name + orttext(h.schritt);
    case 'muster': return name + mustertext(h.schritt);
    case 'fertig': return name + fertigtext(h.schritt);
  }
}

/** Hervorhebungen der erreichten Stufe; null, wenn das Spielfeld unverändert bleibt. */
export function hilfeansicht({ hilfe: h, stufe }: Hilfezustand): Hilfeansicht | null {
  const leer = { kandidaten: null, muster: new Set<number>(), entfernt: new Set<number>(), fehler: false };
  if (h.art === 'fehler') return { ...leer, zellen: new Set(h.zellen), fehler: true };
  if (h.art === 'keine' || stufe === 'name') return null;
  const { schritt, spiel } = h;
  const { gesetzt, entfernt, ziffern } = schritt;
  if (stufe === 'fertig') return { ...leer, zellen: new Set([...gesetzt, ...entfernt].map(w => zellindex(w.zelle))) };
  const kandidaten = hilfskandidaten(spiel);
  if (stufe === 'ort') return { ...leer, zellen: new Set(hauszellen(ort(schritt))), kandidaten };
  return {
    ...leer,
    zellen: new Set((schritt.haeuser.length ? schritt.haeuser : [ort(schritt)]).flatMap(hauszellen)),
    kandidaten,
    muster: new Set(schritt.zellen.flatMap(z => ziffern.filter(d => kandidaten[zellindex(z)] & (1 << d)).map(d => kandidatSchluessel(zellindex(z), d)))),
    entfernt: new Set(entfernt.map(w => kandidatSchluessel(zellindex(w.zelle), w.ziffer))),
  };
}
