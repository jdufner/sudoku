//! Backtracking-Löser: prüft die Eindeutigkeit und füllt leere Spielfelder.
use crate::spielfeld::{ZELLEN, Spielfeld, block, spalte, zeile};
use crate::zufall::Zufall;

/// Ob das Rätsel genau eine Lösung hat.
pub fn eindeutig(feld: &Spielfeld) -> bool {
    loesungen(feld, 2).len() == 1
}

/// Sucht bis zu max Lösungen.
pub fn loesungen(feld: &Spielfeld, max: usize) -> Vec<Spielfeld> {
    suche(feld, max, |_| {})
}

/// Ein zufällig vollständig gefülltes Spielfeld.
pub fn zufaellige_loesung(zufall: &mut Zufall) -> Spielfeld {
    suche(&[0; ZELLEN], 1, |ziffern| zufall.mische(ziffern))[0]
}

/// ordne legt fest, in welcher Reihenfolge die möglichen Ziffern einer Zelle probiert werden.
fn suche(feld: &Spielfeld, max: usize, ordne: impl FnMut(&mut [u8])) -> Vec<Spielfeld> {
    let mut suche = Suche { feld: [0; ZELLEN], zeilen: [0; 9], spalten: [0; 9], bloecke: [0; 9], max, gefunden: vec![], ordne };
    for (i, &d) in feld.iter().enumerate().filter(|&(_, &d)| d != 0) {
        if suche.belegt(i) & (1 << d) != 0 {
            return vec![]; // Regelkonflikt der Vorgaben
        }
        suche.umschalten(i, d);
        suche.feld[i] = d;
    }
    suche.weiter();
    suche.gefunden
}

struct Suche<F> {
    feld: Spielfeld,
    /// Je Haus die gesetzten Ziffern als Maske, Bit d für Ziffer d.
    zeilen: [u16; 9],
    spalten: [u16; 9],
    bloecke: [u16; 9],
    max: usize,
    gefunden: Vec<Spielfeld>,
    ordne: F,
}

impl<F: FnMut(&mut [u8])> Suche<F> {
    fn belegt(&self, i: usize) -> u16 {
        self.zeilen[zeile(i)] | self.spalten[spalte(i)] | self.bloecke[block(i)]
    }

    fn umschalten(&mut self, i: usize, d: u8) {
        self.zeilen[zeile(i)] ^= 1 << d;
        self.spalten[spalte(i)] ^= 1 << d;
        self.bloecke[block(i)] ^= 1 << d;
    }

    fn weiter(&mut self) {
        // Die leere Zelle mit den wenigsten möglichen Ziffern zuerst.
        let leere = (0..ZELLEN).filter(|&i| self.feld[i] == 0);
        let Some(i) = leere.max_by_key(|&i| (self.belegt(i).count_ones(), ZELLEN - i)) else {
            self.gefunden.push(self.feld);
            return;
        };
        let belegt = self.belegt(i);
        let mut puffer = [0; 9];
        let mut n = 0;
        for d in (1..=9).filter(|d| belegt & (1 << d) == 0) {
            puffer[n] = d;
            n += 1;
        }
        (self.ordne)(&mut puffer[..n]);
        for &d in &puffer[..n] {
            self.feld[i] = d;
            self.umschalten(i, d);
            self.weiter();
            self.umschalten(i, d);
            if self.gefunden.len() >= self.max {
                break;
            }
        }
        self.feld[i] = 0;
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::spielfeld::{format, parse};

    const RAETSEL: &str = "3..967..1.4.3.2.8..2.....7..7.....9....873...5...1...3..47.51..9.5...2.78..621..4";

    #[test]
    fn findet_die_eine_loesung() {
        let gefunden = loesungen(&parse(RAETSEL).unwrap(), 2);
        assert_eq!(gefunden.len(), 1);
        assert!(format(&gefunden[0]).chars().zip(RAETSEL.chars()).all(|(l, r)| r == '.' || l == r));
    }

    #[test]
    fn erkennt_mehrdeutige_und_unloesbare_raetsel() {
        assert!(!eindeutig(&[0; ZELLEN]));
        let mut doppelt = [0; ZELLEN];
        doppelt[0] = 5;
        doppelt[1] = 5;
        assert!(loesungen(&doppelt, 1).is_empty());
    }
}
