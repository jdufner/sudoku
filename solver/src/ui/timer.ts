/** Spielzeit (REQ-0004). Die Uhrzeit kommt von außen, deshalb ohne Browser testbar. */
export class Timer {
  /** Gezählte Zeit in Sekunden. */
  sekunden = 0;
  private letzterTick = 0;
  /** Ob die Zeit seit dem letzten Aufruf von ticken lief. */
  private lief = false;

  /**
   * Zählt die Zeit seit dem letzten Aufruf, wenn der Timer da lief und das Spiel offen ist.
   * laeuft gilt ab jetzt bis zum nächsten Aufruf; jetzt in Millisekunden.
   */
  ticken(jetzt: number, offen: boolean, laeuft: boolean) {
    // Höchstens 2 Sekunden je Aufruf, damit z. B. ein Ruhezustand des Geräts nicht mitzählt.
    const vergangen = Math.min(jetzt - this.letzterTick, 2000) / 1000;
    this.letzterTick = jetzt;
    if (this.lief && offen) this.sekunden += vergangen;
    this.lief = laeuft;
  }
}
