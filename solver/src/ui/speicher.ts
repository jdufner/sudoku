import { kennung, laden, speichern, type Gespeichert } from '../core/spielstand';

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

/** Schlüssel aller gespeicherten Spiele; leer, wenn der Speicher gesperrt ist. */
function spielSchluesselAlle(): string[] {
  try {
    return Object.keys(localStorage).filter(s => s.startsWith(SPIEL));
  } catch {
    return [];
  }
}

/**
 * Legt Spiele mit den alten Namen der Grade unter ihrer neuen Kennung ab (OPL-0067). Sortiert kommt „schwierig“ vor „teuflisch“,
 * sodass der neue Platz schon frei ist; scheitert das Schreiben, bleibt der Rest unverändert.
 */
export function wandleAlteSpieleUm() {
  for (const alt of spielSchluesselAlle().sort()) {
    const g = laden(lesen(alt) ?? '');
    if (!g) continue;
    const neu = spielSchluessel(kennung(g.raetsel));
    if (neu === alt) continue;
    schreiben(neu, speichern(g.raetsel, g.spiel, g.zeit, g.hilfestufe, new Date(g.datum), g.ergebnis));
    if (speicherFehler) return;
    localStorage.removeItem(alt);
  }
}

/** Alle lesbaren Spiele, das zuletzt gespielte zuerst, und die Anzahl der unlesbaren. */
export function alleSpiele(): { spiele: Gespeichert[]; unlesbar: number } {
  const schluessel = spielSchluesselAlle();
  const spiele = schluessel
    .map(s => laden(lesen(s) ?? ''))
    .filter(g => g !== null)
    .sort((a, b) => b.datum.localeCompare(a.datum));
  return { spiele, unlesbar: schluessel.length - spiele.length };
}
