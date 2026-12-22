# Rpp Kit

![Rpp Kit logo](.github/logo.svg)

Rpp Kit reads [REAPER](https://www.reaper.fm/) project files (`.rpp`) straight from TypeScript, so the tempo, markers, tracks and MIDI notes of a song become values in a program without exporting MIDI first. A browser demo on [masseater.dev](https://masseater.dev/rpp-kit/) loads a project, lists its sections and notes, and plays it.

## Import a project

With the plugin for [Vite](https://vite.dev), a `.rpp` file is an ES module, and the song arrives as plain values. The library is not published to npm and is used from a checkout of this repository.

```ts
import { song } from "./intro.rpp";

for (const track of song.tracks) {
  console.log(track.name);
}
```

A Node.js script that does not go through Vite registers the same loader with the `--import` flag of Node.js; the README of the library has the command and the functions that read a project from text.

With the content mapper of [TypeScript](https://www.typescriptlang.org/) 7.1 turned on, the names of tracks and markers and the tempo become literal types, and a name that does not exist, or an audio file that the project points to and that is missing, is a type error. The mapper itself is [ts-content-mapper](https://www.npmjs.com/package/ts-content-mapper). [oxlint](https://oxc.rs/docs/guide/usage/linter) cannot read a content mapper yet, so the plugin also writes the same types next to the `.rpp` as a `.d.rpp.ts` file.

## Build the demo

Install [Vite+](https://viteplus.dev), run `vp install` at the root of this repository, and run `vp build` in the directory of the demo. The result is a static site that is served from [Cloudflare Workers](https://workers.cloudflare.com/) assets and deployed with [Alchemy](https://alchemy.run) by the workflow of this repository on every push to the main branch.

The demo reads `intro.rpp` of [Timmy Time Adventure](https://github.com/warrior-rockk/timmy-time-adventure), a game published under GPLv3, and the file stays under GPLv3 here. It type-checks the code you type in the browser by running the official `tsc.wasm` of [`@typescript/typescript-wasip1-wasm`](https://www.npmjs.com/package/@typescript/typescript-wasip1-wasm) in a Web Worker.
