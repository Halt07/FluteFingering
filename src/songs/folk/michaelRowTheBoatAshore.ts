import type { Song } from "../../types";

export const song: Song = {
  title: "Michael, Row the Boat Ashore",
  flutes: ["D4"],
  time: 4,
  transpose: 3,
  notes: [
    { note: "rest", beats: 2 },
    { note: "D4", beats: 1 },
    { note: "F#4", beats: 1 },

    { note: "A4", beats: 1.5 },
    { note: "F#4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "B4", beats: 1.5 },

    { note: "A4", beats: 2 },
    { note: "F#4", beats: 1 },
    { note: "A4", beats: 1 },

    { note: "B4", beats: 4 },

    { note: "A4", beats: 2 },
    { note: "F#4", beats: 1 },
    { note: "A4", beats: 1 },

    { note: "A4", beats: 1.5 },
    { note: "F#4", beats: 0.5 },
    { note: "G4", beats: 0.5 },
    { note: "F#4", beats: 1.5 },

    { note: "E4", beats: 2 },
    { note: "D4", beats: 1 },
    { note: "E4", beats: 1 },

    { note: "F#4", beats: 2 },
    { note: "E4", beats: 2 },

    { note: "D4", beats: 2 },
  ],
};
