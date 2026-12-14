/** Spielfeld als 81 Zellen, zeilenweise A1…I1, A2…I2, …; 0 = leer. */
export type Spielfeld = number[];

export const ZELLEN = 81;

/** Liest ein Spielfeld in Kurzschreibweise (leere Zellen als "." oder "0"). */
export function parse(kurz: string): Spielfeld {
  if (!/^[0-9.]{81}$/.test(kurz)) throw new Error('Kurzschreibweise braucht genau 81 Zeichen aus 1–9, "." oder "0".');
  return [...kurz].map(z => (z === '.' ? 0 : Number(z)));
}

/** Schreibt ein Spielfeld in Kurzschreibweise mit "." für leere Zellen. */
export function format(feld: Spielfeld): string {
  return feld.map(d => (d === 0 ? '.' : String(d))).join('');
}

export const zeile = (i: number) => Math.floor(i / 9);
export const spalte = (i: number) => i % 9;
export const block = (i: number) => Math.floor(zeile(i) / 3) * 3 + Math.floor(spalte(i) / 3);

/** Bezeichnung einer Zelle wie im Wiki, z. B. "C7". */
export const zellname = (i: number) => 'ABCDEFGHI'[spalte(i)] + (zeile(i) + 1);

const alle = [...Array(ZELLEN).keys()];

/** Stelle der Zelle mit dieser Bezeichnung; Umkehrung von zellname. */
export const zellindex = (name: string) => alle.findIndex(i => zellname(i) === name);

/** Die 27 Häuser: Zeilen 1–9, Spalten A–I, Blöcke 1–9. */
export const HAEUSER: number[][] = [
  ...[...Array(9).keys()].map(n => alle.filter(i => zeile(i) === n)),
  ...[...Array(9).keys()].map(n => alle.filter(i => spalte(i) === n)),
  ...[...Array(9).keys()].map(n => alle.filter(i => block(i) === n)),
];

/** Bezeichnung eines Hauses nach seiner Stelle in HAEUSER, z. B. "Zeile 4", "Spalte C" oder "Block 1". */
export const hausname = (h: number) =>
  h < 9 ? `Zeile ${h + 1}` : h < 18 ? `Spalte ${'ABCDEFGHI'[h - 9]}` : `Block ${h - 17}`;

/** Zellen des Hauses mit dieser Bezeichnung; Umkehrung von hausname. */
export const hauszellen = (name: string) => HAEUSER.find((_, h) => hausname(h) === name)!;

/** Je Zelle die 20 Zellen, die mit ihr ein Haus teilen. */
export const NACHBARN: number[][] = alle.map(i =>
  alle.filter(j => j !== i && (zeile(j) === zeile(i) || spalte(j) === spalte(i) || block(j) === block(i))),
);

/** Zellen, deren Ziffer im selben Haus noch einmal vorkommt (Regelkonflikt). */
export function konflikte(feld: Spielfeld): Set<number> {
  const ergebnis = new Set<number>();
  for (let i = 0; i < ZELLEN; i++) {
    if (feld[i] !== 0 && NACHBARN[i].some(j => feld[j] === feld[i])) ergebnis.add(i);
  }
  return ergebnis;
}

/** Ziffern, die in der Zelle nach den Regeln noch möglich sind. */
export function kandidaten(feld: Spielfeld, i: number): number[] {
  if (feld[i] !== 0) return [];
  const belegt = new Set(NACHBARN[i].map(j => feld[j]));
  return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(d => !belegt.has(d));
}

/** Leere Zelle, in der die Ziffer nicht mehr stehen kann (REQ-0010). */
export function gesperrt(feld: Spielfeld, i: number, ziffer: number): boolean {
  return feld[i] === 0 && NACHBARN[i].some(j => feld[j] === ziffer);
}

/** Die Ziffer steht 9-mal und ohne Regelkonflikt auf dem Spielfeld (REQ-0028). */
export function vollstaendig(feld: Spielfeld, ziffer: number): boolean {
  const zellen = alle.filter(i => feld[i] === ziffer);
  return zellen.length === 9 && zellen.every(i => NACHBARN[i].every(j => feld[j] !== ziffer));
}
