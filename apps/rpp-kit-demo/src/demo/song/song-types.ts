import type { readSong } from "rpp-kit";

type Song = Extract<ReturnType<typeof readSong>, { readonly status: "ok" }>["song"];

export type Track = Song["tracks"][number];

export type Note = Extract<
  Track["items"][number]["source"],
  { readonly kind: "midi" }
>["notes"][number];
