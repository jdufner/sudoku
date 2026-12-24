import { version } from '../../package.json';
import { loese } from '../core/backtracking';
import { format, ZELLEN, type Spielfeld } from '../core/spielfeld';
import {
  eingeben, ermitteln, leeren, neuesSpiel, rueckgaengig, wirdEntfernt, ziehen, zuruecksetzen,
  type Eingabe, type Modus, type Partie, type Reset,
} from '../core/spiel';
import { formatDauer, formatZeit, geloest, kennung, speichern, type Gespeichert } from '../core/spielstand';
import type { Bewertung } from '../core/grad';
import { anwenden, hoehereStufe, mitHilfe, type Stufe } from '../core/hilfe';
import { importiere, raetselAus, tage, type Monatsdatei, type Raetsel } from '../core/raetsel';
import { STRATEGIENAMEN } from '../core/strategien';
import { aufteilung, hoechstensAufHandy } from './aufteilung';
import { $, el, knopf } from './dom';
import type { Erklaerung } from './erklaerung';
import {
  aktiveEingabe, ausgewaehlt, bewegen, druecken, eingabeziele, FARBNAMEN, fuerDarstellung, hervorgehobeneZiffer, hinweis, markieren,
  mitModus, modiFuer, modusZurTaste, nachZug, neueEingabe, verworfen, zifferGesperrt, type Eingabezustand,
} from './eingabe';
import {
  DARSTELLUNGEN, GROESSE, HERVORHEBUNGEN, leseEinstellungen, REIHENFOLGEN, speichereEinstellungen,
  type Aufbau, type Darstellung, type Einstellungen, type Hervorhebung, type Reihenfolge,
} from './einstellungen';
import { baueFeld, zeichneFeld } from './feld';
import { bewerteImHintergrund } from './grad';
import { beginnen, hilfeansicht, hilfetext, knopftext, type Hilfezustand } from './hilfe';
import { alleSpiele, lesen, lesenSpiel, schreiben, speicherFehler, spielSchluessel, wandleAlteSpieleUm } from './speicher';
import { bezeichnung, isoTag, zeichneListen, type Liste } from './spiele';
import { modussymbole } from './symbole';
import { Timer } from './timer';

const RESETS: Record<Reset, string> = {
  kandidaten: 'Alle Kandidaten löschen',
  'kandidaten-und-ziffern': 'Kandidaten und gesetzte Ziffern löschen',
  farben: 'Alle Farben löschen',
};
/** Reiter des Handy-Aufbaus; auf dem Desktop ohne Wirkung. */
const REITER = { eingabe: ['✎', 'Eingabe'], hilfe: ['💡', 'Hilfe'], ansicht: ['◐', 'Ansicht'], spiele: ['☰', 'Spiele'] };
/** Darunter gilt der Handy-Aufbau, solange der Spieler keinen gewählt hat (OPL-0084). */
const SCHMAL = matchMedia('(max-width: 767px)');

/** null, solange es kein Rätsel gibt: Das Spielfeld ist dann leer und nimmt keine Eingaben an. */
let raetsel: Raetsel | null = null;
let partie: Partie = { spiel: neuesSpiel(Array(ZELLEN).fill(0)), verlauf: [] };
const timer = new Timer();
let monat: Monatsdatei = {};
/** Offene Detailansicht unter „Spiele“. */
let detail: Liste | null = null;
let zustand: Eingabezustand = neueEingabe();
/** Angezeigte Lösungshilfe; jeder Zug schließt sie. */
let hilfe: Hilfezustand | null = null;
/** Höchste Stufe der Lösungshilfe in diesem Spiel; „Rückgängig“ ändert sie nicht. */
let hilfestufe: Stufe | null = null;
/** Zelle, deren Zeile, Spalte und Block hervorgehoben bleiben, wenn nur Zellen mit Ziffer sie verschieben (OPL-0089). */
let anker: number | null = null;
/** Lösung des Rätsels, erst berechnet, wenn sie gebraucht wird (OPL-0086). */
let loesung: { von: Raetsel; werte: Spielfeld | null } | null = null;
/** Bricht die laufende Ermittlung von Grad und Strategien ab. */
let gradAbbrechen = () => {};
let einstellungen: Einstellungen = leseEinstellungen();
/** Angezeigte Größe von Spielfeld und Eingabe. */
let groesse = 1;
/** Solange gezogen wird: ob die berührten Zellen hinzukommen oder entfallen. */
let ziehtHinzu: boolean | null = null;
/** Bei „Ziffer → Zelle“ das laufende Überstreichen; die erste mögliche Zelle entscheidet über Setzen oder Entfernen. */
let strich: { vorher: Partie; eingabe: Eingabe; entfernen: boolean | null } | null = null;

