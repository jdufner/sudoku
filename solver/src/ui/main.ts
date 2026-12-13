import { block, gesperrt, konflikte, vollstaendig, ZELLEN, zellname } from '../core/spielfeld';
import { neuesSpiel, setzeZiffer, type Spiel } from '../core/spiel';
import { raetselAus, type Grad, type Monatsdatei } from '../core/raetsel';

const TAG = '2026-12-01';
const GRAD: Grad = 'leicht';
const GRAUE_BLOECKE = new Set([1, 3, 5, 7]); // D1:F3, A4:C6, G4:I6, D7:F9

const $ = (id: string) => document.getElementById(id)!;

let spiel: Spiel;
let auswahl = 0;

const zellen: HTMLElement[] = [];
const tasten: HTMLButtonElement[] = [];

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

  const block3x3 = $('ziffernblock');
  for (let d = 1; d <= 9; d++) {
    const t = document.createElement('button');
    t.type = 'button';
    t.textContent = String(d);
    t.addEventListener('click', () => ziffer(d));
    block3x3.append(t);
    tasten.push(t);
  }
  $('loeschen').addEventListener('click', () => ziffer(0));
  document.addEventListener('keydown', taste);
}

/** Eingabe „Zelle → Ziffer“: Ziffer in die ausgewählte Zelle setzen (0 = löschen). */
function ziffer(d: number) {
  if (d > 0 && vollstaendig(spiel.werte, d)) return; // gilt auch für die Tastatur (REQ-0028)
  spiel = setzeZiffer(spiel, auswahl, d);
  if (d > 0) blinken(tasten[d - 1]);
  zeichnen();
}

/** Die Taste wird kurz blau und danach wieder normal (REQ-0022). */
function blinken(t: HTMLButtonElement) {
  t.classList.add('blinkt');
  setTimeout(() => t.classList.remove('blinkt'), 150);
}

function taste(e: KeyboardEvent) {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const schritte: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -9, ArrowDown: 9 };
  if (e.key in schritte) {
    const s = schritte[e.key];
    const z = Math.floor(auswahl / 9), sp = auswahl % 9;
    if (s === -1 && sp > 0 || s === 1 && sp < 8 || s === -9 && z > 0 || s === 9 && z < 8) auswahl += s;
    zeichnen();
  } else if (/^[1-9]$/.test(e.key)) {
    ziffer(Number(e.key));
  } else if (e.key === 'Delete' || e.key === 'Backspace' || e.key === '0') {
    ziffer(0);
  } else {
    return;
  }
  e.preventDefault();
}

function zeichnen() {
  const werte = spiel.werte;
  const fehler = konflikte(werte);
  const gewaehlt = werte[auswahl]; // Ziffer der ausgewählten Zelle, deren gesperrte Bereiche gezeigt werden
  for (let i = 0; i < ZELLEN; i++) {
    const z = zellen[i];
    z.textContent = werte[i] ? String(werte[i]) : '';
    z.classList.toggle('grau', GRAUE_BLOECKE.has(block(i)));
    z.classList.toggle('vorgabe', spiel.vorgaben[i] !== 0);
    z.classList.toggle('spieler', spiel.vorgaben[i] === 0 && werte[i] !== 0);
    z.classList.toggle('konflikt', fehler.has(i));
    z.classList.toggle('auswahl', i === auswahl);
    z.classList.toggle('gesperrt', gewaehlt !== 0 && gesperrt(werte, i, gewaehlt));
  }
  tasten.forEach((t, n) => { t.disabled = vollstaendig(werte, n + 1); });
  $('meldung').textContent = werte.every(d => d !== 0) && fehler.size === 0 ? 'Gelöst!' : '';
}

async function starten() {
  aufbauen();
  const antwort = await fetch(`${import.meta.env.BASE_URL}raetsel/${TAG.slice(0, 7)}.json`);
  const raetsel = raetselAus((await antwort.json()) as Monatsdatei, TAG, GRAD);
  if (!raetsel) {
    $('meldung').textContent = `Kein Rätsel für ${TAG} (${GRAD}).`;
    return;
  }
  $('raetsel').textContent = `Tagesrätsel ${new Date(TAG).toLocaleDateString('de-DE')} · ${GRAD[0].toUpperCase()}${GRAD.slice(1)}`;
  spiel = neuesSpiel(raetsel.vorgaben);
  zeichnen();
}

starten();
