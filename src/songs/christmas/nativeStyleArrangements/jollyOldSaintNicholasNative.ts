import type { Song } from "../../../types";

// An original Native-style arrangement of Jolly Old Saint Nicholas for a single six-hole flute.
// In G major, the tune is almost entirely the flute's own pentatonic scale (E G A B D) when E is
// the root. The "E E E E D D G" line becomes a heartbeat of repeated root notes before rising to G,
// and the single F# becomes E, so there are no half-holes. Played twice: straight, then slower and
// ornamented, with a soaring interlude at the top of the flute between; `trill: true` marks the warble.
//
// The range fits inside the chart, so it plays on any one flute: E4 flute as written (transpose 0),
// D4 flute transpose -2, G4 flute 3, A4 flute 5.

export const song: Song = {
  title: "Jolly Old Saint Nicholas (Native Style)",
  flutes: ["E4"],
  time: 4,
  transpose: 0,
  notes: [
    // Opening call
    { note: "E4", beats: 3, trill: true },
    { note: "G4", beats: 0.5 },
    { note: "A4", beats: 0.5 },

    { note: "B4", beats: 2 },
    { note: "D5", beats: 1.5 },
    { note: "B4", beats: 0.25 },
    { note: "A4", beats: 0.25 },

    { note: "G4", beats: 2 },
    { note: "A4", beats: 0.25 },
    { note: "G4", beats: 0.25 },
    { note: "E4", beats: 1.5 },

    { note: "E4", beats: 2 },
    { note: "rest", beats: 1 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },

    // "Jolly old Saint Nicholas, lean your ear this way"
    { note: "B4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "A4", beats: 1 },

    { note: "G4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "B4", beats: 2, trill: true },

    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "G4", beats: 1 },

    { note: "E4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 2, trill: true },

    // "Don't you tell a single soul what I'm going to say"
    { note: "B4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "A4", beats: 1 },

    { note: "G4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "B4", beats: 2 },

    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "G4", beats: 1 },

    { note: "A4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "G4", beats: 2, trill: true },

    // Interlude: soaring up to the top of the flute and floating back down
    { note: "D5", beats: 1.5 },
    { note: "E5", beats: 0.5 },
    { note: "D5", beats: 1 },
    { note: "B4", beats: 1 },

    { note: "A4", beats: 1 },
    { note: "G4", beats: 1 },
    { note: "E4", beats: 2, trill: true },

    { note: "D5", beats: 1.5 },
    { note: "E5", beats: 0.5 },
    { note: "G5", beats: 1.5, trill: true },
    { note: "E5", beats: 0.5 },

    { note: "D5", beats: 1 },
    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "G4", beats: 1 },
    { note: "E4", beats: 1 },

    // Second time through: slower and ornamented
    { note: "B4", beats: 1 },
    { note: "B4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 0.25 },
    { note: "B4", beats: 0.25 },
    { note: "A4", beats: 0.5 },
    { note: "A4", beats: 1 },

    { note: "G4", beats: 1 },
    { note: "G4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "B4", beats: 2, trill: true },

    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "G4", beats: 1 },

    { note: "E4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "D5", beats: 2, trill: true },

    { note: "B4", beats: 1 },
    { note: "B4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 0.25 },
    { note: "B4", beats: 0.25 },
    { note: "A4", beats: 0.5 },
    { note: "A4", beats: 1 },

    { note: "G4", beats: 1 },
    { note: "G4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "B4", beats: 2 },

    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "G4", beats: 1 },

    { note: "A4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "G4", beats: 2 },

    // Closing: settling down, a heartbeat on the root, home on G
    { note: "B4", beats: 1 },
    { note: "A4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "E4", beats: 2 },

    { note: "rest", beats: 1 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "rest", beats: 1 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },

    { note: "G4", beats: 4, trill: true },
  ],
};
