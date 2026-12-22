import { layer as nodeServices } from "@effect/platform-node/NodeServices";
import { expect, layer } from "@effect/vitest";
import { Effect, FileSystem, Path } from "effect";

import { rppFormat } from "./format.ts";
import { mapRpp } from "./map-rpp.ts";

/** @hime5 rpp-kit.format.test.source */
const SOURCE = `<REAPER_PROJECT 0.1 7.0 0
  TEMPO 96 4 4
  MARKER 1 0 Intro 0
  <TRACK
    NAME Keys
    <ITEM
      POSITION 0
      LENGTH 1
      <SOURCE WAVE
        FILE "vocal take.wav"
      >
    >
  >
>
`;

const mapped = Effect.fn(function* mapped(content: string, ...files: readonly string[]) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const directory = yield* fs.makeTempDirectoryScoped();
  yield* Effect.forEach(files, (file) => fs.writeFileString(path.join(directory, file), ""), {
    concurrency: 1,
    discard: true,
  });
  const fileName = path.join(directory, "song.rpp");
  return yield* Effect.promise(() =>
    rppFormat.transform({ fileName, content, positionEncoding: "utf-16" }),
  );
}, Effect.scoped);

layer(nodeServices)("rppFormat", (it) => {
  it.effect("素材がそろっていれば、mapRpp と同じ TypeScript を指摘なしで返す", () =>
    Effect.gen(function* complete() {
      const { text, diagnostics } = yield* mapped(SOURCE, "vocal take.wav");

      expect(diagnostics ?? []).toStrictEqual([]);
      expect(mapRpp(SOURCE)).toStrictEqual({ status: "ok", code: text });
    }),
  );

  it.effect("無い素材は、そのパスの位置に指摘を出し、型はそのまま返す", () =>
    Effect.gen(function* missing() {
      const { text, diagnostics } = yield* mapped(SOURCE);

      expect(diagnostics).toMatchObject([
        { messageText: "このパスに素材のファイルがありません: vocal take.wav" },
      ]);
      expect(mapRpp(SOURCE)).toStrictEqual({ status: "ok", code: text });
    }),
  );
});

layer(nodeServices)("mapRpp", (it) => {
  it.effect("読めない .rpp は、エラーの位置を返す", () =>
    Effect.sync(() => {
      expect(mapRpp("<REAPER_PROJECT\n  <TRACK\n>\n")).toMatchObject({
        status: "error",
        error: { start: 0 },
      });
    }),
  );
});
