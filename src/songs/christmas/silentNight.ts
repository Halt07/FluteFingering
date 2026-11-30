import type { Song } from "../../types";

export const song: Song = {
  title: "Silent Night",
  flutes: ["A4", "E4", "D4", "5A4"],
  time: 3,
  transpose: 5,
  notes: [
    { note: "G4", beats: 1.5 },
    { note: "A4", beats: 0.5 },
    { note: "G4", beats: 1 },

    { note: "E4", beats: 3 },

    { note: "G4", beats: 1.5 },
    { note: "A4", beats: 0.5 },
    { note: "G4", beats: 1 },

    { note: "E4", beats: 3 },

    { note: "D5", beats: 2 },
    { note: "D5", beats: 1 },

    { note: "B4", beats: 3, trill: true },

    { note: "C5", beats: 2 },
    { note: "C5", beats: 1 },
    
    { note: "G4", beats: 3, trill: true },


    { note: "A4", beats: 2 },
    { note: "A4", beats: 1 },
    
    { note: "C5", beats: 1.5 },
    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 1 },

    { note: "G4", beats: 1.5 },
    { note: "A4", beats: 0.5 },
    { note: "G4", beats: 1 },

    { note: "E4", beats: 3, trill: true },

    { note: "A4", beats: 2 },
    { note: "A4", beats: 1 },
    
    { note: "C5", beats: 1.5 },
    { note: "B4", beats: 0.5 },
    { note: "A4", beats: 1 },

    { note: "G4", beats: 1.5 },
    { note: "A4", beats: 0.5 },
    { note: "G4", beats: 1 },

    { note: "E4", beats: 3, trill: true },

    { note: "D5", beats: 2 },
    { note: "D5", beats: 1 },
    
    { note: "F5", beats: 1.5 },
    { note: "D5", beats: 0.5 },
    { note: "B4", beats: 1 },

    { note: "C5", beats: 3 },

    { note: "E5", beats: 3 },

    { note: "C5", beats: 1 },
    { note: "G4", beats: 1 },
    { note: "E4", beats: 1, trill: true },

    { note: "G4", beats: 1.5 },
    { note: "F4", beats: 0.5 },
    { note: "D4", beats: 1 },

    { note: "C4", beats: 5 },
  ],
};
