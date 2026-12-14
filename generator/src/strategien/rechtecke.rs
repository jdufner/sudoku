use super::gemeinsam::{Schritt, Stand, gemeinsame_haeuser, gruppen, mit_kandidat};
use crate::spielfeld::{HAEUSER, block, sieht};

/// Unique Rectangle Typ 1: Drei Ecken enthalten nur a/b. Stünde a oder b auch in der vierten, gäbe es zwei Lösungen.
pub fn unique_rectangle_1(stand: &Stand) -> Option<Schritt> {
    let rechtecke = rechtecke();
    for m in gruppen(2) {
        for ecken in &rechtecke {
            let (paare, andere): (Vec<_>, Vec<_>) = ecken.iter().partition(|&&i| stand.kandidaten[i] == m);
            let [vierte] = andere[..] else { continue };
            if stand.kandidaten[vierte] & m != m {
                continue;
            }
            let haeuser = (18..27).filter(|&b| ecken.iter().any(|i| HAEUSER[b].contains(i))).collect();
            let muster = Schritt { strategie: 8, haeuser, zellen: [paare, vec![vierte]].concat(), ziffern: m, ..Default::default() };
            return muster.entfernen([vierte], stand, m);
        }
    }
    None
}

/// Alle Rechtecke aus zwei Zeilen und zwei Spalten in genau zwei Blöcken, Ecken zeilenweise.
fn rechtecke() -> Vec<[usize; 4]> {
    let mut alle = vec![];
    for z1 in 0..9 {
        for z2 in z1 + 1..9 {
            for s1 in 0..9 {
                for s2 in s1 + 1..9 {
                    if (z1 / 3 == z2 / 3) != (s1 / 3 == s2 / 3) {
                        alle.push([z1 * 9 + s1, z1 * 9 + s2, z2 * 9 + s1, z2 * 9 + s2]);
                    }
                }
            }
        }
    }
    alle
}

/// Rectangle Elimination: Die Ziffer hat auf einer Linie nur zwei Plätze, Partner und Angel. Stünde sie in einer dritten
/// Zelle auf der Querlinie der Angel, stünde sie auch im Partner, und im Block der vierten Ecke bliebe kein Platz für sie.
pub fn rectangle_elimination(stand: &Stand) -> Option<Schritt> {
    for d in 1..=9 {
        let m = 1 << d;
        for linie in 0..18 {
            let [p, q] = mit_kandidat(linie, stand, m)[..] else { continue };
            if block(p) == block(q) {
                continue;
            }
            for (angel, partner) in [(p, q), (q, p)] {
                let querlinie = gemeinsame_haeuser(&[angel]).into_iter().find(|&h| h != linie && h < 18)?;
                for ziel in mit_kandidat(querlinie, stand, m) {
                    if block(ziel) == block(angel) {
                        continue;
                    }
                    // Der Block, der mit denen der drei Zellen ein Rechteck bildet: Etage und Turm kommen je zweimal vor.
                    let ecke = 18 + block(partner) + block(ziel) - block(angel);
                    let im_eckblock = mit_kandidat(ecke, stand, m);
                    if im_eckblock.is_empty() || !im_eckblock.iter().all(|&i| sieht(i, partner) || sieht(i, ziel)) {
                        continue;
                    }
                    let muster = Schritt {
                        strategie: 12,
                        haeuser: vec![linie, querlinie, ecke],
                        zellen: vec![partner, angel, ziel],
                        ziffern: m,
                        ..Default::default()
                    };
                    return muster.entfernen([ziel], stand, m);
                }
            }
        }
    }
    None
}
