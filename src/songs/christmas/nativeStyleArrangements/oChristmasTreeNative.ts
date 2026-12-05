import type { Song } from "../../../types";

// An original Native-style arrangement of O Christmas Tree for a single six-hole flute.
// In G major, with the low D that starts each phrase on the flute's root, so the tune's own pickup
// note becomes the flute's grounding drone. Every note is on the chart with no half-holes, as
// written. Keeps the 3/4 lilt, with grace-note turns, a heartbeat interlude, and a slow, high echo
// of the melody before the close; `trill: true` marks places for the warble.
//
// The range fits inside the chart, so it plays on any one flute: D4 flute as written (transpose 0),
// E4 flute transpose 2, G4 flute 5, A4 flute 7.

export const song: Song = {
  title: "O Christmas Tree (Native Style)",
  flutes: ["D4"],
  time: 3,
  transpose: 0,
  notes: [
    // Opening: a slow, free call of "O Christmas tree" swelling up from the low D root, straight into the tune
    { note: "D4", beats: 1.5, trill: true },
    { note: "G4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "G4", beats: 0.5 },

    { note: "A4", beats: 0.25 },
    { note: "B4", beats: 2.25, trill: true },
    { note: "D4", beats: 0.5 },

    // "O Christmas tree, O Christmas tree, how lovely are thy branches"
    { note: "G4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "G4", beats: 1 },
    { note: "A4", beats: 1 },

    { note: "B4", beats: 0.5 },
    { note: "C5", beats: 0.5 },
    { note: "B4", beats: 1.5 },
    { note: "B4", beats: 0.5 },

    { note: "A4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "C5", beats: 1 },
    { note: "F#4", beats: 1 },

    { note: "A4", beats: 1 },
    { note: "G4", beats: 0.5 },
    { note: "G4", beats: 0.5, trill: true },
    { note: "D4", beats: 1 },

    // (again)
    { note: "G4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "G4", beats: 1 },
    { note: "A4", beats: 1 },

    { note: "B4", beats: 0.5 },
    { note: "C5", beats: 0.5 },
    { note: "B4", beats: 1.5 },
    { note: "B4", beats: 0.5 },

    { note: "A4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "C5", beats: 1 },
    { note: "F#4", beats: 1 },

    { note: "A4", beats: 1 },
    { note: "G4", beats: 1, trill: true },
    { note: "rest", beats: 0.5 },
    { note: "D5", beats: 0.5 },

    // "Not only green in summertime, no, also when it's winter"
    { note: "D5", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "E5", beats: 1.5, trill: true },
    { note: "D5", beats: 0.5 },

    { note: "D5", beats: 0.5 },
    { note: "C5", beats: 0.5 },
    { note: "C5", beats: 1.5, trill: true },
    { note: "C5", beats: 0.5 },

    { note: "C5", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "D5", beats: 1.5 },
    { note: "C5", beats: 0.5 },

    { note: "C5", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "B4", beats: 1 },
    { note: "D4", beats: 1 },

    // "O Christmas tree, O Christmas tree, how lovely are thy branches"
    { note: "G4", beats: 0.5 },
    { note: "G4", beats: 0.5, trill: true },
    { note: "G4", beats: 1 },
    { note: "A4", beats: 1 },

    { note: "B4", beats: 0.5 },
    { note: "C5", beats: 0.5 },
    { note: "B4", beats: 1.5 },
    { note: "B4", beats: 0.5 },

    { note: "A4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "C5", beats: 1 },
    { note: "F#4", beats: 1 },

    { note: "A4", beats: 1 },
    { note: "G4", beats: 2, trill: true },

    // Heartbeat interlude
    { note: "D4", beats: 0.5 },
    { note: "D4", beats: 0.5 },
    { note: "A4", beats: 1 },
    { note: "D4", beats: 1 },

    { note: "D4", beats: 0.5 },
    { note: "D4", beats: 0.5 },
    { note: "B4", beats: 1 },
    { note: "A4", beats: 1 },

    // Slow, high echo of the melody
    { note: "D5", beats: 2, trill: true },
    { note: "B4", beats: 0.5 },
    { note: "E5", beats: 0.5 },

    { note: "D5", beats: 1.5 },
    { note: "C5", beats: 0.5 },
    { note: "B4", beats: 1 },

    { note: "A4", beats: 1 },
    { note: "B4", beats: 0.25 },
    { note: "A4", beats: 0.25 },
    { note: "G4", beats: 1.5 },

    { note: "G4", beats: 1.5 },
    { note: "rest", beats: 0.5 },
    { note: "D4", beats: 0.5 },
    { note: "D4", beats: 0.5 },

    { note: "A4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "C5", beats: 2, trill: true },

    { note: "F#4", beats: 1 },
    { note: "A4", beats: 1 },
    { note: "G4", beats: 1 },

    // Closing: a fading heartbeat on the root, home on G
    { note: "rest", beats: 1 },
    { note: "D4", beats: 0.5 },
    { note: "D4", beats: 0.5 },
    { note: "D4", beats: 1 },

    { note: "G4", beats: 3, trill: true },
  ],
};
