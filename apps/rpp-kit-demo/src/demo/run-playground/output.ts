import { Schema } from "effect";
import { UiSchema } from "effect/ui";

/** @hime5 rpp-kit-demo.output.line-kind */
export const LineKind = Schema.Enum({
  log: "log",
  warn: "warn",
  error: "error",
  type: "type",
});

/** @hime5 rpp-kit-demo.output.line-schema */
export const LineSchema = Schema.Struct({ kind: LineKind, text: Schema.String });

export type Line = typeof LineSchema.Type;

/** @hime5 rpp-kit-demo.output.entry-schema */
const EntrySchema = Schema.Struct({ id: Schema.Int, kind: LineKind, text: Schema.String });

/** @stability experimental */
export type Entry = typeof EntrySchema.Type;

/**
 * @hime5 rpp-kit-demo.output.output
 * @stability experimental
 */
export const Output = UiSchema.TaggedEnum({
  Pending: {},
  Ran: { entries: Schema.Array(EntrySchema) },
});

/** @stability experimental */
export type OutputValue = typeof Output.Type;

/**
 * @hime5 rpp-kit-demo.output.report
 * @stability experimental
 */
export type Report = (output: OutputValue) => void;
