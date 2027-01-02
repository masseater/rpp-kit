import { verbatim } from "@r_masseater/plover";
import { ButtonLink, Cluster, Heading, Link, Text } from "@r_masseater/plover/ui";
import type { Html } from "effect/ui/html";

import { messages } from "#/messages.ts";

import { credit, hero } from "./links.ts";

/** @stability experimental */
export const Hero = <Msg>(html: Html.H<Msg>): ReturnType<Html.H<Msg>["section"]["attr"]> =>
  Cluster(html.section, { justify: "between", align: "end", gap: "md" }).children(
    Heading(html, { level: 1, size: "xl" }).children(messages.text("heroTitle")),
    ButtonLink(html, { href: hero.href, external: true, variant: "outline" }).children(
      messages.text("source"),
    ),
  );

/** @stability experimental */
export const SongCredit = <Msg>(html: Html.H<Msg>): ReturnType<Html.H<Msg>["p"]["attr"]> =>
  Text(Cluster(html.p, { gap: "sm" }), { size: "sm", quiet: true }).children(
    html.span.attr("aria-hidden", "true").children(verbatim(credit.mark)),
    Link(html, { href: credit.href, external: true }).children(verbatim(credit.title)),
    html.span.children(verbatim(credit.author)),
    html.span.children(verbatim(credit.license)),
  );
