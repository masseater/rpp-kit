import type { readSong } from "rpp-kit";

type Song = ReturnType<typeof readSong>;

export type Track = Song["tracks"][number];

export type Section = Song["sections"][number];

export type Note = Extract<
  Track["items"][number]["source"],
  { readonly kind: "midi" }
>["notes"][number];
