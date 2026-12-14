use super::gemeinsam::{Schritt, Stand, Variante, mit_kandidat};
use crate::spielfeld::ZELLEN;

/// Eine Zelle hat nur noch einen Kandidaten.
pub fn naked_single(stand: &Stand) -> Option<Schritt> {
    for d in 1..=9 {
        if let Some(i) = (0..ZELLEN).find(|&i| stand.kandidaten[i] == 1 << d) {
            let muster = Schritt { strategie: 1, variante: Some(Variante::Naked), zellen: vec![i], ziffern: 1 << d, ..Default::default() };
            return Some(muster.setzen(i, d));
        }
    }
    None
}

/// Eine Ziffer hat in einem Haus nur noch einen Platz.
pub fn hidden_single(stand: &Stand) -> Option<Schritt> {
    for d in 1..=9 {
        for haus in 0..27 {
            if let [i] = mit_kandidat(haus, stand, 1 << d)[..] {
                let muster = Schritt {
                    strategie: 1,
                    variante: Some(Variante::Hidden),
                    haeuser: vec![haus],
                    zellen: vec![i],
                    ziffern: 1 << d,
                    ..Default::default()
                };
                return Some(muster.setzen(i, d));
            }
        }
    }
    None
}
