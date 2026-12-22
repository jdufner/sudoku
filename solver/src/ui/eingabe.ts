/** Zustand der Eingabe: Markierung, Modus und Wahl. Ohne DOM; Änderungen liefern ein neues Objekt. */
import { notiert, type Eingabe, type Modus, type Spiel } from '../core/spiel';
import { vollstaendig, type Spielfeld } from '../core/spielfeld';
import type { Darstellung, Reihenfolge } from './einstellungen';

export const FARBNAMEN = ['Gelb', 'Grün', 'Blau', 'Rosa', 'Orange', 'Violett', 'Türkis', 'Rot', 'Grau'];

interface Modusangaben {
  /** Name je Darstellung; ohne Namen gibt es den Modus dort nicht. */
  namen: Partial<Record<Darstellung, string>>;
  /** Taste für den Modus (REQ-0026). */
  taste: string;
  /** Was im Modus zuerst gewählt wird. */
  wert: 'Ziffer' | 'Kandidat' | 'Farbe';
  /** Ob vollständige Ziffern im Ziffernblock gesperrt sind (REQ-0028). */
  sperrtVollstaendige: boolean;
}

/** Alle Modi in der Reihenfolge der Knöpfe. */
const MODI: Record<Modus, Modusangaben> = {
  ziffer: { namen: { raster: 'Ziffer', gruppen: 'Ziffer' }, taste: 'w', wert: 'Ziffer', sperrtVollstaendige: true },
  mittig: { namen: { gruppen: 'Mittig' }, taste: 'm', wert: 'Kandidat', sperrtVollstaendige: true },
  kandidat: { namen: { raster: 'Kandidat', gruppen: 'Rechts oben' }, taste: 'n', wert: 'Kandidat', sperrtVollstaendige: true },
  farbe: { namen: { raster: 'Farbe', gruppen: 'Farbe' }, taste: 'f', wert: 'Farbe', sperrtVollstaendige: false },
  kandidatenfarbe: {
    namen: { raster: 'Kandidaten­farbe', gruppen: 'Kandidaten­farbe' }, taste: 'k', wert: 'Kandidat', sperrtVollstaendige: false,
  },
};
const ALLE_MODI = Object.keys(MODI) as Modus[];

/** Die Modi einer Darstellung mit ihren Namen. */
export const modiFuer = (darstellung: Darstellung): Partial<Record<Modus, string>> =>
  Object.fromEntries(ALLE_MODI.filter(m => MODI[m].namen[darstellung]).map(m => [m, MODI[m].namen[darstellung]]));

export const modusZurTaste = (taste: string) => ALLE_MODI.find(m => MODI[m].taste === taste);

export interface Eingabezustand {
  /** Markierte Zellen, nie leer; die letzte ist die ausgewählte Zelle, von der die Pfeiltasten ausgehen. */
  markiert: number[];
  /** Schalter „Mehrfachauswahl“: Antippen fügt Zellen hinzu oder entfernt sie. */
  mehrfach: boolean;
  modus: Modus;
  /** Im Modus Kandidatenfarbe der gewählte Kandidat, solange die Farbe noch fehlt. */
  farbKandidat: number | null;
  /** Bei „Ziffer → Zelle“ die aktive Ziffer, der Kandidat oder die Farbe. */
  wahl: number | null;
}

export const neueEingabe = (): Eingabezustand => ({ markiert: [0], mehrfach: false, modus: 'ziffer', farbKandidat: null, wahl: null });

export const ausgewaehlt = (z: Eingabezustand) => z.markiert.at(-1)!;

export const ohneWahl = (z: Eingabezustand): Eingabezustand => ({ ...z, wahl: null, farbKandidat: null });

/** Verwirft die Wahl und die Markierung mehrerer Zellen; die ausgewählte bleibt. */
export const verworfen = (z: Eingabezustand): Eingabezustand => ({ ...ohneWahl(z), markiert: [ausgewaehlt(z)] });

/** Wechselt den Modus, wenn es ihn in der Darstellung gibt; die Wahl entfällt immer. */
export const mitModus = (z: Eingabezustand, modus: Modus, darstellung: Darstellung): Eingabezustand =>
  ohneWahl(MODI[modus].namen[darstellung] ? { ...z, modus } : z);

/** Passt den Modus an die Darstellung an: „Mittig“ gibt es im Raster nicht. */
export const fuerDarstellung = (z: Eingabezustand, darstellung: Darstellung): Eingabezustand =>
  MODI[z.modus].namen[darstellung] ? z : { ...z, modus: 'kandidat' };

/** Fügt die Zelle als ausgewählte hinzu oder entfernt sie; die letzte markierte Zelle bleibt. */
export function markieren(z: Eingabezustand, i: number, hinzu: boolean): Eingabezustand {
  const andere = z.markiert.filter(j => j !== i);
  if (hinzu) return { ...z, markiert: [...andere, i] };
  return andere.length ? { ...z, markiert: andere } : z;
}

