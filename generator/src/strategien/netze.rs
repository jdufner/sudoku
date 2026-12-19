use super::gemeinsam::{Maske, Schritt, Stand, mit_kandidat, ziffern};
use crate::spielfeld::{HAEUSER, ZELLEN, sieht};

/// Wo eine Ziffer stehen muss: in einer Zelle oder, mit der Ziffer, in einem Haus.
#[derive(Clone, Copy, Debug)]
pub enum Ort {
    Zelle(usize),
    Haus(usize, u8),
}

/// Annahme über einen Kandidaten und alles, was daraus folgt.
struct Netz<'a> {
    stand: &'a Stand,
    kandidaten: [Maske; ZELLEN],
    /// Kandidaten, die stünden, je mit dem Ort, an dem nur noch dieser übrig ist; an erster Stelle die Annahme.
    folgen: Vec<(usize, u8, Ort)>,
    steht: [bool; ZELLEN],
    /// Je weggefallenem Kandidaten die Folge, durch die er wegfällt.
    grund: [[usize; 10]; ZELLEN],
    /// Die wenigsten Folgen bis zu einem Widerspruch, aufsteigend, mit dem Ort, an dem nichts mehr übrig ist.
    bestes: Option<(Vec<usize>, Ort)>,
}

impl Netz<'_> {
    fn entferne(&mut self, i: usize, d: u8, grund: usize) {
        if self.kandidaten[i] & (1 << d) == 0 {
            return;
        }
        self.kandidaten[i] &= !(1 << d);
        self.grund[i][d as usize] = grund;
        let m = self.kandidaten[i];
        self.pruefe(Ort::Zelle(i), ziffern(m).map(|e| (i, e)).collect());
        for haus in (0..27).filter(|&h| HAEUSER[h].contains(&i)) {
            let plaetze = HAEUSER[haus].into_iter().filter(|&j| self.kandidaten[j] & (1 << d) != 0).map(|j| (j, d)).collect();
            self.pruefe(Ort::Haus(haus, d), plaetze);
        }
    }

    fn pruefe(&mut self, ort: Ort, uebrig: Vec<(usize, u8)>) {
        match uebrig[..] {
            [] => {
                let weg = self.weg(ort);
                if self.bestes.as_ref().is_none_or(|b| weg.len() < b.0.len()) {
                    self.bestes = Some((weg, ort));
                }
            }
            [(i, d)] if !self.steht[i] => {
                self.steht[i] = true;
                self.folgen.push((i, d, ort));
            }
            _ => {}
        }
    }

    /// Alle Folgen, durch die an diesem Ort nichts mehr übrig ist.
    fn weg(&self, ort: Ort) -> Vec<usize> {
        let mut noetig = vec![false; self.folgen.len()];
        let mut offen = vec![(ort, None)];
        while let Some((ort, bleibt)) = offen.pop() {
            let plaetze: Vec<(usize, u8)> = match ort {
                Ort::Zelle(i) => ziffern(self.stand.kandidaten[i]).map(|d| (i, d)).collect(),
                Ort::Haus(h, d) => mit_kandidat(h, self.stand, 1 << d).into_iter().map(|i| (i, d)).collect(),
            };
            for (i, d) in plaetze.into_iter().filter(|&w| Some(w) != bleibt) {
                let n = self.grund[i][d as usize];
                if !noetig[n] {
                    noetig[n] = true;
                    if n > 0 {
                        let (i, d, ort) = self.folgen[n];
                        offen.push((ort, Some((i, d))));
                    }
                }
            }
        }
        (1..self.folgen.len()).filter(|&n| noetig[n]).collect()
    }
}

/// Folgen bis zum Widerspruch und dessen Ort.
type Widerspruch = (Vec<(usize, u8, Ort)>, Ort);

/// Verfolgt, was gilt, wenn die Ziffer in der Zelle steht.
fn widerspruch(stand: &Stand, i: usize, d: u8) -> Option<Widerspruch> {
    let mut netz = Netz {
        stand,
        kandidaten: stand.kandidaten,
        folgen: vec![(i, d, Ort::Zelle(i))],
        steht: [false; ZELLEN],
        grund: [[0; 10]; ZELLEN],
        bestes: None,
    };
    netz.steht[i] = true;
    let mut n = 0;
    while n < netz.folgen.len() {
        let (i, d, _) = netz.folgen[n];
        if netz.kandidaten[i] & (1 << d) != 0 {
            for e in ziffern(netz.kandidaten[i] & !(1 << d)) {
                netz.entferne(i, e, n);
            }
            for j in (0..ZELLEN).filter(|&j| sieht(i, j)) {
                netz.entferne(j, d, n);
            }
        }
        n += 1;
    }
    let (weg, ort) = netz.bestes?;
    Some((weg.into_iter().map(|n| netz.folgen[n]).collect(), ort))
}

/// Forcing Nets: Ein Kandidat wird angenommen. Was er und seine Folgen ausschließen, lässt anderswo nur einen Kandidaten übrig, der dann
/// steht, bis für eine Zelle oder für eine Ziffer in einem Haus nichts mehr übrig ist. Der angenommene Kandidat entfällt. Es gilt der
/// Widerspruch mit den wenigsten Folgen, dann der erste Kandidat nach Ziffer, dann Zelle (OPL-0078).
pub fn forcing_nets(stand: &Stand) -> Option<Schritt> {
    let mut beste: Option<(usize, u8, Widerspruch)> = None;
    for d in 1..=9 {
        for i in (0..ZELLEN).filter(|&i| stand.kandidaten[i] & (1 << d) != 0) {
            if let Some(w) = widerspruch(stand, i, d)
                && beste.as_ref().is_none_or(|b| w.0.len() < b.2.0.len())
            {
                beste = Some((i, d, w));
            }
        }
    }
    let (i, d, (folgen, ort)) = beste?;
    let mut zellen: Vec<usize> = std::iter::once(i).chain(folgen.iter().map(|f| f.0)).collect();
    let mut m = folgen.iter().fold(1 << d, |m, f| m | 1 << f.1);
    let mut haeuser = vec![];
    match ort {
        Ort::Zelle(i) if !zellen.contains(&i) => zellen.push(i),
        Ort::Zelle(_) => {}
        Ort::Haus(h, d) => {
            haeuser.push(h);
            m |= 1 << d;
        }
    }
    Schritt { strategie: 28, haeuser, zellen, netz: Some((folgen, ort)), ziffern: m, ..Default::default() }.entferne_werte(vec![(i, d)], stand)
}
