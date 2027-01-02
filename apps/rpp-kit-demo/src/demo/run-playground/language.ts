import { autocompletion } from "@codemirror/autocomplete";
import type {
  CompletionContext,
  CompletionResult,
  CompletionSource,
} from "@codemirror/autocomplete";
import type { Diagnostic } from "@codemirror/lint";
import type { Extension } from "@codemirror/state";
import { hoverTooltip } from "@codemirror/view";
import type { EditorView, HoverTooltipSource, Tooltip, TooltipView } from "@codemirror/view";
import type { Remote } from "comlink";
import { Array as Arr, Boolean as Bool, Effect, pipe } from "effect";

import type { CheckerWorker } from "./checker-runner.ts";
import type { Completion, Hover, Lint } from "./checker.ts";

/** @hime5 rpp-kit-demo.language.pane */
export type Pane = Readonly<{ worker: Remote<CheckerWorker>; path: string }>;

/** @hime5 rpp-kit-demo.language.completion-trigger */
const COMPLETION_TRIGGER = /[\w$]+|[."'`]/u;

const hoverDom = Effect.fn(function* hoverDom({ text, documentation }: Hover) {
  return yield* Effect.sync(() => {
    const dom = document.createElement("div");
    const signature = document.createElement("code");
    signature.textContent = text;
    const note = document.createElement("p");
    note.textContent = documentation;
    dom.append(
      signature,
      ...pipe(
        [note],
        Arr.filter(() => documentation !== ""),
      ),
    );
    return dom;
  });
});

const tooltipOf = Effect.fn(function* tooltipOf(
  position: number,
  hover: Hover,
): Effect.fn.Return<Tooltip> {
  const dom = yield* hoverDom(hover);
  return { pos: position, above: true, create: (): TooltipView => ({ dom }) };
});

const hoversAt = (
  { worker, path }: Pane,
  view: EditorView,
  position: number,
): Effect.Effect<readonly Hover[]> =>
  Effect.promise(() => worker.hover({ path, code: view.state.doc.toString(), position }));

const tooltipsAt = Effect.fn(function* tooltipsAt(
  pane: Pane,
  view: EditorView,
  position: number,
): Effect.fn.Return<readonly Tooltip[]> {
  const hovers = yield* hoversAt(pane, view, position);
  return yield* pipe(
    hovers,
    Arr.map((hover) => tooltipOf(position, hover)),
    Effect.all,
  );
});

export const typeHover = (pane: Pane): Extension => {
  const source: HoverTooltipSource = (view, position) =>
    Effect.runPromise(tooltipsAt(pane, view, position));
  return hoverTooltip(source);
};

const diagnosticOf = ({ from, to, severity, message }: Lint): Diagnostic => ({
  from,
  to,
  severity,
  message,
});

export const lintsOf =
  ({ worker, path }: Pane) =>
  (view: EditorView): Effect.Effect<readonly Diagnostic[]> =>
    Effect.promise(() => worker.lint({ path, code: view.state.doc.toString() })).pipe(
      Effect.map(Arr.map(diagnosticOf)),
    );

const requested = (context: CompletionContext): boolean =>
  context.explicit || context.matchBefore(COMPLETION_TRIGGER) !== null;

const completionAt = (
  { worker, path }: Pane,
  context: CompletionContext,
): Effect.Effect<Completion> =>
  Effect.promise(() =>
    worker.complete({ path, code: context.state.doc.toString(), position: context.pos }),
  );

const resultOf = ({ from, options }: Completion): CompletionResult => ({
  from,
  options: [...options],
});

export const typeCompletion = (pane: Pane): Extension => {
  const source: CompletionSource = (context) =>
    Effect.runPromise(
      Bool.match(requested(context), {
        onTrue: () => completionAt(pane, context).pipe(Effect.map(resultOf)),
        onFalse: () => Effect.succeed(resultOf({ from: context.pos, options: [] })),
      }),
    );
  return autocompletion({ override: [source] });
};
