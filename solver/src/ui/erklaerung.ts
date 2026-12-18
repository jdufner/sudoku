import { marked } from 'marked';
import { hilfskandidaten } from '../core/hilfe';
import { neuesSpiel, type Spiel } from '../core/spiel';
import { parse, zellname } from '../core/spielfeld';
import type { Schritt } from '../core/strategien';
import { el } from './dom';
import { zeichneFeld } from './feld';
import { hilfeansicht, hilfetext } from './hilfe';

/** Testfall aus testdaten/strategien; nennt er Kandidaten, gelten die übrigen als von der Lösungshilfe ausgeschlossen. */
export interface Testfall {
  ausgangsstand: { ziffern: string; kandidaten?: Record<string, number[]> };
  schritt: Schritt;
}

/** Erklärungsseite einer Strategie (REQ-0030): Text für Spieler als Markdown und die Beispiele in der Reihenfolge des Artikels. */
export interface Erklaerung {
  nummer: number;
  name: string;
  /** Dateiname des Wiki-Artikels. */
  datei: string;
  text: string;
  beispiele: Testfall[];
}

const ARTIKEL = import.meta.glob<string>('../../../docs/wiki/articles/*.md', { eager: true, query: '?raw', import: 'default' });
const TESTFAELLE = import.meta.glob<Testfall>('../../../testdaten/strategien/*.json', { eager: true, import: 'default' });

/** Abschnitte der Artikel, die nur Entwickler betreffen. */
const OHNE = new Set(['Suchreihenfolge', 'Lösungshilfe', 'Testfälle', 'Siehe auch', 'Quellen']);

/** Nummer, Name und Datei je umgesetzter Strategie aus der Tabelle der Übersicht. */
export function strategienAus(uebersicht: string): { nummer: number; name: string; datei: string }[] {
  return [...uebersicht.matchAll(/^\| (\d+) \| \[([^\]]+)\]\(([\w-]+\.md)\) \|/gm)]
    .map(([, nummer, name, datei]) => ({ nummer: Number(nummer), name, datei }));
}

/**
 * Text des Artikels für Spieler, als Markdown: ohne Kopf, Titel und Abschnitte für Entwickler, ohne Verweise auf Anforderungen
 * und offene Punkte. Verweise auf andere Strategien führen zu deren Seite, übrige Verweise ins Wiki werden zu Text.
 */
export function spielertext(artikel: string, seiten: Map<string, number>): string {
  const ohneKopf = artikel.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^# .*\n/m, '');
  const abschnitte = ohneKopf.split(/^(?=## )/m).filter(a => !OHNE.has(/^## (.*)/.exec(a)?.[1] ?? ''));
  return abschnitte.join('')
    // „([OPL-0055](…))“ und „([REQ-0008](…))“ samt Klammern, auch mit Text davor wie „(siehe …)“.
    .replace(/ ?\([^()]*\[(?:OPL|REQ)-\d+\]\([^)]*\)[^()]*\)/g, '')
    .replace(/\[([^\]]+)\]\(([^)#]+\.md)(#[^)]*)?\)/g, (_, text: string, ziel: string) => {
      const nummer = seiten.get(ziel.split('/').pop()!);
      return nummer ? `[${text}](#strategie-${nummer})` : text;
    })
    .trim();
}

/** Namen der Testfälle, auf die der Artikel verweist, in seiner Reihenfolge. */
export const beispielnamen = (artikel: string) => [...new Set([...artikel.matchAll(/testdaten\/strategien\/([\w-]+)\.json/g)].map(m => m[1]))];

/** Alle Erklärungsseiten, nach Nummer. */
export function erklaerungen(): Map<number, Erklaerung> {
  const artikel = (datei: string) => ARTIKEL[`../../../docs/wiki/articles/${datei}`];
  const strategien = strategienAus(artikel('loesungsstrategien.md'));
  const seiten = new Map(strategien.map(s => [s.datei, s.nummer]));
  return new Map(strategien.map(({ nummer, name, datei }) => [nummer, {
    nummer, name, datei, text: spielertext(artikel(datei), seiten),
    beispiele: beispielnamen(artikel(datei)).map(n => TESTFAELLE[`../../../testdaten/strategien/${n}.json`]),
  }]));
}

/** Spiel im Ausgangsstand eines Testfalls, alle Kandidaten notiert. */
export function beispielspiel({ ziffern, kandidaten }: Testfall['ausgangsstand']): Spiel {
  const spiel = neuesSpiel(parse(ziffern));
  const bleiben = (i: number) => (kandidaten?.[zellname(i)] ?? []).reduce((m, d) => m | (1 << d), 0);
  const ausgeschlossen = kandidaten ? hilfskandidaten(spiel).map((m, i) => m & ~bleiben(i)) : spiel.ausgeschlossen;
  const mitAusschluss = { ...spiel, ausgeschlossen };
  return { ...mitAusschluss, kandidaten: hilfskandidaten(mitAusschluss) };
}

/** Text eines Beispiels ohne den Namen der Strategie vorn. */
const ohneName = (text: string) => text.replace(/^[^:]+: /, '');

/** Baut den Inhalt der Erklärungsseite. */
export function erklaerungsseite({ nummer, name, text, beispiele }: Erklaerung): HTMLElement[] {
  const inhalt = el('div', 'erklaertext');
  // Abschnitte unter dem Titel der Seite.
  inhalt.innerHTML = marked.parse(text.replace(/^## /gm, '### '), { async: false });
  const titel = el('h2', '', name);
  titel.id = 'erklaerung-titel';
  return [titel, inhalt, el('h3', '', beispiele.length === 1 ? 'Beispiel' : 'Beispiele'),
    ...beispiele.map((fall, k) => beispiel(fall, `Beispiel ${k + 1} zu Strategie Nr. ${nummer}`))];
}

function beispiel({ ausgangsstand, schritt }: Testfall, titel: string): HTMLElement {
  const spiel = beispielspiel(ausgangsstand);
  const hilfe = { art: 'schritt' as const, schritt, spiel };
  const feld = el('div', 'feld');
  feld.setAttribute('role', 'img');
  feld.setAttribute('aria-label', titel);
  const zellen = Array.from({ length: 81 }, () => el('div', 'zelle'));
  feld.append(...zellen);
  zeichneFeld(zellen, {
    spiel, markiert: [], ziffer: 0, darstellung: 'raster',
    hervorhebung: { haus: false, gleiche: false, kandidaten: false, gesperrt: false },
    hilfe: hilfeansicht({ hilfe, stufe: 'muster' }),
  });
  const koord = (art: string, namen: string[]) => el('div', `koord ${art}`, ...namen.map(n => el('span', '', n)));
  return el('figure', 'beispiel',
    el('div', 'brett', koord('spalten', [...'ABCDEFGHI']), koord('zeilen', [...'123456789']), feld),
    el('figcaption', '', el('p', '', ohneName(hilfetext({ hilfe, stufe: 'muster' }))), el('p', 'ergebnis', ohneName(hilfetext({ hilfe, stufe: 'fertig' })))));
}
