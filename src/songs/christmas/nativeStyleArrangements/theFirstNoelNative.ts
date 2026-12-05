import type { Song } from "../../../types";

// An original Native-style arrangement of The First Noel for a single six-hole flute.
// In D major with the tonic on the flute's minor third, so the tune lands on the flute's own
// pentatonic scale plus G and C#: every note as written, no half-holes. Opens with a distant
// high call that falls to the flute's low B root. The verse is played twice, the second time
// with grace-note turns, a heartbeat between; then the refrain and a slow, low echo to close.
// `trill: true` marks the warble.
//
// The range fits inside the chart, so it plays on any one flute: D4 flute transpose 3, E4 flute 5,
// G4 flute 8, A4 flute 10.

export const song: Song = {
  title: "The First Noel (Native Style)",
  flutes: ["D4"],
  time: 3,
  transpose: 3,
  notes: [
    // Opening: a distant high call falling to the low root
    { note: "D5", beats: 2 },
    { note: "C#5", beats: 0.25 },
    { note: "B4", beats: 0.75 },

    { note: "A4", beats: 2, trill: true },
    { note: "F#4", beats: 0.5 },
    { note: "E4", beats: 0.5 },

    // "The first Noel the angel did say was to certain poor shepherds in fields as they lay"
    { note: "D4", beats: 1.5 },
    { note: "E4", beats: 0.5 },
    { note: "F#4", beats: 0.5 },
    { note: "G4", beats: 0.5 },

    { note: "A4", beats: 2},
    { note: "B4", beats: 0.5 },
    { note: "C#5", beats: 0.5 },

    { note: "D5", beats: 1 },
    { note: "C#5", beats: 1 },
    { note: "B4", beats: 1 },

    { note: "A4", beats: 2, trill: true  },
    { note: "B4", beats: 0.5 },
    { note: "C#5", beats: 0.5 },

    { note: "D5", beats: 1 },
    { note: "C#5", beats: 1 },
    { note: "B4", beats: 1 },

    { note: "A4", beats: 1 },
    { note: "B4", beats: 1 },
    { note: "C#5", beats: 1 },

    { note: "D5", beats: 1 },
    { note: "A4", beats: 1 },
    { note: "G4", beats: 1 },

    { note: "F#4", beats: 3, trill: true },

    { note: "F#4", beats: 0.5 },
    { note: "E4", beats: 0.5 },

    // "In fields where they lay keeping their sheep, on a cold winter's night that was so deep": ornamented
    { note: "D4", beats: 1.5 },
    { note: "E4", beats: 0.5 },
    { note: "F#4", beats: 0.5 },
    { note: "G4", beats: 0.5 },

    { note: "A4", beats: 2, trill: true },
    { note: "B4", beats: 0.5 },
    { note: "C#5", beats: 0.5 },

    { note: "D5", beats: 1 },
    { note: "C#5", beats: 0.25 },
    { note: "D5", beats: 0.25 },
    { note: "C#5", beats: 0.5 },
    { note: "B4", beats: 1 },

    { note: "A4", beats: 2 },
    { note: "B4", beats: 0.5 },
    { note: "C#5", beats: 0.5 },

    { note: "D5", beats: 1 },
    { note: "C#5", beats: 1 },
    { note: "B4", beats: 1 },

    { note: "A4", beats: 1 },
    { note: "B4", beats: 1 },
    { note: "C#5", beats: 1 },

    { note: "D5", beats: 1 },
    { note: "A4", beats: 1, trill: true },
    { note: "G4", beats: 1 },

    { note: "F#4", beats: 2 },
    { note: "F#4", beats: 0.5 },
    { note: "E4", beats: 0.5 },

    // "Noel, Noel, Noel, Noel, born is the King of Israel"
    { note: "D4", beats: 1.5 },
    { note: "E4", beats: 0.5 },
    { note: "F#4", beats: 0.5 },
    { note: "G4", beats: 0.5 },

    { note: "A4", beats: 2 },
    { note: "D5", beats: 0.5 },
    { note: "C#5", beats: 0.5 },

    { note: "B4", beats: 2, trill: true },
    { note: "B4", beats: 1 },

    { note: "A4", beats: 3, trill: true },

    { note: "D5", beats: 1 },
    { note: "C#5", beats: 1 },
    { note: "B4", beats: 1 },

    { note: "A4", beats: 1 },
    { note: "B4", beats: 1 },
    { note: "C#5", beats: 1 },

    { note: "D5", beats: 1 },
    { note: "A4", beats: 1 },
    { note: "G4", beats: 1 },

    { note: "F#4", beats: 3, trill: true },

    // Closing: a slow, low echo of "born is the King", down to the root and home
    { note: "A4", beats: 1.5 },
    { note: "G4", beats: 0.5 },
    { note: "F#4", beats: 1 },

    { note: "E4", beats: 0.5 },
    { note: "D4", beats: 0.5 },
    { note: "B3", beats: 2, trill: true },

    { note: "D4", beats: 0.5 },
    { note: "D4", beats: 0.5 },
    { note: "D4", beats: 1 },

    { note: "D4", beats: 3, trill: true },
  ],
};
