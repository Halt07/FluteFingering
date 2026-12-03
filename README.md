# Flute Fingering Chart

Fingering sheets for a six-hole Native American flute, one sheet per flute key.

## Run

```sh
npm install     # once
npm run dev     # open the printed URL; print from the browser for paper copies
```

## A new song

Songs live in `src/songs/`, one file each. To add one, copy an existing file and change it; it shows up in the list you get by clicking the music note button beside the song's title. Edits show up as soon as you save (or reload the page). A song file sets:

- `title`: shown at the top of each sheet.
- `flutes`: the keys of the flutes to make sheets for, such as `"A4"` or `"F#4"`. You get one sheet per flute. Add `"5"` in front of the key for a five-hole flute.
- `notes`: `{ note: "C#5", beats: 2 }` and so on. Use `"rest"` for a rest. Use `"repeat"` to go back to the beginning. Use `"ignore"` for beats that count toward the bar but aren't drawn and take no room, such as filling out a single bar of 2/4 in a 4/4 song (`{ note: "ignore", beats: 2 }`). Beats must be whole numbers. You can add an optional `trill: true` attribute if the note can be trilled.
- `time`: beats to a bar, `4` (4/4), `3` (3/4), `6` (6/8).
- `transpose`: move every note before charting: a number of semitones (`2` = up a whole step, `-1` = down a half step), or `{ from: "E4", to: "G4" }` to move a tune written for one flute onto another with the same fingerings. `0` plays it as written.

Notes are grouped into bars of `time` beats. A note held longer than one beat gets a bar stretching across its
extra beats, carried over the bar line into the next bar if it's held that long.
If a flute can't play a note, its block is left gray with a hover tooltip explaining that it can't be played on that flute.

If you don't understand the notation on the page you can hover most things and there will be a tooltip explaining what it means.

## Fingerings

`src/fingerings.ts` maps how far a note is above the flute's key (in semitones) to which holes are covered, top hole first. It works for every key. **Check it against your own flutes.** Fingerings, especially for the higher notes, vary from maker to maker. Add or change entries there.
