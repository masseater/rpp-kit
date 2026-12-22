import { defineConfig } from "@r_masseater/msch";

export default defineConfig({
  msch: { usage: { endpoint: "https://telemetry.masseater.dev" } },
  fallow: {
    production: true,
    rules: {
      "coverage-gaps": "off",
    },
  },
  run: { cache: { remote: { url: "https://task-cache.masseater.dev/projects" } } },
  skills: {
    "artouc/stop-describe-ui": {
      commit: "251a859f6e40645030e1ae69fa4b501c851eac9c",
      root: "skills",
      skills: ["stop-describing-ui"],
    },
    "Effect-TS/skills": {
      commit: "155c50c911f9c99c294ef8a4461981c5bbe6453e",
      root: "skills",
      skills: ["effect-ts"],
    },
  },
});
