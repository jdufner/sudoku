import type { Grad } from '../core/raetsel';
import type { Spielfeld } from '../core/spielfeld';

/** Danach wird die Ermittlung abgebrochen; der Grad bleibt dann unbekannt (REQ-0008). */
const FRIST = 5000;

/** Ermittelt den Grad in einem eigenen Thread und meldet ihn, null = unbekannt. Gibt eine Funktion zum Abbrechen zurück. */
export function ermittleImHintergrund(vorgaben: Spielfeld, fertig: (grad: Grad | null) => void): () => void {
  const worker = new Worker(new URL('./grad.worker.ts', import.meta.url), { type: 'module' });
  const melde = (grad: Grad | null) => {
    abbrechen();
    fertig(grad);
  };
  const frist = setTimeout(() => melde(null), FRIST);
  const abbrechen = () => {
    clearTimeout(frist);
    worker.terminate();
  };
  worker.onmessage = (e: MessageEvent<Grad | null>) => melde(e.data);
  worker.onerror = () => melde(null);
  worker.postMessage(vorgaben);
  return abbrechen;
}
