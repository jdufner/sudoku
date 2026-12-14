/// Zufallszahlen nach SplitMix64: Derselbe Startwert liefert immer dieselben Rätsel.
pub struct Zufall(u64);

impl Zufall {
    pub fn neu(startwert: u64) -> Self {
        Zufall(startwert)
    }

    fn naechste(&mut self) -> u64 {
        self.0 = self.0.wrapping_add(0x9e37_79b9_7f4a_7c15);
        let mut z = self.0;
        z = (z ^ (z >> 30)).wrapping_mul(0xbf58_476d_1ce4_e5b9);
        z = (z ^ (z >> 27)).wrapping_mul(0x94d0_49bb_1331_11eb);
        z ^ (z >> 31)
    }

    /// Mischt nach Fisher-Yates.
    pub fn mische<T>(&mut self, liste: &mut [T]) {
        for i in (1..liste.len()).rev() {
            liste.swap(i, (self.naechste() % (i as u64 + 1)) as usize);
        }
    }
}
