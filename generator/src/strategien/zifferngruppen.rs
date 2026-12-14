use super::gemeinsam::{Schritt, Stand, Variante, gemeinsame_haeuser, gruppen, mit_kandidat, rest, ziffern};
use crate::spielfeld::HAEUSER;

/// Naked Pair, Triple und Quad: n Zellen eines Hauses enthalten nur n verschiedene Ziffern.
pub fn naked(stand: &Stand, strategie: u8, n: usize) -> Option<Schritt> {
    for m in gruppen(n) {
        for haus in HAEUSER {
            let zellen: Vec<_> = haus.into_iter().filter(|&i| stand.kandidaten[i] != 0 && stand.kandidaten[i] & !m == 0).collect();
            if zellen.len() != n {
                continue;
            }
            let haeuser = gemeinsame_haeuser(&zellen);
            let ziele = rest(&haeuser, &zellen);
            let muster = Schritt { strategie, variante: Some(Variante::Naked), haeuser, zellen, ziffern: m, ..Default::default() };
            if let Some(schritt) = muster.entfernen(ziele, stand, m) {
                return Some(schritt);
            }
        }
    }
    None
}

/// Hidden Pair, Triple und Quad: n Ziffern stehen in einem Haus nur noch in n Zellen.
pub fn hidden(stand: &Stand, strategie: u8, n: usize) -> Option<Schritt> {
    for m in gruppen(n) {
        for haus in 0..27 {
            let zellen = mit_kandidat(haus, stand, m);
            // Eine im Haus schon gesetzte Ziffer gehört zu keinem Muster.
            if zellen.len() != n || !ziffern(m).all(|d| zellen.iter().any(|&i| stand.kandidaten[i] & (1 << d) != 0)) {
                continue;
            }
            let ziele = zellen.clone();
            let muster = Schritt { strategie, variante: Some(Variante::Hidden), haeuser: vec![haus], zellen, ziffern: m, ..Default::default() };
            if let Some(schritt) = muster.entfernen(ziele, stand, !m) {
                return Some(schritt);
            }
        }
    }
    None
}
