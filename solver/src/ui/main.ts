import { block, gesperrt, konflikte, vollstaendig, ZELLEN, zellname } from '../core/spielfeld';
import {
  eingeben, ermitteln, kandidatSchluessel, leeren, neuesSpiel, notiert, rueckgaengig, ziehen, type Modus, type Partie,
} from '../core/spiel';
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
  raster: { ziffer: 'Ziffer', kandidat: 'Kandidat', farbe: 'Farbe', kandidatenfarbe: 'Kandidaten\u00adfarbe' },
  gruppen: { ziffer: 'Ziffer', mittig: 'Mittig', kandidat: 'Rechts oben', farbe: 'Farbe', kandidatenfarbe: 'Kandidaten\u00adfarbe' },
};
const MODUS_TASTEN: Record<string, Modus> = { w: 'ziffer', n: 'kandidat', m: 'mittig', f: 'farbe', k: 'kandidatenfarbe' };
const FARBNAMEN = ['Gelb', 'Grün', 'Blau', 'Rosa', 'Orange', 'Violett', 'Türkis', 'Rot', 'Grau'];

const $ = (id: string) => document.getElementById(id)!;

let partie: Partie;
/** Markierte Zellen, nie leer; die letzte ist die ausgewählte Zelle, von der die Pfeiltasten ausgehen. */
let markiert = [0];
/** Schalter „Mehrfachauswahl“: Antippen fügt Zellen hinzu oder entfernt sie. */
let mehrfach = false;
/** Im Modus Kandidatenfarbe der gewählte Kandidat, solange die Farbe noch fehlt. */
let farbKandidat: number | null = null;
/** Solange gezogen wird: ob die berührten Zellen hinzukommen oder entfallen. */
let ziehtHinzu: boolean | null = null;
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
    feld.append(z);
    zellen.push(z);
  }
  feld.addEventListener('pointerdown', markierenBeginnen);
  feld.addEventListener('pointermove', markierenZiehen);
  for (const ende of ['pointerup', 'pointercancel']) document.addEventListener(ende, () => { ziehtHinzu = null; });

  for (let d = 1; d <= 9; d++) tasten.push(knopf(String(d), () => ziffernblock(d)));
  $('ziffernblock').append(...tasten);
  $('rueckgaengig').addEventListener('click', zurueck);
  $('loeschen').addEventListener('click', loeschen);
  $('mehrfach').addEventListener('click', () => { mehrfach = !mehrfach; zeichnen(); });
  $('ermitteln').addEventListener('click', kandidatenErmitteln);
  document.addEventListener('keydown', taste);
}

/** Zelle unter dem Zeiger; beim Ziehen mit dem Finger bleibt e.target die erste Zelle. */
const zelleUnter = (e: PointerEvent) => zellen.indexOf(document.elementFromPoint(e.clientX, e.clientY) as HTMLElement);

function markierenBeginnen(e: PointerEvent) {
  const i = zelleUnter(e);
  if (i < 0 || e.button !== 0 || !e.isPrimary) return;
  if (mehrfach || e.ctrlKey || e.metaKey) {
    ziehtHinzu = !markiert.includes(i);
    markieren(i, ziehtHinzu);
  } else {
    ziehtHinzu = true;
    markiert = [i];
  }
  zeichnen();
}

function markierenZiehen(e: PointerEvent) {
  if (ziehtHinzu === null || !e.isPrimary) return;
  const i = zelleUnter(e);
  if (i < 0 || markiert.includes(i) === ziehtHinzu) return;
  markieren(i, ziehtHinzu);
  zeichnen();
}

/** Fügt die Zelle als ausgewählte hinzu oder entfernt sie; die letzte markierte Zelle bleibt. */
function markieren(i: number, hinzu: boolean) {
  const andere = markiert.filter(j => j !== i);
  if (hinzu) markiert = [...andere, i];
  else if (andere.length) markiert = andere;
}

/** Feld 1–9 des Ziffernblocks oder der Tastatur: je nach Modus Ziffer, Kandidat oder Farbe. */
function ziffernblock(d: number, m: Modus = modus) {
  if (zifferFertig(d, m)) return; // gilt auch für die Tastatur (REQ-0028)
  blinken(tasten[d - 1]);
  if (m !== 'kandidatenfarbe') {
    uebernehmen(ziehen(partie, eingeben(partie.spiel, markiert, { modus: m, wert: d })));
  } else if (farbKandidat === null) {
    farbKandidat = d;
    zeichnen();
  } else {
    const ziele = markiert.filter(i => sichtbareKandidaten(i).includes(farbKandidat!));
    const neu = ziehen(partie, eingeben(partie.spiel, ziele, { modus: m, wert: farbKandidat, farbe: d }));
    farbKandidat = null;
    uebernehmen(neu);
    zeichnen();
  }
}

/** Vollständige Ziffern sind nur gesperrt, wo der Ziffernblock Ziffern oder Kandidaten setzt. */
const zifferFertig = (d: number, m: Modus) => m !== 'farbe' && m !== 'kandidatenfarbe' && vollstaendig(partie.spiel.werte, d);

/** Im Raster sind die mittigen Kandidaten ausgeblendet. */
function sichtbareKandidaten(i: number): number[] {
  const { kandidaten, mittig } = partie.spiel;
  return [...notiert(kandidaten, i), ...(darstellung === 'gruppen' ? notiert(mittig, i) : [])];
}

