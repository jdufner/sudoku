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

/// Fund von death_blossom: Zahl der Zellen, Stammzelle, Blätter und zu entfernende Kandidaten.
type Bluete<'a> = (usize, usize, Vec<&'a Gruppe>, Vec<(usize, u8)>);

/// Death Blossom: Zu jedem Kandidaten der Stammzelle gehört eine Gruppe, das Blütenblatt, in der die Stammzelle alle Plätze dieses
/// Kandidaten sieht. Die Blätter überschneiden sich nicht und enthalten alle eine Ziffer Z, die der Stammzelle fehlt. Stünde Z in
/// einer Zelle, die alle ihre Plätze in den Blättern sieht, stünden dort alle übrigen Ziffern, und der Stammzelle bliebe keine. Es
/// gilt das Muster mit den wenigsten Zellen, dann die erste Stammzelle, dann die ersten Blätter (OPL-0077).
pub fn death_blossom(stand: &Stand) -> Option<Schritt> {
    let alle = gruppen(stand);
    let mut beste: Option<Bluete> = None;
    for stamm in (0..ZELLEN).filter(|&i| matches!(stand.kandidaten[i].count_ones(), 2 | 3)) {
        let m = stand.kandidaten[stamm];
        let auswahl: Vec<Vec<&Gruppe>> = ziffern(m)
            .map(|d| alle.iter().filter(|g| g.m & (1 << d) != 0 && g.m & !m != 0 && g.sicht[d as usize] & (1 << stamm) != 0).collect())
            .collect();
        let ziele: Vec<(u8, Zellmenge)> = (1..=9)
            .filter(|z| m & (1 << z) == 0)
            .map(|z| (z, (0..ZELLEN).filter(|&i| stand.kandidaten[i] & (1 << z) != 0).fold(0, |m, i| m | 1 << i)))
            .collect();
        ergaenze(stamm, &auswahl, &mut vec![], 1 << stamm, 1, &ziele, &mut beste);
    }
    let (_, stamm, blaetter, werte) = beste?;
    let muster = Schritt {
        strategie: 34,
        haeuser: blaetter.iter().filter(|g| g.zellen.len() > 1).map(|g| g.haus).collect(),
        zellen: std::iter::once(stamm).chain(blaetter.iter().flat_map(|g| g.zellen.iter().copied())).collect(),
        gruppen: Some(blaetter.iter().map(|g| g.zellen.clone()).collect()),
        ziffern: werte.iter().fold(stand.kandidaten[stamm], |m, &(_, z)| m | 1 << z),
        ..Default::default()
    };
    muster.entferne_werte(werte, stand)
}

/// Wählt das nächste Blatt; ziele sind je Ziffer Z die Zellen, die alle ihre Plätze in den bisherigen Blättern sehen.
fn ergaenze<'a>(
    stamm: usize,
    auswahl: &[Vec<&'a Gruppe>],
    blaetter: &mut Vec<&'a Gruppe>,
    belegt: Zellmenge,
    zellen: usize,
    ziele: &[(u8, Zellmenge)],
    beste: &mut Option<Bluete<'a>>,
) {
    let k = blaetter.len();
    if k == auswahl.len() {
        let werte = ziele.iter().flat_map(|&(z, ziel)| (0..ZELLEN).filter(move |i| ziel & (1 << i) != 0).map(move |i| (i, z))).collect();
        *beste = Some((zellen, stamm, blaetter.clone(), werte));
        return;
    }
    for &g in &auswahl[k] {
        // Jedes weitere Blatt hat mindestens eine Zelle.
        if beste.as_ref().is_some_and(|b| zellen + g.zellen.len() + auswahl.len() - k - 1 >= b.0) {
            break;
        }
        if belegt & g.menge != 0 {
            continue;
        }
        let weiter: Vec<_> = ziele
            .iter()
            .filter(|(z, _)| g.m & (1 << z) != 0)
            .map(|&(z, ziel)| (z, ziel & g.sicht[z as usize]))
            .filter(|&(_, ziel)| ziel != 0)
            .collect();
        if !weiter.is_empty() {
            blaetter.push(g);
            ergaenze(stamm, auswahl, blaetter, belegt | g.menge, zellen + g.zellen.len(), &weiter, beste);
            blaetter.pop();
        }
    }
}
