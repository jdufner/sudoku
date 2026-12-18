use std::{fmt, str::FromStr};

use crate::grad::{Bewertung, Grad};

/// Wie viele Strategien eines Grads ein Rätsel mindestens braucht (OPL-0065).
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct Vorgabe {
    pub grad: Grad,
    /// Verschiedene Strategien
    pub verschiedene: usize,
    /// Anwendungen aller Strategien des Grads, auch mehrfach dieselbe
    pub gesamt: usize,
}

impl Vorgabe {
    pub fn erfuellt(&self, bewertung: &Bewertung) -> bool {
        bewertung.strategien(self.grad).count() >= self.verschiedene
            && bewertung.strategien(self.grad).map(|(_, anzahl)| anzahl).sum::<usize>() >= self.gesamt
    }
}

/// Schreibweise der Kommandozeile, mit beiden Zahlen.
impl fmt::Display for Vorgabe {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{},{},{}", self.grad.name(), self.verschiedene, self.gesamt)
    }
}

/// Liest GRAD[,VERSCHIEDENE[,GESAMT]]; ohne Zahlen genügt eine Strategie, ohne GESAMT eine Anwendung je Strategie.
impl FromStr for Vorgabe {
    type Err = String;

    fn from_str(text: &str) -> Result<Self, String> {
        let teile: Vec<&str> = text.split(',').map(str::trim).collect();
        let grad = Grad::ALLE.into_iter().find(|g| g.name() == teile[0]).ok_or_else(|| {
            format!("Den Grad „{}“ gibt es nicht. Möglich sind {}.", teile[0], Grad::ALLE.map(Grad::name).join(", "))
        })?;
        if teile.len() > 3 {
            return Err("Nach dem Grad sind höchstens zwei Zahlen möglich, z. B. mittel,3,5.".into());
        }
        let zahlen = teile[1..]
            .iter()
            .map(|t| t.parse().ok().filter(|&n| n > 0).ok_or_else(|| format!("„{t}“ ist keine Zahl ab 1.")))
            .collect::<Result<Vec<usize>, _>>()?;
        let verschiedene = zahlen.first().copied().unwrap_or(1);
        let gesamt = zahlen.get(1).copied().unwrap_or(verschiedene);
        if gesamt < verschiedene {
            return Err(format!("{verschiedene} verschiedene Strategien brauchen mindestens {verschiedene} Anwendungen, nicht {gesamt}."));
        }
        Ok(Vorgabe { grad, verschiedene, gesamt })
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn liest_grad_und_zahlen() {
        let vorgabe = |grad, verschiedene, gesamt| Ok(Vorgabe { grad, verschiedene, gesamt });
        assert_eq!("mittel,3,5".parse(), vorgabe(Grad::Mittel, 3, 5));
        assert_eq!("schwierig,2".parse(), vorgabe(Grad::Schwierig, 2, 2));
        assert_eq!("leicht".parse(), vorgabe(Grad::Leicht, 1, 1));
        assert_eq!("schwierig,2".parse::<Vorgabe>().unwrap().to_string(), "schwierig,2,2");
    }

    #[test]
    fn weist_ungueltige_vorgaben_ab() {
        for falsch in ["", "unmöglich", "mittel,", "mittel,x", "mittel,0", "mittel,-1", "mittel,5,3", "mittel,1,2,3"] {
            assert!(falsch.parse::<Vorgabe>().is_err(), "{falsch}");
        }
    }

    #[test]
    fn zaehlt_verschiedene_und_alle_anwendungen_des_grads() {
        // Zweimal Nr. 7 und einmal Nr. 10 sind mittel, Nr. 18 ist schwierig.
        let bewertung = Bewertung { grad: Some(Grad::Schwierig), anwendungen: [(1, 50), (7, 2), (10, 1), (18, 4)].into() };
        let erfuellt = |v: &str| v.parse::<Vorgabe>().unwrap().erfuellt(&bewertung);
        assert!(erfuellt("mittel,2,3") && erfuellt("schwierig,1,4"));
        assert!(!erfuellt("mittel,3") && !erfuellt("mittel,2,4") && !erfuellt("schwierig,2"));
    }
}
