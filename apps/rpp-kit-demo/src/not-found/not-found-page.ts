import { Heading, Link, Main } from "@r_masseater/plover/ui";
import type { Html } from "effect/ui/html";

import { messages } from "#/messages.ts";

/** @stability experimental */
export const NotFoundPage = <Msg>(html: Html.H<Msg>): ReturnType<Html.H<Msg>["main"]["attr"]> => {
  const back = Link(html, { href: "/" });
  return Main(html, { width: "lg", gap: "lg" }).children(
    Heading(html, { level: 1, size: "lg" }).children(messages.text("notFound")),
    back.children(messages.text("back")),
  );
};
