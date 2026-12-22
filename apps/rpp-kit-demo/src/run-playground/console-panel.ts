import { List, Stack, Text, tones } from "@r_masseater/plover/ui";
import type { Mark } from "@r_masseater/plover/ui";
import { Array as Arr, Option, pipe } from "effect";
import type { Html } from "effect/ui/html";

import { messages } from "#/messages.ts";
import { Output } from "#/run-playground/output.ts";
import type { Entry, OutputValue } from "#/run-playground/output.ts";

import { Panel, PanelBody, PanelLabel } from "./panel.ts";

type RegisteredTone = Parameters<typeof Mark>[1]["tone"];

/** @hime5 rpp-kit-demo.console-panel.kind-tone */
const KIND_TONE: Readonly<Partial<Record<Entry["kind"], RegisteredTone>>> = {
  warn: tones().warning,
  error: tones().destructive,
  type: tones().destructive,
};

const entriesOf = (output: OutputValue): readonly Entry[] =>
  Output.match(output, {
    Pending: (): readonly Entry[] => [],
    Ran: ({ entries }) => entries,
  });

const ConsoleLine = <Msg>({
  html,
  entry,
}: Readonly<{ html: Html.H<Msg>; entry: Entry }>): ReturnType<Html.H<Msg>["li"]["attr"]> =>
  Text(html.li.key(String(entry.id)), { tone: KIND_TONE[entry.kind], preserve: true }).children(
    entry.text,
  );

const consoleLines = <Msg>({
  html,
  output,
}: Readonly<{ html: Html.H<Msg>; output: OutputValue }>): readonly ReturnType<
  Html.H<Msg>["li"]["attr"]
>[] =>
  pipe(
    entriesOf(output),
    Arr.map((entry) => ConsoleLine({ html, entry })),
  );

const ConsoleView = <Msg>({
  html,
  output,
}: Readonly<{ html: Html.H<Msg>; output: OutputValue }>): ReturnType<Html.H<Msg>["div"]["attr"]> =>
  Text(Stack(html.div, { gap: "xs", padding: "sm" }), { size: "xs", mono: true })
    .attr("role", "log")
    .children(
      List(html.ol, { gap: "xs" })
        .attrs({ role: "list", translate: "no" })
        .children(consoleLines({ html, output })),
      ...pipe(
        Option.liftPredicate(output, (shown) => !Output.is("Ran")(shown)),
        Option.map(() => Text(html.p, { quiet: true }).children(messages.text("pending"))),
        Option.toArray,
      ),
    );

/** @stability experimental */
export const ConsolePanel = <Msg>({
  html,
  output,
}: Readonly<{ html: Html.H<Msg>; output: OutputValue }>): ReturnType<Html.H<Msg>["div"]["attr"]> =>
  Panel({
    html,
    height: { maxHeight: "md" },
    children: [
      PanelLabel({ html, label: messages.text("console"), note: Option.none() }),
      PanelBody({ html, children: [ConsoleView({ html, output })] }),
    ],
  });
