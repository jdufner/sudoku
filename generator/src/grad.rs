use std::collections::BTreeMap;

use crate::spielfeld::Spielfeld;
use crate::strategien::{Stand, naechster_schritt};

/// Schwierigkeitsgrade, für die es schon Strategien gibt; Letzter Ausweg folgt mit Nr. 42 (REQ-0015).
#[derive(Clone, Copy, Debug, PartialEq, Eq, PartialOrd, Ord)]
pub enum Grad {
    Leicht,
    Mittel,
    Schwierig,
    Extrem,
}

impl Grad {
    pub const ALLE: [Grad; 4] = [Grad::Leicht, Grad::Mittel, Grad::Schwierig, Grad::Extrem];

    /// Grade der Monatsdatei; Extrem folgt, sobald seine Strategien vollständig sind (OPL-0066).
    pub const MONAT: [Grad; 3] = [Grad::Leicht, Grad::Mittel, Grad::Schwierig];

    /// Schlüssel in der Monatsdatei.
    pub fn name(self) -> &'static str {
        match self {
            Grad::Leicht => "leicht",
            Grad::Mittel => "mittel",
            Grad::Schwierig => "schwierig",
            Grad::Extrem => "extrem",
        }
    }

    /// Grad der Strategie mit dieser Nummer in der Übersicht.
    pub fn der_strategie(nummer: u8) -> Grad {
        match nummer {
            0..=5 => Grad::Leicht,
            6..=16 => Grad::Mittel,
            17..=26 => Grad::Schwierig,
            _ => Grad::Extrem,
        }
    }
}

/// Ergebnis des Lösens mit den Strategien.
#[derive(Debug, PartialEq, Eq)]
pub struct Bewertung {
    /// Grad der schwierigsten nötigen Strategie (OPL-0002); None, wenn die Strategien nicht bis zur Lösung führen.
    pub grad: Option<Grad>,
    /// Anzahl der Schritte je Strategie, nach ihrer Nummer in der Übersicht.
    pub anwendungen: BTreeMap<u8, usize>,
}

impl Bewertung {
    /// Nummer und Anzahl der Schritte der angewendeten Strategien dieses Grads.
    pub fn strategien(&self, grad: Grad) -> impl Iterator<Item = (u8, usize)> {
        self.anwendungen.iter().map(|(&nr, &anzahl)| (nr, anzahl)).filter(move |&(nr, _)| Grad::der_strategie(nr) == grad)
    }
}

/// Löst das Rätsel mit den Strategien, immer mit der einfachsten, die greift.
pub fn bewerte(vorgaben: &Spielfeld) -> Bewertung {
    let mut stand = Stand::neu(vorgaben);
    let mut anwendungen = BTreeMap::new();
    while let Some(schritt) = naechster_schritt(&stand) {
        *anwendungen.entry(schritt.strategie).or_default() += 1;
        stand.anwenden(&schritt);
    }
    let schwierigste = anwendungen.keys().last().copied().unwrap_or(0);
    Bewertung { grad: stand.geloest().then_some(Grad::der_strategie(schwierigste)), anwendungen }
}

pub fn ermittle_grad(vorgaben: &Spielfeld) -> Option<Grad> {
    bewerte(vorgaben).grad
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::spielfeld::parse;

    fn bewertung(kurz: &str) -> Bewertung {
        bewerte(&parse(kurz).unwrap())
    }

    #[test]
    fn zaehlt_die_schritte_je_strategie() {
        let raetsel = "3..967..1.4.3.2.8..2.....7..7.....9....873...5...1...3..47.51..9.5...2.78..621..4";
        let leicht = bewertung(raetsel);
        assert_eq!(leicht.grad, Some(Grad::Leicht));
        // Jede leere Zelle wird mit einem Single gefüllt.
        assert_eq!(leicht.anwendungen[&1], raetsel.matches('.').count());
    }

    #[test]
    fn die_schwierigste_strategie_bestimmt_den_grad() {
        // Ausgangsstand von testdaten/strategien/13-colouring-farbe-doppelt.json
        let mittel = bewertung("4.57.321612..4.537376215498..3467125754921863261358749.32.74.5154.1....2.1.5.2..4");
        assert_eq!(mittel.grad, Some(Grad::Mittel));
        assert_eq!(mittel.anwendungen[&13], 1);
    }

    #[test]
    fn ohne_loesungsweg_ist_der_grad_unbekannt() {
        assert_eq!(bewertung(&".".repeat(81)), Bewertung { grad: None, anwendungen: BTreeMap::new() });
    }
}
