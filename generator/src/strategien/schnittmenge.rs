use std::ops::Range;

use super::gemeinsam::{Schritt, Stand, gemeinsame_haeuser, mit_kandidat, rest};

pub fn pointing_pairs(stand: &Stand) -> Option<Schritt> {
    schnittmenge(stand, 3, 18..27)
}

pub fn box_line_reduction(stand: &Stand) -> Option<Schritt> {
    schnittmenge(stand, 4, 0..18)
}

/// Eine Ziffer liegt in einem Haus auf der Schnittmenge mit einem zweiten fest und entfällt in dessen Rest.
fn schnittmenge(stand: &Stand, strategie: u8, haeuser: Range<usize>) -> Option<Schritt> {
    for d in 1..=9 {
        let m = 1 << d;
        for haus in haeuser.clone() {
            let zellen = mit_kandidat(haus, stand, m);
            if zellen.len() < 2 {
                continue;
            }
            let Some(anderes) = gemeinsame_haeuser(&zellen).into_iter().find(|&h| h != haus) else { continue };
            let ziele = rest(&[anderes], &zellen);
            let muster = Schritt { strategie, haeuser: vec![haus, anderes], zellen, ziffern: m, ..Default::default() };
            if let Some(schritt) = muster.entfernen(ziele, stand, m) {
                return Some(schritt);
            }
        }
    }
    None
}