/** Die 81 Zellen des Spielfelds. */
let zellen: HTMLElement[] = [];
const tasten: HTMLButtonElement[] = [];

function aufbauen() {
  $('version').textContent = `Version ${version}`;
  document.querySelector('.koord.spalten')!.innerHTML = [...'ABCDEFGHI'].map(c => `<span>${c}</span>`).join('');
  document.querySelector('.koord.zeilen')!.innerHTML = [...'123456789'].map(c => `<span>${c}</span>`).join('');

  const feld = $('feld');
  zellen = baueFeld(feld);
  feld.addEventListener('pointerdown', markierenBeginnen);
  feld.addEventListener('pointermove', markierenZiehen);
  for (const ende of ['pointerup', 'pointercancel']) document.addEventListener(ende, () => { ziehtHinzu = null; strich = null; });

  for (let d = 1; d <= 9; d++) tasten.push(knopf('', () => ziffernblock(d), String(d)));
  $('ziffernblock').append(...tasten);
  $('rueckgaengig').addEventListener('click', zurueck);
  $('loeschen').addEventListener('click', loeschen);
  $('mehrfach').addEventListener('click', () => setzeZustand({ ...zustand, mehrfach: !zustand.mehrfach }));
  $('ermitteln').addEventListener('click', kandidatenErmitteln);
  $('naechster-schritt').addEventListener('click', hilfeWeiter);
  $('hilfe-schliessen').addEventListener('click', hilfeSchliessen);
  $('nochmal').addEventListener('click', nochmalSpielen);
  $('erklaerung-zurueck').addEventListener('click', erklaerungSchliessen);
  // Verweise zwischen Erklärungsseiten ersetzen die Seite, damit „Zurück“ direkt ins Spiel führt.
  $('erklaerung-inhalt').addEventListener('click', e => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#strategie-"]');
    if (!a) return;
    e.preventDefault();
    location.replace(a.getAttribute('href')!);
  });
  window.addEventListener('hashchange', () => zeigeErklaerung(true));
  $('resets').append(...(Object.keys(RESETS) as Reset[]).map(was =>
    knopf('', () => uebernehmen(ziehen(partie, zuruecksetzen(partie.spiel, was))), RESETS[was])));
  for (const h of Object.keys(HERVORHEBUNGEN) as Hervorhebung[]) $('hervorhebungen').append(schalter(h));
  const pruefen = document.createElement('input');
  pruefen.type = 'checkbox';
  pruefen.id = 'pruefen';
  pruefen.addEventListener('change', () => aendereEinstellungen({ pruefen: pruefen.checked }));
  $('hervorhebungen').append(el('label', '', pruefen, 'Falsche Ziffern sofort zeigen (zählt als Hilfe)'));
  for (const b of bereiche()) b.prepend(bereichstitel(b));
  for (const [name, [symbol, text]] of Object.entries(REITER)) {
    const r = knopf('', () => oeffneReiter(name), el('b', '', symbol), text);
    r.dataset.reiter = name;
    r.firstElementChild!.setAttribute('aria-hidden', 'true');
    $('reiter').append(r);
  }
  zeichneAufbau();
  oeffneReiter('eingabe');
  $('importieren').addEventListener('click', importieren);
  kurzschrift().addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return;
    e.preventDefault();
    importieren();
  });
  $('exportieren').addEventListener('click', exportieren);
  $('aufbau').addEventListener('click', wechsleAufbau);
  $('kleiner').addEventListener('click', () => aendereGroesse(-GROESSE.schritt));
  $('groesser').addEventListener('click', () => aendereGroesse(GROESSE.schritt));
  window.addEventListener('resize', zeichneAufbau);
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

/** Der Titel klappt den Bereich auf und zu; in der Detailansicht auf dem Handy steht dort der Weg zurück. */
function bereichstitel(b: HTMLElement): HTMLElement {
  const klappe = knopf('klappe', () => {
    const { aufgeklappt } = einstellungen;
    aendereEinstellungen({ aufgeklappt: aufgeklappt.includes(b.id) ? aufgeklappt.filter(id => id !== b.id) : [...aufgeklappt, b.id] });
  }, b.dataset.titel!);
  return el('h2', '', el('span', 'zurueck'), klappe);
}

const passenderAufbau = (): Aufbau => (SCHMAL.matches ? 'handy' : 'desktop');
const aufHandy = () => (einstellungen.aufbau ?? passenderAufbau()) === 'handy';

