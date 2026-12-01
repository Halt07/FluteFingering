import type { Song } from "../../types";

export const song: Song = {
  title: "Toccata and Fugue in D Minor (Bach)",
  flutes: ["A4"],
  time: 4,
  transpose: 0,
  notes: [
    { note: "A5", beats: 0.5 },
    { note: "G5", beats: 0.5 },
    { note: "A5", beats: 2 },
    { note: "rest", beats: 1 },

    { note: "G5", beats: 0.5 },
    { note: "F5", beats: 0.5 },
    { note: "E5", beats: 0.5 },
    { note: "D5", beats: 0.5 },
    { note: "C#5", beats: 2 },

    { note: "D5", beats: 3 },
    { note: "rest", beats: 1 },
  ],
};
