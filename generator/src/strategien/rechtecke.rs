use super::gemeinsam::{Maske, Schritt, Stand, anzahl, auswahlen, gemeinsame_haeuser, gemeinsame_nachbarn, gruppen, mit_kandidat, ziffern};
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

/// Unique Rectangles Typ 2–4: Der Boden sind zwei Ecken mit nur a/b auf einer Seite, das Dach die beiden anderen mit weiteren
/// Kandidaten. Eine der Ziffern außer a/b muss im Dach stehen, sonst gäbe es zwei Lösungen. Je Rechteck Typ 2, 3, 4 der Reihe nach;
/// das Dach liegt in einem Block (Typ 2, 3, 4) oder in zwei (2b, 3b, 4b), gesucht wird in allen Häusern, die es teilt.
pub fn unique_rectangles_2(stand: &Stand) -> Option<Schritt> {
    let k = &stand.kandidaten;
    let rechtecke = rechtecke();
    for m in gruppen(2) {
        for ecken in &rechtecke {
            if !ecken.iter().all(|&i| k[i] & m == m) {
                continue;
            }
            let (boden, dach): (Vec<usize>, Vec<usize>) = ecken.iter().partition(|&&i| k[i] == m);
            if boden.len() != 2 || gemeinsame_haeuser(&boden).is_empty() {
                continue;
            }
            let bloecke: Vec<usize> = (18..27).filter(|&b| ecken.iter().any(|i| HAEUSER[b].contains(i))).collect();
            let muster = |regel: u8, haeuser: &[usize], zellen: &[usize]| Schritt {
                strategie: 21,
                regel: Some(regel),
                haeuser: [&bloecke[..], haeuser].concat(),
                zellen: [&boden[..], &dach[..], zellen].concat(),
                ziffern: m,
                ..Default::default()
            };
            let extra: Maske = (k[dach[0]] | k[dach[1]]) & !m;
            let geteilt = gemeinsame_haeuser(&dach);
            // Typ 2: beide Dachzellen haben dieselbe eine Ziffer mehr.
            if anzahl(extra) == 1
                && dach.iter().all(|&i| k[i] & extra != 0)
                && let Some(schritt) = muster(2, &[], &[]).entfernen(gemeinsame_nachbarn(&dach), stand, extra)
            {
                return Some(schritt);
            }
            // Typ 3: Die weiteren Ziffern bilden mit einer Zelle eines geteilten Hauses ein Paar.
            if anzahl(extra) == 2 {
                for &h in &geteilt {
                    let Some(&partner) = HAEUSER[h].iter().find(|&&i| k[i] == extra) else { continue };
                    let rest = HAEUSER[h].iter().copied().filter(|&i| !dach.contains(&i) && i != partner);
                    if let Some(schritt) = muster(3, &[h], &[partner]).entfernen(rest, stand, extra) {
                        return Some(schritt);
                    }
                }
            }
            // Typ 4: In einem geteilten Haus steht a nur im Dach; dann entfällt b dort.
            for &h in &geteilt {
                for d in ziffern(m) {
                    if mit_kandidat(h, stand, 1 << d).len() != 2 {
                        continue;
                    }
                    if let Some(schritt) = muster(4, &[h], &[]).entfernen(dach.clone(), stand, m & !(1 << d)) {
                        return Some(schritt);
                    }
                }
            }
        }
    }
    None
}