function zeichneAufbau() {
  const seite = document.documentElement;
  const [breite, hoehe] = [seite.clientWidth, seite.clientHeight];
  const { eingabe, hoechstens: aufDesktop } = aufteilung(breite, hoehe, einstellungen.groesse);
  const hoechstens = aufHandy() ? hoechstensAufHandy(breite, hoehe) : aufDesktop;
  seite.dataset.aufbau = aufHandy() ? 'handy' : 'desktop'; // für style.css, ebenso die Aufteilung und Größe
  seite.dataset.eingabe = eingabe;
  groesse = Math.min(einstellungen.groesse, hoechstens);
  seite.style.setProperty('--zoom', String(groesse));
  $('groesse').textContent = `${Math.round(groesse * 100)} %`;
  ($('kleiner') as HTMLButtonElement).disabled = groesse <= GROESSE.min;
  ($('groesser') as HTMLButtonElement).disabled = einstellungen.groesse >= Math.min(GROESSE.max, hoechstens);
  $('aufbau').textContent = aufHandy() ? 'Zum Desktop-Aufbau' : 'Zum Handy-Aufbau';
  zeichneZeit();
}

/** Ändert die Größe ausgehend von der angezeigten, die das Fenster begrenzen kann. */
function aendereGroesse(um: number) {
  const neu = Math.round((groesse + um) * 10) / 10;
  aendereEinstellungen({ groesse: Math.min(GROESSE.max, Math.max(GROESSE.min, neu)) });
  zeichneAufbau();
}

/** Passt der neue Aufbau zur Breite, gilt wieder die automatische Wahl. */
function wechsleAufbau() {
  const neu = aufHandy() ? 'desktop' : 'handy';
  aendereEinstellungen({ aufbau: neu === passenderAufbau() ? null : neu });
  zeichneAufbau();
  oeffneReiter('eingabe');
  scrollTo(0, 0);
}

function schalter(h: Hervorhebung): HTMLElement {
  const kasten = document.createElement('input');
  kasten.type = 'checkbox';
  kasten.id = `hervorhebung-${h}`;
  kasten.addEventListener('change', () =>
    aendereEinstellungen({ hervorhebung: { ...einstellungen.hervorhebung, [h]: kasten.checked } }));
  return el('label', '', kasten, HERVORHEBUNGEN[h]);
}

function oeffneReiter(name: string) {
  document.body.dataset.reiter = name;
  for (const r of $('reiter').children) r.setAttribute('aria-pressed', String((r as HTMLElement).dataset.reiter === name));
  detail = null;
  if (name === 'spiele') sichereZeit();
  zeichneSpiele();
  ticken();
}

/**
 * Auf dem Handy ist bei „Ansicht“ und „Spiele“ das Spielfeld ausgeblendet und der Timer steht (OPL-0014); ebenso, solange eine
 * Erklärungsseite offen ist (REQ-0030).
 */
const pausiert = () => !$('erklaerung').hidden || (aufHandy() && ['ansicht', 'spiele'].includes(document.body.dataset.reiter!));

