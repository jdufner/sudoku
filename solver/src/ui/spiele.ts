import { mitHilfe } from '../core/hilfe';
import { GRADE, raetselAus, tage as tageVon, type Grad, type Monatsdatei, type Raetsel } from '../core/raetsel';
import { formatDauer, fuellgrad, kennung, type Ergebnis, type Gespeichert } from '../core/spielstand';
import { $, el, knopf } from './dom';

/** Höchstens so viele Einträge zeigen die Listen; der Rest steht in der Detailansicht (OPL-0015). */
const KURZ = 5;
export const GRADNAMEN: Record<Grad, string> = {
  leicht: 'Leicht', mittel: 'Mittel', schwierig: 'Schwierig', extrem: 'Extrem', 'letzter-ausweg': 'Letzter Ausweg',
};
const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

/** Datum in Ortszeit als JJJJ-MM-TT. */
export const isoTag = (d: Date) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');

const deutsch = (tag: string) => tag.split('-').reverse().map(Number).join('.');

const gradname = ({ grad }: Raetsel) => (grad ? GRADNAMEN[grad] : 'Grad unbekannt');

export const bezeichnung = (r: Raetsel) =>
  r.herkunft === 'import' ? `Import · ${gradname(r)}` : `Tagesrätsel ${deutsch(r.tag)} · ${gradname(r)}`;

/** Bei Tagesrätseln der Tag des Rätsels, bei importierten der Tag des Eintrags. */
function eintragstitel(raetsel: Raetsel, datum: string): string {
  return raetsel.herkunft === 'import'
    ? `${deutsch(isoTag(new Date(datum)))} · Import · ${gradname(raetsel)}`
    : `${deutsch(raetsel.tag)} · ${gradname(raetsel)}`;
}

const geloestText = (e: Ergebnis) => (mitHilfe(e.hilfestufe ?? null) ? 'gelöst mit Hilfe' : 'gelöst');

/** Lösung mit Tag und Dauer (OPL-0081). */
function loesungText(e: Ergebnis): string {
  const [, monat, tag] = isoTag(new Date(e.datum)).split('-').map(Number);
  return `${geloestText(e)} am ${tag}.${monat}. in ${formatDauer(e.zeit)}`;
}

/** Status mit Dauer; ein Rätsel bleibt mit seiner besten Lösung gelöst, auch wenn es noch einmal gespielt wird (OPL-0082, OPL-0092). */
function statusMitDauer(g: Gespeichert): string {
  const bisher = `bisher ${formatDauer(g.zeit)}`;
  if (!g.ergebnis) return `begonnen, ${bisher}`;
  return `${loesungText(g.ergebnis)}${g.status === 'begonnen' ? ` · nochmal begonnen, ${bisher}` : ''}`;
}

/** Ein Eintrag in „Bisherige Spiele“: eine Lösung oder das laufende Spiel (OPL-0093). */
interface Eintrag {
  g: Gespeichert;
  loesung: Ergebnis | null;
  datum: string;
}

/** Jede Lösung und jedes laufende Spiel, neueste zuerst. */
const eintraegeVon = (spiele: Gespeichert[]): Eintrag[] => spiele
  .flatMap(g => [...g.loesungen.map(loesung => ({ g, loesung, datum: loesung.datum })), ...(g.status === 'begonnen' ? [{ g, loesung: null, datum: g.datum }] : [])])
  .sort((a, b) => b.datum.localeCompare(a.datum));

const kurzerStatus = ({ g, loesung }: Eintrag) => (loesung ? geloestText(loesung) : g.loesungen.length ? 'nochmal begonnen' : 'begonnen');

/** In der Detailansicht mit Dauer; bei mehreren Lösungen trägt die beste den Zusatz „beste Zeit“. */
function langerStatus({ g, loesung }: Eintrag): string {
  if (!loesung) return `${kurzerStatus({ g, loesung, datum: '' })}, bisher ${formatDauer(g.zeit)} · ${fuellgrad(g.spiel)} % gefüllt`;
  return `${loesungText(loesung)}${g.loesungen.length > 1 && loesung === g.ergebnis ? ' · beste Zeit' : ''}`;
}

export type Liste = 'tagesraetsel' | 'bisherige';

