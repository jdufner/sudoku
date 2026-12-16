use super::gemeinsam::{Maske, Schritt, Stand, anzahl, ziffern};
use crate::spielfeld::{HAEUSER, ZELLEN, sieht};

/// Almost Locked Set: n Zellen eines Hauses mit zusammen n+1 Kandidaten; je Ziffer die Zellen, die alle Plätze der Ziffer darin sehen.
struct Gruppe {
    zellen: Vec<usize>,
    m: Maske,
    sehen: [[bool; ZELLEN]; 10],
}

/// Alle Gruppen bis 3 Zellen: erst einzelne Zellen mit zwei Kandidaten zeilenweise, dann je Haus Paare und Tripel.
fn gruppen(stand: &Stand) -> Vec<Gruppe> {
    let k = &stand.kandidaten;
    let mut alle: Vec<Gruppe> = vec![];
    let neu = |zellen: Vec<usize>, alle: &mut Vec<Gruppe>| {
        let m = zellen.iter().fold(0, |u, &i| u | k[i]);
        if anzahl(m) != zellen.len() + 1 || alle.iter().any(|g| g.zellen == zellen) {
            return;
        }
        let mut sehen = [[false; ZELLEN]; 10];
        for (d, zeile) in sehen.iter_mut().enumerate().skip(1) {
            let plaetze: Vec<usize> = zellen.iter().copied().filter(|&i| k[i] & (1 << d) != 0).collect();
            for (j, sieht_j) in zeile.iter_mut().enumerate() {
                *sieht_j = plaetze.iter().all(|&i| sieht(i, j));
            }
        }
        alle.push(Gruppe { zellen, m, sehen });
    };
    for i in (0..ZELLEN).filter(|&i| anzahl(k[i]) == 2) {
        neu(vec![i], &mut alle);
    }
    for n in [2, 3] {
        for haus in &HAEUSER {
            let frei: Vec<usize> = haus.iter().copied().filter(|&i| k[i] != 0 && anzahl(k[i]) <= n + 1).collect();
            for auswahl in super::gemeinsam::auswahlen(&frei, n) {
                let mut zellen = auswahl.clone();
                zellen.sort_unstable();
                neu(zellen, &mut alle);
            }
        }
    }
    alle
}

/// Warum x in p und y in q nicht zusammenpassen.
enum Grund {
    Gleich,
    Gruppe(usize),
}

/// Aligned Pair Exclusion Typ 1: Zwei Zellen p und q eines Hauses. Eine Kombination x in p, y in q ist unmöglich, wenn x = y ist
/// oder wenn sie einer Gruppe beide Ziffern nähme: Die Gruppe enthält x und y, ihre Zellen mit x sehen p, die mit y sehen q.
/// Ein Kandidat, der mit keinem Kandidaten der anderen Zelle zusammenpasst, entfällt. Häuser und Paare der Reihe nach.
pub fn aligned_pair_exclusion(stand: &Stand) -> Option<Schritt> {
    let k = &stand.kandidaten;
    let alle = gruppen(stand);
    let mut geprueft = vec![false; ZELLEN * ZELLEN];
    for (h, haus) in HAEUSER.iter().enumerate() {
        let frei: Vec<usize> = haus.iter().copied().filter(|&i| anzahl(k[i]) >= 2).collect();
        for (a, &p) in frei.iter().enumerate() {
            for &q in &frei[a + 1..] {
                if std::mem::replace(&mut geprueft[p * ZELLEN + q], true) {
                    continue;
                }
                let relevant: Vec<usize> = (0..alle.len()).filter(|&g| !alle[g].zellen.contains(&p) && !alle[g].zellen.contains(&q)).collect();
                let grund = |x: u8, y: u8| -> Option<Grund> {
                    if x == y {
                        return Some(Grund::Gleich);
                    }
                    relevant
                        .iter()
                        .copied()
                        .find(|&g| {
                            let g = &alle[g];
                            g.m & (1 << x) != 0 && g.m & (1 << y) != 0 && g.sehen[x as usize][p] && g.sehen[y as usize][q]
                        })
                        .map(Grund::Gruppe)
                };
                let mut werte = vec![];
                let mut benutzt: Vec<usize> = vec![];
                for (zelle, andere, umgekehrt) in [(p, q, false), (q, p, true)] {
                    for x in ziffern(k[zelle]) {
                        let gruende: Option<Vec<Grund>> = ziffern(k[andere]).map(|y| if umgekehrt { grund(y, x) } else { grund(x, y) }).collect();
                        let Some(gruende) = gruende else { continue };
                        werte.push((zelle, x));
                        for g in gruende {
                            if let Grund::Gruppe(g) = g
                                && !benutzt.contains(&g)
                            {
                                benutzt.push(g);
                            }
                        }
                    }
                }
                if werte.is_empty() {
                    continue;
                }
                let muster = Schritt {
                    strategie: 26,
                    haeuser: vec![h],
                    zellen: vec![p, q],
                    gruppen: Some(benutzt.iter().map(|&g| alle[g].zellen.clone()).collect()),
                    ziffern: werte.iter().fold(0, |m, &(_, d)| m | 1 << d),
                    ..Default::default()
                };
                return muster.entferne_werte(werte, stand);
            }
        }
    }
    None
}
