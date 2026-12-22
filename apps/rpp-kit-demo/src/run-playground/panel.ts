import { Cluster, Scroller, Stack, Surface, Text } from "@r_masseater/plover/ui";
import type { Split } from "@r_masseater/plover/ui";
import { Option, pipe } from "effect";
import type { View } from "effect/ui";
import type { Html } from "effect/ui/html";

type Size = NonNullable<NonNullable<Parameters<typeof Split>[1]>["width"]>;

/** @stability experimental */
export type Children<Msg> = View.Children<Msg, never>;

/** @stability experimental */
export const Panel = <Msg>({
  html,
  height,
  children,
}: Readonly<{
  html: Html.H<Msg>;
  height: Readonly<{ height?: Size; maxHeight?: Size }>;
  children: Children<Msg>;
}>): ReturnType<Html.H<Msg>["div"]["attr"]> =>
  Scroller(Surface(html.div, { padding: "none", gap: "none" }), height).children(children);

/** @stability experimental */
export const PanelBody = <Msg>({
  html,
  children,
}: Readonly<{ html: Html.H<Msg>; children: Children<Msg> }>): ReturnType<
  Html.H<Msg>["div"]["attr"]
> => Scroller(Stack(html.div, { gap: "none" }), {}).children(children);

/** @stability experimental */
export const PanelLabel = <Msg>({
  html,
  label,
  note,
}: Readonly<{ html: Html.H<Msg>; label: string; note: Option.Option<string> }>): ReturnType<
  Html.H<Msg>["div"]["attr"]
> =>
  Text(Cluster(html.div, { gap: "sm", align: "baseline", padding: "sm" }), {
    size: "xs",
    quiet: true,
    mono: true,
  }).children(
    label,
    ...pipe(
      note,
      Option.map((text) => html.span.children(text)),
      Option.toArray,
    ),
  );
