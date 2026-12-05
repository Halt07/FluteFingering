import type { Song } from "../../../types";

// An original Native-style arrangement of We Three Kings for a single six-hole flute.
// The flute's root is the tune's low B (the dominant of E minor), so the verse sits low and
// modal and the refrain's drops to D stay in range. A plodding three-beat "journey" heartbeat on
// the root opens it, returns between verse and refrain, and fades it out. The tune is otherwise
// close to the original, with grace notes; G is a cross-fingering and C5 a top half-hole.
// `trill: true` marks the warble.
//
// The range fits inside the chart, so it plays on any one flute: D4 flute transpose 3, E4 flute 5,
// G4 flute 8, A4 flute 10.

export const song: Song = {
  title: "We Three Kings (Native Style)",
  flutes: ["D4"],
  time: 3,
  transpose: 3,
  notes: [
    // Opening: the journey heartbeat on the low root, then a call
    { note: "E4", beats: 1 },
    { note: "B3", beats: 0.5 },
    { note: "B3", beats: 0.5 },
    { note: "E4", beats: 1 },

    { note: "E4", beats: 1 },
    { note: "B3", beats: 0.5 },
    { note: "B3", beats: 0.5 },
    { note: "E4", beats: 1 },

    { note: "B4", beats: 2, trill: true },
    { note: "A4", beats: 0.5 },
    { note: "G4", beats: 0.5 },

    { note: "E4", beats: 3, trill: true },

    // "We three kings of Orient are, bearing gifts we traverse afar"
    { note: "B4", beats: 2 },
    { note: "A4", beats: 1 },

    { note: "G4", beats: 2 },
    { note: "E4", beats: 1 },

    { note: "F#4", beats: 1 },
    { note: "G4", beats: 1 },
    { note: "F#4", beats: 1 },

    { note: "E4", beats: 3 },

    { note: "B4", beats: 2 },
    { note: "A4", beats: 1 },

    { note: "G4", beats: 1.5 },
    { note: "A4", beats: 0.25 },
    { note: "G4", beats: 0.25 },
    { note: "E4", beats: 1 },

    { note: "F#4", beats: 1 },
    { note: "G4", beats: 1 },
    { note: "F#4", beats: 1 },

    { note: "E4", beats: 3, trill: true },

    // Journey heartbeat
    { note: "B3", beats: 0.5 },
    { note: "B3", beats: 0.5 },
    { note: "E4", beats: 1 },
    { note: "B3", beats: 1 },

    { note: "B3", beats: 0.5 },
    { note: "B3", beats: 0.5 },
    { note: "G4", beats: 1 },
    { note: "F#4", beats: 1 },

    // "Field and fountain, moor and mountain, following yonder star"
    { note: "G4", beats: 2 },
    { note: "G4", beats: 1 },

    { note: "A4", beats: 2 },
    { note: "A4", beats: 1 },

    { note: "B4", beats: 2 },
    { note: "B4", beats: 1 },

    { note: "D5", beats: 1 },
    { note: "C5", beats: 1 },
    { note: "B4", beats: 1 },

    { note: "A4", beats: 1 },
    { note: "B4", beats: 1 },
    { note: "A4", beats: 1 },

    { note: "G4", beats: 2 },
    { note: "F#4", beats: 1 },

    { note: "E4", beats: 3, trill: true },

    { note: "F#4", beats: 2 },
    { note: "A4", beats: 1 },

    { note: "G4", beats: 2 },
    { note: "G4", beats: 1 },

    // "O star of wonder, star of night, star with royal beauty bright"
    { note: "G4", beats: 2 },
    { note: "D4", beats: 1 },

    { note: "G4", beats: 2 },
    { note: "E4", beats: 1 },

    { note: "G4", beats: 3, trill: true },

    { note: "G4", beats: 2 },
    { note: "G4", beats: 1 },

    { note: "G4", beats: 2 },
    { note: "D4", beats: 1 },

    { note: "G4", beats: 2 },
    { note: "E4", beats: 1 },

    { note: "G4", beats: 3 },

    // "Westward leading, still proceeding, guide us to thy perfect light"
    { note: "G4", beats: 2 },
    { note: "G4", beats: 1 },

    { note: "A4", beats: 2 },
    { note: "B4", beats: 1 },

    { note: "C5", beats: 2 },
    { note: "B4", beats: 1 },

    { note: "A4", beats: 2 },
    { note: "B4", beats: 1 },

    { note: "G4", beats: 2 },
    { note: "G4", beats: 1 },

    { note: "G4", beats: 2 },
    { note: "D4", beats: 1 },

    { note: "G4", beats: 2 },
    { note: "E4", beats: 1 },

    { note: "G4", beats: 3, trill: true },

    // Closing: a high, distant call settling back into the minor, and the journey fading
    { note: "D5", beats: 2, trill: true },
    { note: "B4", beats: 1 },

    { note: "A4", beats: 1 },
    { note: "G4", beats: 0.5 },
    { note: "F#4", beats: 0.5 },
    { note: "E4", beats: 1 },

    { note: "E4", beats: 1 },
    { note: "B3", beats: 0.5 },
    { note: "B3", beats: 0.5 },
    { note: "E4", beats: 1 },

    { note: "E4", beats: 3, trill: true },
  ],
};
