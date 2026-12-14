import { block, format, gesperrt, konflikte, NACHBARN, vollstaendig, ZELLEN, zellname } from '../core/spielfeld';
import {
  eingeben, ermitteln, kandidatSchluessel, leeren, neuesSpiel, notiert, rueckgaengig, wirdEntfernt, ziehen, zuruecksetzen,
  type Eingabe, type Modus, type Partie, type Reset,
} from '../core/spiel';
import { formatZeit, geloest, kennung, speichern, type Gespeichert } from '../core/spielstand';
import { GRADE, importiere, raetselAus, type Monatsdatei, type Raetsel } from '../core/raetsel';
import { alleSpiele, EINSTELLUNGEN, lesen, schreiben, speicherFehler, spielSchluessel } from './speicher';
import { bezeichnung, isoTag, zeichneListen, type Liste } from './spiele';

const GRAUE_BLOECKE = new Set([1, 3, 5, 7]); // D1:F3, A4:C6, G4:I6, D7:F9

/** Darstellung der Kandidaten (REQ-0011): 3x3-Raster oder mittig und rechts oben. */
type Darstellung = 'raster' | 'gruppen';
const DARSTELLUNGEN: Record<Darstellung, string> = { raster: '3×3-Raster', gruppen: 'Mittig / Rechts oben' };
const MODI: Record<Darstellung, Partial<Record<Modus, string>>> = {
  raster: { ziffer: 'Ziffer', kandidat: 'Kandidat', farbe: 'Farbe', kandidatenfarbe: 'Kandidaten\u00adfarbe' },
  gruppen: { ziffer: 'Ziffer', mittig: 'Mittig', kandidat: 'Rechts oben', farbe: 'Farbe', kandidatenfarbe: 'Kandidaten\u00adfarbe' },
};
/** Eingabereihenfolge (REQ-0022): was zuerst gewählt wird. */
type Reihenfolge = 'zelle' | 'ziffer';
const REIHENFOLGEN: Record<Reihenfolge, string> = { zelle: 'Zelle → Ziffer', ziffer: 'Ziffer → Zelle' };
const RESETS: Record<Reset, string> = {
  kandidaten: 'Alle Kandidaten löschen',
  'kandidaten-und-ziffern': 'Kandidaten und gesetzte Ziffern löschen',
  farben: 'Alle Farben löschen',
};
/** Schaltbare Hervorhebungen (REQ-0009, REQ-0010, REQ-0021). */
const HERVORHEBUNGEN = {
  haus: 'Zeile, Spalte und Block der Auswahl',
  gleiche: 'Gleiche Ziffern',
  kandidaten: '… auch in den Kandidaten',
  gesperrt: 'Gesperrte Bereiche der Ziffer',
};
type Hervorhebung = keyof typeof HERVORHEBUNGEN;
/** Reiter des Handy-Aufbaus; auf dem Desktop ohne Wirkung. */
const REITER = { eingabe: ['✎', 'Eingabe'], hilfe: ['💡', 'Hilfe'], ansicht: ['◐', 'Ansicht'], spiele: ['☰', 'Spiele'] };
const HANDY = matchMedia('(max-width: 767px)'); // wie in style.css
const MODUS_TASTEN: Record<string, Modus> = { w: 'ziffer', n: 'kandidat', m: 'mittig', f: 'farbe', k: 'kandidatenfarbe' };
const FARBNAMEN = ['Gelb', 'Grün', 'Blau', 'Rosa', 'Orange', 'Violett', 'Türkis', 'Rot', 'Grau'];

const $ = (id: string) => document.getElementById(id)!;

