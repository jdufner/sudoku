use crate::grad::{Bewertung, Grad, bewerte, ermittle_grad};
use crate::loeser::{eindeutig, zufaellige_loesung};
use crate::spielfeld::{Spielfeld, ZELLEN};
use crate::vorgabe::Vorgabe;
use crate::zufall::Zufall;

/// Wie die Vorgaben auf dem Spielfeld verteilt sind (OPL-0054).
#[derive(Clone, Copy, Debug, PartialEq, Eq, clap::ValueEnum)]
pub enum Muster {
    /// Um 180° gedreht sind dieselben Zellen belegt
    Symmetrisch,
    /// Keine Vorgabe ist überflüssig
    Minimal,
    /// Weder symmetrisch noch minimal, dafür mehr Vorgaben
    Frei,
}

/// Beim Muster "frei" gilt der Grad erst ab so wenigen Vorgaben. Sonst wäre ein fast volles Feld schon ein leichtes Rätsel.
pub const MAX_VORGABEN_FREI: usize = 32;

/// Erzeugt ein eindeutig lösbares Rätsel dieses Grads.
pub fn erzeuge(grad: Grad, muster: Muster, zufall: &mut Zufall) -> Spielfeld {
    loop {
        if let Some(raetsel) = versuche(grad, muster, zufall) {
            return raetsel;
        }
    }
}

/// Nach so vielen Versuchen ohne Treffer gelten die Vorgaben als unerfüllbar.
pub const MAX_VERSUCHE: usize = 30_000;

/// Erzeugt ein Rätsel, das alle Vorgaben zugleich erfüllt; der höchste genannte Grad ist sein Grad. None, wenn keines gefunden wird.
pub fn erzeuge_nach(vorgaben: &[Vorgabe], muster: Muster, zufall: &mut Zufall) -> Option<(Spielfeld, Bewertung)> {
    let grad = vorgaben.iter().map(|v| v.grad).max()?;
    (0..MAX_VERSUCHE).find_map(|_| {
        let feld = versuche(grad, muster, zufall)?;
        let bewertung = bewerte(&feld);
        vorgaben.iter().all(|v| v.erfuellt(&bewertung)).then_some((feld, bewertung))
    })
}

/// Leert ein volles Spielfeld in zufälliger Reihenfolge, solange die Lösung eindeutig bleibt; None, wenn der Grad nicht passt.
fn versuche(grad: Grad, muster: Muster, zufall: &mut Zufall) -> Option<Spielfeld> {
    let mut feld = zufaellige_loesung(zufall);
    // Zellen, die nur gemeinsam geleert werden.
    let mut gruppen: Vec<Vec<usize>> = match muster {
        Muster::Symmetrisch => (0..=ZELLEN / 2).map(|i| vec![i, ZELLEN - 1 - i]).collect(),
        Muster::Minimal | Muster::Frei => (0..ZELLEN).map(|i| vec![i]).collect(),
    };
    zufall.mische(&mut gruppen);
    for gruppe in gruppen {
        let vorher = feld;
        gruppe.iter().for_each(|&i| feld[i] = 0);
        if !eindeutig(&feld) {
            feld = vorher;
        } else if muster == Muster::Frei && feld.iter().filter(|&&d| d != 0).count() <= MAX_VORGABEN_FREI {
            match ermittle_grad(&feld) {
                Some(g) if g < grad => {}
                g => return (g == Some(grad)).then_some(feld),
            }
        }
    }
    (ermittle_grad(&feld) == Some(grad)).then_some(feld)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn raetsel(muster: Muster) -> Vec<Spielfeld> {
        let mut zufall = Zufall::neu(1);
        let mut alle = vec![];
        for grad in Grad::ALLE {
            for _ in 0..5 {
                let feld = erzeuge(grad, muster, &mut zufall);
                assert!(eindeutig(&feld));
                assert_eq!(ermittle_grad(&feld), Some(grad));
                alle.push(feld);
            }
        }
        alle
    }

    #[test]
    fn symmetrisch() {
        for feld in raetsel(Muster::Symmetrisch) {
            assert!((0..ZELLEN).all(|i| (feld[i] == 0) == (feld[ZELLEN - 1 - i] == 0)));
        }
    }

    #[test]
    fn minimal_hat_keine_ueberfluessige_vorgabe() {
        for feld in raetsel(Muster::Minimal) {
            for i in (0..ZELLEN).filter(|&i| feld[i] != 0) {
                let mut ohne = feld;
                ohne[i] = 0;
                assert!(!eindeutig(&ohne));
            }
        }
    }

    #[test]
    fn frei_haelt_die_hoechstzahl_der_vorgaben_ein() {
        for feld in raetsel(Muster::Frei) {
            assert!(feld.iter().filter(|&&d| d != 0).count() <= MAX_VORGABEN_FREI);
        }
    }

    #[test]
    fn gleicher_startwert_liefert_dasselbe_raetsel() {
        let neu = |startwert| erzeuge(Grad::Leicht, Muster::Symmetrisch, &mut Zufall::neu(startwert));
        assert_eq!(neu(7), neu(7));
        assert_ne!(neu(7), neu(8));
    }

    #[test]
    fn erfuellt_alle_vorgaben_zugleich() {
        let vorgaben = ["teuflisch,2,3", "schwierig,2,3"].map(|v| v.parse::<Vorgabe>().unwrap());
        let (feld, bewertung) = erzeuge_nach(&vorgaben, Muster::Symmetrisch, &mut Zufall::neu(1)).unwrap();
        assert!(eindeutig(&feld));
        assert_eq!(bewertung, bewerte(&feld));
        assert_eq!(bewertung.grad, Some(Grad::Teuflisch));
        assert!(vorgaben.iter().all(|v| v.erfuellt(&bewertung)));
    }
}
