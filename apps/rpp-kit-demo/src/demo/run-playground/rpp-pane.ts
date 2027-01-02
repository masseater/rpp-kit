import { linter } from "@codemirror/lint";
import type { Diagnostic, LintSource } from "@codemirror/lint";
import type { Extension } from "@codemirror/state";
import type { EditorView } from "@codemirror/view";
import type { Remote } from "comlink";
import { Effect, Match, Ref, Schema } from "effect";
import { mapRpp, readSong } from "rpp-kit";

import type { CheckerWorker } from "./checker-runner.ts";
import { GENERATED_PATH, notifySongChanged, replaceDocument } from "./editors.ts";

/** @hime5 rpp-kit-demo.rpp-pane.views */
export type Views = Readonly<{
  worker: Remote<CheckerWorker>;
  generated: EditorView;
  main: EditorView;
  song: Ref.Ref<string>;
}>;

/** @hime5 rpp-kit-demo.rpp-pane.rendered */
type Rendered = Readonly<{ content: string; code: string }>;

/** @hime5 rpp-kit-demo.rpp-pane.problem */
type Problem = Readonly<{ start: number; end: number; message: string }>;

/** @hime5 rpp-kit-demo.rpp-pane.min-error-length */
const MIN_ERROR_LENGTH = 1;

const encodeSong = Schema.encodeEffect(Schema.fromJsonString(Schema.Unknown));

export const songOf = Effect.fn(function* songOf(content: string) {
  const read = readSong(content);
  if (read.status === "error") {
    return yield* Effect.die(read.error);
  }
  return yield* encodeSong(read.song).pipe(Effect.orDie);
});

const refreshChecker = (
  { worker, main, song }: Views,
  { content, code }: Rendered,
): Effect.Effect<void> =>
  songOf(content).pipe(
    Effect.flatMap((json) => Ref.set(song, json)),
    Effect.andThen(Effect.promise(() => worker.updateFile({ path: GENERATED_PATH, code }))),
    Effect.andThen(notifySongChanged(main)),
  );

const errorAt = ({ start, end, message }: Problem): readonly Diagnostic[] => [
  { from: start, to: Math.max(end, start + MIN_ERROR_LENGTH), severity: "error", message },
];

const showRendered = Effect.fn(function* showRendered(views: Views, rendered: Rendered) {
  yield* replaceDocument({ view: views.generated, code: rendered.code });
  yield* refreshChecker(views, rendered);
});

export const rppPane = (views: Views): readonly Extension[] => {
  const source: LintSource = (view) => {
    const content = view.state.doc.toString();
    return Match.value(mapRpp(content)).pipe(
      Match.discriminatorsExhaustive("status")({
        ok: ({ code }): readonly Diagnostic[] => {
          Effect.runFork(showRendered(views, { content, code }));
          return [];
        },
        error: ({ error }) => errorAt(error),
      }),
    );
  };
  return [linter(source)];
};
