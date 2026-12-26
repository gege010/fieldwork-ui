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
// The gallery's opening dashboard, built from the kit itself.
const showcase = `<>
<StatCard label="Active stations" value="128" delta="12%" trend="up" data={[82,90,88,97,104,111,128]} detail="6 came online on Friday" />
<StatCard label="Readings today" value="3,402" delta="4%" trend="up" data={[2900,3100,2980,3220,3150,3300,3402]} detail="Synced 4 minutes ago" />
<StatCard label="Open alerts" value="7" delta="3" trend="down" good={true} data={[14,12,13,10,9,9,7]} detail="2 need a site visit" />
<div className="ul-card wide"><div className="ul-card-body"><TrendChart label="Soil moisture, last 12 weeks" data={[18,22,19,24,29,27,33,31,36,40,38,44]} /></div></div>
<div className="ul-card"><div className="ul-card-body"><h2>Field team</h2><div className="who"><AvatarGroup label="Field team" names={["Ana Ruiz","Tomas Berg","Wen Li","Kofi Mensah","Ida Holm","Ravi Nair"]} /><Badge tone="positive">On site</Badge></div><Progress label="Survey complete" value={68} /><div className="ul-row"><Button>Plan a visit</Button><Button variant="secondary">Message</Button></div></div></div>
<div className="ul-card half"><div className="ul-card-body"><h2>New report</h2><Field label="Report title" defaultValue="December soil survey" /><SegmentedControl label="Range" name="showcase-range" options={["7 days","30 days","Season"]} /><Switch label="Email me when it is ready" defaultChecked /></div></div>
<div className="ul-card half"><div className="ul-card-body"><h2>Latest activity</h2><Toast title="Export ready" tone="positive">Readings.csv is in your downloads.</Toast><Alert tone="negative" title="Ridge 7 is offline">The gauge stopped reporting at 06:10.</Alert></div></div>
</>`;
const source = `import {${Object.keys(ui)}} from './index.js';export default [${components.map((c) => c.example).join(",")},${showcase}]`;
await build({
  stdin: { contents: source, loader: "tsx", resolveDir: process.cwd() },
  format: "esm",
  jsx: "automatic",
  outfile: "dist/examples.js",
});
const { default: built } = await import("./dist/examples.js");
const examples = built.slice(0, components.length),
  showcaseMarkup = renderToStaticMarkup(built.at(-1), { identifierPrefix: "show" });
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
mkdirSync("html", { recursive: true });
let cards = "";
components.forEach(({ name, group, when, example }, i) => {
  const markup = `<div class="ul-kit"${name === "SearchList" ? " data-ul-search" : ""}>${renderToStaticMarkup(examples[i], { identifierPrefix: name })}</div>`;
  write(`html/${name}.html`, markup + "\n");
  cards += `<article data-group="${group}" id="${name}"><div class="meta"><small>${group}</small><h2>${name}</h2><p>${when}</p></div><div class="sample">${markup}<details class="source"><summary>View code</summary><pre>${escape(example)}</pre><pre>${escape(markup)}</pre></details></div></article>`;
});
const styles = JSON.parse(text("styles.json"));
// Fonts go inline in the gallery so index.html works from a downloaded folder.
const stylesCss = text("src/styles.css").replace(
  /url\("\.\.\/fonts\/([\w-]+\.woff2)"\)/g,
  (_, f) => `url("data:font/woff2;base64,${read("fonts/" + f).toString("base64")}")`,
);
// Theme presets: one CSS file generated from themes.json.
const themes = JSON.parse(text("themes.json"));
const tokenBlock = (selector, tokens) =>
  `${selector} {\n${Object.entries(tokens)
    .map(([k, v]) => `  --ul-${k}: ${v};`)
    .join("\n")}\n}\n`;
write(
  "themes.css",
  '/* Generated from themes.json by build.mjs. Add data-ul-theme="NAME" to .ul-kit. */\n' +
    themes
      .map(
        (t) =>
          tokenBlock(`.ul-kit[data-ul-theme="${t.name}"]`, t.light) +
          tokenBlock(
            `.ul-kit[data-ul-theme="${t.name}"][data-theme="dark"]`,
            t.dark,
          ),
      )
      .join(""),
);
write(
  "catalog.json",
  JSON.stringify({ components, references }, null, 2) + "\n",
);
const groups = [...new Set(components.map((c) => c.group))];
write(
  "index.html",
  text("gallery.html")
    .replace(
      "/*kit*/",
      () => text("src/style.css") + text("themes.css") + stylesCss,
    )
    .replace(
      "<!--styles-->",
      styles
        .map(
          (st, i) =>
            `<label><input type="radio" name="ul-style" value="${st.name}"${i ? "" : " checked"}>${st.label}</label>`,
        )
        .join(""),
    )
    .replace("/*style-data*/", () =>
      JSON.stringify(styles.map(({ name, theme, summary }) => ({ name, theme, summary }))),
    )
    .replace("<!--showcase-->", () => showcaseMarkup)
    .replace(
      "<!--themes-->",
      themes
        .map((t) => `<option value="${t.name}">${t.name}</option>`)
        .join(""),
    )
    .replace("/*events*/", () => text("html-behavior.js"))
    .replace("<!--entries-->", () => cards)
    .replace(
      "<!--groups-->",
      groups.map((g) => `<option>${g}</option>`).join(""),
    )
    .replace("COUNT", components.length),
);
console.log({ components: components.length, references: references.length });
