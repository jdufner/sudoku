use serde_json::{Value, json};

use super::netze::Ort;
use crate::spielfeld::{HAEUSER, Spielfeld, ZELLEN, hausname, sieht, zellname};

/// Menge von Ziffern, Bit d für Ziffer d.
pub type Maske = u16;

const ALLE_ZIFFERN: Maske = 0b11_1111_1110;

/// Gesetzte Ziffern und Kandidaten, die schon reduziert sein können.
#[derive(Clone, Debug)]
pub struct Stand {
    pub werte: Spielfeld,
    /// Kandidaten je Zelle; 0 bei gesetzter Ziffer.
    pub kandidaten: [Maske; ZELLEN],
}

impl Stand {
    /// Stand mit allen nach den Regeln möglichen Kandidaten.
    pub fn neu(vorgaben: &Spielfeld) -> Self {
        let mut stand = Stand { werte: [0; ZELLEN], kandidaten: [ALLE_ZIFFERN; ZELLEN] };
        for (i, &d) in vorgaben.iter().enumerate().filter(|&(_, &d)| d != 0) {
            stand.setze(i, d);
        }
        stand
    }

    pub fn geloest(&self) -> bool {
        self.werte.iter().all(|&d| d != 0)
    }

    pub fn anwenden(&mut self, schritt: &Schritt) {
        for &(i, d) in &schritt.gesetzt {
            self.setze(i, d);
        }
        for &(i, d) in &schritt.entfernt {
            self.kandidaten[i] &= !(1 << d);
        }
    }

    fn setze(&mut self, i: usize, d: u8) {
        self.werte[i] = d;
        self.kandidaten[i] = 0;
        for j in (0..ZELLEN).filter(|&j| sieht(i, j)) {
            self.kandidaten[j] &= !(1 << d);
        }
    }
}

#[derive(Clone, Copy, Debug)]
pub enum Variante {
    Naked,
    Hidden,
}

/// Ein Lösungsschritt; Felder und Regeln in REQ-0016. Häuser und Zellen sind Stellen in HAEUSER und im Spielfeld.
#[derive(Clone, Debug, Default)]
pub struct Schritt {
    /// Nummer in der Übersicht der Lösungsstrategien.
    pub strategie: u8,
    pub variante: Option<Variante>,
    pub haeuser: Vec<usize>,
    pub zellen: Vec<usize>,
    /// Nur bei Simple Colouring: die Zellen je Farbe.
    pub farben: Option<[Vec<usize>; 2]>,
    /// Bei 3D Medusa die Nummer der Regel, bei Unique Rectangles 2+ der Typ.
    pub regel: Option<u8>,
    /// Bei Aligned Pair Exclusion die ausschließenden Gruppen, bei Almost Locked Sets die beiden Gruppen, bei Death Blossom je Kandidat der Stammzelle das Blatt, bei Sue-De-Coq Schnitt, Linie und Block.
    pub gruppen: Option<Vec<Vec<usize>>>,
    /// Nur bei 3D Medusa: die Kandidaten je Farbe.
    pub kandidatenfarben: Option<[Vec<(usize, u8)>; 2]>,
    /// Nur bei Finned X-Wing und Finned Swordfish: die Flossen, zeilenweise; sie stehen auch in zellen.
    pub flossen: Option<Vec<usize>>,
    /// Nur bei Grouped X-Cycles: die Glieder der Kette ab dem Start, je zeilenweise; mehrere Zellen sind eine Gruppe.
    pub kette: Option<Vec<Vec<usize>>>,
    /// Nur bei Alternating Inference Chains: die Kandidaten der Kette ab dem Start.
    pub kandidatenkette: Option<Vec<(usize, u8)>>,
    /// Nur bei Cell, Unit und Quad Forcing Chains: je Startkandidat die Kandidaten der Kette bis zur gemeinsamen Folge.
    pub ketten: Option<Vec<Vec<(usize, u8)>>>,
    /// Nur bei Forcing Nets: was aus der Annahme folgt, je mit dem Ort, an dem nur dieser Kandidat übrig ist, und der Ort, an dem nichts mehr übrig ist.
    pub netz: Option<(Vec<(usize, u8, Ort)>, Ort)>,
    /// Ziffern des Musters.
    pub ziffern: Maske,
    pub gesetzt: Vec<(usize, u8)>,
    pub entfernt: Vec<(usize, u8)>,
}

impl Schritt {
    /// Schritt, der eine Ziffer setzt.
    pub fn setzen(self, i: usize, d: u8) -> Self {
        Schritt { gesetzt: vec![(i, d)], ..self }
    }

    /// Schritt, der die Ziffern der Maske aus den Zellen entfernt; None, wenn es dort nichts zu entfernen gibt.
    pub fn entfernen(self, zellen: impl IntoIterator<Item = usize>, stand: &Stand, m: Maske) -> Option<Self> {
        let mut zellen: Vec<usize> = zellen.into_iter().collect();
        zellen.sort_unstable();
        zellen.dedup();
        let entfernt: Vec<_> = zellen.iter().flat_map(|&i| ziffern(stand.kandidaten[i] & m).map(move |d| (i, d))).collect();
        (!entfernt.is_empty()).then_some(Schritt { entfernt, ..self })
    }

    /// Schritt, der die genannten Kandidaten entfernt, soweit vorhanden; None, wenn keiner da ist.
    pub fn entferne_werte(self, mut werte: Vec<(usize, u8)>, stand: &Stand) -> Option<Self> {
        werte.retain(|&(i, d)| stand.kandidaten[i] & (1 << d) != 0);
        werte.sort_unstable();
        werte.dedup();
        (!werte.is_empty()).then_some(Schritt { entfernt: werte, ..self })
    }

