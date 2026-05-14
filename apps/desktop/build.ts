import { build } from "bun";

await build({
  entrypoints: ["src/index.ts"],
  outdir: "out",
  external: ["electron", "node:*"],
  sourcemap: true,
});
