import { mitHilfe } from '../core/hilfe';
import { GRADE, raetselAus, tage as tageVon, type Grad, type Monatsdatei, type Raetsel } from '../core/raetsel';
import { formatDauer, fuellgrad, kennung, type Gespeichert } from '../core/spielstand';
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

/** Bei Tagesrätseln der Tag des Rätsels, bei importierten der Tag, an dem zuletzt gespielt wurde. */
function eintragstitel({ raetsel, datum }: Gespeichert): string {
  return raetsel.herkunft === 'import'
    ? `${deutsch(isoTag(new Date(datum)))} · Import · ${gradname(raetsel)}`
    : `${deutsch(raetsel.tag)} · ${gradname(raetsel)}`;
}

/** Ein Rätsel bleibt gelöst, auch wenn es noch einmal gespielt wird (OPL-0082). */
const statustext = ({ ergebnis }: Gespeichert) =>
  (!ergebnis ? 'begonnen' : mitHilfe(ergebnis.hilfestufe ?? null) ? 'gelöst mit Hilfe' : 'gelöst');

/** Status mit Dauer, bei gelösten Rätseln auch mit dem Tag der Lösung (OPL-0081). */
function statusMitDauer(g: Gespeichert): string {
  const bisher = `bisher ${formatDauer(g.zeit)}`;
  if (!g.ergebnis) return `begonnen, ${bisher}`;
  const [, monat, tag] = isoTag(new Date(g.ergebnis.datum)).split('-').map(Number);
  return `${statustext(g)} am ${tag}.${monat}. in ${formatDauer(g.ergebnis.zeit)}${g.status === 'begonnen' ? ` · nochmal begonnen, ${bisher}` : ''}`;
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
  const eintraege = detail === 'bisherige'
    ? spiele.map(g => el('div', 'zeile spiel-eintrag',
      el('div', '', el('b', '', eintragstitel(g)),
        el('small', '', `${statusMitDauer(g)}${g.status === 'begonnen' ? ` · ${fuellgrad(g.spiel)} % gefüllt` : ''}`)),
      knopf('', () => oeffne(g.raetsel), g.status === 'geloest' ? 'Ansehen' : 'Fortsetzen')))
    : spiele.slice(0, KURZ).map(g => knopf('zeile', () => oeffne(g.raetsel), eintragstitel(g), el('span', '', statustext(g))));
  rahmen('bisherige', 'Bisherige Spiele', spiele.length, detail, zeigeDetail,
    [...(eintraege.length || unlesbar ? eintraege : [el('p', 'hinweis', 'Noch keine Spiele.')]),
      ...(unlesbar ? [el('p', 'hinweis', unlesbar === 1
        ? '1 gespeichertes Spiel ist nicht lesbar.' : `${unlesbar} gespeicherte Spiele sind nicht lesbar.`)] : [])]);
}

/** Inhalt und Titel einer Liste; auf dem Handy wechselt der Titel zur Detailansicht und zurück, auf dem Desktop ein Knopf darunter. */
function rahmen(id: Liste, titel: string, anzahl: number, detail: Liste | null, zeigeDetail: (l: Liste | null) => void, eintraege: HTMLElement[]) {
  const offen = detail === id;
  const bereich = $(id);
  const wechsel = () => zeigeDetail(offen ? null : id);
  const mehr = offen ? '‹ Kurze Liste' : `Alle ${anzahl} anzeigen ›`;
  bereich.classList.toggle('detail', offen);
  bereich.querySelector('.inhalt')!.replaceChildren(
    el('div', 'eintraege', ...eintraege),
    ...(anzahl ? [knopf('mehr nur-desktop', wechsel, mehr)] : []));
  bereich.querySelector('h2 .nur-handy')!.replaceChildren(anzahl
    ? knopf('', wechsel, offen ? `‹ ${titel}` : bereich.dataset.titel!, ...(offen ? [] : [el('small', '', `alle ${anzahl} ›`)]))
    : bereich.dataset.titel!);
}
