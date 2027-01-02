import { page, pages, verbatim } from "@r_masseater/plover";

import { AppRoute, siteName } from "#/config/index.ts";
import { DemoPage } from "#/demo/index.ts";
import { messages } from "#/messages.ts";
import { NotFoundPage } from "#/not-found/index.ts";

/**
 * @hime5 rpp-kit-demo.app.app
 * @stability experimental
 */
export const app = pages(AppRoute, {
  pages: {
    Demo: page(DemoPage, {
      head: () => ({ title: verbatim(siteName), description: messages.text("heroTitle") }),
    }),
  },
  notFound: {
    head: () => ({ title: messages.text("notFound"), description: messages.text("heroTitle") }),
    view: NotFoundPage,
  },
  i18n: messages,
  published: true,
  csp: { script: ["'wasm-unsafe-eval'"], worker: ["blob:"] },
  prerender: ["/"],
});
