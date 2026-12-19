use super::gemeinsam::{Maske, Schritt, Stand, auswahlen, gemeinsame_nachbarn, mit_kandidat, ziffern};
use crate::spielfeld::{HAEUSER, ZELLEN, sieht};

/// Glieder einer Kette: die einzelnen Zellen mit der Ziffer, zeilenweise. Mit Gruppen danach auch je zwei oder drei solche Zellen
/// im Schnitt einer Linie mit einem Block, geordnet nach ihren Zellen.
fn kettenglieder(stand: &Stand, m: Maske, mit_gruppen: bool) -> Vec<Vec<usize>> {
    let mut glieder: Vec<Vec<usize>> = (0..ZELLEN).filter(|&i| stand.kandidaten[i] & m != 0).map(|i| vec![i]).collect();
    if mit_gruppen {
        let mut gruppen = vec![];
        for linie in 0..18 {
            for block in 18..27 {
                let mut schnitt = mit_kandidat(linie, stand, m);
                schnitt.retain(|i| HAEUSER[block].contains(i));
                gruppen.extend(auswahlen(&schnitt, 2));
                gruppen.extend(auswahlen(&schnitt, 3));
            }
        }
        gruppen.sort_unstable();
        glieder.extend(gruppen);
    }
    glieder
}

/// Ob das Haus mit diesen Plätzen die Ziffer nur in den beiden Gliedern hat.
fn ist_stark(plaetze: &[usize], a: &[usize], b: &[usize]) -> bool {
    plaetze.len() == a.len() + b.len() && plaetze.iter().all(|i| a.contains(i) != b.contains(i))
}

/// Verbindungen je Glied: stark, wenn ein Haus die Ziffer nur in beiden hat; schwach, wenn jede Zelle des einen jede des anderen sieht.
struct Verbindungen {
    stark: Vec<Vec<usize>>,
    schwach: Vec<Vec<usize>>,
}

fn verbindungen(glieder: &[Vec<usize>], plaetze: &[Vec<usize>]) -> Verbindungen {
    let sehen_sich = |a: &[usize], b: &[usize]| a.iter().all(|&i| b.iter().all(|&j| sieht(i, j)));
    let schwach: Vec<Vec<usize>> =
        glieder.iter().map(|a| (0..glieder.len()).filter(|&n| sehen_sich(a, &glieder[n])).collect()).collect();
    let stark = glieder
        .iter()
        .zip(&schwach)
        .map(|(a, s)| s.iter().copied().filter(|&n| plaetze.iter().any(|p| ist_stark(p, a, &glieder[n]))).collect())
        .collect();
    Verbindungen { stark, schwach }
}

