import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync,
} from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import * as ui from "./dist/index.js";
import { build } from "esbuild";
import assert from "node:assert/strict";
const text = (f) => read(f, "utf8"),
  components = JSON.parse(text("examples.json")),
  references = JSON.parse(text("references.json"));
assert.deepEqual(components.map((c) => c.name).sort(), Object.keys(ui).sort());
const source = `import {${Object.keys(ui)}} from './index.js';export default [${components.map((c) => c.example).join(",")}]`;
await build({
  stdin: { contents: source, loader: "tsx", resolveDir: process.cwd() },
  format: "esm",
  jsx: "automatic",
  outfile: "dist/examples.js",
});
const { default: examples } = await import("./dist/examples.js");
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
mkdirSync("html", { recursive: true });
let cards = "";
components.forEach(({ name, group, when, example }, i) => {
  const markup = `<div class="ul-kit"${name === "SearchList" ? " data-ul-search" : ""}>${renderToStaticMarkup(examples[i], { identifierPrefix: name })}</div>`;
  write(`html/${name}.html`, markup + "\n");
  cards += `<article data-group="${group}" id="${name}"><div class="meta"><small>${group}</small><h2>${name}</h2><p>${when}</p></div><div class="sample">${markup}<details class="source"><summary>View code</summary><pre>${escape(example)}</pre><pre>${escape(markup)}</pre></details></div></article>`;
});
write(
  "catalog.json",
  JSON.stringify({ components, references }, null, 2) + "\n",
);
const groups = [...new Set(components.map((c) => c.group))];
write(
  "index.html",
  text("gallery.html")
    .replace("/*kit*/", () => text("src/style.css"))
    .replace("/*events*/", () => text("html-behavior.js"))
    .replace("<!--entries-->", () => cards)
    .replace(
      "<!--groups-->",
      groups.map((g) => `<option>${g}</option>`).join(""),
    )
    .replace("COUNT", components.length),
);
console.log({ components: components.length, references: references.length });
