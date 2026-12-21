# rpp-kit-demo

The browser demo of [rpp-kit](../../libs/rpp-kit/README.md), live at [masseater.dev/rpp-kit](https://masseater.dev/rpp-kit/). It loads a REAPER project, lists its sections and notes, and plays them, and it type-checks the code you type in the page with the official `tsc.wasm` of [`@typescript/typescript-wasip1-wasm`](https://www.npmjs.com/package/@typescript/typescript-wasip1-wasm) in a Web Worker.

Run `vp install` at the root of this repository and `vp build` here to build the static site. [Alchemy](https://alchemy.run) deploys it to [Cloudflare Workers](https://workers.cloudflare.com/) assets from the workflow of this repository.
