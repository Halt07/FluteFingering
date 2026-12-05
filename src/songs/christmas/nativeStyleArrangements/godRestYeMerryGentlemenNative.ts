import type { Song } from "../../../types";

// An original Native-style arrangement of God Rest Ye Merry Gentlemen for a single six-hole flute.
// The carol is in E minor, so E sits on the flute's root and the tune lives mostly on the flute's
// own minor pentatonic scale (E G A B D), with C5 for "comfort and joy" and the melody's F#s
// (a bottom half-hole on the E4 flute). The dip to low D is below the flute, so it lands on the root. Opens on a
// heartbeat and a falling call rather than a rising swell. Long held notes, grace-note turns
// and a heartbeat figure; `trill: true` marks places for the warble.
//
// The range fits inside the chart, so it plays on any one flute: E4 flute as written (transpose 0),
// D4 flute transpose -2, G4 flute 3, A4 flute 5.

export const song: Song = {
  title: "God Rest Ye Merry Gentlemen (Native Style)",
  flutes: ["E4"],
  time: 4,
  transpose: 0,
  notes: [
    // Opening: a drum-like heartbeat on the root, then one falling call from B down to E
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "rest", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "rest", beats: 1 },

    { note: "B4", beats: 2, trill: true },
    { note: "A4", beats: 0.25 },
    { note: "G4", beats: 0.25 },
    { note: "F#4", beats: 0.5 },
    { note: "E4", beats: 1 },

    // "God rest ye merry gentlemen, let nothing you dismay"
    { note: "E4", beats: 1 },
    { note: "B4", beats: 1.5 },
    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 1 },

    { note: "G4", beats: 1 },
    { note: "F#4", beats: 1 },
    { note: "E4", beats: 2 },

    { note: "E4", beats: 0.5 },
    { note: "F#4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "B4", beats: 2, trill: true },

    { note: "B4", beats: 2 },
    { note: "rest", beats: 1 },
    { note: "E4", beats: 1 },

    // "Remember Christ our Saviour was born on Christmas day"
    { note: "E4", beats: 1 },
    { note: "B4", beats: 1.5 },
    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 1 },

    { note: "G4", beats: 1 },
    { note: "F#4", beats: 1 },
    { note: "E4", beats: 2 },

    { note: "E4", beats: 0.5 },
    { note: "F#4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "B4", beats: 2, trill: true },

    { note: "B4", beats: 2 },
    { note: "rest", beats: 1 },
    { note: "B4", beats: 1 },

    // "To save us all from Satan's power when we were gone astray"
    { note: "C5", beats: 1 },
    { note: "A4", beats: 1 },
    { note: "B4", beats: 1 },
    { note: "C5", beats: 1 },

    { note: "D5", beats: 1 },
    { note: "E5", beats: 1.5 },
    { note: "D5", beats: 0.25 },
    { note: "B4", beats: 0.25 },
    { note: "A4", beats: 1 },

    { note: "G4", beats: 1 },
    { note: "E4", beats: 1 },
    { note: "F#4", beats: 1 },
    { note: "G4", beats: 1 },

    { note: "A4", beats: 2 },
    { note: "G4", beats: 1 },
    { note: "A4", beats: 1 },

    // "O tidings of comfort and joy, comfort and joy"
    { note: "B4", beats: 2 },
    { note: "C5", beats: 1 },
    { note: "B4", beats: 1 },

    { note: "B4", beats: 1 },
    { note: "A4", beats: 1 },
    { note: "G4", beats: 1 },
    { note: "F#4", beats: 1 },

    { note: "E4", beats: 2 },
    { note: "G4", beats: 0.5 },
    { note: "F#4", beats: 0.5 },
    { note: "E4", beats: 1 },

    { note: "A4", beats: 2 },
    { note: "G4", beats: 1 },
    { note: "A4", beats: 1 },

    { note: "B4", beats: 1 },
    { note: "C5", beats: 1 },
    { note: "D5", beats: 1 },
    { note: "E5", beats: 1 },

    { note: "B4", beats: 1 },
    { note: "A4", beats: 1 },
    { note: "G4", beats: 1 },
    { note: "F#4", beats: 1 },

    { note: "E4", beats: 4, trill: true },

    // Heartbeat interlude
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "B4", beats: 1 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "A4", beats: 1 },

    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "B4", beats: 2 },

    // High echo of "comfort and joy", up at the top of the flute
    { note: "E5", beats: 2, trill: true },
    { note: "D5", beats: 1 },
    { note: "B4", beats: 1 },

    { note: "D5", beats: 1 },
    { note: "E5", beats: 0.5 },
    { note: "D5", beats: 0.5 },
    { note: "B4", beats: 2 },

    { note: "A4", beats: 1 },
    { note: "B4", beats: 0.25 },
    { note: "A4", beats: 0.25 },
    { note: "G4", beats: 0.5 },
    { note: "E4", beats: 2, trill: true },

    // Closing: a fading heartbeat on the root
    { note: "rest", beats: 1 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "rest", beats: 1 },
    { note: "E4", beats: 0.5 },
    { note: "E4", beats: 0.5 },

    { note: "E4", beats: 4, trill: true },
  ],
};
