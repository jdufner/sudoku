use super::gemeinsam::{Maske, Schritt, Stand, anzahl, gemeinsame_haeuser, gemeinsame_nachbarn, gruppen, mit_kandidat, ziffern};
use crate::spielfeld::{HAEUSER, ZELLEN, block, sieht, spalte, zeile};

/// Zellen mit genau diesem Ziffernpaar, je zwei, die sich nicht sehen.
fn entfernte_zellen(stand: &Stand, m: Maske) -> Vec<(usize, usize)> {
    let zellen: Vec<_> = (0..ZELLEN).filter(|&i| stand.kandidaten[i] == m).collect();
    let partner = |(k, &p): (usize, &usize)| {
        zellen[k + 1..].iter().filter(move |&&q| !sieht(p, q)).map(move |&q| (p, q)).collect::<Vec<_>>()
    };
    zellen.iter().enumerate().flat_map(partner).collect()
}

/// Chute Remote Pairs: Zwei gleiche Ziffernpaare in einer Etage oder einem Turm, die sich nicht sehen. Fehlt a auf der
/// dritten Linie des dritten Blocks, können nicht beide Zellen a sein; eine ist also b.
pub fn chute_remote_pairs(stand: &Stand) -> Option<Schritt> {
    for m in gruppen(2) {
        for (p, q) in entfernte_zellen(stand, m) {
            let Some((dritter, zellen)) = dritter_block(p, q) else { continue };
            let vorhanden = |d: u8| zellen.iter().any(|&i| stand.werte[i] == d || stand.kandidaten[i] & (1 << d) != 0);
            let entfaellt = ziffern(m).filter(|&d| !vorhanden(d)).fold(0, |e, d| e | m & !(1 << d));
            let muster = Schritt {
                strategie: 9,
                haeuser: vec![18 + block(p), 18 + block(q), 18 + dritter],
                zellen: [vec![p, q], zellen].concat(),
                ziffern: m,
                ..Default::default()
            };
            if let Some(schritt) = muster.entfernen(gemeinsame_nachbarn(&[p, q]), stand, entfaellt) {
                return Some(schritt);
            }
        }
    }
    None
}

/// Dritter Block der gemeinsamen Etage bzw. des Turms und seine drei Zellen, die weder p noch q sehen.
fn dritter_block(p: usize, q: usize) -> Option<(usize, Vec<usize>)> {
    let etage = |i| zeile(i) / 3;
    let turm = |i| spalte(i) / 3;
    let nr = if etage(p) == etage(q) {
        etage(p) * 3 + 3 - turm(p) - turm(q)
    } else if turm(p) == turm(q) {
        (3 - etage(p) - etage(q)) * 3 + turm(p)
    } else {
        return None;
    };
    Some((nr, HAEUSER[18 + nr].into_iter().filter(|&i| !sieht(i, p) && !sieht(i, q)).collect()))
}

/// W-Wing: Zwei gleiche Paare x/y, verbunden über ein Haus mit nur zwei Plätzen für y. Eine der beiden Zellen ist x.
pub fn w_wing(stand: &Stand) -> Option<Schritt> {
    for m in gruppen(2) {
        for (p, q) in entfernte_zellen(stand, m) {
            for x in ziffern(m) {
                let y = m & !(1 << x);
                for haus in 0..27 {
                    let [a, b] = mit_kandidat(haus, stand, y)[..] else { continue };
                    if [a, b].contains(&p) || [a, b].contains(&q) {
                        continue;
                    }
                    let (u, v) = if sieht(a, p) && sieht(b, q) { (a, b) } else { (b, a) };
                    if !sieht(u, p) || !sieht(v, q) {
                        continue;
                    }
                    let muster = Schritt { strategie: 11, haeuser: vec![haus], zellen: vec![p, u, v, q], ziffern: m, ..Default::default() };
                    if let Some(schritt) = muster.entfernen(gemeinsame_nachbarn(&[p, q]), stand, 1 << x) {
                        return Some(schritt);
                    }
                }
            }
        }
    }
    None
}

pub fn y_wing(stand: &Stand) -> Option<Schritt> {
    fluegel(stand, 10, 2)
}

pub fn xyz_wing(stand: &Stand) -> Option<Schritt> {
    fluegel(stand, 16, 3)
}

