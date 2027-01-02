import type { song } from "./song.ts";

export type Section = (typeof song)["sections"][number];
