//! Monatsdatei raetsel/JJJJ-MM.json: je Tag und Grad ein Rätsel in Kurzschreibweise mit den nötigen Strategien (REQ-0020).
use std::{fmt, str::FromStr};

use clap::ValueEnum;
use serde_json::{Map, Value, json};

use crate::erzeugung::{Muster, erzeuge};
use crate::grad::{Grad, bewerte};
use crate::spielfeld::{Spielfeld, format};
use crate::strategien::strategiename;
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

/// Erzeugt den Inhalt der Monatsdatei. Vorne stehen Startwert und Muster, damit sich die Datei genau so neu erzeugen lässt; den
/// Startwert als Text, weil JavaScript so große Zahlen nicht genau darstellt.
pub fn monatsdatei(monat: Monat, muster: Muster, startwert: u64) -> Value {
    let zufall = &mut Zufall::neu(startwert);
    let mut tage = Map::new();
    let muster_name = muster.to_possible_value().expect("jedes Muster hat einen Namen").get_name().to_string();
    tage.insert("erzeugung".into(), json!({ "startwert": startwert.to_string(), "muster": muster_name }));
    for tag in 1..=monat.tage() {
        let raetsel: Map<String, Value> = Grad::ALLE
            .iter()
            .map(|&grad| (grad.name().into(), eintrag(&erzeuge(grad, muster, zufall))))
            .collect();
        tage.insert(format!("{monat}-{tag:02}"), raetsel.into());
    }
    tage.into()
}

/// Das Rätsel und die Anzahl der Schritte je Strategie, die zu seiner Lösung nötig sind.
fn eintrag(raetsel: &Spielfeld) -> Value {
    let strategien: Map<String, Value> =
        bewerte(raetsel).anwendungen.iter().map(|(&nr, &anzahl)| (strategiename(nr).into(), anzahl.into())).collect();
    json!({ "raetsel": format(raetsel), "strategien": strategien })
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::spielfeld::parse;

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
    fn nennt_die_strategien_in_der_reihenfolge_der_uebersicht() {
        let raetsel = "..3.1..6....9.....5.1....79.1.28..9...........7..31.5.96....4.2.....3....5..4.9..";
        let erwartet = json!({
            "raetsel": raetsel,
            "strategien": {
                "Singles": 57, "Naked Pairs + Hidden Pairs": 2, "Pointing Pairs": 5, "X-Wing": 1, "Chute Remote Pairs": 1, "W-Wing": 1,
            },
        });
        // Als Text verglichen, damit auch die Reihenfolge zählt.
        assert_eq!(eintrag(&parse(raetsel).unwrap()).to_string(), erwartet.to_string());
    }

    #[test]
    fn enthaelt_je_tag_und_grad_ein_raetsel() {
        let datei = monatsdatei("2027-02".parse().unwrap(), Muster::Symmetrisch, 1);
        let mut eintraege = datei.as_object().unwrap().iter();
        assert_eq!(eintraege.next().unwrap(), (&"erzeugung".to_string(), &json!({ "startwert": "1", "muster": "symmetrisch" })));
        let tage: Vec<_> = eintraege.collect();
        assert_eq!(tage.len(), 28);
        assert_eq!(tage[0].0, "2027-02-01");
        for (_, tag) in tage {
            assert_eq!(tag.as_object().unwrap().keys().collect::<Vec<_>>(), ["leicht", "schwierig", "teuflisch"]);
            assert_eq!(tag["leicht"]["raetsel"].as_str().unwrap().len(), 81);
        }
    }
}
