import { defineFormat } from "@r_masseater/content-modules";
import { Array as Arr, Effect, FileSystem, Path, Schema, pipe } from "effect";

import { declarationOf, outlineSong, parseRpp } from "#/song/index.ts";
import type { Param } from "#/song/index.ts";

/** @hime5 rpp-kit.format.never-song */
const NEVER_SONG = "export declare const song: never;\n";

const encodeSong = Schema.encodeEffect(Schema.fromJsonString(Schema.Unknown));

const missingFiles = Effect.fn(function* missingFiles(file: string, assets: readonly Param[]) {
  const fileSystem = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const directory = path.dirname(file);
  return yield* pipe(
    assets,
    Effect.filter((asset) =>
      fileSystem.exists(path.resolve(directory, asset.text)).pipe(
        Effect.orElseSucceed(() => false),
        Effect.map((exists) => !exists),
      ),
    ),
  );
});

/**
 * @hime5 rpp-kit.format.rpp-format
 * @internal
 */
export const rppFormat = defineFormat({
  name: "rpp-kit",
  extension: ".rpp",
  unreadable: NEVER_SONG,
  read: Effect.fn(function* read({ path, content }) {
    const parsed = parseRpp(content);
    if (parsed.status === "error") {
      return { issues: [parsed.error] };
    }
    const outline = outlineSong(parsed.root);
    const missing = yield* missingFiles(path, outline.files);
    const song = yield* encodeSong(outline.song).pipe(Effect.orDie);
    return {
      code: `export const song = ${song};\n`,
      declaration: declarationOf(outline),
      issues: pipe(
        missing,
        Arr.map(({ text, start, end }) => ({
          start,
          end,
          message: `このパスに素材のファイルがありません: ${text}`,
        })),
      ),
    };
  }),
});
