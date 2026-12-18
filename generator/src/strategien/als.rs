use std::collections::BTreeMap;

use super::gemeinsam::{Maske, Schritt, Stand, anzahl, gemeinsame_nachbarn, ziffern};
use crate::spielfeld::{HAEUSER, ZELLEN};

/// Menge von Zellen, Bit i für Zelle i; so bleibt der Vergleich aller Paare von Gruppen schnell.
type Zellmenge = u128;

fn menge(zellen: &[usize]) -> Zellmenge {
    zellen.iter().fold(0, |m, &i| m | 1 << i)
}

/// Almost Locked Set: n Zellen eines Hauses mit zusammen n+1 Kandidaten.
struct Gruppe {
    haus: usize,
    zellen: Vec<usize>,
    m: Maske,
    menge: Zellmenge,
    /// Je Ziffer ihre Plätze in der Gruppe und die Zellen, die alle diese Plätze sehen.
    plaetze: [Zellmenge; 10],
    sicht: [Zellmenge; 10],
}

/// Alle Almost Locked Sets nach Größe, dann nach ihren Zellen.
fn gruppen(stand: &Stand) -> Vec<Gruppe> {
    let mut alle = BTreeMap::new();
    for (haus, zellen_im_haus) in HAEUSER.iter().enumerate() {
        let frei: Vec<usize> = zellen_im_haus.iter().copied().filter(|&i| stand.kandidaten[i] != 0).collect();
        for auswahl in 1..1u32 << frei.len() {
            let m = (0..frei.len()).filter(|k| auswahl & (1 << k) != 0).fold(0, |m, k| m | stand.kandidaten[frei[k]]);
            if anzahl(m) != auswahl.count_ones() as usize + 1 {
                continue;
            }
            let mut zellen: Vec<usize> = (0..frei.len()).filter(|k| auswahl & (1 << k) != 0).map(|k| frei[k]).collect();
            zellen.sort_unstable();
            alle.entry((zellen.len(), zellen.clone())).or_insert_with(|| {
                let (mut plaetze, mut sicht) = ([0; 10], [0; 10]);
                for d in ziffern(m) {
                    let mit: Vec<usize> = zellen.iter().copied().filter(|&i| stand.kandidaten[i] & (1 << d) != 0).collect();
                    plaetze[d as usize] = menge(&mit);
                    sicht[d as usize] = menge(&gemeinsame_nachbarn(&mit));
                }
                Gruppe { haus, menge: menge(&zellen), zellen, m, plaetze, sicht }
            });
        }
    }
    alle.into_values().collect()
}

/// Almost Locked Sets nach der Regel ALS-XZ: Zwei Gruppen ohne gemeinsame Zelle haben die Ziffern X und Z gemeinsam, und alle Plätze
/// von X in der einen sehen alle in der anderen. X fehlt also in einer Gruppe, und dort stehen alle übrigen Ziffern, auch Z. Z
/// entfällt in allen Zellen, die jeden Platz von Z in beiden sehen. Es gilt das Paar mit den wenigsten Zellen, dann das erste.
pub fn almost_locked_sets(stand: &Stand) -> Option<Schritt> {
    let alle = gruppen(stand);
    let mut beste: Option<Schritt> = None;
    for (k, a) in alle.iter().enumerate() {
        for b in &alle[k + 1..] {
            if beste.as_ref().is_some_and(|s| a.zellen.len() + b.zellen.len() >= s.zellen.len()) {
                break;
            }
            let gemeinsam = a.m & b.m;
            if anzahl(gemeinsam) < 2 || a.menge & b.menge != 0 {
                continue;
            }
            for x in ziffern(gemeinsam).filter(|&x| b.plaetze[x as usize] & !a.sicht[x as usize] == 0) {
                let mut werte = vec![];
                for z in ziffern(gemeinsam).filter(|&z| z != x) {
                    let ziele = a.sicht[z as usize] & b.sicht[z as usize];
                    werte.extend((0..ZELLEN).filter(|&i| ziele & (1 << i) != 0 && stand.kandidaten[i] & (1 << z) != 0).map(|i| (i, z)));
                }
                let muster = Schritt {
                    strategie: 33,
                    haeuser: [a, b].iter().filter(|g| g.zellen.len() > 1).map(|g| g.haus).collect(),
                    zellen: [a.zellen.as_slice(), &b.zellen].concat(),
                    gruppen: Some(vec![a.zellen.clone(), b.zellen.clone()]),
                    ziffern: werte.iter().fold(1 << x, |m, &(_, z)| m | 1 << z),
                    ..Default::default()
                };
                if let Some(schritt) = muster.entferne_werte(werte, stand) {
                    beste = Some(schritt);
                    break;
                }
            }
        }
    }
    beste
}
