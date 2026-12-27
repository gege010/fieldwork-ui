// Turns the per-component sources into the single-file package that users import:
// dist/index.js (bundled with esbuild) and dist/index.d.ts (tsc declarations joined
// into one readable file, so agents can read every prop in one place).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { build } from "esbuild";
const read = (f) => readFileSync(f, "utf8");
mkdirSync("dist", { recursive: true });
await build({
  entryPoints: ["src/index.ts"],
  bundle: true,
  packages: "external",
  format: "esm",
  target: "es2022",
  jsx: "automatic",
  banner: { js: '"use client";' },
  outfile: "dist/index.js",
  logLevel: "warning",
});
const stripImports = (s) =>
  s.replace(/^import [\s\S]*?;\n/gm, "").replace(/^export \{\};\n?/gm, "");
const order = [...read("build/types/index.d.ts").matchAll(/export \{ (\w+) \}/g)].map((m) => m[1]);
const shared = stripImports(read("build/types/components/types.d.ts")).replace(/^export type /gm, "type ");
const body = order
  .map((name) => stripImports(read(`build/types/components/${name}.d.ts`)).trim())
  .join("\n");
writeFileSync(
  "dist/index.d.ts",
  'import { type ReactNode as Node, type ReactElement, type HTMLAttributes, type ComponentPropsWithoutRef as Props } from "react";\n' +
    shared + body + "\nexport {};\n",
);
console.log({ bundled: order.length });