/** Nummer der Strategie, deren Erklärungsseite die Adresse nennt (#strategie-N), sonst 0. */
const erklaerungsnummer = () => Number(/^#strategie-(\d+)$/.exec(location.hash)?.[1] ?? 0);
/** Ob die Erklärungsseite aus dem Spiel geöffnet wurde; dann führt „Zurück“ im Verlauf zurück. */
let ausDemSpiel = false;
let erklaerungen: Map<number, Erklaerung> | null = null;

/**
 * Zeigt die Erklärungsseite zur Adresse oder schließt sie; der Inhalt wird erst beim ersten Öffnen geladen. imSpiel: Die Adresse
 * hat sich in der laufenden App geändert, nicht beim Laden.
 */
async function zeigeErklaerung(imSpiel: boolean) {
  const seite = $('erklaerung');
  const nummer = erklaerungsnummer();
  if (seite.hidden) ausDemSpiel = imSpiel && nummer > 0;
  const modul = nummer ? await import('./erklaerung') : null;
  const erklaerung = modul && (erklaerungen ??= modul.erklaerungen()).get(nummer);
  if (modul && erklaerung) {
    $('erklaerung-inhalt').replaceChildren(...modul.erklaerungsseite(erklaerung));
    seite.hidden = false;
    seite.scrollTop = 0;
    $('erklaerung-zurueck').focus();
  } else {
    seite.hidden = true;
  }
  ticken();
}

function erklaerungSchliessen() {
  if (ausDemSpiel) history.back();
  else {
    history.replaceState(null, '', location.pathname + location.search);
    zeigeErklaerung(false);
  }
}

/** Die Zeit läuft, außer das Spiel ist gelöst, pausiert oder nicht zu sehen. */
function ticken() {
  timer.ticken(performance.now(), raetsel !== null && !geloest(partie.spiel.werte), !pausiert() && !document.hidden);
  zeichneZeit();
}

function zeichneZeit() {
  $('zeit').textContent = `${pausiert() ? '⏸ ' : ''}${formatZeit(timer.sekunden)}`;
}

/** Der lesbare Stand zu genau diesem Rätsel; ein Tagesrätsel kann unter gleicher Kennung ersetzt worden sein. */
function gespeichert(r: Raetsel): Gespeichert | null {
  const g = lesenSpiel(kennung(r));
  return g && format(g.raetsel.vorgaben) === format(r.vorgaben) ? g : null;
}

const sichern = (r: Raetsel, datum = new Date()) =>
  schreiben(spielSchluessel(kennung(r)), speichern(r, partie.spiel, timer.sekunden, hilfestufe, datum, gespeichert(r)));

/** Speichert ohne Zug des Spielers. Einen unlesbaren Stand oder den eines ersetzten Tagesrätsels ersetzt erst der erste Zug (REQ-0006). */
function sichereOhneZug(r: Raetsel) {
  if (lesen(spielSchluessel(kennung(r))) === null || gespeichert(r)) sichern(r);
}

/** Hält die Zeit eines begonnenen Spiels fest; unberührte und gelöste Spiele bleiben, wie sie sind. */
function sichereZeit() {
  if (raetsel && gespeichert(raetsel) && !geloest(partie.spiel.werte)) sichern(raetsel);
}

function setzeSpiel(r: Raetsel) {
  const g = gespeichert(r);
  raetsel = g?.raetsel ?? r; // Der Stand kennt bei importierten Rätseln den Grad.
  hilfe = null;
  partie = { spiel: g?.spiel ?? neuesSpiel(r.vorgaben), verlauf: [] };
  timer.sekunden = g?.zeit ?? 0;
  hilfestufe = g?.hilfestufe ?? null;
  anker = null;
  zustand = { ...neueEingabe(), modus: zustand.modus, mehrfach: zustand.mehrfach };
  $('raetsel').textContent = bezeichnung(raetsel);
  ermittleStrategien(raetsel);
}

/**
 * Ermittelt im Hintergrund die nötigen Strategien und bei importierten Rätseln den Grad. Reicht es für ihn nicht, versucht es das
 * nächste Öffnen erneut, dann womöglich mit mehr Strategien.
 */
function ermittleStrategien(r: Raetsel) {
  gradAbbrechen();
  const ohneGrad = r.herkunft === 'import' && !r.grad ? r : null;
  if (ohneGrad) $('raetsel').textContent = 'Import · Grad wird ermittelt …';
  $('strategienliste').replaceChildren(el('p', 'hinweis', 'Wird ermittelt …'));
  gradAbbrechen = bewerteImHintergrund(r.vorgaben, bewertung => {
    $('strategienliste').replaceChildren(...strategienliste(bewertung));
    if (!ohneGrad) return;
    if (bewertung?.grad) {
      raetsel = { ...ohneGrad, grad: bewertung.grad };
      const g = gespeichert(r);
      if (g) sichern(raetsel, new Date(g.datum)); // Es wurde nicht gespielt, das Datum bleibt.
      zeichneSpiele();
    }
    $('raetsel').textContent = bezeichnung(raetsel!);
  });
}

/** Je Strategie eine Zeile mit Verweis auf ihre Erklärungsseite und der Anzahl ihrer Schritte (OPL-0071). */
function strategienliste(bewertung: Bewertung | null): HTMLElement[] {
  if (!bewertung) return [el('p', 'hinweis', 'Die Strategien ließen sich nicht ermitteln.')];
  const zeilen = bewertung.anwendungen.map(([nummer, anzahl]) => {
    const link = el('a', 'erklaerungslink', STRATEGIENAMEN[nummer]) as HTMLAnchorElement;
    link.href = `#strategie-${nummer}`;
    return el('li', 'zeile', link, el('span', '', String(anzahl)));
  });
  return [
    ...(zeilen.length ? [el('ul', 'eintraege', ...zeilen)] : []),
    ...(bewertung.grad ? [] : [el('p', 'hinweis', `${zeilen.length ? 'Weiter' : 'Hier'} führen die vorhandenen Strategien nicht.`)]),
  ];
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
  zeichneListen({ datei: monat, ...alleSpiele(), detail, zeigeDetail: l => { detail = l; zeichneSpiele(); }, oeffne: oeffneSpiel });
  document.body.classList.toggle('mit-detail', detail !== null);
}

const kurzschrift = () => $('kurzschrift') as HTMLTextAreaElement;

function importieren() {
  const ergebnis = importiere(kurzschrift().value);
  $('importmeldung').textContent = 'fehler' in ergebnis ? ergebnis.fehler : '';
  if ('fehler' in ergebnis) return;
  kurzschrift().value = '';
  kurzschrift().blur(); // Tasten gelten wieder für das Spielfeld.
  oeffneSpiel(ergebnis);
  // Anders als ein Tagesrätsel ist ein importiertes sonst nirgends vorhanden, deshalb gleich speichern (REQ-0006).
  if (gespeichert(ergebnis)) return;
  sichereOhneZug(ergebnis);
  zeichneSpiele();
  zeichnen();
}

/** Zeigt das Rätsel ohne die Eingaben des Spielers in Kurzschreibweise und kopiert es in die Zwischenablage. */
async function exportieren() {
  if (!raetsel) return;
  kurzschrift().value = format(raetsel.vorgaben);
  let kopiert = true;
  try {
    await navigator.clipboard.writeText(kurzschrift().value);
  } catch {
    // Ohne HTTPS, etwa im WLAN über „npm run dev -- --host“, gibt es nur den veralteten Weg über die Auswahl.
    kurzschrift().select();
    kopiert = document.execCommand('copy');
    if (kopiert) kurzschrift().blur(); // Tasten gelten wieder für das Spielfeld.
  }
  $('importmeldung').textContent = kopiert ? 'Das Rätsel ist in die Zwischenablage kopiert.' : 'Das Rätsel steht im Textfeld zum Kopieren.';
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
  const eingabe = aktiveEingabe(zustand);
  if (eingabe) {
    strich = { vorher: partie, eingabe, entfernen: null };
    streichen(i);
    return;
  }
  const einzeln = !zustand.mehrfach && !e.ctrlKey && !e.metaKey;
  ziehtHinzu = einzeln || !zustand.markiert.includes(i);
  waehle(einzeln ? { ...zustand, markiert: [i] } : markieren(zustand, i, ziehtHinzu));
}

function markierenZiehen(e: PointerEvent) {
  if (ziehtHinzu === null && !strich || !e.isPrimary) return;
  zellenBis(e).forEach(zieheUeber);
}

function zieheUeber(i: number) {
  if (strich) {
    if (i !== ausgewaehlt(zustand)) streichen(i);
    return;
  }
  if (ziehtHinzu === null || zustand.markiert.includes(i) === ziehtHinzu) return;
  waehle(markieren(zustand, i, ziehtHinzu));
}

/** Setzt die aktive Wahl in die Zelle; das ganze Überstreichen ist ein Schritt für „Rückgängig“. */
function streichen(i: number) {
  const s = strich!;
  zustand = { ...zustand, markiert: [i] };
  const ziele = zieleFuer(s.eingabe);
  s.entfernen ??= wirdEntfernt(partie.spiel, ziele, s.eingabe);
  const neu = eingeben(partie.spiel, ziele, s.eingabe, s.entfernen);
  if (neu !== partie.spiel) uebernehmen(ziehen(s.vorher, neu));
  if (zustand.wahl === null) strich = null; // Die Ziffer ist jetzt vollständig.
  zeichnen();
}

/** Markierte Zellen, für die die Eingabe gilt. */
const zieleFuer = (eingabe: Eingabe) => eingabeziele(partie.spiel, zustand.markiert, eingabe, einstellungen.darstellung);

const eintragen = (eingabe: Eingabe) => uebernehmen(ziehen(partie, eingeben(partie.spiel, zieleFuer(eingabe), eingabe)));

/** Feld 1–9 des Ziffernblocks oder der Tastatur: je nach Modus Ziffer, Kandidat oder Farbe. */
function ziffernblock(d: number) {
  if (zifferGesperrt(partie.spiel.werte, d, zustand.modus)) return; // gilt auch für die Tastatur (REQ-0028)
  const { zustand: neu, eingabe } = druecken(zustand, d, einstellungen.reihenfolge);
  if (einstellungen.reihenfolge === 'zelle') blinken(tasten[d - 1]);
  if (eingabe) eintragen(eingabe);
  setzeZustand(neu);
}

/** Umschalt+Ziffer: Kandidat direkt in die markierten Zellen, in jedem Modus und jeder Reihenfolge. */
function kandidatDirekt(d: number) {
  if (zifferGesperrt(partie.spiel.werte, d, 'kandidat')) return;
  blinken(tasten[d - 1]);
  eintragen({ modus: 'kandidat', wert: d });
}

const loeschen = () => uebernehmen(ziehen(partie, leeren(partie.spiel, zustand.markiert)));
const kandidatenErmitteln = () => uebernehmen(ziehen(partie, ermitteln(partie.spiel)));
const zurueck = () => uebernehmen(rueckgaengig(partie));

/** Beginnt die Lösungshilfe, zeigt ihre nächste Stufe oder führt nach der letzten den Schritt aus. */
function hilfeWeiter() {
  if (!raetsel || geloest(partie.spiel.werte)) return;
  if (hilfe?.hilfe.art !== 'schritt' || hilfe.stufe === 'fertig') {
    hilfe = beginnen(partie.spiel);
  } else if (hilfe.stufe === 'muster') {
    const ausgefuehrt = hilfe.hilfe;
    merkeHilfe('fertig');
    uebernehmen(ziehen(partie, anwenden(ausgefuehrt.spiel, ausgefuehrt.schritt)));
    hilfe = { hilfe: ausgefuehrt, stufe: 'fertig' };
  } else {
    hilfe = { ...hilfe, stufe: hilfe.stufe === 'name' ? 'ort' : 'muster' };
  }
  if (hilfe.hilfe.art === 'schritt') merkeHilfe(hilfe.stufe);
  zeichnen();
}

/** Hält fest, wie weit die Hilfe ging, und speichert es gleich, damit Neuladen es nicht vergisst. */
function merkeHilfe(stufe: Stufe) {
  const hoechste = hoehereStufe(hilfestufe, stufe);
  if (hoechste === hilfestufe) return;
  hilfestufe = hoechste;
  sichereOhneZug(raetsel!);
  zeichneSpiele();
}

function hilfeSchliessen() {
  hilfe = null;
  zeichnen();
}

/** Taste H: wie der Knopf, vorher wird der Bereich „Hilfe“ sichtbar. */
function hilfePerTaste() {
  if (document.body.dataset.reiter !== 'hilfe' && aufHandy()) oeffneReiter('hilfe');
  const { aufgeklappt } = einstellungen;
  if (!aufgeklappt.includes('hilfe')) aendereEinstellungen({ aufgeklappt: [...aufgeklappt, 'hilfe'] });
  hilfeWeiter();
}

function uebernehmen(neu: Partie) {
  if (!raetsel || neu === partie || geloest(partie.spiel.werte)) return; // Ein gelöstes Spiel ist gesperrt (OPL-0082).
  const vorher = gespeichert(raetsel) ? geloest(partie.spiel.werte) : null;
  ticken();
  partie = neu;
  hilfe = null;
  zustand = nachZug(zustand, neu.spiel.werte);
  sichern(raetsel);
  if (vorher !== geloest(neu.spiel.werte)) zeichneSpiele(); // neu begonnen oder gelöst
  zeichnen();
}

/** Beginnt das gelöste Rätsel von vorn; die bisherigen Lösungen bleiben gespeichert (OPL-0082, OPL-0093). */
function nochmalSpielen() {
  if (!raetsel || !confirm('Das Rätsel von vorn beginnen? Die bisherigen Lösungen bleiben in den Listen stehen.')) return;
  ticken(); // Die Zeit seit der Lösung zählt nicht.
  partie = { spiel: neuesSpiel(raetsel.vorgaben), verlauf: [] };
  timer.sekunden = 0;
  hilfe = null;
  hilfestufe = null;
  sichern(raetsel);
  zeichneSpiele();
  ticken();
  zeichnen();
}

function setzeZustand(neu: Eingabezustand) {
  zustand = neu;
  zeichnen();
}

/** Der Spieler wählt Zellen aus; eine mit Ziffer wird zum Anker der Hervorhebung (OPL-0089). */
function waehle(neu: Eingabezustand) {
  if (partie.spiel.werte[ausgewaehlt(neu)]) anker = ausgewaehlt(neu);
  setzeZustand(neu);
}

/** Selbst gesetzte Ziffern, die von der Lösung abweichen; leer, solange die Prüfung aus ist (OPL-0086). */
function irrtuemer(): Set<number> {
  if (!raetsel || !einstellungen.pruefen) return new Set();
  if (loesung?.von !== raetsel) loesung = { von: raetsel, werte: loese(raetsel.vorgaben) };
  const { vorgaben, werte } = partie.spiel;
  return new Set(werte.flatMap((d, i) => (d && !vorgaben[i] && d !== loesung!.werte?.[i] ? [i] : [])));
}

function aendereEinstellungen(neu: Partial<Einstellungen>) {
  einstellungen = { ...einstellungen, ...neu };
  speichereEinstellungen(einstellungen);
  zeichnen();
}

const setzeModus = (m: Modus) => setzeZustand(mitModus(zustand, m, einstellungen.darstellung));

function setzeReihenfolge(reihenfolge: Reihenfolge) {
  zustand = verworfen(zustand);
  aendereEinstellungen({ reihenfolge });
}

function setzeDarstellung(darstellung: Darstellung) {
  zustand = fuerDarstellung(zustand, darstellung);
  aendereEinstellungen({ darstellung });
}

/** Die Taste wird kurz blau und danach wieder normal (REQ-0022). */
function blinken(t: HTMLButtonElement) {
  t.classList.add('blinkt');
  setTimeout(() => t.classList.remove('blinkt'), 150);
}

function taste(e: KeyboardEvent) {
  if (e.key === 'Escape' && !$('erklaerung').hidden) return erklaerungSchliessen();
  if ((e.target as Element).closest('textarea') || pausiert()) return;
  const key = e.key.toLowerCase();
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && key === 'z') {
    zurueck();
    e.preventDefault();
    return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const schritte: Record<string, [spalten: number, zeilen: number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  const neuerModus = modusZurTaste(key);
  // Umschalt ändert e.key, deshalb die Zifferntasten über e.code; der Nummernblock über e.key.
  const d = Number(/^Digit([1-9])$/.exec(e.code)?.[1] ?? /^[1-9]$/.exec(e.key)?.[0] ?? 0);
  if (e.key in schritte) {
    waehle(bewegen(zustand, ...schritte[e.key], e.shiftKey));
  } else if (d) {
    if (e.shiftKey) kandidatDirekt(d);
    else ziffernblock(d);
  } else if (e.key === ' ' || e.key === 'Enter') {
    const eingabe = aktiveEingabe(zustand);
    if (!eingabe || (e.target as Element).closest('button, input, a')) return; // Ein per Tab gewählter Knopf wird normal ausgelöst.
    eintragen(eingabe);
  } else if (e.key === 'Delete' || e.key === 'Backspace' || e.key === '0') {
    loeschen();
  } else if (e.key === 'Escape') {
    hilfe = null;
    setzeZustand(verworfen(zustand));
  } else if (key === 'h') {
    hilfePerTaste();
  } else if (key === 'a') {
    kandidatenErmitteln();
  } else if (neuerModus) {
    setzeModus(neuerModus);
  } else if (key === 'd') {
    setzeDarstellung(einstellungen.darstellung === 'raster' ? 'gruppen' : 'raster');
  } else {
    return;
  }
  e.preventDefault();
}

/** Umschalter mit einem Knopf je Möglichkeit; der gewählte ist hervorgehoben. Auf dem Handy ersetzen Symbole die Worte. */
function umschalter<T extends string>(id: string, moeglich: Partial<Record<T, string>>, gewaehlt: T, waehlen: (w: T) => void, symbole?: Record<T, string>) {
  const element = $(id);
  const namen = Object.keys(moeglich) as T[];
  if (element.dataset.namen !== namen.join()) {
    element.dataset.namen = namen.join();
    element.replaceChildren(...namen.map(n => {
      const b = knopf('', () => waehlen(n), el('span', symbole ? 'wort' : '', moeglich[n]!));
      if (symbole) b.insertAdjacentHTML('afterbegin', symbole[n]);
      return b;
    }));
  }
  namen.forEach((n, k) => element.children[k].setAttribute('aria-pressed', String(n === gewaehlt)));
}

function zeichneZiffernblock() {
  const { modus, farbKandidat, wahl } = zustand;
  const palette = modus === 'farbe' ? 'hell' : farbKandidat !== null ? 'kraeftig' : null;
  const zaehlen = modus !== 'farbe' && modus !== 'kandidatenfarbe';
  tasten.forEach((t, n) => {
    // Wie oft die Ziffer schon dasteht, auch falsch oder im Konflikt (OPL-0088).
    const anzahl = el('small', 'anzahl', `${partie.spiel.werte.filter(d => d === n + 1).length}/9`);
    anzahl.setAttribute('aria-hidden', 'true');
    t.replaceChildren(String(n + 1), ...(zaehlen ? [anzahl] : []));
    t.disabled = zifferGesperrt(partie.spiel.werte, n + 1, modus);
    t.style.setProperty('--taste', palette && `var(--${palette}-${n + 1})`);
    t.classList.toggle('palette', palette !== null);
    if (einstellungen.reihenfolge === 'ziffer') t.setAttribute('aria-pressed', String(wahl === n + 1));
    else t.removeAttribute('aria-pressed');
    if (palette) t.setAttribute('aria-label', `Farbe ${FARBNAMEN[n]}`);
    else t.removeAttribute('aria-label');
  });
}

function zeichnen() {
  const { spiel } = partie;
  const { darstellung, reihenfolge, hervorhebung, aufgeklappt } = einstellungen;
  const hauszelle = hervorhebung.haus && hervorhebung.festhalten ? anker : ausgewaehlt(zustand);
  const irrtum = irrtuemer();
  if (irrtum.size) merkeHilfe('muster'); // Eine angezeigte falsche Ziffer zählt als Hilfe (OPL-0086).
  zeichneFeld(zellen, { spiel, markiert: zustand.markiert, hauszelle, irrtum, ziffer: hervorgehobeneZiffer(zustand, spiel.werte, hauszelle),
    darstellung, hervorhebung, hilfe: hilfe && hilfeansicht(hilfe) });
  $('hilfetext').textContent = hilfe ? hilfetext(hilfe) : '';
  // Der Name der Strategie ist in jeder Stufe ein Verweis auf ihre Erklärungsseite (REQ-0030, OPL-0087).
  if (hilfe?.hilfe.art === 'schritt') {
    const text = hilfetext(hilfe);
    const [vorn, hinten] = [text.slice(0, text.indexOf(': ')), text.slice(text.indexOf(': ') + 2)];
    const link = el('a', 'erklaerungslink', hilfe.stufe === 'name' ? hinten : vorn) as HTMLAnchorElement;
    link.href = `#strategie-${hilfe.hilfe.schritt.strategie}`;
    $('hilfetext').replaceChildren(...(hilfe.stufe === 'name' ? [`${vorn}: `, link] : [link, `: ${hinten}`]));
  }
  $('naechster-schritt').textContent = knopftext(hilfe);
  ($('naechster-schritt') as HTMLButtonElement).disabled = !raetsel || geloest(spiel.werte);
  $('hilfe-schliessen').hidden = !hilfe;
  zeichneZiffernblock();
  ($('rueckgaengig') as HTMLButtonElement).disabled = partie.verlauf.length === 0 || geloest(spiel.werte);
  for (const b of document.querySelectorAll<HTMLButtonElement>('#loeschen, #ermitteln, #resets button')) b.disabled = geloest(spiel.werte);
  $('mehrfach').setAttribute('aria-pressed', String(zustand.mehrfach));
  $('hinweis').textContent = geloest(spiel.werte) ? '' : hinweis(zustand, spiel, reihenfolge, darstellung);
  for (const b of bereiche()) {
    const offen = aufgeklappt.includes(b.id);
    b.classList.toggle('zu', !offen);
    b.querySelector('.klappe')!.setAttribute('aria-expanded', String(offen));
  }
  for (const h of Object.keys(HERVORHEBUNGEN) as Hervorhebung[]) ($(`hervorhebung-${h}`) as HTMLInputElement).checked = hervorhebung[h];
  ($('hervorhebung-kandidaten') as HTMLInputElement).disabled = !hervorhebung.gleiche;
  ($('hervorhebung-festhalten') as HTMLInputElement).disabled = !hervorhebung.haus;
  ($('pruefen') as HTMLInputElement).checked = einstellungen.pruefen;
  for (const id of ['reihenfolge', 'reihenfolge-handy']) umschalter(id, REIHENFOLGEN, reihenfolge, setzeReihenfolge);
  umschalter('modus', modiFuer(darstellung), zustand.modus, setzeModus, modussymbole(darstellung));
  umschalter('darstellung', DARSTELLUNGEN, darstellung, setzeDarstellung);
  $('meldung').textContent = [!raetsel && 'Es wurden keine Rätsel gefunden. Unter „Import / Export“ kannst du eines importieren.', geloest(spiel.werte) && `${mitHilfe(hilfestufe) ? 'Mit Hilfe gelöst' : 'Gelöst'} in ${formatDauer(timer.sekunden)}!`,
    speicherFehler && 'Der Spielstand kann in diesem Browser nicht gespeichert werden.']
    .filter(Boolean).join(' ');
  $('nochmal').hidden = !geloest(spiel.werte);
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

/**
 * Das zuletzt gespielte begonnene Spiel, sonst das neueste ungelöste leichte Tagesrätsel bis heute, sonst das neueste leichte
 * bis heute, sonst das zuletzt gespielte Spiel (OPL-0059).
 */
function erstesRaetsel(): Raetsel | undefined {
  const { spiele } = alleSpiele();
  const leichte = tage(monat).filter(tag => tag <= isoTag(new Date())).reverse()
    .map(tag => raetselAus(monat, tag, 'leicht')).filter(r => r !== null);
  return spiele.find(g => g.status === 'begonnen')?.raetsel
    ?? leichte.find(r => !gespeichert(r)?.ergebnis)
    ?? leichte[0]
    ?? spiele[0]?.raetsel;
}

async function starten() {
  wandleAlteSpieleUm();
  monat = await ladeMonat();
  const erstes = erstesRaetsel();
  if (erstes) setzeSpiel(erstes);
  aufbauen();
  zeichnen();
  zeigeErklaerung(false);
}

starten();
