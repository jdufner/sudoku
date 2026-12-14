/** Lösungshilfe: rechnet mit einer eigenen Kandidatenliste statt mit den Notizen des Spielers (REQ-0014). */
import { loese } from './backtracking';
import { eingeben, type Notizen, type Spiel } from './spiel';
import { kandidaten as moeglich, zellindex } from './spielfeld';
import { naechsterSchritt, type Schritt } from './strategien';

export type Hilfe =
  /** Gesetzte Ziffern, die von der Lösung abweichen. */
  | { art: 'fehler'; zellen: number[] }
  /** Keine Strategie greift. */
  | { art: 'keine' }
  /** spiel enthält schon die Ausschlüsse der übersprungenen Schritte. */
  | { art: 'schritt'; schritt: Schritt; spiel: Spiel };

/** Stufen eines Hinweises. name: nur die Strategie; ort: wo zu suchen ist; muster: nennt die Kandidaten; fertig: der Schritt ist ausgeführt. */
export const STUFEN = ['name', 'ort', 'muster', 'fertig'] as const;
export type Stufe = (typeof STUFEN)[number];

/** Ab dieser Stufe gilt ein Rätsel als mit Hilfe gelöst (OPL-0051). Gilt auch für schon gespeicherte Spiele. */
const ZAEHLT_AB: Stufe = 'muster';

/** Ob die höchste erreichte Stufe als Hilfe zählt; null = keine Hilfe. */
export const mitHilfe = (stufe: Stufe | null) => stufe !== null && STUFEN.indexOf(stufe) >= STUFEN.indexOf(ZAEHLT_AB);

export const hoehereStufe = (a: Stufe | null, b: Stufe): Stufe => (a !== null && STUFEN.indexOf(a) > STUFEN.indexOf(b) ? a : b);

/** Die vollständige Liste der Hilfe: nach den Regeln mögliche Kandidaten ohne die ausgeschlossenen. */
export const hilfskandidaten = ({ werte, ausgeschlossen }: Spiel): Notizen =>
  werte.map((_, i) => moeglich(werte, i).reduce((m, d) => m | (1 << d), 0) & ~ausgeschlossen[i]);

/** Sucht den nächsten Schritt, der dem Spieler etwas Neues sagt. Ändert das Spiel nicht. */
export function hilfe(spiel: Spiel): Hilfe {
  const loesung = loese(spiel.vorgaben);
  const falsch = spiel.werte.flatMap((d, i) => (d !== 0 && d !== loesung?.[i] ? [i] : []));
  if (falsch.length) return { art: 'fehler', zellen: falsch };
  for (let stand = spiel; ;) {
    const schritt = naechsterSchritt({ werte: stand.werte, kandidaten: hilfskandidaten(stand) });
    if (!schritt) return { art: 'keine' };
    if (!bekannt(spiel, schritt)) return { art: 'schritt', schritt, spiel: stand };
    stand = anwenden(stand, schritt);
  }
}

/** Alle betroffenen Zellen haben Notizen, und keiner der Kandidaten ist dort noch notiert. */
function bekannt({ kandidaten, mittig }: Spiel, { gesetzt, entfernt }: Schritt): boolean {
  return gesetzt.length === 0 && entfernt.every(({ zelle, ziffer }) => {
    const notizen = kandidaten[zellindex(zelle)] | mittig[zellindex(zelle)];
    return notizen !== 0 && !(notizen & (1 << ziffer));
  });
}

/** Führt den Schritt aus: setzt die Ziffer oder schließt die Kandidaten aus und streicht sie aus den Notizen. */
export function anwenden(spiel: Spiel, { gesetzt, entfernt }: Schritt): Spiel {
  const mitZiffern = gesetzt.reduce((s, w) => eingeben(s, [zellindex(w.zelle)], { modus: 'ziffer', wert: w.ziffer }, false), spiel);
  return entfernt.reduce((s, { zelle, ziffer }) => {
    const i = zellindex(zelle);
    const ohneNotiz = (['kandidat', 'mittig'] as const).reduce((t, modus) => eingeben(t, [i], { modus, wert: ziffer }, true), s);
    return { ...ohneNotiz, ausgeschlossen: s.ausgeschlossen.with(i, s.ausgeschlossen[i] | (1 << ziffer)) };
  }, mitZiffern);
}
