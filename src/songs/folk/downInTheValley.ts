import type { Song } from "../../types";

export const song: Song = {
  title: "Down in the Valley",
  flutes: ["D4"],
  time: 3,
  transpose: 2,
  notes: [
    { note: "C4", beats: 1 },
    { note: "F4", beats: 1 },
    { note: "G4", beats: 1 },

    { note: "A4", beats: 3 },

    { note: "F4", beats: 4 },

    { note: "rest", beats: 2 },

    { note: "A4", beats: 1 },
    { note: "G4", beats: 1 },
    { note: "F4", beats: 1 },

    { note: "G4", beats: 6 },


    { note: "G4", beats: 1 },
    { note: "rest", beats: 2 },

    { note: "C4", beats: 1 },
    { note: "E4", beats: 1 },
    { note: "G4", beats: 1 },

    { note: "Bb4", beats: 3 },

    { note: "G4", beats: 4 },

    { note: "rest", beats: 2 },

    { note: "E4", beats: 1 },
    { note: "F4", beats: 1 },
    { note: "G4", beats: 1 },

    { note: "F4", beats: 6 },


    { note: "F4", beats: 1 },
  ],
};
