# Rpp Kit

Follow `mstyle`, a skill in the `mstyle` plugin of [masseater/agent-plugins](github:masseater/agent-plugins) that says which skills to load in each situation. The project settings of Claude Code enable that plugin and `mstyle-principles`, and `vp install` puts the other skills in `.agents/skills/`.

Each workspace has its own AGENTS.md describing it and the rules that apply only there. Read it before changing that workspace.

This repository holds a reader of REAPER project files, which turns a project into tempo, markers, tracks and MIDI notes that TypeScript code can import, and a browser demo that plays one.

## Tech stack

The base stack is TypeScript 7, Effect, Alchemy, Cloudflare and Vite+.

## Commands

- `vp run verify` runs every check in this repository except the tests. The pre-push hook and the stop hook run it.
- `vp run ci` runs verify and every test. The `verify` workflow runs it on each push to main; tests do not run before a push.
- To run one test, run `vp test run <file>` in that package's directory.
- After a change, run `vp test run --since-last-run` at the repository root to run only the tests the change affects.

## Rules

- Build every check of the repository into msch. Do not create checks anywhere else.
- Do not write the owner's email address in this repository.
