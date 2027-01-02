import { verbatim } from "@r_masseater/plover";
import { Button, Cluster } from "@r_masseater/plover/ui";
import { Array as Arr, pipe } from "effect";
import type { Html } from "effect/ui/html";

import { song } from "#/demo/song/index.ts";
import type { Section } from "#/demo/song/index.ts";

/** @stability experimental */
export type Seek<Msg> = (time: number) => Msg;

const SectionButton = <Msg>({
  html,
  section,
  onSeek,
}: Readonly<{ html: Html.H<Msg>; section: Section; onSeek: Seek<Msg> }>): ReturnType<
  Html.H<Msg>["button"]["attr"]
> =>
  Button(html, { onPress: onSeek(section.start), variant: "outline", size: "sm" })
    .key(String(section.start))
    .children(verbatim(section.name));

/** @stability experimental */
export const SectionButtons = <Msg>({
  html,
  onSeek,
}: Readonly<{ html: Html.H<Msg>; onSeek: Seek<Msg> }>): ReturnType<Html.H<Msg>["div"]["attr"]> =>
  Cluster(html.div, { gap: "xs" }).children(
    pipe(
      song.sections,
      Arr.map((section) => SectionButton({ html, section, onSeek })),
    ),
  );
