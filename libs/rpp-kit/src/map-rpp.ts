import { declarationText } from "@r_masseater/content-modules/declaration";

import { declarationOf, outlineSong, parseRpp } from "#/song/index.ts";
import type { ParseError } from "#/song/index.ts";

/** @hime5 rpp-kit.map-rpp.mapped */
type Mapped =
  | Readonly<{ status: "ok"; code: string }>
  | Readonly<{ status: "error"; error: ParseError }>;

export const mapRpp = (content: string): Mapped => {
  const parsed = parseRpp(content);
  if (parsed.status === "error") {
    return parsed;
  }
  const declaration = declarationOf(outlineSong(parsed.root));
  return { status: "ok", code: declarationText({ content, declaration }) };
};