/// Hidden Unique Rectangles: Alle vier Ecken enthalten a und b. Typ 1: Eine Ecke enthält nur a/b, und a ist mit der
/// gegenüberliegenden Ecke q in einem Haus mit jeder ihrer Nachbarecken das einzige Paar; dann entfällt b in q. Typ 2 und 2b: Zwei
/// Ecken auf einer Seite enthalten nur a/b, und a ist in einem Haus einer Bodenzelle und ihrer Dachzelle das einzige Paar; dann
/// entfällt b in der anderen Dachzelle. Je Rechteck erst Typ 1, dann 2; die Ziffer der Verbindung aufsteigend.
pub fn hidden_unique_rectangle(stand: &Stand) -> Option<Schritt> {
    let k = &stand.kandidaten;
    // Erstes gemeinsames Haus, in dem die Ziffer nur in beiden Zellen steht.
    let verbunden = |i: usize, j: usize, d: u8| gemeinsame_haeuser(&[i, j]).into_iter().find(|&h| mit_kandidat(h, stand, 1 << d).len() == 2);
    let rechtecke = rechtecke();
    for m in gruppen(2) {
        for ecken in &rechtecke {
            if !ecken.iter().all(|&i| k[i] & m == m) {
                continue;
            }
            let bloecke: Vec<usize> = (18..27).filter(|&b| ecken.iter().any(|i| HAEUSER[b].contains(i))).collect();
            let gegenueber = |i: usize| *ecken.iter().find(|&&j| j != i && !sieht(i, j)).unwrap();
            let nachbarn = |i: usize| ecken.iter().copied().filter(|&j| sieht(i, j)).collect::<Vec<_>>();
            let muster = |regel: u8, haeuser: &[usize], zellen: Vec<usize>| Schritt {
                strategie: 24,
                regel: Some(regel),
                haeuser: [&bloecke[..], haeuser].concat(),
                zellen,
                ziffern: m,
                ..Default::default()
            };
            for &p in ecken.iter().filter(|&&i| k[i] == m) {
                let q = gegenueber(p);
                let [r, s] = nachbarn(q)[..] else { unreachable!() };
                for d in ziffern(m) {
                    let (Some(hr), Some(hs)) = (verbunden(q, r, d), verbunden(q, s, d)) else { continue };
                    if let Some(schritt) = muster(1, &[hr, hs], vec![p, r, s, q]).entfernen([q], stand, m & !(1 << d)) {
                        return Some(schritt);
                    }
                }
            }
            let boden: Vec<usize> = ecken.iter().copied().filter(|&i| k[i] == m).collect();
            if boden.len() != 2 || !sieht(boden[0], boden[1]) {
                continue;
            }
            for &f in &boden {
                let andere = *boden.iter().find(|&&i| i != f).unwrap();
                let dach = *nachbarn(f).iter().find(|&&i| i != andere).unwrap();
                let ziel = gegenueber(f);
                for d in ziffern(m) {
                    let Some(h) = verbunden(f, dach, d) else { continue };
                    if let Some(schritt) = muster(2, &[h], vec![f, andere, dach, ziel]).entfernen([ziel], stand, m & !(1 << d)) {
                        return Some(schritt);
                    }
                }
            }
        }
    }
    None
}

/// Muster aus zwei Linien und drei kreuzenden Linien, deren Inhalte sich vertauschen lassen, ohne ein Haus zu verletzen: Die
/// beiden Linien liegen in einer Etage bzw. einem Turm, oder die drei kreuzenden in einem. Erst Zeilenpaare, dann Spaltenpaare.
/// Je Muster die Häuser (Linien, dann kreuzende) und die Zellen zeilenweise.
fn erweitert() -> Vec<(Vec<usize>, Vec<usize>)> {
    let mut alle = vec![];
    for spalten in [false, true] {
        let offset = if spalten { 9 } else { 0 };
        for l in auswahlen(&[0, 1, 2, 3, 4, 5, 6, 7, 8], 2) {
            for q in auswahlen(&[0, 1, 2, 3, 4, 5, 6, 7, 8], 3) {
                if l[0] / 3 != l[1] / 3 && q[0] / 3 != q[2] / 3 {
                    continue;
                }
                let mut zellen: Vec<usize> = l.iter().flat_map(|&a| q.iter().map(move |&b| if spalten { b * 9 + a } else { a * 9 + b })).collect();
                zellen.sort_unstable();
                let haeuser = l.iter().map(|&a| a + offset).chain(q.iter().map(|&b| b + 9 - offset)).collect();
                alle.push((haeuser, zellen));
            }
        }
    }
    alle
}

/// Extended Unique Rectangle Typ 1: Fünf der sechs Zellen enthalten zusammen nur drei Ziffern. Stünde auch in der sechsten
/// eine davon, ließen sich die beiden Linien in diesen Zellen vertauschen, und das Rätsel hätte zwei Lösungen.
pub fn extended_unique_rectangle(stand: &Stand) -> Option<Schritt> {
    let k = &stand.kandidaten;
    for (haeuser, zellen) in erweitert() {
        if zellen.iter().any(|&i| k[i] == 0) {
            continue;
        }
        for &x in &zellen {
            let fuenf: Vec<usize> = zellen.iter().copied().filter(|&i| i != x).collect();
            let m: Maske = fuenf.iter().fold(0, |u, &i| u | k[i]);
            if anzahl(m) != 3 || k[x] & m == 0 || k[x] & !m == 0 {
                continue;
            }
            let muster = Schritt { strategie: 23, haeuser: haeuser.clone(), zellen: [fuenf, vec![x]].concat(), ziffern: m, ..Default::default() };
            return muster.entfernen([x], stand, m);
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
