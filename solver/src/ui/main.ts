import { block, gesperrt, konflikte, vollstaendig, ZELLEN, zellname } from '../core/spielfeld';
import { eingeben, leeren, neuesSpiel, notiert, rueckgaengig, ziehen, type Modus, type Partie } from '../core/spiel';
import { geloest, laden, speichern } from '../core/spielstand';
import { raetselAus, type Grad, type Monatsdatei } from '../core/raetsel';

const TAG = '2026-12-01';
const GRAD: Grad = 'leicht';
const GRAUE_BLOECKE = new Set([1, 3, 5, 7]); // D1:F3, A4:C6, G4:I6, D7:F9

// Präfix „sudoku.“, weil sich auf GitHub Pages alle Seiten eines Kontos den Speicher teilen.
const SPIEL = `sudoku.spiel.${TAG}.${GRAD}`;
const EINSTELLUNGEN = 'sudoku.einstellungen';

/** Darstellung der Kandidaten (REQ-0011): 3x3-Raster oder mittig und rechts oben. */
type Darstellung = 'raster' | 'gruppen';
const DARSTELLUNGEN: Record<Darstellung, string> = { raster: '3×3-Raster', gruppen: 'Mittig / Rechts oben' };
const MODI: Record<Darstellung, Partial<Record<Modus, string>>> = {
  raster: { ziffer: 'Ziffer', kandidat: 'Kandidat' },
  gruppen: { ziffer: 'Ziffer', mittig: 'Mittig', kandidat: 'Rechts oben' },
};
const MODUS_TASTEN: Record<string, Modus> = { w: 'ziffer', n: 'kandidat', m: 'mittig' };

const $ = (id: string) => document.getElementById(id)!;

let partie: Partie;
let auswahl = 0;
let modus: Modus = 'ziffer';
let darstellung: Darstellung = 'raster';
let speicherFehler = false;

const zellen: HTMLElement[] = [];
const tasten: HTMLButtonElement[] = [];

function knopf(text: string, klick: () => void): HTMLButtonElement {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = text;
  b.addEventListener('click', klick);
  return b;
}

function aufbauen() {
  document.querySelector('.koord.spalten')!.innerHTML = [...'ABCDEFGHI'].map(c => `<span>${c}</span>`).join('');
  document.querySelector('.koord.zeilen')!.innerHTML = [...'123456789'].map(c => `<span>${c}</span>`).join('');

  const feld = $('feld');
  for (let i = 0; i < ZELLEN; i++) {
    const z = document.createElement('div');
    z.className = 'zelle';
    z.setAttribute('role', 'gridcell');
    z.setAttribute('aria-label', zellname(i));
    z.addEventListener('pointerdown', () => { auswahl = i; zeichnen(); });
    feld.append(z);
    zellen.push(z);
  }

  for (let d = 1; d <= 9; d++) tasten.push(knopf(String(d), () => ziffer(d)));
  $('ziffernblock').append(...tasten);
  $('rueckgaengig').addEventListener('click', zurueck);
  $('loeschen').addEventListener('click', loeschen);
  document.addEventListener('keydown', taste);
}

/** Eingabe „Zelle → Ziffer“: Ziffer oder Kandidat in die ausgewählte Zelle eingeben. */
function ziffer(d: number, m: Modus = modus) {
  if (vollstaendig(partie.spiel.werte, d)) return; // gilt auch für die Tastatur (REQ-0028)
  blinken(tasten[d - 1]);
  uebernehmen(ziehen(partie, eingeben(partie.spiel, auswahl, m, d)));
}

const loeschen = () => uebernehmen(ziehen(partie, leeren(partie.spiel, auswahl)));
const zurueck = () => uebernehmen(rueckgaengig(partie));

function uebernehmen(neu: Partie) {
  if (neu === partie) return;
  partie = neu;
  schreiben(SPIEL, speichern(partie.spiel, TAG, GRAD, new Date()));
  zeichnen();
}

function setzeModus(m: Modus) {
  if (m in MODI[darstellung]) modus = m;
  zeichnen();
}

function setzeDarstellung(d: Darstellung) {
  darstellung = d;
  if (!(modus in MODI[d])) modus = 'kandidat'; // „Mittig“ gibt es im Raster nicht
  schreiben(EINSTELLUNGEN, JSON.stringify({ darstellung }));
  zeichnen();
}

function schreiben(schluessel: string, wert: string) {
  try {
    localStorage.setItem(schluessel, wert);
    speicherFehler = false;
  } catch {
    speicherFehler = true;
  }
}

function lesen(schluessel: string): string | null {
  try {
    return localStorage.getItem(schluessel);
  } catch {
    return null;
  }
}

function leseDarstellung(): Darstellung {
  try {
    return JSON.parse(lesen(EINSTELLUNGEN) ?? '{}').darstellung === 'gruppen' ? 'gruppen' : 'raster';
  } catch {
    return 'raster';
  }
}