/** null, solange es kein Rätsel gibt: Das Spielfeld ist dann leer und nimmt keine Eingaben an. */
let raetsel: Raetsel | null = null;
let partie: Partie = { spiel: neuesSpiel(Array(ZELLEN).fill(0)), verlauf: [] };
/** Spielzeit in Sekunden (REQ-0004). */
let zeit = 0;
let monat: Monatsdatei = {};
/** Offene Detailansicht unter „Spiele“. */
let detail: Liste | null = null;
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
let reihenfolge: Reihenfolge = 'zelle';
const hervorhebung: Record<Hervorhebung, boolean> = { haus: true, gleiche: true, kandidaten: true, gesperrt: true };
/** Zugeklappte Bereiche der Seitenleiste, je id. */
let zugeklappt: string[] = ['zuruecksetzen'];
/** Bei „Ziffer → Zelle“ die aktive Ziffer, der Kandidat oder die Farbe. */
let wahl: number | null = null;
/** Bei „Ziffer → Zelle“ das laufende Überstreichen; die erste mögliche Zelle entscheidet über Setzen oder Entfernen. */
let strich: { vorher: Partie; eingabe: Eingabe; entfernen: boolean | null } | null = null;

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
  for (const ende of ['pointerup', 'pointercancel']) document.addEventListener(ende, () => { ziehtHinzu = null; strich = null; });

  for (let d = 1; d <= 9; d++) tasten.push(knopf(String(d), () => ziffernblock(d)));
  $('ziffernblock').append(...tasten);
  $('rueckgaengig').addEventListener('click', zurueck);
  $('loeschen').addEventListener('click', loeschen);
  $('mehrfach').addEventListener('click', () => { mehrfach = !mehrfach; zeichnen(); });
  $('ermitteln').addEventListener('click', kandidatenErmitteln);
  $('resets').append(...(Object.keys(RESETS) as Reset[]).map(was =>
    knopf(RESETS[was], () => uebernehmen(ziehen(partie, zuruecksetzen(partie.spiel, was))))));
  for (const h of Object.keys(HERVORHEBUNGEN) as Hervorhebung[]) $('hervorhebungen').append(schalter(h));
  for (const b of bereiche()) b.prepend(bereichstitel(b));
  for (const [name, [symbol, text]] of Object.entries(REITER)) {
    const r = knopf('', () => oeffneReiter(name));
    r.dataset.reiter = name;
    r.innerHTML = `<b aria-hidden="true">${symbol}</b>${text}`;
    $('reiter').append(r);
  }
  oeffneReiter('eingabe');
  $('importieren').addEventListener('click', importieren);
  $('exportieren').addEventListener('click', exportieren);
  HANDY.addEventListener('change', zeichneZeit);
  setInterval(ticken, 1000);
  document.addEventListener('visibilitychange', () => {
    ticken();
    if (document.hidden) sichereZeit();
  });
  document.addEventListener('keydown', taste);
  // Mausklicks geben Knöpfen keinen Fokus, damit Leertaste und Enter danach für das Spielfeld gelten.
  document.addEventListener('mousedown', e => { if ((e.target as Element).closest('button, label')) e.preventDefault(); });
}

const bereiche = () => [...document.querySelectorAll<HTMLElement>('.bereich[data-titel]')];

/** Auf dem Desktop klappt der Titel den Bereich auf und zu, auf dem Handy ist er nur Überschrift. */
function bereichstitel(b: HTMLElement): HTMLElement {
  const h = document.createElement('h2');
  const fest = document.createElement('span');
  fest.className = 'nur-handy';
  fest.textContent = b.dataset.titel!;
  const klappe = knopf(b.dataset.titel!, () => {
    zugeklappt = zugeklappt.includes(b.id) ? zugeklappt.filter(id => id !== b.id) : [...zugeklappt, b.id];
    speichereEinstellungen();
    zeichnen();
  });
  klappe.className = 'klappe nur-desktop';
  h.append(fest, klappe);
  return h;
}

