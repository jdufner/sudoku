import { laden, type Gespeichert } from '../core/spielstand';

// Präfix „sudoku.“, weil sich auf GitHub Pages alle Seiten eines Kontos den Speicher teilen.
const SPIEL = 'sudoku.spiel.';
export const spielSchluessel = (kennung: string) => SPIEL + kennung;

/** Ob das letzte Schreiben gescheitert ist, z. B. weil der Speicher gesperrt oder voll ist. */
export let speicherFehler = false;

export function schreiben(schluessel: string, wert: string) {
  try {
    localStorage.setItem(schluessel, wert);
    speicherFehler = false;
  } catch {
    speicherFehler = true;
  }
}

export function lesen(schluessel: string): string | null {
  try {
    return localStorage.getItem(schluessel);
  } catch {
    return null;
  }
}

/** Das gespeicherte Spiel zur Kennung; null, wenn es keines gibt oder es unlesbar ist. */
export const lesenSpiel = (kennung: string) => laden(lesen(spielSchluessel(kennung)) ?? '');

/** Alle lesbaren Spiele, das zuletzt gespielte zuerst, und die Anzahl der unlesbaren. */
export function alleSpiele(): { spiele: Gespeichert[]; unlesbar: number } {
  let schluessel: string[] = [];
  try {
    schluessel = Object.keys(localStorage).filter(s => s.startsWith(SPIEL));
  } catch {
    // Kein Zugriff auf den Speicher: Es gibt keine gespeicherten Spiele.
  }
  const spiele = schluessel
    .map(s => laden(lesen(s) ?? ''))
    .filter(g => g !== null)
    .sort((a, b) => b.datum.localeCompare(a.datum));
  return { spiele, unlesbar: schluessel.length - spiele.length };
}
