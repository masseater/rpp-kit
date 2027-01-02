import type { declarationText } from "@r_masseater/content-modules/declaration";
import { toJson } from "@r_masseater/quinvaro";
import { Array as Arr, Option, pipe } from "effect";

import type { SongOutline, Spanned } from "./outline.ts";
import type { Param } from "./parse.ts";

type Declared = Parameters<typeof declarationText>[0];

type Part = Declared["declaration"][number];

/** @hime5 rpp-kit.declaration.numeric */
const NUMERIC = /^-?\d+(?:\.\d+)?$/u;

const nameOf = (param: Option.Option<Param>, fallback: string): Part =>
  Option.match(param, {
    onNone: () => toJson(fallback),
    onSome: ({ text: name, start, end }) => ({ name, start, end }),
  });

const literalOf = ({ value, param }: Spanned): Part =>
  pipe(
    param,
    Option.filter((found) => NUMERIC.test(found.text) && Number(found.text) === value),
    Option.match({
      onNone: (): Part => String(value),
      onSome: ({ start, end }): Part => ({ start, end }),
    }),
  );

/** @hime5 rpp-kit.declaration.field */
type Field = readonly [name: string, value: Part];

const objectOf = (fields: readonly Field[]): readonly Part[] => [
  "{ ",
  ...pipe(
    fields,
    Arr.map(([name, value]) => [`readonly ${name}: `, value]),
    Arr.intersperse(["; "]),
    Arr.flatten,
  ),
  " }",
];

const tempoParts = ({ tempo }: SongOutline): readonly Part[] => [
  "  readonly tempo: ",
  ...objectOf([
    ["bpm", literalOf(tempo.bpm)],
    ["numerator", literalOf(tempo.numerator)],
    ["denominator", literalOf(tempo.denominator)],
  ]),
  ";\n",
];

const elementsOf = (type: string, fieldsOf: readonly (readonly Field[])[]): readonly Part[] =>
  pipe(
    fieldsOf,
    Arr.flatMap((fields) => [`    ${type} & `, ...objectOf(fields), ",\n"]),
  );

const markerParts = ({ markers }: SongOutline): readonly Part[] =>
  elementsOf(
    "Marker",
    pipe(
      markers,
      Arr.map(({ marker, name, time }) => [
        ["name", nameOf(name, marker.name)],
        ["time", literalOf({ value: marker.time, param: time })],
      ]),
    ),
  );

const trackParts = ({ tracks }: SongOutline): readonly Part[] =>
  elementsOf(
    "Track",
    pipe(
      tracks,
      Arr.map(({ track, name }) => [
        ["index", String(track.index)],
        ["name", nameOf(name, track.name)],
      ]),
    ),
  );

/** @internal */
export const declarationOf = (outline: SongOutline): readonly Part[] => [
  'import type { readSong } from "rpp-kit";\ntype Song = Extract<ReturnType<typeof readSong>, { readonly status: "ok" }>["song"];\ntype Marker = Song["markers"][number];\ntype Track = Song["tracks"][number];\n',
  "export declare const song: {\n",
  ...tempoParts(outline),
  `  readonly tempoMap: Song["tempoMap"];\n  readonly sampleRate: ${String(outline.song.sampleRate)};\n  readonly length: number;\n  readonly markers: readonly [\n`,
  ...markerParts(outline),
  '  ];\n  readonly regions: Song["regions"];\n  readonly sections: Song["sections"];\n  readonly tracks: readonly [\n',
  ...trackParts(outline),
  "  ];\n};\n",
];
