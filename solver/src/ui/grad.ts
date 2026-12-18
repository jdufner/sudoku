import type { Bewertung } from '../core/grad';
import type { Spielfeld } from '../core/spielfeld';

/** Danach wird die Ermittlung abgebrochen; der Grad bleibt dann unbekannt (REQ-0008). */
const FRIST = 5000;

/** Ermittelt Grad und Strategien in einem eigenen Thread und meldet sie, null = abgebrochen. Gibt eine Funktion zum Abbrechen zurück. */
export function bewerteImHintergrund(vorgaben: Spielfeld, fertig: (bewertung: Bewertung | null) => void): () => void {
  const worker = new Worker(new URL('./grad.worker.ts', import.meta.url), { type: 'module' });
  const melde = (bewertung: Bewertung | null) => {
    abbrechen();
    fertig(bewertung);
  };
  const frist = setTimeout(() => melde(null), FRIST);
  const abbrechen = () => {
    clearTimeout(frist);
    worker.terminate();
  };
  worker.onmessage = (e: MessageEvent<Bewertung | null>) => melde(e.data);
  worker.onerror = () => melde(null);
  worker.postMessage(vorgaben);
  return abbrechen;
}