/** Die Taste wird kurz blau und danach wieder normal (REQ-0022). */
function blinken(t: HTMLButtonElement) {
  t.classList.add('blinkt');
  setTimeout(() => t.classList.remove('blinkt'), 150);
}

function taste(e: KeyboardEvent) {
  const key = e.key.toLowerCase();
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && key === 'z') {
    zurueck();
    e.preventDefault();
    return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const schritte: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -9, ArrowDown: 9 };
  // Umschalt ändert e.key, deshalb die Zifferntasten über e.code; der Nummernblock über e.key.
  const d = Number(/^Digit([1-9])$/.exec(e.code)?.[1] ?? /^[1-9]$/.exec(e.key)?.[0] ?? 0);
  if (e.key in schritte) {
    const s = schritte[e.key];
    const z = Math.floor(auswahl / 9), sp = auswahl % 9;
    if (s === -1 && sp > 0 || s === 1 && sp < 8 || s === -9 && z > 0 || s === 9 && z < 8) auswahl += s;
    zeichnen();
  } else if (d) {
    ziffer(d, e.shiftKey ? 'kandidat' : modus);
  } else if (e.key === 'Delete' || e.key === 'Backspace' || e.key === '0') {
    loeschen();
  } else if (key in MODUS_TASTEN) {
    setzeModus(MODUS_TASTEN[key]);
  } else if (key === 'd') {
    setzeDarstellung(darstellung === 'raster' ? 'gruppen' : 'raster');
  } else {
    return;
  }
  e.preventDefault();
}

function zellinhalt(i: number): string {
  const { werte, kandidaten, mittig } = partie.spiel;
  if (werte[i]) return String(werte[i]);
  const k = notiert(kandidaten, i);
  if (darstellung === 'raster') {
    return k.length ? `<div class="raster">${k.map(d => `<span style="grid-area:${Math.ceil(d / 3)}/${(d - 1) % 3 + 1}">${d}</span>`).join('')}</div>` : '';
  }
  const m = notiert(mittig, i);
  return k.length || m.length ? `<div class="gruppen"><div class="ecke">${k.join('')}</div><div class="mitte">${m.join('')}</div></div>` : '';
}

/** Umschalter mit einem Knopf je Möglichkeit; der gewählte ist hervorgehoben. */
function umschalter<T extends string>(id: string, moeglich: Partial<Record<T, string>>, gewaehlt: T, waehlen: (w: T) => void) {
  const element = $(id);
  const namen = Object.keys(moeglich) as T[];
  if (element.dataset.namen !== namen.join()) {
    element.dataset.namen = namen.join();
    element.replaceChildren(...namen.map(n => knopf(moeglich[n]!, () => waehlen(n))));
  }
  namen.forEach((n, k) => element.children[k].setAttribute('aria-pressed', String(n === gewaehlt)));
}

function zeichnen() {
  const { werte, vorgaben } = partie.spiel;
  const fehler = konflikte(werte);
  const gewaehlt = werte[auswahl]; // Ziffer der ausgewählten Zelle, deren gesperrte Bereiche gezeigt werden
  for (let i = 0; i < ZELLEN; i++) {
    const z = zellen[i];
    z.innerHTML = zellinhalt(i);
    z.classList.toggle('grau', GRAUE_BLOECKE.has(block(i)));
    z.classList.toggle('vorgabe', vorgaben[i] !== 0);
    z.classList.toggle('spieler', vorgaben[i] === 0 && werte[i] !== 0);
    z.classList.toggle('konflikt', fehler.has(i));
    z.classList.toggle('auswahl', i === auswahl);
    z.classList.toggle('gesperrt', gewaehlt !== 0 && gesperrt(werte, i, gewaehlt));
  }
  tasten.forEach((t, n) => { t.disabled = vollstaendig(werte, n + 1); });
  ($('rueckgaengig') as HTMLButtonElement).disabled = partie.verlauf.length === 0;
  umschalter('modus', MODI[darstellung], modus, setzeModus);
  umschalter('darstellung', DARSTELLUNGEN, darstellung, setzeDarstellung);
  $('meldung').textContent = [geloest(werte) && 'Gelöst!', speicherFehler && 'Der Spielstand kann in diesem Browser nicht gespeichert werden.']
    .filter(Boolean).join(' ');
}

async function starten() {
  const antwort = await fetch(`${import.meta.env.BASE_URL}raetsel/${TAG.slice(0, 7)}.json`);
  const raetsel = raetselAus((await antwort.json()) as Monatsdatei, TAG, GRAD);
  if (!raetsel) {
    $('meldung').textContent = `Kein Rätsel für ${TAG} (${GRAD}).`;
    return;
  }
  $('raetsel').textContent = `Tagesrätsel ${new Date(TAG).toLocaleDateString('de-DE')} · ${GRAD[0].toUpperCase()}${GRAD.slice(1)}`;
  partie = { spiel: laden(lesen(SPIEL) ?? '', raetsel.vorgaben) ?? neuesSpiel(raetsel.vorgaben), verlauf: [] };
  darstellung = leseDarstellung();
  aufbauen();
  zeichnen();
}

starten();