/// Kürzeste abwechselnde Kette als Breitensuche über Zustände: Glied und ob die Ziffer dort steht. Von „steht nicht“ führt eine
/// starke Verbindung zu „steht“, von „steht“ eine schwache zu „steht nicht“. Liefert die Glieder ab dem Start ohne dessen
/// Wiederholung am Ende. Mit erster ist der erste Schritt festgelegt, und die Kette darf nicht über ihn zurückführen.
fn suche(v: &Verbindungen, start: usize, steht: bool, ziel_steht: bool, erster: Option<usize>) -> Option<Vec<usize>> {
    let schluessel = |i: usize, s: bool| i * 2 + s as usize;
    let ziel = schluessel(start, ziel_steht);
    let start_key = schluessel(start, steht);
    let mut vorher = vec![usize::MAX; v.stark.len() * 2];
    let mut besucht = vec![false; v.stark.len() * 2];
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

/// Häuser der Verbindungen zwischen benachbarten Gliedern der geschlossenen Kette; stark gibt an, ob die erste Verbindung stark ist.
fn verbindungshaeuser(kette: &[Vec<usize>], plaetze: &[Vec<usize>], stark: bool) -> Vec<usize> {
    (0..kette.len())
        .map(|k| {
            let (a, b) = (&kette[k], &kette[(k + 1) % kette.len()]);
            let starke_verbindung = (k % 2 == 0) == stark;
            (0..27)
                .find(|&h| if starke_verbindung { ist_stark(&plaetze[h], a, b) } else { a.iter().chain(b).all(|i| HAEUSER[h].contains(i)) })
                .unwrap()
        })
        .collect()
}

pub fn x_cycles(stand: &Stand) -> Option<Schritt> {
    zyklen(stand, 17, false)
}

pub fn grouped_x_cycles(stand: &Stand) -> Option<Schritt> {
    zyklen(stand, 27, true)
}

/// X-Cycles und Grouped X-Cycles nach den Nice-Loop-Regeln: Regel 1, geschlossene Schleife: Von zwei benachbarten Gliedern ist
/// genau eines richtig. Regel 2: Fehlte die Ziffer im Startglied, stünde sie am Ende doch dort. Regel 3: Stünde sie dort, fehlte
/// sie am Ende. Regel 2 und 3 beginnen nur an einzelnen Zellen: Ab einer Gruppe brächten sie nichts, was nicht eine gleich kurze
/// Kette ab einer einzelnen Zelle ergibt.
/// Je Ziffer gilt die kürzeste Kette, bei gleicher Länge das erste Startglied, dort Regel 1 vor 2 vor 3 (OPL-0057).
fn zyklen(stand: &Stand, strategie: u8, mit_gruppen: bool) -> Option<Schritt> {
    for d in 1..=9u8 {
        let m = 1 << d;
        let glieder = kettenglieder(stand, m, mit_gruppen);
        let plaetze: Vec<Vec<usize>> = (0..27).map(|h| mit_kandidat(h, stand, m)).collect();
        let v = verbindungen(&glieder, &plaetze);
        let mut beste: Option<(usize, Schritt)> = None;
        let mut nimm = |nummern: Option<Vec<usize>>, stark: bool, schritt: &dyn Fn(&[Vec<usize>], Schritt) -> Option<Schritt>| {
            let Some(nummern) = nummern else { return };
            if beste.as_ref().is_some_and(|(laenge, _)| *laenge <= nummern.len()) {
                return;
            }
            let kette: Vec<Vec<usize>> = nummern.iter().map(|&n| glieder[n].clone()).collect();
            let mut zellen = vec![];
            for &i in kette.iter().flatten() {
                if !zellen.contains(&i) {
                    zellen.push(i);
                }
            }
            let haeuser = verbindungshaeuser(&kette, &plaetze, stark);
            let muster = Schritt { strategie, haeuser, zellen, kette: mit_gruppen.then(|| kette.clone()), ziffern: m, ..Default::default() };
            if let Some(gefunden) = schritt(&kette, muster) {
                beste = Some((kette.len(), gefunden));
            }
        };
        for (c, start) in glieder.iter().enumerate() {
            for &erster in &v.stark[c] {
                nimm(suche(&v, c, false, false, Some(erster)), true, &|kette, muster| {
                    let ziele = (0..kette.len())
                        .flat_map(|k| gemeinsame_nachbarn(&[kette[k].as_slice(), &kette[(k + 1) % kette.len()]].concat()));
                    muster.entfernen(ziele, stand, m)
                });
            }
            if let [i] = start[..] {
                nimm(suche(&v, c, false, true, None), true, &|_, muster| Some(muster.setzen(i, d)));
                nimm(suche(&v, c, true, false, None), false, &|_, muster| muster.entfernen([i], stand, m));
            }
        }
        if let Some((_, schritt)) = beste {
            return Some(schritt);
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

/// Alle Kandidaten als Glieder (nach Ziffer, dann Zelle) und ihre Verbindungen: stark zwischen den beiden einzigen Plätzen einer
/// Ziffer in einem Haus und den beiden Kandidaten einer Zelle mit nur zweien, schwach zwischen Kandidaten, die sich ausschließen.
fn kandidatennetz(stand: &Stand) -> (Vec<(usize, u8)>, Verbindungen) {
    let hat = |i: usize, d: u8| stand.kandidaten[i] & (1 << d) != 0;
    let glieder: Vec<(usize, u8)> = (1..=9).flat_map(|d| (0..ZELLEN).filter(move |&i| hat(i, d)).map(move |i| (i, d))).collect();
    let nummer = |g: (usize, u8)| glieder.iter().position(|&x| x == g).unwrap();
    let schliesst_aus = |(i, d): (usize, u8), (j, e): (usize, u8)| if i == j { d != e } else { d == e && sieht(i, j) };
    let schwach = glieder.iter().map(|&a| (0..glieder.len()).filter(|&n| schliesst_aus(a, glieder[n])).collect()).collect();
    let mut stark = vec![vec![]; glieder.len()];
    let mut verbinde = |paar: Vec<(usize, u8)>| {
        if let [a, b] = paar[..] {
            let (a, b) = (nummer(a), nummer(b));
            stark[a].push(b);
            stark[b].push(a);
        }
    };
    for i in 0..ZELLEN {
        verbinde((1..=9).filter(|&d| hat(i, d)).map(|d| (i, d)).collect());
    }
    for d in 1..=9 {
        for haus in 0..27 {
            verbinde(mit_kandidat(haus, stand, 1 << d).into_iter().map(|i| (i, d)).collect());
        }
    }
    for s in &mut stark {
        s.sort_unstable();
        s.dedup();
    }
    (glieder, Verbindungen { stark, schwach })
}

/// Alternating Inference Chains: Nice Loops wie bei den X-Cycles, aber jedes Glied ist ein Kandidat, also Zelle und Ziffer. Stark
/// verbunden sind auch die beiden Kandidaten einer Zelle mit nur zweien, schwach alle Kandidaten einer Zelle. Es gilt die kürzeste
/// Kette über alle Ziffern, bei gleicher Länge die mit dem ersten Startglied (nach Ziffer, dann Zelle), dort Regel 1 vor 2 vor 3.
pub fn alternating_inference_chains(stand: &Stand) -> Option<Schritt> {
    let (glieder, v) = kandidatennetz(stand);

    let mut beste: Option<(usize, Schritt)> = None;
    let mut nimm = |nummern: Option<Vec<usize>>, erste_stark: bool, schritt: &dyn Fn(&[(usize, u8)], Schritt) -> Option<Schritt>| {
        let Some(nummern) = nummern else { return };
        if beste.as_ref().is_some_and(|(laenge, _)| *laenge <= nummern.len()) {
            return;
        }
        let kette: Vec<(usize, u8)> = nummern.iter().map(|&n| glieder[n]).collect();
        let mut zellen = vec![];
        let mut haeuser = vec![];
        for (k, &(i, d)) in kette.iter().enumerate() {
            if !zellen.contains(&i) {
                zellen.push(i);
            }
            // Verbindungen innerhalb einer Zelle haben kein Haus.
            let (j, _) = kette[(k + 1) % kette.len()];
            if i != j {
                let starke_verbindung = (k % 2 == 0) == erste_stark;
                let passt = |&h: &usize| {
                    HAEUSER[h].contains(&i) && HAEUSER[h].contains(&j) && (!starke_verbindung || mit_kandidat(h, stand, 1 << d).len() == 2)
                };
                haeuser.push((0..27).find(passt).unwrap());
            }
        }
        let ziffern = kette.iter().fold(0, |m, &(_, d)| m | 1 << d);
        let muster = Schritt { strategie: 32, haeuser, zellen, kandidatenkette: Some(kette.clone()), ziffern, ..Default::default() };
        if let Some(gefunden) = schritt(&kette, muster) {
            beste = Some((kette.len(), gefunden));
        }
    };
    for (c, &(zelle, ziffer)) in glieder.iter().enumerate() {
        for &erster in &v.stark[c] {
            nimm(suche(&v, c, false, false, Some(erster)), true, &|kette, muster| {
                let mut ziele = vec![];
                for (k, &(i, d)) in kette.iter().enumerate() {
                    let (j, e) = kette[(k + 1) % kette.len()];
                    if i == j {
                        ziele.extend((1..=9).filter(|&x| x != d && x != e).map(|x| (i, x)));
                    } else {
                        ziele.extend(gemeinsame_nachbarn(&[i, j]).into_iter().map(|n| (n, d)));
                    }
                }
                muster.entferne_werte(ziele, stand)
            });
        }
        nimm(suche(&v, c, false, true, None), true, &|_, muster| Some(muster.setzen(zelle, ziffer)));
        nimm(suche(&v, c, true, false, None), false, &|_, muster| muster.entferne_werte(vec![(zelle, ziffer)], stand));
    }
    beste.map(|(_, schritt)| schritt)
}

/// Forcing Chains: Von den Startkandidaten stimmt genau einer. Führt jeder über eine abwechselnde Kette zur selben Folge, gilt sie auf jeden
/// Fall. Es gilt die Folge mit den wenigsten Gliedern in allen Ketten zusammen, bei gleicher Zahl die ersten Startkandidaten, dort das
/// erste Ziel (nach Ziffer, dann Zelle), „steht“ vor „fehlt“ (OPL-0076).
fn forcing_chains(stand: &Stand, strategie: u8, starts: &[Start]) -> Option<Schritt> {
    let (glieder, v) = kandidatennetz(stand);
    let mut folgen: Vec<Option<Folgen>> = (0..glieder.len()).map(|_| None).collect();
    let mut beste: Option<(usize, &Vec<usize>, Vec<usize>, usize)> = None;
    for (haeuser, werte) in starts {
        let nummern: Vec<usize> = werte.iter().map(|w| glieder.iter().position(|g| g == w).unwrap()).collect();
        for &n in &nummern {
            folgen[n].get_or_insert_with(|| folgen_ab(&v, n));
        }
        for k in 0..glieder.len() * 2 {
            let ziel = k ^ 1; // „steht“ ist der ungerade Zustand und kommt zuerst.
            let Some(laenge) = nummern.iter().map(|&n| folgen[n].as_ref().unwrap()[ziel].map(|(laenge, _)| laenge)).sum::<Option<usize>>() else {
                continue;
            };
            if beste.as_ref().is_none_or(|b| laenge < b.0) {
                beste = Some((laenge, haeuser, nummern.clone(), ziel));
            }
        }
    }
    let (_, haeuser, nummern, ziel) = beste?;
    let ketten: Vec<Vec<(usize, u8)>> = nummern
        .iter()
        .map(|&n| {
            let mut kette = vec![glieder[ziel / 2]];
            let mut k = ziel;
            while k != n * 2 + 1 {
                k = folgen[n].as_ref().unwrap()[k].unwrap().1;
                kette.push(glieder[k / 2]);
            }
            kette.reverse();
            kette
        })
        .collect();
    let mut zellen = vec![];
    for &(i, _) in ketten.iter().flatten() {
        if !zellen.contains(&i) {
            zellen.push(i);
        }
    }
    let ziffern = ketten.iter().flatten().fold(0, |m, &(_, d)| m | 1 << d);
    let muster = Schritt { strategie, haeuser: haeuser.clone(), zellen, ketten: Some(ketten), ziffern, ..Default::default() };
    let (zelle, ziffer) = glieder[ziel / 2];
    if ziel % 2 == 1 { Some(muster.setzen(zelle, ziffer)) } else { muster.entferne_werte(vec![(zelle, ziffer)], stand) }
}

/// Kandidaten, von denen genau einer stimmt, nach dem Haus, wenn es die Plätze einer Ziffer darin sind.
type Start = (Vec<usize>, Vec<(usize, u8)>);

/// Je Zustand (Glied * 2, plus 1 für „steht“) die Zahl der Glieder der kürzesten Kette dorthin und der Zustand davor.
type Folgen = Vec<Option<(usize, usize)>>;

/// Breitensuche über alles, was folgt, wenn der Kandidat stimmt; Übergänge wie bei suche.
fn folgen_ab(v: &Verbindungen, start: usize) -> Folgen {
    let mut folgen = vec![None; v.stark.len() * 2];
    let mut schlange = vec![start * 2 + 1];
    folgen[schlange[0]] = Some((1, schlange[0]));
    let mut n = 0;
    while n < schlange.len() {
        let k = schlange[n];
        n += 1;
        let (laenge, _) = folgen[k].unwrap();
        for &j in if k % 2 == 1 { &v.schwach[k / 2] } else { &v.stark[k / 2] } {
            let t = j * 2 + (k + 1) % 2;
            if folgen[t].is_none() {
                folgen[t] = Some((laenge + 1, k));
                schlange.push(t);
            }
        }
    }
    folgen
}

/// Zellen mit n Kandidaten, zeilenweise; jeder Kandidat beginnt eine Kette.
fn zellstarts(stand: &Stand, n: u32) -> Vec<Start> {
    (0..ZELLEN)
        .filter(|&i| stand.kandidaten[i].count_ones() == n)
        .map(|i| (vec![], ziffern(stand.kandidaten[i]).map(|d| (i, d)).collect()))
        .collect()
}

/// Ziffern mit n Plätzen in einem Haus, nach Ziffer, dann Haus; jeder Platz beginnt eine Kette.
fn hausstarts(stand: &Stand, n: usize) -> Vec<Start> {
    let mut starts = vec![];
    for d in 1..=9 {
        for haus in 0..27 {
            let plaetze = mit_kandidat(haus, stand, 1 << d);
            if plaetze.len() == n {
                starts.push((vec![haus], plaetze.into_iter().map(|i| (i, d)).collect()));
            }
        }
    }
    starts
}

pub fn cell_forcing_chains(stand: &Stand) -> Option<Schritt> {
    forcing_chains(stand, 38, &zellstarts(stand, 3))
}

pub fn unit_forcing_chains(stand: &Stand) -> Option<Schritt> {
    forcing_chains(stand, 39, &hausstarts(stand, 3))
}

/// Wie Nr. 38 und 39 mit vier statt drei Möglichkeiten; bei gleicher Länge gelten Zellen vor Häusern.
pub fn quad_forcing_chains(stand: &Stand) -> Option<Schritt> {
    forcing_chains(stand, 41, &[zellstarts(stand, 4), hausstarts(stand, 4)].concat())
}
