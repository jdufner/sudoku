use super::gemeinsam::{Schritt, Stand, anzahl, gemeinsame_haeuser, mit_kandidat, ziffern};
use crate::spielfeld::ZELLEN;

/// BUG+1: Alle leeren Zellen haben zwei Kandidaten, nur eine hat drei. Entfiele dort die Ziffer, die in ihren
/// Häusern dreimal vorkommt, stünde jeder Kandidat in jedem Haus genau zweimal, und das Rätsel hätte zwei Lösungen.
pub fn bug_plus_1(stand: &Stand) -> Option<Schritt> {
    let mehr: Vec<_> = (0..ZELLEN).filter(|&i| !matches!(anzahl(stand.kandidaten[i]), 0 | 2)).collect();
    let [zelle] = mehr[..] else { return None };
    if anzahl(stand.kandidaten[zelle]) != 3 {
        return None;
    }
    for d in ziffern(stand.kandidaten[zelle]) {
        let mut ohne = stand.clone();
        ohne.kandidaten[zelle] &= !(1 << d);
        if (0..27).all(|haus| (1..=9).all(|z| matches!(mit_kandidat(haus, &ohne, 1 << z).len(), 0 | 2))) {
            let muster =
                Schritt { strategie: 6, haeuser: gemeinsame_haeuser(&[zelle]), zellen: vec![zelle], ziffern: 1 << d, ..Default::default() };
            return Some(muster.setzen(zelle, d));
        }
    }
    None
}
