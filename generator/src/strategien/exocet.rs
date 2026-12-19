use super::gemeinsam::{Schritt, Stand, anzahl, ziffern};
use crate::spielfeld::HAEUSER;

/// Stellen einer Linie in einem Block: zwei Basiszellen und die freie Zelle dazwischen oder daneben.
const BASIS: [[usize; 3]; 3] = [[0, 1, 2], [0, 2, 1], [1, 2, 0]];

/// Exocet: Zwei Basiszellen einer Linie in einem Block haben zusammen drei oder vier Kandidaten. In den anderen beiden Blöcken des Bands
/// liegt je eine Zielzelle, beide in verschiedenen Linien neben der Basislinie. Drei Querlinien laufen durch die Zielzellen und die freie
/// Zelle neben der Basis. Im Band haben die Basisziffern dort nur in den Zielzellen Platz, außerhalb jede höchstens zweimal. Jede
/// der beiden Ziffern der Basis steht aber in allen drei Querlinien, also auch in einer Zielzelle; alles andere entfällt dort. Es gilt
/// das erste Muster, das etwas entfernt: nach Basislinie, Basiszellen, dann Zielzellen (OPL-0079).
pub fn exocet(stand: &Stand) -> Option<Schritt> {
    // Ob in der Zelle eine Ziffer der Maske steht oder stehen kann.
    let hat = |i: usize, m| (stand.kandidaten[i] | 1 << stand.werte[i]) & m != 0;
    for linie in 0..18 {
        // Zellen nach Linie und Querlinie; die Linien sind erst Zeilen, dann Spalten.
        let richtung = linie / 9 * 9;
        let zelle = |l: usize, quer: usize| HAEUSER[richtung + l][quer];
        let (r, band) = (linie % 9, linie % 9 / 3);
        for b in 0..3 {
            for [p, q, frei] in BASIS.map(|stellen| stellen.map(|k| b * 3 + k)) {
                let basis = [zelle(r, p), zelle(r, q)];
                let m = stand.kandidaten[basis[0]] | stand.kandidaten[basis[1]];
                if basis.iter().any(|&i| stand.werte[i] != 0) || !(3..=4).contains(&anzahl(m)) {
                    continue;
                }
                let neben: Vec<usize> = (band * 3..band * 3 + 3).filter(|&l| l != r).collect();
                let quer = |nr: usize| (0..9).filter(move |k| k / 3 == (0..3).filter(|&x| x != b).nth(nr).unwrap());
                for (l1, l2) in [(neben[0], neben[1]), (neben[1], neben[0])] {
                    for q1 in quer(0) {
                        for q2 in quer(1) {
                            let ziele = [zelle(l1, q1), zelle(l2, q2)];
                            if ziele.iter().any(|&i| stand.werte[i] != 0) || hat(zelle(l2, q1), m) || hat(zelle(l1, q2), m) {
                                continue;
                            }
                            // Außerhalb des Bands je Querlinie die Linien, in denen die Ziffer steht oder stehen kann.
                            let dreimal = |d: u8| {
                                let [x, y, z] = [frei, q1, q2]
                                    .map(|k| (0..9).filter(|&l| l / 3 != band && hat(zelle(l, k), 1 << d)).collect::<Vec<_>>());
                                x.iter().any(|a| y.iter().any(|b| a != b && z.iter().any(|c| c != a && c != b)))
                            };
                            if ziffern(m).any(dreimal) {
                                continue;
                            }
                            let muster = Schritt {
                                strategie: 29,
                                haeuser: [frei, q1, q2].map(|k| 9 - richtung + k).to_vec(),
                                zellen: [basis, ziele].concat(),
                                ziffern: m,
                                ..Default::default()
                            };
                            if let Some(schritt) = muster.entfernen(ziele, stand, !m) {
                                return Some(schritt);
                            }
                        }
                    }
                }
            }
        }
    }
    None
}
