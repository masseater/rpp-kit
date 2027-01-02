import { Array as Arr } from "effect";

import { song } from "./song.ts";

/** @hime5 rpp-kit-demo.format.percent */
const PERCENT = 100;

export const percentOf = (time: number): string => `${String((time / song.length) * PERCENT)}%`;

/** @hime5 rpp-kit-demo.format.tracks */
const TRACKS = [
  "track-1",
  "track-2",
  "track-3",
  "track-4",
  "track-5",
  "track-6",
  "track-7",
  "track-8",
] as const;

export type TrackSeries = (typeof TRACKS)[number];

export const seriesOf = (index: number): TrackSeries =>
  TRACKS[index % TRACKS.length] ?? Arr.headNonEmpty(TRACKS);
