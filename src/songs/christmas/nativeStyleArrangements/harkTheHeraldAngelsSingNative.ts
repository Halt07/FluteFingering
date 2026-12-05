import type { Song } from "../../../types";

// An original Native-style arrangement of Hark the Herald Angels Sing for a single six-hole flute.
// Written in F major (like the source), then placed so the low C that starts each phrase sits on
// the flute's root: the tune's own drop to that C becomes the flute's grounding note. The one low
// D ("E D C") is a bottom half-hole. Slower and stretched,
// with grace notes, a heartbeat interlude, and a held climax; `trill: true` marks the warble.
//
// The range fits inside the chart, so it plays on any one flute: D4 flute transpose 2, E4 flute 4,
// G4 flute 7, A4 flute 9.

export const song: Song = {
  title: "Hark the Herald Angels Sing (Native Style)",
  flutes: ["D4"],
  time: 4,
  transpose: 2,
  notes: [
    // Opening call: rising from the low C root
    { note: "C4", beats: 3, trill: true },
    { note: "F4", beats: 0.5 },
    { note: "G4", beats: 0.5 },

    { note: "A4", beats: 3 },
    { note: "G4", beats: 0.25 },
    { note: "A4", beats: 0.25 },
    { note: "G4", beats: 0.5 },

    { note: "F4", beats: 2 },
    { note: "G4", beats: 0.25 },
    { note: "F4", beats: 0.25 },
    { note: "C4", beats: 1.5 },

    { note: "C4", beats: 2 },
    { note: "rest", beats: 1 },
    { note: "C4", beats: 0.5 },
    { note: "C4", beats: 0.5 },

    // "Hark the herald angels sing, glory to the newborn King"
    { note: "C4", beats: 1 },
    { note: "F4", beats: 1 },
    { note: "F4", beats: 1.5 },
    { note: "E4", beats: 0.5 },

    { note: "F4", beats: 1 },
    { note: "A4", beats: 1 },
    { note: "A4", beats: 1 },
    { note: "G4", beats: 1 },

    { note: "C5", beats: 1 },
    { note: "C5", beats: 1 },
    { note: "C5", beats: 1.5 },
    { note: "Bb4", beats: 0.5 },

    { note: "A4", beats: 1 },
    { note: "G4", beats: 1 },
    { note: "A4", beats: 2, trill: true },

    // "Peace on earth and mercy mild, God and sinners reconciled"
    { note: "C4", beats: 1 },
    { note: "F4", beats: 1 },
    { note: "F4", beats: 1.5 },
    { note: "E4", beats: 0.5 },

    { note: "F4", beats: 1 },
    { note: "A4", beats: 1 },
    { note: "A4", beats: 1 },
    { note: "G4", beats: 1 },

    { note: "C5", beats: 1 },
    { note: "G4", beats: 1 },
    { note: "G4", beats: 1.5 },
    { note: "E4", beats: 0.5 },

    { note: "E4", beats: 1 },
    { note: "D4", beats: 1 },
    { note: "C4", beats: 2, trill: true },

    // Heartbeat interlude
    { note: "C4", beats: 0.5 },
    { note: "C4", beats: 0.5 },
    { note: "F4", beats: 1 },
    { note: "C4", beats: 0.5 },
    { note: "C4", beats: 0.5 },
    { note: "G4", beats: 1 },

    { note: "C4", beats: 0.5 },
    { note: "C4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "F4", beats: 2 },

    // "Joyful all ye nations rise, join the triumph of the skies"
    { note: "C5", beats: 1 },
    { note: "C5", beats: 1 },
    { note: "C5", beats: 1 },
    { note: "F4", beats: 1 },

    { note: "Bb4", beats: 1 },
    { note: "A4", beats: 1 },
    { note: "A4", beats: 1 },
    { note: "G4", beats: 1 },

    { note: "C5", beats: 1 },
    { note: "C5", beats: 1 },
    { note: "C5", beats: 1 },
    { note: "F4", beats: 1 },

    { note: "Bb4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "G4", beats: 0.25 },
    { note: "A4", beats: 0.75 },
    { note: "A4", beats: 1 },
    { note: "G4", beats: 1 },

    // "With th'angelic host proclaim, Christ is born in Bethlehem"
    { note: "D5", beats: 1.5 },
    { note: "D5", beats: 0.5 },
    { note: "D5", beats: 1 },
    { note: "C5", beats: 1 },

    { note: "Bb4", beats: 1 },
    { note: "A4", beats: 1 },
    { note: "Bb4", beats: 2, trill: true },

    { note: "G4", beats: 1 },
    { note: "A4", beats: 0.5 },
    { note: "Bb4", beats: 0.5 },
    { note: "C5", beats: 1.5 },
    { note: "F4", beats: 0.5 },

    { note: "F4", beats: 1 },
    { note: "G4", beats: 1 },
    { note: "A4", beats: 2 },

    // "Hark the herald angels sing, glory to the newborn King": held at the top
    { note: "D5", beats: 3, trill: true },
    { note: "C5", beats: 1 },

    { note: "Bb4", beats: 1 },
    { note: "A4", beats: 1 },
    { note: "Bb4", beats: 2 },

    { note: "G4", beats: 1 },
    { note: "A4", beats: 0.5 },
    { note: "Bb4", beats: 0.5 },
    { note: "C5", beats: 1.5 },
    { note: "F4", beats: 0.5 },

    { note: "F4", beats: 1 },
    { note: "G4", beats: 1 },
    { note: "F4", beats: 2, trill: true },

    // Closing: drifting down to the root, a fading heartbeat, home on F
    { note: "C5", beats: 1 },
    { note: "A4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "F4", beats: 1 },
    { note: "G4", beats: 0.25 },
    { note: "F4", beats: 0.25 },
    { note: "C4", beats: 0.5 },

    { note: "C4", beats: 2 },
    { note: "rest", beats: 2 },

    { note: "rest", beats: 1 },
    { note: "F4", beats: 0.5 },
    { note: "F4", beats: 0.5 },
    { note: "rest", beats: 1 },
    { note: "F4", beats: 0.5 },
    { note: "F4", beats: 0.5 },

    { note: "F4", beats: 4, trill: true },
  ],
};