export interface Spieleansicht {
  datei: Monatsdatei;
  spiele: Gespeichert[];
  /** Anzahl gespeicherter Spiele, die nicht lesbar sind. */
  unlesbar: number;
  /** Liste, deren Detailansicht offen ist. */
  detail: Liste | null;
  zeigeDetail(liste: Liste | null): void;
  oeffne(raetsel: Raetsel): void;
}

export function zeichneListen(a: Spieleansicht) {
  zeichneTage(a);
  zeichneBisherige(a);
}

function zeichneTage({ datei, spiele, detail, zeigeDetail, oeffne }: Spieleansicht) {
  const stand = new Map(spiele.map(g => [kennung(g.raetsel), g]));
  // Nur Tage bis heute; künftige Rätsel bleiben verborgen.
  const tage = tageVon(datei).filter(tag => tag <= isoTag(new Date())).reverse();
  const raetsel = (tag: string) => GRADE.map(grad => raetselAus(datei, tag, grad)).filter(r => r !== null);
  const fertig = (tag: string) => {
    const alle = raetsel(tag);
    return `${alle.filter(r => stand.get(kennung(r))?.ergebnis).length} von ${alle.length} gelöst`;
  };
  const monat = tage[0] ? ` ${MONATE[Number(tage[0].slice(5, 7)) - 1]} ${tage[0].slice(0, 4)}` : '';
  rahmen('tagesraetsel', `Tagesrätsel${monat}`, tage.length, detail, zeigeDetail, detail === 'tagesraetsel'
    ? tage.map(tag => el('div', 'tag',
      el('p', 'zeile', el('b', '', deutsch(tag)), fertig(tag)),
      el('div', 'grade', ...raetsel(tag).map(r => {
        const g = stand.get(kennung(r));
        const status = !g ? 'offen' : `${g.ergebnis ? '✓' : '…'} ${statusMitDauer(g)}`;
        return knopf(g?.ergebnis ? 'geloest' : g?.status ?? 'offen', () => oeffne(r), el('b', '', GRADNAMEN[r.grad]), el('small', '', status));
      }))))
    : tage.slice(0, KURZ)
      .map(tag => knopf('zeile', () => zeigeDetail('tagesraetsel'), el('b', '', deutsch(tag)), fertig(tag))));
}

function zeichneBisherige({ spiele, unlesbar, detail, zeigeDetail, oeffne }: Spieleansicht) {
  const alle = eintraegeVon(spiele);
  const eintraege = detail === 'bisherige'
    ? alle.map(e => el('div', 'zeile spiel-eintrag',
      el('div', '', el('b', '', eintragstitel(e.g.raetsel, e.datum)), el('small', '', langerStatus(e))),
      knopf('', () => oeffne(e.g.raetsel), e.g.status === 'geloest' ? 'Ansehen' : 'Fortsetzen')))
    : alle.slice(0, KURZ).map(e => knopf('zeile', () => oeffne(e.g.raetsel), eintragstitel(e.g.raetsel, e.datum), el('span', '', kurzerStatus(e))));
  rahmen('bisherige', 'Bisherige Spiele', alle.length, detail, zeigeDetail,
    [...(eintraege.length || unlesbar ? eintraege : [el('p', 'hinweis', 'Noch keine Spiele.')]),
      ...(unlesbar ? [el('p', 'hinweis', unlesbar === 1
        ? '1 gespeichertes Spiel ist nicht lesbar.' : `${unlesbar} gespeicherte Spiele sind nicht lesbar.`)] : [])]);
}

/** Inhalt und Titel einer Liste; ein Knopf darunter wechselt zur Detailansicht und zurück, auf dem Handy dort auch der Titel. */
function rahmen(id: Liste, titel: string, anzahl: number, detail: Liste | null, zeigeDetail: (l: Liste | null) => void, eintraege: HTMLElement[]) {
  const offen = detail === id;
  const bereich = $(id);
  const wechsel = () => zeigeDetail(offen ? null : id);
  const mehr = offen ? '‹ Kurze Liste' : `Alle ${anzahl} anzeigen ›`;
  bereich.classList.toggle('detail', offen);
  bereich.querySelector('.inhalt')!.replaceChildren(
    el('div', 'eintraege', ...eintraege),
    ...(anzahl ? [knopf('mehr', wechsel, mehr)] : []));
  bereich.querySelector('h2 .zurueck')!.replaceChildren(knopf('', wechsel, `‹ ${titel}`));
}
