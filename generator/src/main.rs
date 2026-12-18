use std::fs;
use std::path::PathBuf;
use std::process::ExitCode;
use std::time::{SystemTime, UNIX_EPOCH};

use clap::{Args, Parser, Subcommand};
use generator::erzeugung::{MAX_VERSUCHE, Muster, erzeuge_nach};
use generator::grad::{Bewertung, Grad, bewerte};
use generator::loeser::loesungen;
use generator::monat::{Monat, monatsdatei};
use generator::spielfeld::{format as kurzschreibweise, parse};
use generator::strategien::strategiename;
use generator::vorgabe::Vorgabe;
use generator::zufall::Zufall;

/// Erzeugt und bewertet Sudokurätsel für den solver
#[derive(Parser)]
#[command(version)]
struct Argumente {
    #[command(subcommand)]
    befehl: Befehl,
}

#[derive(Subcommand)]
enum Befehl {
    /// Erzeugt die Tagesrätsel eines Monats
    Monat(MonatArgumente),
    /// Erzeugt einzelne Rätsel mit einer Mindestzahl an Lösungsstrategien und gibt sie in Kurzschreibweise aus
    Raetsel(RaetselArgumente),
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

    /// Wie viele Strategien die Rätsel dieses Grads mindestens brauchen: verschiedene und Anwendungen insgesamt, z. B. mittel,4,6.
    /// Je Grad höchstens einmal; Grade ohne Angabe haben keine Mindestwerte
    #[arg(long = "grad", value_name = "GRAD[,VERSCHIEDENE[,GESAMT]]")]
    vorgaben: Vec<Vorgabe>,

    /// Verzeichnis für die Datei JJJJ-MM.json
    #[arg(long, value_name = "VERZEICHNIS", default_value = concat!(env!("CARGO_MANIFEST_DIR"), "/../solver/public/raetsel"))]
    ziel: PathBuf,

    /// Vorhandene Datei überschreiben
    #[arg(long)]
    force: bool,
}

#[derive(Args)]
struct RaetselArgumente {
    /// Grad und wie viele seiner Strategien mindestens nötig sind: verschiedene und Anwendungen insgesamt, z. B. mittel,3,5.
    /// Mehrfach angegeben erfüllt jedes Rätsel alle Vorgaben zugleich; der höchste Grad ist der des Rätsels
    #[arg(long = "grad", value_name = "GRAD[,VERSCHIEDENE[,GESAMT]]", required = true)]
    vorgaben: Vec<Vorgabe>,

    /// Anzahl der Rätsel
    #[arg(long, value_name = "ZAHL", default_value_t = 1)]
    anzahl: usize,

    /// Verteilung der Vorgaben auf dem Spielfeld
    #[arg(long, value_enum, default_value_t = Muster::Symmetrisch)]
    muster: Muster,

    /// Zahl, aus der die Rätsel entstehen; dieselbe Zahl liefert dieselben Rätsel [Standard: zufällig]
    #[arg(long, value_name = "ZAHL")]
    startwert: Option<u64>,
}

fn main() -> ExitCode {
    let ergebnis = match Argumente::parse().befehl {
        Befehl::Monat(argumente) => erzeuge_monat(&argumente),
        Befehl::Raetsel(argumente) => erzeuge_raetsel(&argumente),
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
    let MonatArgumente { monat, muster, vorgaben, ziel, force, .. } = argumente;
    let ziel = ziel.canonicalize().map_err(|e| format!("Verzeichnis {}: {e}", ziel.display()))?;
    let datei = ziel.join(format!("{monat}.json"));
    if datei.exists() && !force {
        return Err(format!("{} ist schon vorhanden. Mit --force wird sie überschrieben.", datei.display()));
    }
    let startwert = argumente.startwert.unwrap_or_else(zufaelliger_startwert);
    let inhalt = monatsdatei(*monat, *muster, vorgaben, startwert)?;
    fs::write(&datei, format!("{inhalt:#}\n")).map_err(|e| format!("{}: {e}", datei.display()))?;
    Ok(format!("{} geschrieben (Startwert {startwert}).", datei.display()))
}

/// Gibt jedes Rätsel aus, sobald es gefunden ist.
fn erzeuge_raetsel(argumente: &RaetselArgumente) -> Result<String, String> {
    let RaetselArgumente { vorgaben, anzahl, muster, .. } = argumente;
    let startwert = argumente.startwert.unwrap_or_else(zufaelliger_startwert);
    let zufall = &mut Zufall::neu(startwert);
    for _ in 0..*anzahl {
        let (raetsel, bewertung) = erzeuge_nach(vorgaben, *muster, zufall)
            .ok_or_else(|| format!("Nach {MAX_VERSUCHE} Versuchen kein passendes Rätsel gefunden. Niedrigere Zahlen bei --grad helfen."))?;
        println!("{}\n{}\n", kurzschreibweise(&raetsel), beschreibe_strategien(&bewertung));
    }
    Ok(format!("Startwert {startwert}"))
}

/// Eine Zeile je Grad mit seinen Strategien und der Anzahl ihrer Anwendungen.
fn beschreibe_strategien(bewertung: &Bewertung) -> String {
    let zeile = |grad: Grad| {
        let strategien: Vec<String> = bewertung.strategien(grad).map(|(nr, anzahl)| format!("{} {anzahl}", strategiename(nr))).collect();
        (!strategien.is_empty()).then(|| format!("  {}: {}", grad.name(), strategien.join(", ")))
    };
    Grad::ALLE.into_iter().filter_map(zeile).collect::<Vec<_>>().join("\n")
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
    let grad = bewertung.grad.map_or("unbekannt (das Rätsel hat genau eine Lösung, aber die vorhandenen Strategien führen nicht dorthin)", Grad::name);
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
    fn nennt_die_strategien_je_grad() {
        let raetsel = parse("79.5....6....6..29......3.....71..8.3.......7.1..98.....3......56..8....4....9.61").unwrap();
        let erwartet = "  leicht: Singles 57, Naked Pairs + Hidden Pairs 3, Pointing Pairs 3, Box/Line Reduction 3\n  \
            mittel: X-Wing 1, Chute Remote Pairs 1, Y-Wing 1, W-Wing 2, Rectangle Elimination 1, XYZ-Wing 1";
        assert_eq!(beschreibe_strategien(&bewerte(&raetsel)), erwartet);
    }

    #[test]
    fn ignoriert_leerraum() {
        let zeilenweise = RAETSEL.as_bytes().chunks(9).map(|z| str::from_utf8(z).unwrap()).collect::<Vec<_>>().join("\n");
        assert_eq!(beschreibe_grad(&zeilenweise), beschreibe_grad(RAETSEL));
    }

    #[test]
    fn nennt_bei_unbekanntem_grad_die_eindeutigkeit() {
        let ausgabe = beschreibe_grad(".....14..5.48....12..64...58.....15..2..8...6..61............9..3..7....6..2....8").unwrap();
        assert!(ausgabe.starts_with("Grad: unbekannt (das Rätsel hat genau eine Lösung"), "{ausgabe}");
    }

    #[test]
    fn weist_ungueltige_raetsel_ab() {
        assert!(beschreibe_grad("123").unwrap_err().contains("81 Zeichen"));
        assert!(beschreibe_grad(&"55".repeat(41)[..81]).unwrap_err().contains("nicht lösbar"));
        assert!(beschreibe_grad(&".".repeat(81)).unwrap_err().contains("mehrere Lösungen"));
    }
}
