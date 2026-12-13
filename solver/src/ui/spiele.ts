import { GRADE, raetselAus, type Grad, type Monatsdatei, type Raetsel } from '../core/raetsel';
import { formatZeit, fuellgrad, kennung, type Gespeichert } from '../core/spielstand';

/** Höchstens so viele Einträge zeigen die Listen; der Rest steht in der Detailansicht (OPL-0015). */
const KURZ = 5;
const GRADNAMEN: Record<Grad, string> = {
  leicht: 'Leicht', schwierig: 'Schwierig', teuflisch: 'Teuflisch', extrem: 'Extrem', 'letzter-ausweg': 'Letzter Ausweg',
};
const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

/** Datum in Ortszeit als JJJJ-MM-TT. */
export const isoTag = (d: Date) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');

const deutsch = (tag: string) => tag.split('-').reverse().map(Number).join('.');

export const bezeichnung = (r: Raetsel) =>
  r.herkunft === 'import' ? 'Import · Grad unbekannt' : `Tagesrätsel ${deutsch(r.tag)} · ${GRADNAMEN[r.grad]}`;

/** Bei Tagesrätseln der Tag des Rätsels, bei importierten der Tag, an dem zuletzt gespielt wurde. */
function eintragstitel({ raetsel, datum }: Gespeichert): string {
  return raetsel.herkunft === 'import'
    ? `${deutsch(isoTag(new Date(datum)))} · Import · Grad unbekannt`
    : `${deutsch(raetsel.tag)} · ${GRADNAMEN[raetsel.grad]}`;
}

export type Liste = 'tagesraetsel' | 'bisherige';

export interface Spieleansicht {
  datei: Monatsdatei;
  spiele: Gespeichert[];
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
  const tage = Object.keys(datei).sort().reverse();
  const raetsel = (tag: string) => GRADE.map(grad => raetselAus(datei, tag, grad)).filter(r => r !== null);
  const fertig = (tag: string) => {
    const alle = raetsel(tag);
    return `${alle.filter(r => stand.get(kennung(r))?.status === 'geloest').length} von ${alle.length} gelöst`;
  };
  const monat = tage[0] ? ` ${MONATE[Number(tage[0].slice(5, 7)) - 1]} ${tage[0].slice(0, 4)}` : '';
  rahmen('tagesraetsel', `Tagesrätsel${monat}`, tage.length, detail, zeigeDetail, detail === 'tagesraetsel'
    ? tage.map(tag => el('div', 'tag',
      el('p', 'zeile', el('b', '', deutsch(tag)), fertig(tag)),
      el('div', 'grade', ...raetsel(tag).map(r => {
        const g = stand.get(kennung(r));
        const status = !g ? 'offen' : `${g.status === 'geloest' ? '✓ gelöst' : '… begonnen'} ${formatZeit(g.zeit)}`;
        return knopf(g?.status ?? 'offen', () => oeffne(r), el('b', '', GRADNAMEN[r.grad]), el('small', '', status));
      }))))
    // Die Liste zeigt die letzten Tage bis heute; künftige stehen in der Detailansicht.
    : tage.filter(tag => tag <= isoTag(new Date())).slice(0, KURZ)
      .map(tag => knopf('zeile', () => zeigeDetail('tagesraetsel'), el('b', '', deutsch(tag)), fertig(tag))));
}

function zeichneBisherige({ spiele, detail, zeigeDetail, oeffne }: Spieleansicht) {
  const status = (g: Gespeichert) => (g.status === 'geloest' ? 'gelöst' : 'begonnen');
  const eintraege = detail === 'bisherige'
    ? spiele.map(g => el('div', 'zeile spiel-eintrag',
      el('div', '', el('b', '', eintragstitel(g)),
        el('small', '', `Zeit ${formatZeit(g.zeit)} · ${status(g)}${g.status === 'begonnen' ? ` · ${fuellgrad(g.spiel)} % gefüllt` : ''}`)),
      knopf('', () => oeffne(g.raetsel), g.status === 'geloest' ? 'Ansehen' : 'Fortsetzen')))
    : spiele.slice(0, KURZ).map(g => knopf('zeile', () => oeffne(g.raetsel), eintragstitel(g), el('span', '', status(g))));
  rahmen('bisherige', 'Bisherige Spiele', spiele.length, detail, zeigeDetail,
    eintraege.length ? eintraege : [el('p', 'hinweis', 'Noch keine Spiele.')]);
}

/** Inhalt und Titel einer Liste; auf dem Handy wechselt der Titel zur Detailansicht und zurück, auf dem Desktop ein Knopf darunter. */
function rahmen(id: Liste, titel: string, anzahl: number, detail: Liste | null, zeigeDetail: (l: Liste | null) => void, eintraege: HTMLElement[]) {
  const offen = detail === id;
  const bereich = document.getElementById(id)!;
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

function el(name: string, klasse: string, ...kinder: (Node | string)[]): HTMLElement {
  const e = document.createElement(name);
  e.className = klasse;
  e.append(...kinder);
  return e;
}

function knopf(klasse: string, klick: () => void, ...kinder: (Node | string)[]): HTMLButtonElement {
  const b = el('button', klasse, ...kinder) as HTMLButtonElement;
  b.type = 'button';
  b.addEventListener('click', klick);
  return b;
}
