use super::gemeinsam::{Schritt, Stand, mit_kandidat};
use crate::spielfeld::{HAEUSER, ZELLEN, sieht};

/// Simple Colouring: Zellen, die sich als einzige zwei Plätze einer Ziffer in einem Haus gegenüberstehen, werden
/// abwechselnd gefärbt. Eine Farbe ist ganz richtig, die andere ganz falsch.
pub fn simple_colouring(stand: &Stand) -> Option<Schritt> {
    for d in 1..=9 {
        let m = 1 << d;
        let paare: Vec<[usize; 2]> = (0..27).filter_map(|h| mit_kandidat(h, stand, m).try_into().ok()).collect();
        let mut gefaerbt = [false; ZELLEN];
        for start in 0..ZELLEN {
            if gefaerbt[start] || !paare.iter().any(|p| p.contains(&start)) {
                continue;
            }
            let farben = faerbe(start, &paare);
            let mut zellen = farben.concat();
            zellen.sort_unstable();
            zellen.iter().for_each(|&i| gefaerbt[i] = true);
            let muster = Schritt { strategie: 13, zellen: zellen.clone(), farben: Some(farben.clone()), ziffern: m, ..Default::default() };
            // Regel 2: Eine Farbe kommt in einem Haus doppelt vor und ist deshalb falsch.
            for farbe in &farben {
                if let Some(haus) = (0..27).find(|&h| farbe.iter().filter(|i| HAEUSER[h].contains(i)).count() > 1) {
                    return Schritt { haeuser: vec![haus], ..muster }.entfernen(farbe.clone(), stand, m);
                }
            }
            // Regel 4: Eine Zelle sieht beide Farben, von denen eine richtig ist.
            let ziele = (0..ZELLEN).filter(|i| !zellen.contains(i) && farben.iter().all(|f| f.iter().any(|&j| sieht(*i, j))));
            if let Some(schritt) = muster.entfernen(ziele, stand, m) {
                return Some(schritt);
            }
        }
    }
    None
}

/// Färbt die Kette ab der Startzelle; die erste Farbe ist die der Startzelle.
fn faerbe(start: usize, paare: &[[usize; 2]]) -> [Vec<usize>; 2] {
    let mut farben = [vec![start], vec![]];
    let mut offen = vec![(start, 0)];
    while let Some((i, farbe)) = offen.pop() {
        for p in paare.iter().filter(|p| p.contains(&i)) {
            let j = if p[0] == i { p[1] } else { p[0] };
            if !farben.iter().any(|f| f.contains(&j)) {
                farben[1 - farbe].push(j);
                offen.push((j, 1 - farbe));
            }
        }
    }
    farben.iter_mut().for_each(|f| f.sort_unstable());
    farben
}
