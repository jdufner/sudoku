use super::gemeinsam::{Schritt, Stand, auswahlen, mit_kandidat, rest};
use crate::spielfeld::HAEUSER;

/// X-Wing, Swordfish und Jellyfish: Eine Ziffer steht in n Zeilen nur in n Spalten, also in diesen Spalten
/// nur in den n Zeilen; ebenso mit vertauschten Zeilen und Spalten.
pub fn fisch(stand: &Stand, strategie: u8, n: usize) -> Option<Schritt> {
    for d in 1..=9 {
        let m = 1 << d;
        for (linien, quer) in [(0..9, 9..18), (9..18, 0..9)] {
            let moeglich: Vec<usize> = linien.filter(|&l| (2..=n).contains(&mit_kandidat(l, stand, m).len())).collect();
            for basis in auswahlen(&moeglich, n) {
                let mut zellen: Vec<_> = basis.iter().flat_map(|&l| mit_kandidat(l, stand, m)).collect();
                zellen.sort_unstable();
                let decke: Vec<usize> = quer.clone().filter(|&q| HAEUSER[q].iter().any(|i| zellen.contains(i))).collect();
                if decke.len() != n {
                    continue;
                }
                let ziele = rest(&decke, &zellen);
                let muster = Schritt { strategie, haeuser: [basis, decke].concat(), zellen, ziffern: m, ..Default::default() };
                if let Some(schritt) = muster.entfernen(ziele, stand, m) {
                    return Some(schritt);
                }
            }
        }
    }
    None
}
