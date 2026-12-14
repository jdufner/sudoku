/// Spielfeld als 81 Zellen, zeilenweise A1…I1, A2…I2, …; 0 = leer.
pub type Spielfeld = [u8; ZELLEN];

pub const ZELLEN: usize = 81;

/// Liest ein Spielfeld in Kurzschreibweise (leere Zellen als "." oder "0").
pub fn parse(kurz: &str) -> Option<Spielfeld> {
    let ziffern: Option<Vec<u8>> =
        kurz.chars().map(|z| if z == '.' { Some(0) } else { z.to_digit(10).map(|d| d as u8) }).collect();
    ziffern?.try_into().ok()
}

/// Schreibt ein Spielfeld in Kurzschreibweise mit "." für leere Zellen.
pub fn format(feld: &Spielfeld) -> String {
    feld.iter().map(|&d| if d == 0 { '.' } else { (b'0' + d) as char }).collect()
}

pub const fn zeile(i: usize) -> usize {
    i / 9
}
pub const fn spalte(i: usize) -> usize {
    i % 9
}
pub const fn block(i: usize) -> usize {
    zeile(i) / 3 * 3 + spalte(i) / 3
}

/// Bezeichnung einer Zelle wie im Wiki, z. B. "C7".
pub fn zellname(i: usize) -> String {
    format!("{}{}", (b'A' + spalte(i) as u8) as char, zeile(i) + 1)
}

/// Die 27 Häuser: Zeilen 1–9, Spalten A–I, Blöcke 1–9. Ein Haus wird überall durch seine Stelle hier bezeichnet.
pub static HAEUSER: [[usize; 9]; 27] = haeuser();

const fn haeuser() -> [[usize; 9]; 27] {
    let mut h = [[0; 9]; 27];
    let mut n = 0;
    while n < 9 {
        let mut k = 0;
        while k < 9 {
            h[n][k] = n * 9 + k;
            h[9 + n][k] = k * 9 + n;
            h[18 + n][k] = (n / 3 * 3 + k / 3) * 9 + n % 3 * 3 + k % 3;
            k += 1;
        }
        n += 1;
    }
    h
}

/// Bezeichnung eines Hauses, z. B. "Zeile 4", "Spalte C" oder "Block 1".
pub fn hausname(h: usize) -> String {
    match h {
        0..9 => format!("Zeile {}", h + 1),
        9..18 => format!("Spalte {}", (b'A' + (h - 9) as u8) as char),
        _ => format!("Block {}", h - 17),
    }
}

/// Ob zwei verschiedene Zellen ein Haus teilen.
pub const fn sieht(i: usize, j: usize) -> bool {
    i != j && (zeile(i) == zeile(j) || spalte(i) == spalte(j) || block(i) == block(j))
}