const loeschen = () => uebernehmen(ziehen(partie, leeren(partie.spiel, markiert)));
const kandidatenErmitteln = () => uebernehmen(ziehen(partie, ermitteln(partie.spiel)));
const zurueck = () => uebernehmen(rueckgaengig(partie));

function uebernehmen(neu: Partie) {
  if (neu === partie) return;
  partie = neu;
  schreiben(SPIEL, speichern(partie.spiel, TAG, GRAD, new Date()));
  zeichnen();
}

function setzeModus(m: Modus) {
  if (m in MODI[darstellung]) modus = m;
  farbKandidat = null;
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
    const i = markiert.at(-1)!;
    const z = Math.floor(i / 9), sp = i % 9;
    if (s === -1 && sp > 0 || s === 1 && sp < 8 || s === -9 && z > 0 || s === 9 && z < 8) {
      if (e.shiftKey) markieren(i + s, true);
      else markiert = [i + s];
    }
    zeichnen();
  } else if (d) {
    ziffernblock(d, e.shiftKey ? 'kandidat' : modus);
  } else if (e.key === 'Delete' || e.key === 'Backspace' || e.key === '0') {
    loeschen();
  } else if (e.key === 'Escape') {
    farbKandidat = null;
    markiert = markiert.slice(-1);
    zeichnen();
  } else if (key === 'a') {
    kandidatenErmitteln();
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
  const { werte, kandidaten, mittig, kandidatenfarben } = partie.spiel;
  if (werte[i]) return String(werte[i]);
  const ziffer = (d: number, lage = '') => {
    const f = kandidatenfarben[kandidatSchluessel(i, d)];
    return `<span${f ? ' class="farbig"' : ''} style="${lage}${f ? `--farbe:var(--kraeftig-${f})` : ''}">${d}</span>`;
  };
  const k = notiert(kandidaten, i);
  if (darstellung === 'raster') {
    return k.length ? `<div class="raster">${k.map(d => ziffer(d, `grid-area:${Math.ceil(d / 3)}/${(d - 1) % 3 + 1};`)).join('')}</div>` : '';
  }
  const m = notiert(mittig, i);
  return k.length || m.length ? `<div class="gruppen"><div class="ecke">${k.map(d => ziffer(d)).join('')}</div><div class="mitte"><div>${m.map(d => ziffer(d)).join('')}</div></div></div>` : '';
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

/** Hintergrund einer eingefärbten Zelle; zwei Farben teilen sie diagonal. */
function zellfarbe(farben: number[]): string {
  if (farben.length === 0) return 'none';
  const [a, b] = [farben[0], farben.at(-1)];
  return `linear-gradient(135deg, var(--hell-${a}) 50%, var(--hell-${b}) 50%)`;
}

function hinweis(): string {
  const zelle = markiert.length > 1 ? `${markiert.length} Zellen markiert` : 'Zellen markieren';
  if (modus === 'farbe') return `${zelle}, dann Farbe wählen.`;
  if (modus !== 'kandidatenfarbe') return `${zelle}, dann ${modus === 'ziffer' ? 'Ziffer' : 'Kandidat'} wählen.`;
  if (farbKandidat === null) return `${zelle}, dann Kandidat und Farbe wählen.`;
  return markiert.some(i => sichtbareKandidaten(i).includes(farbKandidat!))
    ? `Farbe für Kandidat ${farbKandidat} wählen.`
    : `Kandidat ${farbKandidat} kommt in der Markierung nicht vor.`;
}

function zeichneZiffernblock() {
  const palette = modus === 'farbe' ? 'hell' : farbKandidat !== null ? 'kraeftig' : null;
  tasten.forEach((t, n) => {
    t.disabled = zifferFertig(n + 1, modus);
    t.style.setProperty('--taste', palette && `var(--${palette}-${n + 1})`);
    if (palette) t.setAttribute('aria-label', `Farbe ${FARBNAMEN[n]}`);
    else t.removeAttribute('aria-label');
  });
}

function zeichnen() {
  const { werte, vorgaben, farben } = partie.spiel;
  const fehler = konflikte(werte);
  const gewaehlt = werte[markiert.at(-1)!]; // Ziffer der ausgewählten Zelle, deren gesperrte Bereiche gezeigt werden
  for (let i = 0; i < ZELLEN; i++) {
    const z = zellen[i];
    z.innerHTML = zellinhalt(i);
    z.style.setProperty('--zellfarbe', zellfarbe(farben[i]));
    z.classList.toggle('grau', GRAUE_BLOECKE.has(block(i)));
    z.classList.toggle('vorgabe', vorgaben[i] !== 0);
    z.classList.toggle('spieler', vorgaben[i] === 0 && werte[i] !== 0);
    z.classList.toggle('konflikt', fehler.has(i));
    z.classList.toggle('auswahl', markiert.includes(i));
    z.classList.toggle('gesperrt', gewaehlt !== 0 && gesperrt(werte, i, gewaehlt));
  }
  zeichneZiffernblock();
  ($('rueckgaengig') as HTMLButtonElement).disabled = partie.verlauf.length === 0;
  $('mehrfach').setAttribute('aria-pressed', String(mehrfach));
  $('hinweis').textContent = hinweis();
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
