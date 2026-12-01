import type { Song } from "../../types";

export const song: Song = {
  title: "Eine kleine Nachtmusik",
  flutes: ["D4"],
  time: 4,
  transpose: 0,
  notes: [
    { note: "G4", beats: 1 },
    { note: "rest", beats: 0.5 },
    { note: "D4", beats: 0.5 },
    { note: "G4", beats: 1 },
    { note: "rest", beats: 0.5 },
    { note: "D4", beats: 0.5 },

    { note: "G4", beats: 0.5 },
    { note: "D4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "D5", beats: 1 },
    { note: "rest", beats: 1 },

    { note: "C5", beats: 1 },
    { note: "rest", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "C5", beats: 1 },
    { note: "rest", beats: 0.5 },
    { note: "A4", beats: 0.5 },

    { note: "C5", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "F#4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "D4", beats: 1 },
    { note: "rest", beats: 1 },
  ],
};