    /// JSON-Form für den Vergleich mit dem solver (REQ-0016).
    pub fn json(&self) -> Value {
        let namen = |zellen: &[usize]| zellen.iter().map(|&i| zellname(i)).collect::<Vec<_>>();
        let werte = |werte: &[(usize, u8)]| -> Vec<Value> {
            werte.iter().map(|&(i, d)| json!({ "zelle": zellname(i), "ziffer": d })).collect()
        };
        let mut json = json!({
            "strategie": self.strategie,
            "haeuser": self.haeuser.iter().map(|&h| hausname(h)).collect::<Vec<_>>(),
            "zellen": namen(&self.zellen),
            "ziffern": ziffern(self.ziffern).collect::<Vec<_>>(),
            "gesetzt": werte(&self.gesetzt),
            "entfernt": werte(&self.entfernt),
        });
        if let Some(variante) = self.variante {
            json["variante"] = match variante {
                Variante::Naked => "naked",
                Variante::Hidden => "hidden",
            }
            .into();
        }
        if let Some(regel) = self.regel {
            json["regel"] = regel.into();
        }
        if let Some(farben) = &self.kandidatenfarben {
            json["kandidatenfarben"] = farben.iter().map(|f| werte(f)).collect::<Vec<_>>().into();
        }
        if let Some(gruppen) = &self.gruppen {
            json["gruppen"] = gruppen.iter().map(|g| namen(g)).collect::<Vec<_>>().into();
        }
        if let Some(flossen) = &self.flossen {
            json["flossen"] = namen(flossen).into();
        }
        if let Some(kette) = &self.kette {
            json["kette"] = kette.iter().map(|g| namen(g)).collect::<Vec<_>>().into();
        }
        if let Some(kette) = &self.kandidatenkette {
            json["kandidatenkette"] = werte(kette).into();
        }
        if let Some(ketten) = &self.ketten {
            json["ketten"] = ketten.iter().map(|k| werte(k)).collect::<Vec<_>>().into();
        }
        if let Some((folgen, widerspruch)) = &self.netz {
            json["folgen"] = folgen
                .iter()
                .map(|&(i, d, ort)| match ort {
                    Ort::Zelle(_) => json!({ "zelle": zellname(i), "ziffer": d }),
                    Ort::Haus(h, _) => json!({ "zelle": zellname(i), "ziffer": d, "haus": hausname(h) }),
                })
                .collect::<Vec<_>>()
                .into();
            json["widerspruch"] = match *widerspruch {
                Ort::Zelle(i) => json!({ "zelle": zellname(i) }),
                Ort::Haus(h, d) => json!({ "haus": hausname(h), "ziffer": d }),
            };
        }
        if let Some(farben) = &self.farben {
            json["farben"] = farben.iter().map(|f| namen(f)).collect::<Vec<_>>().into();
        }
        json
    }
}

/// Liefert den ersten Fund oder None und setzt voraus, dass der Stand fehlerfrei ist.
pub type Strategie = fn(&Stand) -> Option<Schritt>;

/// Die Ziffern einer Maske, aufsteigend.
pub fn ziffern(m: Maske) -> impl Iterator<Item = u8> {
    (1..=9).filter(move |d| m & (1 << d) != 0)
}

/// Anzahl der Ziffern in einer Maske.
pub fn anzahl(m: Maske) -> usize {
    m.count_ones() as usize
}

/// Alle Gruppen aus n Elementen in ihrer Reihenfolge: 1/2, 1/3, …, 8/9.
pub fn auswahlen<T: Copy>(alle: &[T], n: usize) -> Vec<Vec<T>> {
    if n == 0 {
        return vec![vec![]];
    }
    let mit_erstem = |(k, &x): (usize, &T)| {
        auswahlen(&alle[k + 1..], n - 1).into_iter().map(move |rest| [vec![x], rest].concat()).collect::<Vec<_>>()
    };
    alle.iter().enumerate().flat_map(mit_erstem).collect()
}

/// Alle Gruppen aus n Ziffern als Masken, in der Reihenfolge von auswahlen.
pub fn gruppen(n: usize) -> Vec<Maske> {
    auswahlen(&[1, 2, 3, 4, 5, 6, 7, 8, 9], n).iter().map(|g| g.iter().fold(0, |m, d| m | 1 << d)).collect()
}

/// Zellen des Hauses, die einen Kandidaten der Maske enthalten.
pub fn mit_kandidat(haus: usize, stand: &Stand, m: Maske) -> Vec<usize> {
    HAEUSER[haus].into_iter().filter(|&i| stand.kandidaten[i] & m != 0).collect()
}

/// Häuser, die alle Zellen enthalten.
pub fn gemeinsame_haeuser(zellen: &[usize]) -> Vec<usize> {
    (0..27).filter(|&h| zellen.iter().all(|i| HAEUSER[h].contains(i))).collect()
}

/// Alle Zellen, die jede der angegebenen Zellen sehen.
pub fn gemeinsame_nachbarn(zellen: &[usize]) -> Vec<usize> {
    (0..ZELLEN).filter(|&i| zellen.iter().all(|&j| sieht(i, j))).collect()
}

/// Zellen der Häuser ohne die angegebenen.
pub fn rest(haeuser: &[usize], ohne: &[usize]) -> Vec<usize> {
    haeuser.iter().flat_map(|&h| HAEUSER[h]).filter(|i| !ohne.contains(i)).collect()
}