function schalter(h: Hervorhebung): HTMLElement {
  const label = document.createElement('label');
  const kasten = document.createElement('input');
  kasten.type = 'checkbox';
  kasten.id = `hervorhebung-${h}`;
  kasten.addEventListener('change', () => {
    hervorhebung[h] = kasten.checked;
    speichereEinstellungen();
    zeichnen();
  });
  label.append(kasten, HERVORHEBUNGEN[h]);
  return label;
}

function oeffneReiter(name: string) {
  document.body.dataset.reiter = name;
  for (const r of $('reiter').children) r.setAttribute('aria-pressed', String((r as HTMLElement).dataset.reiter === name));
  detail = null;
  if (name === 'spiele') sichereZeit();
  zeichneSpiele();
  ticken();
}

/** Auf dem Handy ist bei „Ansicht“ und „Spiele“ das Spielfeld ausgeblendet und der Timer steht (OPL-0014). */
const pausiert = () => HANDY.matches && ['ansicht', 'spiele'].includes(document.body.dataset.reiter!);

let letzterTick = 0;
/** Ob die Zeit seit dem letzten Aufruf von ticken lief. */
let lief = false;

/** Zählt die Zeit seit dem letzten Aufruf, außer das Spiel ist gelöst, pausiert oder nicht zu sehen. */
function ticken() {
  const jetzt = performance.now();
  // Höchstens 2 Sekunden je Aufruf, damit z. B. ein Ruhezustand des Geräts nicht mitzählt.
  const vergangen = Math.min(jetzt - letzterTick, 2000) / 1000;
  letzterTick = jetzt;
  if (lief && raetsel && !geloest(partie.spiel.werte)) zeit += vergangen;
  lief = !pausiert() && !document.hidden;
  zeichneZeit();
}

function zeichneZeit() {
  $('zeit').textContent = `${pausiert() ? '⏸ ' : ''}${formatZeit(zeit)}`;
}

const istGespeichert = (r: Raetsel) => lesen(spielSchluessel(kennung(r))) !== null;
const sichern = (r: Raetsel) => schreiben(spielSchluessel(kennung(r)), speichern(r, partie.spiel, zeit, new Date()));

/** Hält die Zeit eines begonnenen Spiels fest; unberührte und gelöste Spiele bleiben, wie sie sind. */
function sichereZeit() {
  if (raetsel && istGespeichert(raetsel) && !geloest(partie.spiel.werte)) sichern(raetsel);
}

const gespeichert = (r: Raetsel, spiele: Gespeichert[]) => spiele.find(g =>
  kennung(g.raetsel) === kennung(r) && format(g.raetsel.vorgaben) === format(r.vorgaben));

function setzeSpiel(r: Raetsel) {
  const g = gespeichert(r, alleSpiele());
  raetsel = r;
  partie = { spiel: g?.spiel ?? neuesSpiel(r.vorgaben), verlauf: [] };
  zeit = g?.zeit ?? 0;
  markiert = [0];
  wahl = farbKandidat = null;
  $('raetsel').textContent = bezeichnung(r);
}

/** Wechselt zu einem anderen Rätsel und setzt es fort, wenn es schon begonnen wurde. */
function oeffneSpiel(r: Raetsel) {
  ticken();
  sichereZeit();
  setzeSpiel(r);
  oeffneReiter('eingabe');
  zeichnen();
}

function zeichneSpiele() {
  zeichneListen({ datei: monat, spiele: alleSpiele(), detail, zeigeDetail: l => { detail = l; zeichneSpiele(); }, oeffne: oeffneSpiel });
  document.body.classList.toggle('mit-detail', detail !== null);
}

const kurzschrift = () => $('kurzschrift') as HTMLTextAreaElement;

function importieren() {
  const ergebnis = importiere(kurzschrift().value);
  $('importmeldung').textContent = 'fehler' in ergebnis ? ergebnis.fehler : '';
  if ('fehler' in ergebnis) return;
  kurzschrift().value = '';
  oeffneSpiel(ergebnis);
  // Anders als ein Tagesrätsel ist ein importiertes sonst nirgends vorhanden, deshalb gleich speichern (REQ-0006).
  if (istGespeichert(ergebnis)) return;
  sichern(ergebnis);
  zeichneSpiele();
  zeichnen();
}

