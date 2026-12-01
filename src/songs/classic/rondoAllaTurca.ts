import type { Song } from "../../types";

export const song: Song = {
  title: "Rondo alla Turca (Mozart)",
  flutes: ["A4", "D4"],
  time: 4,
  transpose: 0,
  notes: [
    { note: "rest", beats: 2 },
    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 0.5 },
    { note: "G#4", beats: 0.5 },
    { note: "A4", beats: 0.5 },

    { note: "C5", beats: 1 },
    { note: "rest", beats: 1 },
    { note: "D5", beats: 0.5 },
    { note: "C5", beats: 0.5 },
    { note: "B4", beats: 0.5 },
    { note: "C5", beats: 0.5 },

    { note: "E5", beats: 1 },
    { note: "rest", beats: 1 },
    { note: "F5", beats: 0.5 },
    { note: "E5", beats: 0.5 },
    { note: "D#5", beats: 0.5 },
    { note: "E5", beats: 0.5 },

    { note: "B5", beats: 0.5 },
    { note: "A5", beats: 0.5 },
    { note: "G#5", beats: 0.5 },
    { note: "A5", beats: 0.5 },
    { note: "B5", beats: 0.5 },
    { note: "A5", beats: 0.5 },
    { note: "G#5", beats: 0.5 },
    { note: "A5", beats: 0.5 },

    { note: "C6", beats: 2 },
    { note: "A5", beats: 1 },
    { note: "B5", beats: 1 },

    { note: "C6", beats: 1 },
    { note: "B5", beats: 1 },
    { note: "A5", beats: 1 },
    { note: "G#5", beats: 1 },

    { note: "A5", beats: 1 },
    { note: "E5", beats: 1 },
    { note: "F5", beats: 1 },
    { note: "D5", beats: 1 },

    { note: "C5", beats: 2 },
    { note: "B4", beats: 1.5 },
    { note: "A4", beats: 0.5 },

    { note: "A4", beats: 2 },
    { note: "rest", beats: 2 },
  ],
};
