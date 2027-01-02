import { pathSiteConfig } from "@r_masseater/cloudflare-site/path-site-config";
import { rpp } from "rpp-kit/vite";
import { defineConfig, mergeConfig } from "vite-plus";

import { BASE_PATH, siteName } from "./src/config/index.ts";
import { messages } from "./src/messages.ts";
import { theme } from "./src/theme.ts";
import { gzipTscWasm } from "./src/vite/index.ts";

export default mergeConfig(
  pathSiteConfig({
    basePath: BASE_PATH,
    name: siteName,
    indexed: false,
    routes: ["/"],
    theme,
    card: { description: messages.text("heroTitle"), face: "sans" },
    plugins: [rpp(), gzipTscWasm()],
  }),
  defineConfig({
    run: {
      tasks: {
        "deploy:production": { command: ["web-vitals-flow https://masseater.dev/rpp-kit/"] },
        verify: { command: [], dependsOn: ["typecheck"] },
        typecheck: "tsrs --runExternalCode",
      },
    },
  }),
);
