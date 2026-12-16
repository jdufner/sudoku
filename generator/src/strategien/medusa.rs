use super::gemeinsam::{Maske, Schritt, Stand, anzahl, mit_kandidat, ziffern};
use crate::spielfeld::{HAEUSER, ZELLEN, sieht};

/// Farbe je Kandidat, Index Zelle * 10 + Ziffer.
type Farben = Vec<Option<u8>>;

/// Färbt das Netz ab einem Kandidaten über starke Verbindungen: die beiden Kandidaten einer Zelle mit zwei, die beiden Plätze einer Ziffer in einem Haus.
fn faerbe(stand: &Stand, i: usize, d: u8) -> Farben {
    let mut farbe: Farben = vec![None; ZELLEN * 10];
    farbe[i * 10 + d as usize] = Some(0);
    let mut offen = vec![(i, d)];
    while let Some((z, e)) = offen.pop() {
        let f = farbe[z * 10 + e as usize].unwrap();
        let mut nachbarn = vec![];
        if anzahl(stand.kandidaten[z]) == 2 {
            nachbarn.push((z, ziffern(stand.kandidaten[z]).find(|&x| x != e).unwrap()));
        }
        for h in (0..27).filter(|&h| HAEUSER[h].contains(&z)) {
            if let [a, b] = mit_kandidat(h, stand, 1 << e)[..] {
                nachbarn.push((if a == z { b } else { a }, e));
            }
        }
        for (y, g) in nachbarn {
            let k = y * 10 + g as usize;
            if farbe[k].is_none() {
                farbe[k] = Some(1 - f);
                offen.push((y, g));
            }
        }
    }
    farbe
}

/// 3D Medusa: Wie Simple Colouring, aber über Kandidaten verschiedener Ziffern. Eine Farbe ist ganz richtig, die andere ganz falsch.
/// Netze nach ihrem ersten Kandidaten (Zelle zeilenweise, dann Ziffer), je Netz die Regeln 1–6 der Reihe nach.
pub fn medusa(stand: &Stand) -> Option<Schritt> {
    let mut gefaerbt = vec![false; ZELLEN * 10];
    for i in 0..ZELLEN {
        for d in ziffern(stand.kandidaten[i]) {
            if gefaerbt[i * 10 + d as usize] {
                continue;
            }
            let farbe = faerbe(stand, i, d);
            (0..ZELLEN * 10).filter(|&k| farbe[k].is_some()).for_each(|k| gefaerbt[k] = true);
            if let Some(schritt) = pruefe(stand, &farbe) {
                return Some(schritt);
            }
        }
    }
    None
}

fn pruefe(stand: &Stand, farbe: &Farben) -> Option<Schritt> {
    let von = |i: usize, d: u8| farbe[i * 10 + d as usize];
    let alle: Vec<(usize, u8)> = (0..ZELLEN).flat_map(|i| ziffern(stand.kandidaten[i]).map(move |d| (i, d))).collect();
    let ungefaerbt: Vec<_> = alle.iter().copied().filter(|&(i, d)| von(i, d).is_none()).collect();
    let werte = |f: u8| alle.iter().copied().filter(|&(i, d)| von(i, d) == Some(f)).collect::<Vec<_>>();
    let netzziffern: Maske = alle.iter().filter(|&&(i, d)| von(i, d).is_some()).fold(0, |m, &(_, d)| m | 1 << d);
    let muster = |regel: u8, zellen: Vec<usize>, haeuser: Vec<usize>| Schritt {
        strategie: 19,
        regel: Some(regel),
        haeuser,
        zellen,
        ziffern: netzziffern,
        kandidatenfarben: Some([werte(0), werte(1)]),
        ..Default::default()
    };
    let sehen = |i: usize, d: u8, f: u8| (0..ZELLEN).any(|j| sieht(i, j) && von(j, d) == Some(f));
    let in_zelle = |i: usize, f: u8| ziffern(stand.kandidaten[i]).filter(|&d| von(i, d) == Some(f)).count();
    // Regel 1: eine Farbe zweimal in einer Zelle.
    for i in 0..ZELLEN {
        for f in 0..2 {
            if in_zelle(i, f) > 1 {
                return muster(1, vec![i], vec![]).entferne_werte(werte(f), stand);
            }
        }
    }
    // Regel 2: eine Ziffer zweimal in derselben Farbe in einem Haus.
    for (h, haus) in HAEUSER.iter().enumerate() {
        for d in 1..=9 {
            for f in 0..2 {
                if haus.iter().filter(|&&i| von(i, d) == Some(f)).count() > 1 {
                    return muster(2, vec![], vec![h]).entferne_werte(werte(f), stand);
                }
            }
        }
    }
    // Regel 3: beide Farben in einer Zelle; die übrigen Kandidaten dort entfallen.
    let regel3: Vec<_> = ungefaerbt.iter().copied().filter(|&(i, _)| in_zelle(i, 0) > 0 && in_zelle(i, 1) > 0).collect();
    if !regel3.is_empty() {
        let mut zellen: Vec<usize> = regel3.iter().map(|&(i, _)| i).collect();
        zellen.dedup();
        return muster(3, zellen, vec![]).entferne_werte(regel3, stand);
    }
    // Regel 4: ein Kandidat sieht seine Ziffer in beiden Farben.
    let regel4: Vec<_> = ungefaerbt.iter().copied().filter(|&(i, d)| sehen(i, d, 0) && sehen(i, d, 1)).collect();
    if !regel4.is_empty() {
        return muster(4, vec![], vec![]).entferne_werte(regel4, stand);
    }
    // Regel 5: ein Kandidat sieht seine Ziffer in einer Farbe, und seine Zelle hat einen Kandidaten der anderen.
    let regel5: Vec<_> = ungefaerbt.iter().copied().filter(|&(i, d)| (0..2).any(|f| sehen(i, d, f) && in_zelle(i, 1 - f) > 0)).collect();
    if !regel5.is_empty() {
        return muster(5, vec![], vec![]).entferne_werte(regel5, stand);
    }
    // Regel 6: In einer ungefärbten Zelle sieht jeder Kandidat seine Ziffer in derselben Farbe; diese Farbe ist falsch.
    for i in (0..ZELLEN).filter(|&i| stand.kandidaten[i] != 0 && in_zelle(i, 0) + in_zelle(i, 1) == 0) {
        for f in 0..2 {
            if ziffern(stand.kandidaten[i]).all(|d| sehen(i, d, f)) {
                return muster(6, vec![i], vec![]).entferne_werte(werte(f), stand);
            }
        }
    }
    None
}
