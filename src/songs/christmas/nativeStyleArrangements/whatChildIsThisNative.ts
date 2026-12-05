import type { Song } from "../../../types";

// An original Native-style arrangement of What Child Is This for a single six-hole flute.
// The flute's root is the tune's low B, so the whole melody fits as written, including its low
// B, D# and C# (C#4 is a bottom half-hole, C5 a top half-hole). Opens with a falling lament from
// the top instead of a rising swell; a heartbeat leads into the refrain, and it closes with an
// echo of the opening. `trill: true` marks the warble.
//
// The range fits inside the chart, so it plays on any one flute: D4 flute transpose 3, E4 flute 5,
// G4 flute 8, A4 flute 10.

export const song: Song = {
  title: "What Child Is This (Native Style)",
  flutes: ["D4"],
  time: 3,
  transpose: 3,
  notes: [
    // Opening: a falling lament from the top of the flute
    { note: "D5", beats: 2, trill: true },
    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 0.5 },

    { note: "F#4", beats: 2 },
    { note: "E4", beats: 0.5 },
    { note: "D#4", beats: 0.5 },

    { note: "E4", beats: 2, trill: true },
    { note: "E4", beats: 1 },

    // "What child is this who, laid to rest, on Mary's lap is sleeping?"
    { note: "G4", beats: 2 },
    { note: "A4", beats: 1 },

    { note: "B4", beats: 1.5 },
    { note: "C5", beats: 0.5 },
    { note: "B4", beats: 1 },

    { note: "A4", beats: 2 },
    { note: "F#4", beats: 1 },

    { note: "D4", beats: 1.5 },
    { note: "E4", beats: 0.5 },
    { note: "F#4", beats: 1 },

    { note: "G4", beats: 2 },
    { note: "E4", beats: 1 },

    { note: "E4", beats: 1.5 },
    { note: "D#4", beats: 0.5 },
    { note: "E4", beats: 1 },

    { note: "F#4", beats: 2 },
    { note: "D#4", beats: 1 },

    { note: "B3", beats: 2, trill: true },
    { note: "E4", beats: 1 },

    // "Whom angels greet with anthems sweet, while shepherds watch are keeping?"
    { note: "G4", beats: 2 },
    { note: "A4", beats: 1 },

    { note: "B4", beats: 1 },
    { note: "C5", beats: 0.25 },
    { note: "B4", beats: 0.25 },
    { note: "C5", beats: 0.5 },
    { note: "B4", beats: 1 },

    { note: "A4", beats: 2 },
    { note: "F#4", beats: 1 },

    { note: "D4", beats: 1.5 },
    { note: "E4", beats: 0.5 },
    { note: "F#4", beats: 1 },

    { note: "G4", beats: 1.5 },
    { note: "F#4", beats: 0.5 },
    { note: "E4", beats: 1 },

    { note: "D#4", beats: 1.5 },
    { note: "C#4", beats: 0.5 },
    { note: "D#4", beats: 1 },

    { note: "E4", beats: 3, trill: true },

    // Heartbeat, leading up into the refrain
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "B3", beats: 1 },
    { note: "E4", beats: 1 },

    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "B4", beats: 1 },

    // "This, this is Christ the King, whom shepherds guard and angels sing"
    { note: "D5", beats: 3, trill: true },

    { note: "D5", beats: 1.5 },
    { note: "C#5", beats: 0.5 },
    { note: "B4", beats: 1 },

    { note: "A4", beats: 2 },
    { note: "F#4", beats: 1 },

    { note: "D4", beats: 1.5 },
    { note: "E4", beats: 0.5 },
    { note: "F#4", beats: 1 },

    { note: "G4", beats: 2 },
    { note: "E4", beats: 1 },

    { note: "E4", beats: 1.5 },
    { note: "D#4", beats: 0.5 },
    { note: "E4", beats: 1 },

    { note: "F#4", beats: 2 },
    { note: "D#4", beats: 1 },

    { note: "B3", beats: 3, trill: true },

    // "Haste, haste to bring Him laud, the Babe, the Son of Mary"
    { note: "D5", beats: 3, trill: true },

    { note: "D5", beats: 1.5 },
    { note: "C#5", beats: 0.5 },
    { note: "B4", beats: 1 },

    { note: "A4", beats: 2 },
    { note: "F#4", beats: 1 },

    { note: "D4", beats: 1.5 },
    { note: "E4", beats: 0.5 },
    { note: "F#4", beats: 1 },

    { note: "G4", beats: 2 },
    { note: "E4", beats: 1 },

    { note: "D#4", beats: 1.5 },
    { note: "C#4", beats: 0.5 },
    { note: "D#4", beats: 1 },

    { note: "E4", beats: 3, trill: true },

    // Closing: an echo of the opening lament, and a last heartbeat
    { note: "B4", beats: 1.5 },
    { note: "A4", beats: 0.25 },
    { note: "G4", beats: 0.25 },
    { note: "F#4", beats: 1 },

    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "B3", beats: 1 },
    { note: "E4", beats: 1 },

    { note: "E4", beats: 3, trill: true },
  ],
};
