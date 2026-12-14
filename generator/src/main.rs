use std::fs;
use std::path::PathBuf;
use std::process::ExitCode;
use std::time::{SystemTime, UNIX_EPOCH};

use clap::{Args, Parser, Subcommand};
use generator::erzeugung::Muster;
use generator::grad::{Grad, bewerte};
use generator::loeser::loesungen;
use generator::monat::{Monat, monatsdatei};
use generator::spielfeld::parse;
use generator::strategien::strategiename;
use generator::zufall::Zufall;

/// Erzeugt und bewertet Sudokurätsel für den solver
#[derive(Parser)]
struct Argumente {
    #[command(subcommand)]
    befehl: Befehl,
}

#[derive(Subcommand)]
enum Befehl {
    /// Erzeugt die Tagesrätsel eines Monats
    Monat(MonatArgumente),
    /// Bestimmt den Schwierigkeitsgrad eines Rätsels und zählt die angewendeten Lösungsstrategien
    Grad {
        /// Rätsel in Kurzschreibweise: 81 Zeichen, leere Zellen als "." oder "0"
        #[arg(value_name = "RÄTSEL")]
        raetsel: String,
    },
}

#[derive(Args)]
struct MonatArgumente {
    /// Monat der Rätsel, z. B. 2027-01
    #[arg(value_name = "JJJJ-MM")]
    monat: Monat,

    /// Verteilung der Vorgaben auf dem Spielfeld
    #[arg(long, value_enum, default_value_t = Muster::Symmetrisch)]
    muster: Muster,

    /// Zahl, aus der die Rätsel entstehen; dieselbe Zahl liefert dieselben Rätsel [Standard: zufällig]
    #[arg(long, value_name = "ZAHL")]
    startwert: Option<u64>,

    /// Verzeichnis für die Datei JJJJ-MM.json
    #[arg(long, value_name = "VERZEICHNIS", default_value = concat!(env!("CARGO_MANIFEST_DIR"), "/../solver/public/raetsel"))]
    ziel: PathBuf,

    /// Vorhandene Datei überschreiben
    #[arg(long)]
    force: bool,
}

fn main() -> ExitCode {
    let ergebnis = match Argumente::parse().befehl {
        Befehl::Monat(argumente) => erzeuge_monat(&argumente),
        Befehl::Grad { raetsel } => beschreibe_grad(&raetsel),
    };
    match ergebnis {
        Ok(ausgabe) => {
            println!("{ausgabe}");
            ExitCode::SUCCESS
        }
        Err(fehler) => {
            eprintln!("Fehler: {fehler}");
            ExitCode::FAILURE
        }
    }
}

fn erzeuge_monat(argumente: &MonatArgumente) -> Result<String, String> {
    let MonatArgumente { monat, muster, ziel, force, .. } = argumente;
    let ziel = ziel.canonicalize().map_err(|e| format!("Verzeichnis {}: {e}", ziel.display()))?;
    let datei = ziel.join(format!("{monat}.json"));
    if datei.exists() && !force {
        return Err(format!("{} ist schon vorhanden. Mit --force wird sie überschrieben.", datei.display()));
    }
    let startwert = argumente.startwert.unwrap_or_else(zufaelliger_startwert);
    let inhalt = monatsdatei(*monat, *muster, &mut Zufall::neu(startwert));
    fs::write(&datei, format!("{inhalt:#}\n")).map_err(|e| format!("{}: {e}", datei.display()))?;
    Ok(format!("{} geschrieben (Startwert {startwert}).", datei.display()))
}

fn zufaelliger_startwert() -> u64 {
    SystemTime::now().duration_since(UNIX_EPOCH).map_or(0, |d| d.as_nanos() as u64)
}

fn beschreibe_grad(raetsel: &str) -> Result<String, String> {
    let ohne_leerraum: String = raetsel.split_whitespace().collect();
    let vorgaben = parse(&ohne_leerraum).ok_or("Das Rätsel braucht genau 81 Zeichen aus 1–9, \".\" oder \"0\".")?;
    match loesungen(&vorgaben, 2).len() {
        0 => return Err("Das Rätsel ist nicht lösbar.".into()),
        1 => {}
        _ => return Err("Das Rätsel hat mehrere Lösungen.".into()),
    }
    let bewertung = bewerte(&vorgaben);
    let grad = bewertung.grad.map_or("unbekannt (die vorhandenen Strategien führen nicht bis zur Lösung)", Grad::name);
    let mut zeilen = vec![format!("Grad: {grad}"), String::new(), "Anzahl  Nr.  Strategie".into()];
    zeilen.extend(bewertung.anwendungen.iter().map(|(&nr, anzahl)| format!("{anzahl:>6}  {nr:>3}  {}", strategiename(nr))));
    Ok(zeilen.join("\n"))
}

#[cfg(test)]
mod tests {
    use super::*;

    const RAETSEL: &str = "3..967..1.4.3.2.8..2.....7..7.....9....873...5...1...3..47.51..9.5...2.78..621..4";

    #[test]
    fn nennt_grad_und_anzahl_je_strategie() {
        let ausgabe = beschreibe_grad(RAETSEL).unwrap();
        assert!(ausgabe.starts_with("Grad: leicht\n"));
        assert!(ausgabe.contains("    49    1  Singles"), "{ausgabe}");
    }

    #[test]
    fn ignoriert_leerraum() {
        let zeilenweise = RAETSEL.as_bytes().chunks(9).map(|z| str::from_utf8(z).unwrap()).collect::<Vec<_>>().join("\n");
        assert_eq!(beschreibe_grad(&zeilenweise), beschreibe_grad(RAETSEL));
    }

    #[test]
    fn weist_ungueltige_raetsel_ab() {
        assert!(beschreibe_grad("123").unwrap_err().contains("81 Zeichen"));
        assert!(beschreibe_grad(&"55".repeat(41)[..81]).unwrap_err().contains("nicht lösbar"));
        assert!(beschreibe_grad(&".".repeat(81)).unwrap_err().contains("mehrere Lösungen"));
    }
}
