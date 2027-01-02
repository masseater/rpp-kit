/** @hime5 rpp-kit-demo.sample.playground */
export const playground = {
  panes: {
    rpp: "intro.rpp",
    main: "main.ts",
    generated: "intro.d.rpp.ts",
  },
  usage: `import { song } from "./intro.rpp";

const bpm: 120 = song.tempo.bpm;
console.log("BPM", bpm);

const [, bass] = song.tracks;
for (const item of bass.items) {
  if (item.source.kind === "midi") {
    const [first] = item.source.notes;
    console.log(bass.name, "最初のノート", first?.start, "秒");
  }
}

for (const marker of song.markers) {
  console.log(marker.name, marker.time);
}

const [, cm9] = song.markers;
const time: 16 = cm9.time;
console.log(cm9.name, time);
`,
};