/** Zeigt das Rätsel ohne die Eingaben des Spielers in Kurzschreibweise und kopiert es, wenn der Browser das erlaubt. */
async function exportieren() {
  if (!raetsel) return;
  kurzschrift().value = format(raetsel.vorgaben);
  try {
    await navigator.clipboard.writeText(kurzschrift().value);
    $('importmeldung').textContent = 'Das Rätsel ist in die Zwischenablage kopiert.';
  } catch {
    kurzschrift().select();
    $('importmeldung').textContent = 'Das Rätsel steht im Textfeld zum Kopieren.';
  }
}

/** Zelle an der Stelle im Fenster, -1 außerhalb des Spielfelds. */
const zelleBei = (x: number, y: number) => zellen.indexOf(document.elementFromPoint(x, y) as HTMLElement);

/** Letzte Stelle des Zeigers beim Ziehen. */
let zeiger = { x: 0, y: 0 };

/** Zellen auf der Strecke seit der letzten Stelle; bei schnellem Ziehen meldet der Browser nicht jede Zelle. */
function zellenBis({ clientX: x, clientY: y }: PointerEvent): number[] {
  const von = zeiger;
  zeiger = { x, y };
  const schritte = Math.max(1, Math.ceil(Math.hypot(x - von.x, y - von.y) / 5));
  const beruehrt = Array.from({ length: schritte }, (_, n) =>
    zelleBei(von.x + (x - von.x) * (n + 1) / schritte, von.y + (y - von.y) * (n + 1) / schritte));
  return beruehrt.filter((i, n) => i >= 0 && i !== beruehrt[n - 1]);
}

function markierenBeginnen(e: PointerEvent) {
  const i = zelleBei(e.clientX, e.clientY);
  if (i < 0 || e.button !== 0 || !e.isPrimary) return;
  zeiger = { x: e.clientX, y: e.clientY };
  $('feld').setPointerCapture(e.pointerId); // meldet Bewegungen auch außerhalb des Spielfelds
  const eingabe = aktiveEingabe();
  if (eingabe) {
    strich = { vorher: partie, eingabe, entfernen: null };
    streichen(i);
    return;
  }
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
  if (ziehtHinzu === null && !strich || !e.isPrimary) return;
  zellenBis(e).forEach(zieheUeber);
}

function zieheUeber(i: number) {
  if (strich) {
    if (i !== markiert[0]) streichen(i);
    return;
  }
  if (ziehtHinzu === null || markiert.includes(i) === ziehtHinzu) return;
  markieren(i, ziehtHinzu);
  zeichnen();
}

/** Fügt die Zelle als ausgewählte hinzu oder entfernt sie; die letzte markierte Zelle bleibt. */
function markieren(i: number, hinzu: boolean) {
  const andere = markiert.filter(j => j !== i);
  if (hinzu) markiert = [...andere, i];
  else if (andere.length) markiert = andere;
}

/** Die aktive Wahl bei „Ziffer → Zelle“ als Eingabe. */
function aktiveEingabe(): Eingabe | null {
  if (wahl === null) return null;
  return modus === 'kandidatenfarbe' ? { modus, wert: farbKandidat!, farbe: wahl } : { modus, wert: wahl };
}

/** Setzt die aktive Wahl in die Zelle; das ganze Überstreichen ist ein Schritt für „Rückgängig“. */
function streichen(i: number) {
  const s = strich!;
  markiert = [i];
  const ziele = eingabeziele(markiert, s.eingabe);
  s.entfernen ??= wirdEntfernt(partie.spiel, ziele, s.eingabe);
  const neu = eingeben(partie.spiel, ziele, s.eingabe, s.entfernen);
  if (neu !== partie.spiel) uebernehmen(ziehen(s.vorher, neu));
  if (wahl === null) strich = null; // Die Ziffer ist jetzt vollständig.
  zeichnen();
}

