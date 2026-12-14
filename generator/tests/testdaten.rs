//! Gemeinsame Testfälle von solver und generator (REQ-0016).
use std::fs;

use generator::loeser::loesungen;
use generator::spielfeld::{ZELLEN, parse, zellname};
use generator::strategien::{Stand, naechster_schritt};
use serde_json::Value;

fn stand_aus(ausgangsstand: &Value) -> Stand {
    let mut stand = Stand::neu(&parse(ausgangsstand["ziffern"].as_str().unwrap()).unwrap());
    if let Some(kandidaten) = ausgangsstand.get("kandidaten") {
        for (i, k) in stand.kandidaten.iter_mut().enumerate() {
            let ziffern = kandidaten.get(zellname(i)).map_or(vec![], |z| z.as_array().unwrap().clone());
            *k = ziffern.iter().fold(0, |m, d| m | 1 << d.as_u64().unwrap());
        }
    }
    stand
}

#[test]
fn liefert_die_schritte_der_testdaten() {
    let mut geprueft = 0;
    for eintrag in fs::read_dir(concat!(env!("CARGO_MANIFEST_DIR"), "/../testdaten/strategien")).unwrap() {
        let pfad = eintrag.unwrap().path();
        let fall: Value = serde_json::from_str(&fs::read_to_string(&pfad).unwrap()).unwrap();
        let stand = stand_aus(&fall["ausgangsstand"]);
        assert_eq!(loesungen(&stand.werte, 2).len(), 1, "{}", pfad.display());
        let schritt = naechster_schritt(&stand).map(|s| s.json());
        assert_eq!(schritt.as_ref(), Some(&fall["schritt"]), "{}", pfad.display());
        geprueft += 1;
    }
    assert!(geprueft > 0);
}

#[test]
fn liefert_keinen_schritt_wenn_nichts_greift() {
    assert!(naechster_schritt(&Stand::neu(&[0; ZELLEN])).is_none());
}
