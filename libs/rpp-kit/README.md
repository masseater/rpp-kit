# rpp-kit

Reads [REAPER](https://www.reaper.fm/) project files (`.rpp`) straight from TypeScript, without exporting MIDI first. Import a project as a module and the tempo, markers, tracks and MIDI notes arrive as values.

The [demo](https://masseater.dev/rpp-kit/) reads `intro.rpp` of [Timmy Time Adventure](https://github.com/warrior-rockk/timmy-time-adventure), a game published under GPLv3, lists its sections and notes, and plays them. The `.rpp` stays under GPLv3 where it is redistributed.

## Read a project

`readSong` takes the text of a project and returns the song, or the place where the text breaks the format.

```ts
import { readSong } from "rpp-kit";

const read = readSong(text);
if (read.status === "ok") {
  for (const track of read.song.tracks) {
    for (const item of track.items) {
      if (item.source.kind === "midi") {
        console.log(track.name, item.source.notes);
      }
    }
  }
}
```

## Import `.rpp` files

With the plugin of `rpp-kit/vite` in the Vite config, `import { song } from "./song.rpp"` gives the same song as `readSong`. A Node.js script that does not go through [Vite](https://vite.dev) imports `.rpp` files the same way when it starts with `node --import rpp-kit/register`.

## Check names with types

Turn on the content mapper of [TypeScript](https://www.typescriptlang.org/) 7.1 (`tsc --runExternalCode`), implemented by [ts-content-mapper](https://www.npmjs.com/package/ts-content-mapper), and the names of tracks and markers and the tempo become literal types. A name that does not exist, or an audio file that the project points to and that is missing, is then a type error.

[oxlint](https://oxc.rs/docs/guide/usage/linter) cannot read a content mapper yet ([tsgolint#1166](https://github.com/oxc-project/tsgolint/pull/1166)), so the plugin also writes the same types next to the `.rpp` as a `.d.rpp.ts` file.