function eintragen(eingabe: Eingabe) {
  uebernehmen(ziehen(partie, eingeben(partie.spiel, eingabeziele(markiert, eingabe), eingabe)));
}

/** Ausgeblendete Kandidaten werden nicht eingefärbt. */
const eingabeziele = (auswahl: number[], e: Eingabe) =>
  e.modus === 'kandidatenfarbe' ? auswahl.filter(i => sichtbareKandidaten(i).includes(e.wert)) : auswahl;

/** Feld 1–9 des Ziffernblocks oder der Tastatur: je nach Modus Ziffer, Kandidat oder Farbe. */
function ziffernblock(d: number) {
  if (zifferFertig(d, modus)) return; // gilt auch für die Tastatur (REQ-0028)
  if (reihenfolge === 'ziffer') {
    waehlen(d);
    return;
  }
  blinken(tasten[d - 1]);
  if (modus !== 'kandidatenfarbe') {
    eintragen({ modus, wert: d });
  } else if (farbKandidat === null) {
    farbKandidat = d;
    zeichnen();
  } else {
    eintragen({ modus, wert: farbKandidat, farbe: d });
    farbKandidat = null;
    zeichnen();
  }
}

/** „Ziffer → Zelle“: Die Wahl bleibt aktiv, bis sie erneut gewählt wird. */
function waehlen(d: number) {
  if (modus === 'kandidatenfarbe' && farbKandidat === null) farbKandidat = d;
  else if (wahl === d) wahl = farbKandidat = null;
  else wahl = d;
  zeichnen();
}

/** Umschalt+Ziffer: Kandidat direkt in die markierten Zellen, in jedem Modus und jeder Reihenfolge. */
function kandidatDirekt(d: number) {
  if (zifferFertig(d, 'kandidat')) return;
  blinken(tasten[d - 1]);
  eintragen({ modus: 'kandidat', wert: d });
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
  if (!raetsel || neu === partie) return;
  const vorher = istGespeichert(raetsel) ? geloest(partie.spiel.werte) : null;
  ticken();
  partie = neu;
  if (wahl !== null && zifferFertig(wahl, modus)) wahl = null; // Vollständige Ziffer (REQ-0028)
  sichern(raetsel);
  if (vorher !== geloest(neu.spiel.werte)) zeichneSpiele(); // neu begonnen, gelöst oder wieder offen
  zeichnen();
}

function setzeModus(m: Modus) {
  if (m in MODI[darstellung]) modus = m;
  wahl = farbKandidat = null;
  zeichnen();
}

function setzeReihenfolge(r: Reihenfolge) {
  reihenfolge = r;
  wahl = farbKandidat = null;
  markiert = markiert.slice(-1);
  speichereEinstellungen();
  zeichnen();
}

const speichereEinstellungen = () => schreiben(EINSTELLUNGEN, JSON.stringify({ darstellung, reihenfolge, hervorhebung, zugeklappt }));

function setzeDarstellung(d: Darstellung) {
  darstellung = d;
  if (!(modus in MODI[d])) modus = 'kandidat'; // „Mittig“ gibt es im Raster nicht
  speichereEinstellungen();
  zeichnen();
}

function leseEinstellungen() {
  try {
    const e = JSON.parse(lesen(EINSTELLUNGEN) ?? '{}');
    if (e.darstellung in DARSTELLUNGEN) darstellung = e.darstellung;
    if (e.reihenfolge in REIHENFOLGEN) reihenfolge = e.reihenfolge;
    for (const h of Object.keys(HERVORHEBUNGEN) as Hervorhebung[]) {
      if (typeof e.hervorhebung?.[h] === 'boolean') hervorhebung[h] = e.hervorhebung[h];
    }
    if (Array.isArray(e.zugeklappt)) zugeklappt = e.zugeklappt;
  } catch {
    // Unlesbare Einstellungen: Es bleibt bei den Vorgaben.
  }
}

