//! Lösungsstrategien; Schritte und Suchreihenfolge müssen mit solver/src/core/strategien übereinstimmen (REQ-0016).
mod als;
mod ape;
mod bug;
pub mod exocet;
mod faerbung;
mod fische;
mod fluegel;
mod gemeinsam;
mod ketten;
mod medusa;
mod netze;
mod rechtecke;
mod schnittmenge;
mod singles;
mod sue_de_coq;
mod zifferngruppen;

pub use gemeinsam::{Schritt, Stand, Variante};

use gemeinsam::Strategie;

/// Reihenfolge der Übersicht, je Strategie Naked vor Hidden (OPL-0046).
const STRATEGIEN: [Strategie; 41] = [
    singles::naked_single,
    singles::hidden_single,
    |s| zifferngruppen::naked(s, 2, 2), // Pairs
    |s| zifferngruppen::hidden(s, 2, 2),
    schnittmenge::pointing_pairs,
    schnittmenge::box_line_reduction,
    |s| zifferngruppen::naked(s, 5, 3), // Triples
    |s| zifferngruppen::hidden(s, 5, 3),
    bug::bug_plus_1,
    |s| fische::fisch(s, 7, 2), // X-Wing
    rechtecke::unique_rectangle_1,
    fluegel::chute_remote_pairs,
    fluegel::y_wing,
    fluegel::w_wing,
    rechtecke::rectangle_elimination,
    faerbung::simple_colouring,
    |s| zifferngruppen::naked(s, 14, 4), // Quads
    |s| zifferngruppen::hidden(s, 14, 4),
    |s| fische::fisch(s, 15, 3), // Swordfish
    fluegel::xyz_wing,
    ketten::x_cycles,
    ketten::xy_chain,
    medusa::medusa,
    |s| fische::fisch(s, 20, 4), // Jellyfish
    rechtecke::unique_rectangles_2,
    rechtecke::extended_unique_rectangle,
    rechtecke::hidden_unique_rectangle,
    fluegel::wxyz_wing,
    ape::aligned_pair_exclusion,
    |s| fische::flossenfisch(s, 30, 2), // Finned X-Wing
    |s| fische::flossenfisch(s, 31, 3), // Finned Swordfish
    ketten::grouped_x_cycles, // Nr. 27, erst nach 30 und 31 (OPL-0066)
    exocet::exocet, // Nr. 29
    ketten::alternating_inference_chains,
    als::almost_locked_sets,
    sue_de_coq::sue_de_coq,
    als::death_blossom, // Nr. 34, erst nach 35 (OPL-0077)
    ketten::cell_forcing_chains, // Nr. 38
    ketten::unit_forcing_chains, // Nr. 39
    ketten::quad_forcing_chains, // Nr. 41
    netze::forcing_nets, // Nr. 28, erst nach allen anderen extremen (OPL-0078)
];

/// Namen nach der Nummer in der Übersicht der Lösungsstrategien, beginnend mit Nr. 1.
const NAMEN: [&str; 41] = [
    "Singles",
    "Naked Pairs + Hidden Pairs",
    "Pointing Pairs",
    "Box/Line Reduction",
    "Naked Triples + Hidden Triples",
    "BUG+1",
    "X-Wing",
    "Unique Rectangles 1",
    "Chute Remote Pairs",
    "Y-Wing",
    "W-Wing",
    "Rectangle Elimination",
    "Simple Colouring",
    "Naked Quads + Hidden Quads",
    "Swordfish",
    "XYZ-Wing",
    "X-Cycles",
    "XY-Chain",
    "3D Medusa",
    "Jellyfish",
    "Unique Rectangles 2+",
    "", // Nr. 22 vorerst nicht umgesetzt (OPL-0056)
    "Extended Unique Rectangles",
    "Hidden Unique Rectangles",
    "WXYZ-Wing",
    "Aligned Pair Exclusion",
    "Grouped X-Cycles",
    "Forcing Nets",
    "Exocet",
    "Finned X-Wing",
    "Finned Swordfish",
    "Alternating Inference Chains",
    "Almost Locked Sets",
    "Death Blossom",
    "Sue-De-Coq",
    "", // Nr. 36 und 37 durch Nr. 32 abgedeckt (OPL-0080)
    "",
    "Cell Forcing Chains",
    "Unit Forcing Chains",
    "", // Nr. 40 zurückgestellt (OPL-0066)
    "Quad Forcing Chains",
];

pub fn strategiename(nummer: u8) -> &'static str {
    NAMEN[nummer as usize - 1]
}

/// Der Schritt der einfachsten Strategie, die etwas findet; None, wenn keine greift.
pub fn naechster_schritt(stand: &Stand) -> Option<Schritt> {
    STRATEGIEN.iter().find_map(|strategie| strategie(stand))
}
