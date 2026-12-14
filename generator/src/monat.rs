//! Monatsdatei raetsel/JJJJ-MM.json: je Tag und Grad ein Rätsel in Kurzschreibweise (REQ-0020).
use std::{fmt, str::FromStr};

use serde_json::{Map, Value, json};

use crate::erzeugung::{Muster, erzeuge};
use crate::grad::Grad;
use crate::spielfeld::format;
use crate::zufall::Zufall;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct Monat {
    jahr: u16,
    monat: u8,
}

impl Monat {
    pub fn tage(self) -> u8 {
        let schaltjahr = self.jahr.is_multiple_of(4) && (!self.jahr.is_multiple_of(100) || self.jahr.is_multiple_of(400));
        match self.monat {
            2 if schaltjahr => 29,
            2 => 28,
            4 | 6 | 9 | 11 => 30,
            _ => 31,
        }
    }
}

impl fmt::Display for Monat {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{:04}-{:02}", self.jahr, self.monat)
    }
}

impl FromStr for Monat {
    type Err = String;

    fn from_str(text: &str) -> Result<Self, String> {
        let gelesen = text.split_once('-').and_then(|(j, m)| Some(Monat { jahr: j.parse().ok()?, monat: m.parse().ok()? }));
        match gelesen {
            Some(m) if (1..=12).contains(&m.monat) && m.to_string() == text => Ok(m),
            _ => Err("Der Monat braucht die Form JJJJ-MM, z. B. 2027-01.".into()),
        }
    }
}

/// Erzeugt den Inhalt der Monatsdatei.
pub fn monatsdatei(monat: Monat, muster: Muster, zufall: &mut Zufall) -> Value {
    let mut tage = Map::new();
    for tag in 1..=monat.tage() {
        let raetsel: Map<String, Value> = Grad::ALLE
            .iter()
            .map(|&grad| (grad.name().into(), json!({ "raetsel": format(&erzeuge(grad, muster, zufall)) })))
            .collect();
        tage.insert(format!("{monat}-{tag:02}"), raetsel.into());
    }
    tage.into()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn liest_nur_gueltige_monate() {
        assert_eq!("2027-01".parse::<Monat>().unwrap().to_string(), "2027-01");
        for falsch in ["2027-13", "2027-00", "2027-1", "27-01", "2027", "2027-01-01", "abc"] {
            assert!(falsch.parse::<Monat>().is_err(), "{falsch}");
        }
    }

    #[test]
    fn kennt_die_laenge_der_monate() {
        let tage = |m: &str| m.parse::<Monat>().unwrap().tage();
        assert_eq!([tage("2027-01"), tage("2027-02"), tage("2028-02"), tage("2100-02"), tage("2027-04")], [31, 28, 29, 28, 30]);
    }

    #[test]
    fn enthaelt_je_tag_und_grad_ein_raetsel() {
        let datei = monatsdatei("2027-02".parse().unwrap(), Muster::Symmetrisch, &mut Zufall::neu(1));
        let tage = datei.as_object().unwrap();
        assert_eq!(tage.len(), 28);
        assert_eq!(tage.keys().next().unwrap(), "2027-02-01");
        for tag in tage.values() {
            assert_eq!(tag.as_object().unwrap().keys().collect::<Vec<_>>(), ["leicht", "schwierig"]);
            assert_eq!(tag["leicht"]["raetsel"].as_str().unwrap().len(), 81);
        }
    }
}