/** Die Taste wird kurz blau und danach wieder normal (REQ-0022). */
function blinken(t: HTMLButtonElement) {
  t.classList.add('blinkt');
  setTimeout(() => t.classList.remove('blinkt'), 150);
}

function taste(e: KeyboardEvent) {
  if ((e.target as Element).closest('textarea') || pausiert()) return;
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
    if (e.shiftKey) kandidatDirekt(d);
    else ziffernblock(d);
  } else if (e.key === ' ' || e.key === 'Enter') {
    const eingabe = aktiveEingabe();
    if (!eingabe || (e.target as Element).closest('button, input')) return; // Ein per Tab gewählter Knopf wird normal ausgelöst.
    eintragen(eingabe);
  } else if (e.key === 'Delete' || e.key === 'Backspace' || e.key === '0') {
    loeschen();
  } else if (e.key === 'Escape') {
    wahl = farbKandidat = null;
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

/** Inhalt der Zelle; hervor ist die Ziffer, die auch in den Kandidaten hervorgehoben wird (0 = keine). */
function zellinhalt(i: number, hervor: number): string {
  const { werte, kandidaten, mittig, kandidatenfarben } = partie.spiel;
  if (werte[i]) return String(werte[i]);
  const ziffer = (d: number, lage = '') => {
    const f = kandidatenfarben[kandidatSchluessel(i, d)];
    const klassen = `${f ? 'farbig ' : ''}${d === hervor ? 'hervor' : ''}`.trim();
    return `<span${klassen && ` class="${klassen}"`} style="${lage}${f ? `--farbe:var(--kraeftig-${f})` : ''}">${d}</span>`;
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
  if (reihenfolge === 'ziffer') {
    const was = modus === 'farbe' ? 'Farbe' : modus === 'ziffer' ? 'Ziffer' : 'Kandidat';
    if (modus === 'kandidatenfarbe' && wahl === null) {
      return farbKandidat === null ? 'Kandidat und Farbe wählen, dann Zellen antippen.' : `Farbe für Kandidat ${farbKandidat} wählen.`;
    }
    if (wahl === null) return `${was} wählen, dann Zellen antippen oder überstreichen.`;
    const aktiv = modus === 'farbe' ? FARBNAMEN[wahl - 1]
      : modus === 'kandidatenfarbe' ? `Kandidat ${farbKandidat} in ${FARBNAMEN[wahl - 1]}` : `${was} ${wahl}`;
    return `${aktiv} ist aktiv: Zellen antippen oder überstreichen.`;
  }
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
    t.classList.toggle('palette', palette !== null);
    if (reihenfolge === 'ziffer') t.setAttribute('aria-pressed', String(wahl === n + 1));
    else t.removeAttribute('aria-pressed');
    if (palette) t.setAttribute('aria-label', `Farbe ${FARBNAMEN[n]}`);
    else t.removeAttribute('aria-label');
  });
}