/// Y-Wing und XYZ-Wing: Die Angel sieht zwei Flügel, die sich eine Ziffer z teilen. Welche Ziffer auch in der Angel steht,
/// z steht in einer der Zellen des Musters. Beim XYZ-Wing kann das auch die Angel sein.
fn fluegel(stand: &Stand, strategie: u8, angel_ziffern: usize) -> Option<Schritt> {
    let k = &stand.kandidaten;
    for m in gruppen(3) {
        let passend: Vec<_> = (0..ZELLEN).filter(|&i| k[i] != 0 && k[i] & !m == 0).collect();
        for &angel in passend.iter().filter(|&&i| anzahl(k[i]) == angel_ziffern) {
            let enden: Vec<_> =
                passend.iter().copied().filter(|&i| anzahl(k[i]) == 2 && sieht(i, angel) && k[i] != k[angel]).collect();
            for (n, &p) in enden.iter().enumerate() {
                for &q in enden[n + 1..].iter().filter(|&&q| k[p] != k[q]) {
                    let haeuser = [p, q].iter().map(|&i| gemeinsame_haeuser(&[angel, i])[0]).collect();
                    let ziele = if angel_ziffern == 2 { gemeinsame_nachbarn(&[p, q]) } else { gemeinsame_nachbarn(&[angel, p, q]) };
                    let muster = Schritt { strategie, haeuser, zellen: vec![angel, p, q], ziffern: m, ..Default::default() };
                    if let Some(schritt) = muster.entfernen(ziele, stand, k[p] & k[q]) {
                        return Some(schritt);
                    }
                }
            }
        }
    }
    None
}

/// Paare von Häusern, die sich schneiden: Zeile und Spalte, Zeile und Block, Spalte und Block, in der Reihenfolge der Häuser.
fn hauspaare() -> Vec<(usize, usize)> {
    (0..27).flat_map(|a| (a + 1..27).filter(move |&b| HAEUSER[b].iter().any(|i| HAEUSER[a].contains(i))).map(move |b| (a, b))).collect()
}

/// WXYZ-Wing Typ 1 in der allgemeinen Form: Vier Zellen in zwei sich schneidenden Häusern enthalten zusammen vier Ziffern, und
/// nur bei einer, Z, sehen sich nicht alle Plätze im Muster. Die drei anderen stehen höchstens je einmal darin, also steht Z in
/// mindestens einer Zelle. Z entfällt in allen Zellen, die jedes Z des Musters sehen.
pub fn wxyz_wing(stand: &Stand) -> Option<Schritt> {
    for (h1, h2) in hauspaare() {
        let mut zellen: Vec<usize> =
            HAEUSER[h1].iter().chain(HAEUSER[h2].iter()).copied().filter(|&i| (2..=4).contains(&anzahl(stand.kandidaten[i]))).collect();
        zellen.sort_unstable();
        zellen.dedup();
        let mut auswahl = vec![];
        if let Some(schritt) = wxyz_suche(stand, h1, h2, &zellen, 0, &mut auswahl, 0) {
            return Some(schritt);
        }
    }
    None
}

fn wxyz_suche(stand: &Stand, h1: usize, h2: usize, zellen: &[usize], ab: usize, auswahl: &mut Vec<usize>, m: Maske) -> Option<Schritt> {
    let k = &stand.kandidaten;
    if auswahl.len() == 4 {
        if anzahl(m) != 4 || auswahl.iter().all(|i| HAEUSER[h1].contains(i)) || auswahl.iter().all(|i| HAEUSER[h2].contains(i)) {
            return None;
        }
        let frei: Vec<u8> = ziffern(m)
            .filter(|&d| {
                let plaetze: Vec<usize> = auswahl.iter().copied().filter(|&i| k[i] & (1 << d) != 0).collect();
                plaetze.iter().enumerate().any(|(n, &i)| plaetze[n + 1..].iter().any(|&j| !sieht(i, j)))
            })
            .collect();
        let [z] = frei[..] else { return None };
        let mit_z: Vec<usize> = auswahl.iter().copied().filter(|&i| k[i] & (1 << z) != 0).collect();
        let muster = Schritt { strategie: 25, haeuser: vec![h1, h2], zellen: auswahl.clone(), ziffern: m, ..Default::default() };
        return muster.entfernen(gemeinsame_nachbarn(&mit_z), stand, 1 << z);
    }
    for n in ab..zellen.len() {
        let neu = m | k[zellen[n]];
        if anzahl(neu) > 4 {
            continue;
        }
        auswahl.push(zellen[n]);
        let schritt = wxyz_suche(stand, h1, h2, zellen, n + 1, auswahl, neu);
        auswahl.pop();
        if schritt.is_some() {
            return schritt;
        }
    }
    None
}
