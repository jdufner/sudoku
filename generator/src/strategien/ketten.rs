use super::gemeinsam::{Maske, Schritt, Stand, gemeinsame_nachbarn, mit_kandidat};
use crate::spielfeld::{HAEUSER, ZELLEN, sieht};

/// Zellen mit der Ziffer und ihre Verbindungen: stark, wenn ein Haus die Ziffer nur in beiden hat; schwach, wenn sie sich sehen.
struct Verbindungen {
    zellen: Vec<usize>,
    stark: Vec<Vec<usize>>,
    schwach: Vec<Vec<usize>>,
}

fn verbindungen(stand: &Stand, m: Maske) -> Verbindungen {
    let zellen: Vec<usize> = (0..ZELLEN).filter(|&i| stand.kandidaten[i] & m != 0).collect();
    let mut stark = vec![vec![]; ZELLEN];
    for haus in 0..27 {
        if let [a, b] = mit_kandidat(haus, stand, m)[..] {
            stark[a].push(b);
            stark[b].push(a);
        }
    }
    stark.iter_mut().for_each(|s| {
        s.sort_unstable();
        s.dedup();
    });
    let schwach = (0..ZELLEN).map(|i| zellen.iter().copied().filter(|&j| sieht(i, j)).collect()).collect();
    Verbindungen { zellen, stark, schwach }
}

/// Kürzeste abwechselnde Kette als Breitensuche über Zustände: Zelle und ob die Ziffer dort steht. Von „steht nicht“ führt eine
/// starke Verbindung zu „steht“, von „steht“ eine schwache zu „steht nicht“. Liefert die Zellen ab der Startzelle ohne deren
/// Wiederholung am Ende. Mit erster ist der erste Schritt festgelegt, und die Kette darf nicht über ihn zurückführen.
fn suche(v: &Verbindungen, start: usize, steht: bool, ziel_steht: bool, erster: Option<usize>) -> Option<Vec<usize>> {
    let schluessel = |i: usize, s: bool| i * 2 + s as usize;
    let ziel = schluessel(start, ziel_steht);
    let start_key = schluessel(start, steht);
    let mut vorher = [usize::MAX; ZELLEN * 2];
    let mut besucht = [false; ZELLEN * 2];
    besucht[start_key] = true;
    let mut schlange = vec![start_key];
    if let Some(e) = erster {
        let k = schluessel(e, true);
        vorher[k] = start_key;
        besucht[k] = true;
        schlange = vec![k];
    }
    let mut n = 0;
    while n < schlange.len() {
        let k = schlange[n];
        let (i, s) = (k / 2, k % 2 == 1);
        for &j in if s { &v.schwach[i] } else { &v.stark[i] } {
            let t = schluessel(j, !s);
            if t == ziel && !(erster.is_some() && n == 0) {
                let mut kette = vec![];
                let mut z = k;
                while z != usize::MAX {
                    kette.push(z / 2);
                    z = if z == start_key { usize::MAX } else { vorher[z] };
                }
                kette.reverse();
                return Some(kette);
            }
            if !besucht[t] {
                besucht[t] = true;
                vorher[t] = k;
                schlange.push(t);
            }
        }
        n += 1;
    }
    None
}

/// Häuser der Verbindungen zwischen benachbarten Zellen der geschlossenen Kette; stark gibt an, ob die erste Verbindung stark ist.
fn verbindungshaeuser(kette: &[usize], stand: &Stand, m: Maske, stark: bool) -> Vec<usize> {
    (0..kette.len())
        .map(|k| {
            let (i, j) = (kette[k], kette[(k + 1) % kette.len()]);
            let ist_stark = (k % 2 == 0) == stark;
            (0..27)
                .find(|&h| HAEUSER[h].contains(&i) && HAEUSER[h].contains(&j) && (!ist_stark || mit_kandidat(h, stand, m).len() == 2))
                .unwrap()
        })
        .collect()
}

/// X-Cycles nach den Nice-Loop-Regeln: Regel 1, geschlossene Schleife: Von zwei benachbarten Zellen ist genau eine richtig.
/// Regel 2: Fehlte die Ziffer in der Startzelle, stünde sie am Ende doch dort. Regel 3: Stünde sie dort, fehlte sie am Ende.
/// Je Ziffer gilt die kürzeste Kette, bei gleicher Länge die erste Startzelle, dort Regel 1 vor 2 vor 3 (OPL-0057).
pub fn x_cycles(stand: &Stand) -> Option<Schritt> {
    for d in 1..=9u8 {
        let m = 1 << d;
        let v = verbindungen(stand, m);
        let mut beste: Option<Schritt> = None;
        let mut nimm = |kette: Option<Vec<usize>>, stark: bool, schritt: &dyn Fn(&[usize], Schritt) -> Option<Schritt>| {
            let Some(kette) = kette else { return };
            if beste.as_ref().is_some_and(|b| b.zellen.len() <= kette.len()) {
                return;
            }
            let muster =
                Schritt { strategie: 17, haeuser: verbindungshaeuser(&kette, stand, m, stark), zellen: kette.clone(), ziffern: m, ..Default::default() };
            if let Some(gefunden) = schritt(&kette, muster) {
                beste = Some(gefunden);
            }
        };
        for &c in &v.zellen {
            for &erster in &v.stark[c] {
                nimm(suche(&v, c, false, false, Some(erster)), true, &|kette, muster| {
                    let ziele = (0..kette.len())
                        .flat_map(|k| gemeinsame_nachbarn(&[kette[k], kette[(k + 1) % kette.len()]]))
                        .filter(|i| !kette.contains(i));
                    muster.entfernen(ziele, stand, m)
                });
            }
            nimm(suche(&v, c, false, true, None), true, &|_, muster| Some(muster.setzen(c, d)));
            nimm(suche(&v, c, true, false, None), false, &|_, muster| muster.entfernen([c], stand, m));
        }
        if beste.is_some() {
            return beste;
        }
    }
    None
}
