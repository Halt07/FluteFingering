import type { Song } from "../../types";

export const song: Song = {
  title: "Canon in D (Pachelbel)",
  flutes: ["D4", "E4"],
  time: 4,
  transpose: 0,
  notes: [
    { note: "F#5", beats: 2 },
    { note: "E5", beats: 2 },

    { note: "D5", beats: 2 },
    { note: "C#5", beats: 2 },

    { note: "B4", beats: 2 },
    { note: "A4", beats: 2 },

    { note: "B4", beats: 2 },
    { note: "C#5", beats: 2 },

    { note: "D5", beats: 1 },
    { note: "C#5", beats: 1 },
    { note: "B4", beats: 1 },
    { note: "A4", beats: 1 },

    { note: "G4", beats: 1 },
    { note: "F#4", beats: 1 },
    { note: "G4", beats: 1 },
    { note: "E4", beats: 1 },

    { note: "D4", beats: 1 },
    { note: "F#4", beats: 1 },
    { note: "A4", beats: 1 },
    { note: "G4", beats: 1 },

    { note: "F#4", beats: 1 },
    { note: "D4", beats: 1 },
    { note: "F#4", beats: 1 },
    { note: "E4", beats: 1 },

    { note: "D4", beats: 4 },
  ],
};
