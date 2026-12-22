import { gradDerStrategie } from '../core/grad';
import { GRADE } from '../core/raetsel';
import { el } from '../ui/dom';
import { ausMarkdown, erklaerungen, erklaerungsseite, zuordnung, type Erklaerung } from '../ui/erklaerung';
import { GRADNAMEN } from '../ui/spiele';

/** Verweise aus den Artikeln (#strategie-N) führen hier zur Seite der Strategie. */
function mitSeitenverweisen(inhalt: HTMLElement[], alle: Map<number, Erklaerung>): HTMLElement[] {
  for (const a of inhalt.flatMap(e => [...e.querySelectorAll('a[href^="#strategie-"]')])) {
    a.setAttribute('href', dateiname(alle.get(Number(a.getAttribute('href')!.split('-')[1]))!));
  }
  return inhalt;
}

const ZUORDNUNG = 'sudokuwiki-und-sudopedia.html';

const dateiname = ({ datei }: Erklaerung) => datei.replace(/\.md$/, '.html');

function verweis(ziel: string, text: string): HTMLElement {
  const a = el('a', '', text);
  a.setAttribute('href', ziel);
  return a;
}

/** Erster Satz nach „Strategie Nr. …, Grad ….“, ohne Verweise. */
export function kurzbeschreibung(text: string): string {
  const ohneNummer = text.replace(/^Strategie Nr\. \d+, Grad [^.]+\. /, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
  return ohneNummer.split('\n')[0].split(/(?<=[.!?]) (?=[A-ZÄÖÜ„])/)[0];
}

const maskiert = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function seite(titel: string, beschreibung: string, stil: string, kopf: HTMLElement[], inhalt: HTMLElement[]): string {
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'none'">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#1e3a8a">
  <meta name="description" content="${maskiert(beschreibung)}">
  <title>${maskiert(titel)}</title>
  <link rel="icon" href="../symbole/symbol.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${stil}">
</head>
<body class="strategieseite">
  ${el('nav', 'erklaerung-kopf', ...kopf).outerHTML}
  ${el('main', 'erklaerung-inhalt', ...inhalt).outerHTML}
</body>
</html>
`;
}

/** Dateiname und HTML der Indexseite, der Zuordnung zu SudokuWiki und Sudopedia und je einer Seite pro Strategie (REQ-0030); stil ist die Adresse von style.css. */
export function strategieseiten(stil: string): Map<string, string> {
  const alle = erklaerungen();
  const gruppen = GRADE.flatMap(grad => {
    const strategien = [...alle.values()].filter(e => gradDerStrategie(e.nummer) === grad);
    return strategien.length === 0 ? [] : [el('h2', '', GRADNAMEN[grad]),
      el('ul', '', ...strategien.map(e => el('li', '', verweis(dateiname(e), e.name), el('p', '', kurzbeschreibung(e.text)))))];
  });
  const einleitung = 'Alle Lösungsstrategien des Spiels, nach Schwierigkeitsgrad geordnet, jede mit Erklärung und Beispielen.';
  const seiten = new Map([['index.html', seite('Lösungsstrategien für Sudoku', einleitung, stil, [verweis('../', '‹ Zum Spiel')],
    [el('h1', '', 'Lösungsstrategien für Sudoku'), el('p', '', einleitung),
      el('p', '', verweis(ZUORDNUNG, 'Strategien bei SudokuWiki und Sudopedia'), ': welche Strategie auf der einen Seite welcher auf der anderen entspricht.'),
      ...gruppen])]]);
  const { text, verweise } = zuordnung();
  seiten.set(ZUORDNUNG, seite('Sudoku-Strategien bei SudokuWiki und Sudopedia', 'Zuordnung der Lösungsstrategien von SudokuWiki und Sudopedia in beide Richtungen.', stil,
    [verweis('./', '‹ Alle Lösungsstrategien'), verweis('../', 'Zum Spiel')],
    mitSeitenverweisen([el('h1', '', 'Strategien bei SudokuWiki und Sudopedia'), ausMarkdown(text), el('h2', '', 'Mehr dazu'), ausMarkdown(verweise)], alle)));
  for (const e of alle.values()) {
    seiten.set(dateiname(e), seite(`${e.name} – Lösungsstrategie für Sudoku`, kurzbeschreibung(e.text), stil,
      [verweis('./', '‹ Alle Lösungsstrategien'), verweis('../', 'Zum Spiel')], mitSeitenverweisen(erklaerungsseite(e), alle)));
  }
  return seiten;
}
