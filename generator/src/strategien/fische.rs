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

/// Finned X-Wing und Finned Swordfish: wie der Fisch mit n Linien, aber einige Plätze der Ziffer, die Flossen, liegen außerhalb der n kreuzenden Linien,
/// alle in einem Block. Steht die Ziffer in keiner Flosse, gilt der Fisch; sonst steht sie in diesem Block. In beiden Fällen entfällt
/// sie dort, wo sich der Block und die kreuzenden Linien schneiden. Ecken dürfen fehlen (Sashimi).
pub fn flossenfisch(stand: &Stand, strategie: u8, n: usize) -> Option<Schritt> {
    for d in 1..=9 {
        let m = 1 << d;
        for (linien, quer) in [(0..9, 9..18), (9..18, 0..9)] {
            let moeglich: Vec<usize> = linien.filter(|&l| mit_kandidat(l, stand, m).len() >= 2).collect();
            for basis in auswahlen(&moeglich, n) {
                let mut zellen: Vec<_> = basis.iter().flat_map(|&l| mit_kandidat(l, stand, m)).collect();
                zellen.sort_unstable();
                let beruehrt: Vec<usize> = quer.clone().filter(|&q| HAEUSER[q].iter().any(|i| zellen.contains(i))).collect();
                for decke in auswahlen(&beruehrt, n) {
                    let in_decke = |i: &usize| decke.iter().any(|&q| HAEUSER[q].contains(i));
                    let flossen: Vec<usize> = zellen.iter().copied().filter(|i| !in_decke(i)).collect();
                    let Some(block) = (18..27).find(|&b| !flossen.is_empty() && flossen.iter().all(|i| HAEUSER[b].contains(i))) else {
                        continue;
                    };
                    let ziele: Vec<usize> = HAEUSER[block].into_iter().filter(|i| in_decke(i) && !zellen.contains(i)).collect();
                    let haeuser = [basis.as_slice(), &decke, &[block]].concat();
                    let muster =
                        Schritt { strategie, haeuser, zellen: zellen.clone(), flossen: Some(flossen), ziffern: m, ..Default::default() };
                    if let Some(schritt) = muster.entfernen(ziele, stand, m) {
                        return Some(schritt);
                    }
                }
            }
        }
    }
    None
}