function zeichnen() {
  const { werte, vorgaben, farben } = partie.spiel;
  const fehler = konflikte(werte);
  // Ziffer, die hervorgehoben wird (gleiche Ziffern, gesperrte Bereiche): die aktive Wahl, sonst die der ausgewählten Zelle.
  const aktiv = aktiveEingabe();
  const gewaehlt = aktiv && aktiv.modus !== 'farbe' ? aktiv.wert : werte[markiert.at(-1)!];
  const nachbarn = new Set(hervorhebung.haus ? NACHBARN[markiert.at(-1)!] : []);
  const inKandidaten = hervorhebung.gleiche && hervorhebung.kandidaten ? gewaehlt : 0;
  for (let i = 0; i < ZELLEN; i++) {
    const z = zellen[i];
    z.innerHTML = zellinhalt(i, inKandidaten);
    z.classList.toggle('haus', nachbarn.has(i));
    z.classList.toggle('gleich', hervorhebung.gleiche && gewaehlt !== 0 && werte[i] === gewaehlt);
    z.style.setProperty('--zellfarbe', zellfarbe(farben[i]));
    z.classList.toggle('grau', GRAUE_BLOECKE.has(block(i)));
    z.classList.toggle('vorgabe', vorgaben[i] !== 0);
    z.classList.toggle('spieler', vorgaben[i] === 0 && werte[i] !== 0);
    z.classList.toggle('konflikt', fehler.has(i));
    z.classList.toggle('auswahl', markiert.includes(i));
    z.classList.toggle('gesperrt', hervorhebung.gesperrt && gewaehlt !== 0 && gesperrt(werte, i, gewaehlt));
  }
  zeichneZiffernblock();
  ($('rueckgaengig') as HTMLButtonElement).disabled = partie.verlauf.length === 0;
  $('mehrfach').setAttribute('aria-pressed', String(mehrfach));
  $('hinweis').textContent = hinweis();
  for (const b of bereiche()) {
    const offen = !zugeklappt.includes(b.id);
    b.classList.toggle('zu', !offen);
    b.querySelector('.klappe')!.setAttribute('aria-expanded', String(offen));
  }
  for (const h of Object.keys(HERVORHEBUNGEN) as Hervorhebung[]) ($(`hervorhebung-${h}`) as HTMLInputElement).checked = hervorhebung[h];
  ($('hervorhebung-kandidaten') as HTMLInputElement).disabled = !hervorhebung.gleiche;
  for (const id of ['reihenfolge', 'reihenfolge-handy']) umschalter(id, REIHENFOLGEN, reihenfolge, setzeReihenfolge);
  umschalter('modus', MODI[darstellung], modus, setzeModus);
  umschalter('darstellung', DARSTELLUNGEN, darstellung, setzeDarstellung);
  $('meldung').textContent = [!raetsel && 'Es wurden keine Rätsel gefunden. Unter „Import / Export“ kannst du eines importieren.', geloest(werte) && 'Gelöst!',
    speicherFehler && 'Der Spielstand kann in diesem Browser nicht gespeichert werden.']
    .filter(Boolean).join(' ');
}

/** Monatsdatei des aktuellen Monats, sonst die letzte vorhandene des vergangenen Jahres. */
async function ladeMonat(): Promise<Monatsdatei> {
  const heute = new Date();
  for (let n = 0; n < 12; n++) {
    const name = isoTag(new Date(heute.getFullYear(), heute.getMonth() - n, 1)).slice(0, 7);
    try {
      const antwort = await fetch(`${import.meta.env.BASE_URL}raetsel/${name}.json`);
      if (antwort.ok) return await antwort.json();
    } catch {
      // Kein Netz oder keine JSON-Datei: den Monat davor versuchen.
    }
  }
  return {};
}

/** Das zuletzt gespielte offene Spiel, sonst das neueste noch nicht gelöste Tagesrätsel bis heute. */
function erstesRaetsel(): Raetsel | undefined {
  const spiele = alleSpiele();
  const tagesraetsel = Object.keys(monat).filter(tag => tag <= isoTag(new Date())).sort().reverse()
    .flatMap(tag => GRADE.map(grad => raetselAus(monat, tag, grad))).filter(r => r !== null);
  return spiele.find(g => g.status === 'begonnen')?.raetsel
    ?? tagesraetsel.find(r => gespeichert(r, spiele)?.status !== 'geloest')
    ?? spiele[0]?.raetsel;
}

async function starten() {
  monat = await ladeMonat();
  const erstes = erstesRaetsel();
  leseEinstellungen();
  if (erstes) setzeSpiel(erstes);
  aufbauen();
  zeichnen();
}

starten();
