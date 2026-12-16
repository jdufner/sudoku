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

/// Die andere Ziffer einer Zelle mit zwei Kandidaten.
fn andere(stand: &Stand, i: usize, d: u8) -> u8 {
    (1..=9).find(|&z| z != d && stand.kandidaten[i] & (1 << z) != 0).unwrap()
}

/// XY-Chain: Zellen mit je zwei Kandidaten, benachbarte sehen sich und teilen eine Ziffer. Fehlt x in der ersten Zelle, legt
/// jede Zelle die nächste fest, bis die letzte x ist. Die erste oder die letzte ist also x, und x entfällt in allen Zellen, die
/// beide sehen. Je Ziffer x gilt die kürzeste Kette, bei gleicher Länge die erste Startzelle (OPL-0057).
pub fn xy_chain(stand: &Stand) -> Option<Schritt> {
    let paare: Vec<usize> = (0..ZELLEN).filter(|&i| stand.kandidaten[i].count_ones() == 2).collect();
    for x in 1..=9u8 {
        let mut beste: Option<Schritt> = None;
        for &start in paare.iter().filter(|&&i| stand.kandidaten[i] & (1 << x) != 0) {
            if let Some(schritt) = xy_kette(stand, &paare, start, x)
                && beste.as_ref().is_none_or(|b| schritt.zellen.len() < b.zellen.len())
            {
                beste = Some(schritt);
            }
        }
        if beste.is_some() {
            return beste;
        }
    }
    None
}

/// Breitensuche ab der Startzelle über Zustände: Zelle und die Ziffer, die sie annimmt.
fn xy_kette(stand: &Stand, paare: &[usize], start: usize, x: u8) -> Option<Schritt> {
    let schluessel = |i: usize, d: u8| i * 10 + d as usize;
    let start_key = schluessel(start, andere(stand, start, x));
    let mut vorher = [usize::MAX; ZELLEN * 10];
    let mut besucht = [false; ZELLEN * 10];
    besucht[start_key] = true;
    let mut schlange = vec![start_key];
    let mut n = 0;
    while n < schlange.len() {
        let k = schlange[n];
        n += 1;
        let (i, d) = (k / 10, (k % 10) as u8);
        for &j in paare {
            if !sieht(i, j) || stand.kandidaten[j] & (1 << d) == 0 {
                continue;
            }
            let w = andere(stand, j, d);
            let t = schluessel(j, w);
            if besucht[t] {
                continue;
            }
            besucht[t] = true;
            vorher[t] = k;
            schlange.push(t);
            if w != x || j == start {
                continue;
            }
            let mut kette = vec![];
            let mut s = t;
            while s != usize::MAX {
                kette.push(s / 10);
                s = vorher[s];
            }
            kette.reverse();
            let mut einzeln = kette.clone();
            einzeln.sort_unstable();
            einzeln.dedup();
            if einzeln.len() != kette.len() {
                continue;
            }
            let haeuser = kette.windows(2).map(|p| (0..27).find(|&h| HAEUSER[h].contains(&p[0]) && HAEUSER[h].contains(&p[1])).unwrap()).collect();
            let muster = Schritt { strategie: 18, haeuser, zellen: kette, ziffern: 1 << x, ..Default::default() };
            if let Some(schritt) = muster.entfernen(gemeinsame_nachbarn(&[start, j]), stand, 1 << x) {
                return Some(schritt);
            }
        }
    }
    None
}
