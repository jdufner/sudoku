use super::gemeinsam::{Maske, Schritt, Stand, anzahl, auswahlen, ziffern};
use crate::spielfeld::HAEUSER;

fn maske(zellen: &[usize], stand: &Stand) -> Maske {
    zellen.iter().fold(0, |m, &i| m | stand.kandidaten[i])
}

/// Almost Locked Sets aus den Zellen von haus ohne die von ohne, deren Ziffern alle in m liegen, nach Größe.
fn gruppen(haus: usize, ohne: usize, m: Maske, stand: &Stand) -> Vec<Vec<usize>> {
    let passt = |&i: &usize| !HAEUSER[ohne].contains(&i) && stand.kandidaten[i] != 0 && stand.kandidaten[i] & !m == 0;
    let frei: Vec<usize> = HAEUSER[haus].into_iter().filter(passt).collect();
    (1..=frei.len()).flat_map(|n| auswahlen(&frei, n)).filter(|g| anzahl(maske(g, stand)) == g.len() + 1).collect()
}

/// Sue-De-Coq: zwei oder drei Zellen im Schnitt einer Linie mit einem Block, dazu je ein Almost Locked Set nur in der Linie und nur
/// im Block. Deren Ziffern kommen alle im Schnitt vor und sind verschieden, und insgesamt gibt es so viele Ziffern wie Zellen. Keine
/// Ziffer kann doppelt stehen, also steht jede genau einmal darin: Die der Linie entfallen im Rest der Linie, die des Blocks im Rest
/// des Blocks, die übrigen in beiden. Es gilt das Muster mit den wenigsten Zellen, dann das erste.
pub fn sue_de_coq(stand: &Stand) -> Option<Schritt> {
    let mut beste: Option<Schritt> = None;
    for linie in 0..18 {
        for block in 18..27 {
            let schnitt: Vec<usize> =
                HAEUSER[linie].into_iter().filter(|i| HAEUSER[block].contains(i) && stand.kandidaten[*i] != 0).collect();
            for mitte in [auswahlen(&schnitt, 2), auswahlen(&schnitt, 3)].concat() {
                let m = maske(&mitte, stand);
                if anzahl(m) < mitte.len() + 2 {
                    continue;
                }
                let im_block = gruppen(block, linie, m, stand);
                for a in gruppen(linie, block, m, stand) {
                    for b in &im_block {
                        let zellen = [mitte.as_slice(), &a, b].concat();
                        let (ma, mb) = (maske(&a, stand), maske(b, stand));
                        if ma & mb != 0 || anzahl(m) != zellen.len() || beste.as_ref().is_some_and(|s| s.zellen.len() <= zellen.len()) {
                            continue;
                        }
                        let mut werte = vec![];
                        for (haus, weg) in [(linie, m & !mb), (block, m & !ma)] {
                            for i in HAEUSER[haus].into_iter().filter(|i| !zellen.contains(i)) {
                                werte.extend(ziffern(weg).map(|d| (i, d)));
                            }
                        }
                        let muster = Schritt {
                            strategie: 35,
                            haeuser: vec![linie, block],
                            zellen,
                            gruppen: Some(vec![mitte.clone(), a.clone(), b.clone()]),
                            ziffern: m,
                            ..Default::default()
                        };
                        if let Some(schritt) = muster.entferne_werte(werte, stand) {
                            beste = Some(schritt);
                        }
                    }
                }
            }
        }
    }
    beste
}
