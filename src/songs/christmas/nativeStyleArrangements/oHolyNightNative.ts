import type { Song } from "../../../types";

// An original Native-style arrangement of O Holy Night for a single six-hole flute.
// Written in D major like the original, then transposed so every note sits on the flute's
// minor pentatonic scale (plus C#5, the major ninth, for the leading tone): no half-holes, no
// second flute. Long held notes, grace-note turns, a "heartbeat" figure, and a close on the root.
// The `trill: true` notes are places to add the flute's warble/vibrato.
//
// The whole range is exactly the flute's chart (0–15 semitones), so it plays on any one flute:
// D4 flute transpose 3, E4 flute 5, G4 flute 8, A4 flute 10.

export const song: Song = {
  title: "O Holy Night (Native Style)",
  flutes: ["D4"],
  time: 4,
  transpose: 3,
  notes: [
    // Opening call: a long, low swell rising out of the flute's root, then settling back down
    { note: "B3", beats: 3, trill: true },
    { note: "D4", beats: 0.5 },
    { note: "E4", beats: 0.5 },

    { note: "F#4", beats: 3 },
    { note: "E4", beats: 0.25 },
    { note: "F#4", beats: 0.25 },
    { note: "E4", beats: 0.5 },

    { note: "D4", beats: 2 },
    { note: "E4", beats: 0.25 },
    { note: "D4", beats: 0.25 },
    { note: "B3", beats: 1.5 },

    { note: "B3", beats: 2 },
    { note: "rest", beats: 1 },
    { note: "D4", beats: 0.5 },
    { note: "D4", beats: 0.5 },

    // "O holy night, the stars are brightly shining": the melody stretched out, with grace-note turns
    { note: "F#4", beats: 2 },
    { note: "F#4", beats: 0.5 },
    { note: "F#4", beats: 0.5 },
    { note: "A4", beats: 1 },

    { note: "A4", beats: 2 },
    { note: "B4", beats: 0.25 },
    { note: "A4", beats: 0.25 },
    { note: "B4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 0.5 },

    { note: "B4", beats: 1 },
    { note: "D5", beats: 3, trill: true },

    { note: "A4", beats: 1 },
    { note: "F#4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "D4", beats: 1 },
    { note: "F#4", beats: 0.5 },
    { note: "A4", beats: 0.5 },

    { note: "A4", beats: 1 },
    { note: "E4", beats: 0.25 },
    { note: "F#4", beats: 0.25 },
    { note: "E4", beats: 0.5 },
    { note: "D4", beats: 2 },

    { note: "D4", beats: 2 },
    { note: "rest", beats: 1 },
    { note: "D4", beats: 0.5 },
    { note: "B3", beats: 0.5 },

    // "Long lay the world in sin and error pining"
    { note: "F#4", beats: 2 },
    { note: "F#4", beats: 0.5 },
    { note: "F#4", beats: 0.5 },
    { note: "A4", beats: 1 },

    { note: "A4", beats: 2 },
    { note: "B4", beats: 0.25 },
    { note: "A4", beats: 0.25 },
    { note: "B4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 0.5 },

    { note: "B4", beats: 1 },
    { note: "D5", beats: 3, trill: true },

    { note: "A4", beats: 1 },
    { note: "F#4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "C#5", beats: 1.5 },
    { note: "A4", beats: 0.5 },

    { note: "B4", beats: 0.5 },
    { note: "C#5", beats: 0.5 },
    { note: "D5", beats: 0.5 },
    { note: "C#5", beats: 0.5 },
    { note: "A4", beats: 1 },
    { note: "B4", beats: 0.25 },
    { note: "A4", beats: 0.25 },
    { note: "F#4", beats: 0.5 },

    { note: "F#4", beats: 3 },
    { note: "rest", beats: 0.5 },
    { note: "A4", beats: 0.5 },

    // "A thrill of hope, the weary world rejoices": a little more rhythmic, already pentatonic
    { note: "A4", beats: 1 },
    { note: "B4", beats: 1 },
    { note: "E4", beats: 1 },
    { note: "A4", beats: 1 },

    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "D5", beats: 0.5 },
    { note: "F#4", beats: 0.5 },
    { note: "B4", beats: 1 },
    { note: "A4", beats: 0.5 },
    { note: "A4", beats: 0.5 },

    { note: "A4", beats: 1 },
    { note: "B4", beats: 1 },
    { note: "E4", beats: 1 },
    { note: "A4", beats: 1 },

    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "D5", beats: 0.5 },
    { note: "F#4", beats: 0.5 },
    { note: "A4", beats: 1.5 },
    { note: "rest", beats: 0.5 },

    // Heartbeat interlude: a short drum-like answer before the refrain
    { note: "D4", beats: 0.5 },
    { note: "D4", beats: 0.5 },
    { note: "A4", beats: 1 },
    { note: "D4", beats: 0.5 },
    { note: "D4", beats: 0.5 },
    { note: "B4", beats: 1 },

    { note: "D4", beats: 0.5 },
    { note: "D4", beats: 0.5 },
    { note: "D5", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 2 },

    // "Fall on your knees, O hear the angel voices": same shape as the original, brought down to fit the flute
    { note: "D5", beats: 3, trill: true },
    { note: "C#5", beats: 0.5 },
    { note: "B4", beats: 0.5 },

    { note: "C#5", beats: 3 },
    { note: "rest", beats: 0.5 },
    { note: "A4", beats: 0.5 },

    { note: "D5", beats: 2.5 },
    { note: "A4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "A4", beats: 0.5 },

    { note: "B4", beats: 2 },
    { note: "B4", beats: 1, trill: true },
    { note: "rest", beats: 0.5 },
    { note: "B4", beats: 0.5 },

    // "O night divine, O night when Christ was born"
    { note: "D5", beats: 2 },
    { note: "B4", beats: 1.5 },
    { note: "E4", beats: 0.5 },

    { note: "A4", beats: 3 },
    { note: "F#4", beats: 0.5 },
    { note: "E4", beats: 0.5 },

    { note: "D4", beats: 2.5 },
    { note: "D4", beats: 0.5 },
    { note: "E4", beats: 0.5 },
    { note: "D4", beats: 0.5 },

    { note: "D4", beats: 3 },
    { note: "rest", beats: 0.5 },
    { note: "A4", beats: 0.5 },

    // "O night, O holy night, O night divine": climbing to the top of the flute
    { note: "B4", beats: 3 },
    { note: "rest", beats: 0.5 },
    { note: "A4", beats: 0.5 },

    { note: "D5", beats: 3, trill: true },
    { note: "B4", beats: 0.5 },
    { note: "B4", beats: 0.5 },

    { note: "B4", beats: 1.5 },
    { note: "rest", beats: 0.5 },
    { note: "A4", beats: 1 },
    { note: "B4", beats: 0.5 },
    { note: "C#5", beats: 0.5 },

    { note: "D5", beats: 4, trill: true },

    // Closing: drifting back down to the root, and a fading heartbeat
    { note: "D5", beats: 1 },
    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "F#4", beats: 1 },
    { note: "E4", beats: 0.5 },
    { note: "D4", beats: 0.5 },

    { note: "E4", beats: 0.25 },
    { note: "D4", beats: 0.75 },
    { note: "B3", beats: 3 },

    { note: "rest", beats: 1 },
    { note: "D4", beats: 0.5 },
    { note: "D4", beats: 0.5 },
    { note: "rest", beats: 1 },
    { note: "D4", beats: 0.5 },
    { note: "D4", beats: 0.5 },

    { note: "D4", beats: 4, trill: true },
  ],
};