/** Geht von der ausgewählten Zelle einen Schritt weiter, am Rand nicht; erweitern behält die Markierung. */
export function bewegen(z: Eingabezustand, spalten: number, zeilen: number, erweitern: boolean): Eingabezustand {
  const i = ausgewaehlt(z);
  const spalte = i % 9 + spalten;
  const zeile = Math.floor(i / 9) + zeilen;
  if (spalte < 0 || spalte > 8 || zeile < 0 || zeile > 8) return z;
  const ziel = zeile * 9 + spalte;
  return erweitern ? markieren(z, ziel, true) : { ...z, markiert: [ziel] };
}

/** Die aktive Wahl bei „Ziffer → Zelle“ als Eingabe. */
export function aktiveEingabe({ modus, wahl, farbKandidat }: Eingabezustand): Eingabe | null {
  if (wahl === null) return null;
  return modus === 'kandidatenfarbe' ? { modus, wert: farbKandidat!, farbe: wahl } : { modus, wert: wahl };
}

/**
 * Feld 1–9 des Ziffernblocks: je nach Modus Ziffer, Kandidat oder Farbe.
 * Bei „Zelle → Ziffer“ entsteht eine Eingabe für die markierten Zellen, bei „Ziffer → Zelle“
 * bleibt die Wahl aktiv, bis sie erneut gewählt wird.
 */
export function druecken(z: Eingabezustand, d: number, reihenfolge: Reihenfolge): { zustand: Eingabezustand; eingabe: Eingabe | null } {
  if (z.modus === 'kandidatenfarbe' && z.farbKandidat === null) return { zustand: { ...z, farbKandidat: d }, eingabe: null };
  if (reihenfolge === 'ziffer') return { zustand: z.wahl === d ? ohneWahl(z) : { ...z, wahl: d }, eingabe: null };
  return { zustand: ohneWahl(z), eingabe: aktiveEingabe({ ...z, wahl: d }) };
}

/** Vollständige Ziffern sind nur gesperrt, wo der Ziffernblock Ziffern oder Kandidaten setzt (REQ-0028). */
export const zifferGesperrt = (werte: Spielfeld, d: number, modus: Modus) => MODI[modus].sperrtVollstaendige && vollstaendig(werte, d);

/** Nach einem Zug: Die Wahl einer jetzt vollständigen Ziffer entfällt (REQ-0028). */
export const nachZug = (z: Eingabezustand, werte: Spielfeld): Eingabezustand =>
  z.wahl !== null && zifferGesperrt(werte, z.wahl, z.modus) ? ohneWahl(z) : z;

/** Im Raster sind die mittigen Kandidaten ausgeblendet. */
const sichtbareKandidaten = ({ kandidaten, mittig }: Spiel, i: number, darstellung: Darstellung): number[] =>
  [...notiert(kandidaten, i), ...(darstellung === 'gruppen' ? notiert(mittig, i) : [])];

/** Ausgeblendete Kandidaten werden nicht eingefärbt (OPL-0041). */
export const eingabeziele = (spiel: Spiel, zellen: number[], e: Eingabe, darstellung: Darstellung) =>
  e.modus === 'kandidatenfarbe' ? zellen.filter(i => sichtbareKandidaten(spiel, i, darstellung).includes(e.wert)) : zellen;

/** Ziffer, die hervorgehoben wird: die aktive Wahl, sonst die der ausgewählten Zelle; 0 = keine. */
export function hervorgehobeneZiffer(z: Eingabezustand, werte: Spielfeld, zelle: number | null = ausgewaehlt(z)): number {
  const aktiv = aktiveEingabe(z);
  return aktiv && aktiv.modus !== 'farbe' ? aktiv.wert : zelle === null ? 0 : werte[zelle];
}

/** Erklärt unter dem Ziffernblock den nächsten Schritt (REQ-0022). */
export function hinweis(z: Eingabezustand, spiel: Spiel, reihenfolge: Reihenfolge, darstellung: Darstellung): string {
  const { modus, wahl, farbKandidat, markiert } = z;
  const { wert } = MODI[modus];
  const mitFarbe = modus === 'kandidatenfarbe';
  if (reihenfolge === 'ziffer') {
    if (mitFarbe && wahl === null) {
      return farbKandidat === null ? 'Kandidat und Farbe wählen, dann Zellen antippen.' : `Farbe für Kandidat ${farbKandidat} wählen.`;
    }
    if (wahl === null) return `${wert} wählen, dann Zellen antippen oder überstreichen.`;
    const aktiv = mitFarbe ? `Kandidat ${farbKandidat} in ${FARBNAMEN[wahl - 1]}`
      : modus === 'farbe' ? FARBNAMEN[wahl - 1] : `${wert} ${wahl}`;
    return `${aktiv} ist aktiv: Zellen antippen oder überstreichen.`;
  }
  const zellen = markiert.length > 1 ? `${markiert.length} Zellen markiert` : 'Zellen markieren';
  if (!mitFarbe) return `${zellen}, dann ${wert} wählen.`;
  if (farbKandidat === null) return `${zellen}, dann Kandidat und Farbe wählen.`;
  return markiert.some(i => sichtbareKandidaten(spiel, i, darstellung).includes(farbKandidat))
    ? `Farbe für Kandidat ${farbKandidat} wählen.`
    : `Kandidat ${farbKandidat} kommt in der Markierung nicht vor.`;
}
