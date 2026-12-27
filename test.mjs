import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { createElement as h } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
test("renders accessible controls and safe defaults", async () => {
  assert.ok(existsSync("dist/index.js"), "missing kit");
  const ui = await import("./dist/index.js");
  assert.match(render(h(ui.Button, null, "Open")), /type="button"/);
  assert.match(
    render(h(ui.Field, { label: "Email", error: "Required" })),
    /aria-invalid="true"/,
  );
});
test("Field preserves caller validation and description IDs", async () => {
  const { Field } = await import("./dist/index.js");
  const props = {
    label: "Email",
    "aria-invalid": "grammar",
    "aria-describedby": "a b",
  };
  const plain = render(h(Field, props));
  assert.match(plain, /aria-invalid="grammar"/);
  assert.match(plain, /aria-describedby="a b"/);
  for (const message of [{ hint: "Example" }, { error: "Required" }]) {
    const html = render(h(Field, { ...props, ...message }));
    const id = html.match(/<small id="([^"]+)"/)[1];
    assert.equal(html.match(/aria-describedby="([^"]+)"/)[1], `a b ${id}`);
    assert.equal(
      html.match(/aria-invalid="([^"]+)"/)[1],
      message.error ? "true" : "grammar",
    );
  }
});
test("chart handles flat, empty and negative values", async () => {
  const { TrendChart, BarList } = await import("./dist/index.js");
  assert.ok(TrendChart);
  for (const data of [[], [1], [0, 0], [-8, 3, 9], [NaN]]) {
    const html = render(h(TrendChart, { label: "Volume", data }));
    assert.doesNotMatch(html, /NaN|Infinity/);
    assert.match(
      html,
      data.length && data.every(Number.isFinite) ? /svg/ : /No data/,
    );
  }
  assert.match(
    render(h(BarList, { items: [{ label: "x", value: 0 }] })),
    /progress/,
  );
});
test("all entries have searchable examples and offline HTML", () => {
  assert.ok(existsSync("catalog.json"));
  const cat = JSON.parse(readFileSync("catalog.json"));
  assert.equal(new Set(cat.references.map((x) => x.source)).size, 8);
  assert.ok(cat.components.length >= 30);
  for (const c of cat.components) {
    assert.ok(c.example.includes("<" + c.name));
    assert.ok(readFileSync("html/" + c.name + ".html", "utf8").includes("ul-"));
  }
});
test("CLI returns JSON and rejects non-component names", () => {
  const call = (...a) =>
    spawnSync(process.execPath, ["cli.mjs", ...a], { encoding: "utf8" });
  assert.equal(call("search", "trend").status, 0);
  assert.ok(
    JSON.parse(call("search", "trend").stdout).some(
      (c) => c.name === "TrendChart",
    ),
  );
  assert.equal(call("show", "../package.json").status, 1);
  assert.match(call("html", "Button").stdout, /<button/);
});
test("source discovery returns official artifacts, never executes them", () => {
  for (const [s, n] of [
    ["tailark", "dusk-hero-section-1"],
    ["coss", "button"],
    ["basecoat", "button"],
    ["shadcn", "button"],
    ["tremor", "line-chart"],
  ]) {
    const r = spawnSync(process.execPath, ["cli.mjs", "refs", s, n], {
      encoding: "utf8",
    });
    assert.ok(
      JSON.parse(r.stdout).some(
        (x) =>
          x.source === s && x.name === n && x.artifact?.startsWith("https://"),
      ),
    );
  }
});
test("Claude and Codex ship one portable skill and matching versions", () => {
  const load = (p) => JSON.parse(readFileSync(p, "utf8"));
  const pkg = load("package.json");
  const plugin = load("plugin.json");
  assert.equal(pkg.name, "@gege010/fieldwork");
  assert.equal(plugin.name, "fieldwork");
  assert.deepEqual(pkg.bin, { fieldwork: "cli.mjs" });
  for (const dir of [".claude-plugin", ".agents/plugins"]) {
    const market = load(dir + "/marketplace.json");
    assert.equal(market.name, "gege010-fieldwork");
    assert.equal(market.plugins[0].name, plugin.name);
  }
  assert.equal(plugin.version, pkg.version);
  assert.equal(plugin.version, load(".claude-plugin/plugin.json").version);
  const skill = readFileSync("skills/fieldwork/SKILL.md", "utf8");
  assert.doesNotMatch(skill, /CLAUDE_PLUGIN_ROOT|CODEX_HOME/);
  assert.match(skill, /name: fieldwork/);
  assert.match(
    readFileSync("skills/fieldwork/agents/openai.yaml", "utf8"),
    /\$fieldwork/,
  );
});
test("theme tokens keep WCAG AA contrast in light and dark", () => {
  const css = readFileSync("src/style.css", "utf8");
  const tokens = (selector) => {
    const block = css.slice(css.indexOf(selector + " {"));
    return Object.fromEntries(
      [
        ...block
          .slice(0, block.indexOf("}"))
          .matchAll(/--ul-(\w+):\s*(#[0-9a-f]{3,6})/gi),
      ].map(([, k, v]) => [
        k,
        v.length === 4 ? "#" + [...v.slice(1)].map((c) => c + c).join("") : v,
      ]),
    );
  };
  const light = tokens(".ul-kit");
  const dark = { ...light, ...tokens('.ul-kit[data-theme="dark"]') };
  const lum = (hex) =>
    [16, 8, 0]
      .map((s) => ((parseInt(hex.slice(1), 16) >> s) & 255) / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
      .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  for (const [name, t] of Object.entries({ light, dark })) {
    for (const [fg, bg, min] of [
      ["ink", "bg", 4.5],
      ["ink", "soft", 4.5],
      ["muted", "bg", 4.5],
      ["muted", "soft", 4.5],
      ["accent", "bg", 4.5],
      ["accent", "soft", 4.5],
      ["on", "accent", 4.5],
      ["danger", "bg", 4.5],
      ["danger", "soft", 4.5],
      ["on", "danger", 4.5],
      ["border", "bg", 3],
      ["accent", "bg", 3],
    ]) {
      assert.ok(
        ratio(t[fg], t[bg]) >= min,
        `${name}: ${fg} on ${bg} is ${ratio(t[fg], t[bg]).toFixed(2)}:1`,
      );
    }
  }
});
test("user-facing labels use the one display name", () => {
  const load = (p) => JSON.parse(readFileSync(p, "utf8"));
  assert.equal(
    load("plugin.json").extensions["com.openai"].interface.displayName,
    "Fieldwork",
  );
  assert.equal(
    load(".agents/plugins/marketplace.json").interface.displayName,
    "Fieldwork",
  );
  assert.match(
    readFileSync("skills/fieldwork/agents/openai.yaml", "utf8"),
    /display_name: "Fieldwork"/,
  );
  assert.match(readFileSync("README.md", "utf8"), /^# Fieldwork\n/);
});
test("check reports every automated rule and passes clean markup", async () => {
  const { checkPaths, checkSource, guidelines, format } =
    await import("./check.mjs");
  const bad = checkPaths([
    "fixtures/bad.html",
    "fixtures/bad.tsx",
    "fixtures/motion.css",
  ]);
  const fired = new Set(bad.findings.map((f) => f.rule));
  fired.add(
    checkSource("<html lang=en><body></body></html>", "a.html")[0]?.rule,
  );
  for (const g of guidelines.filter((g) => g.automated))
    assert.ok(fired.has(g.id), `rule ${g.id} never fires on the fixtures`);
  assert.deepEqual(checkPaths(["fixtures/good.html"]).findings, []);
  const tsx = checkPaths(["fixtures/bad.tsx"]).findings.map(
    (f) => `${f.rule}:${f.line}`,
  );
  assert.deepEqual(tsx, [
    "click-non-interactive:3",
    "img-alt:4",
    "button-type:5",
  ]);
  const sarif = JSON.parse(format(bad, "sarif"));
  assert.equal(sarif.version, "2.1.0");
  assert.equal(sarif.runs[0].results.length, bad.findings.length);
});
test("the kit passes its own checker", async () => {
  const { checkPaths } = await import("./check.mjs");
  const { findings, files } = checkPaths([
    "html",
    "src",
    "themes.css",
    "index.html",
    "gallery.html",
  ]);
  assert.ok(files.length > 70);
  assert.deepEqual(
    findings.map((f) => `${f.file}:${f.line} ${f.rule}`),
    [],
  );
});
test("CLI check exits 2 on findings, 0 when clean, 1 on a missing path", () => {
  const run = (...a) =>
    spawnSync(process.execPath, ["cli.mjs", "check", ...a], {
      encoding: "utf8",
    });
  assert.equal(run("fixtures/bad.html").status, 2);
  assert.equal(run("fixtures/good.html").status, 0);
  assert.equal(run("fixtures/missing.html").status, 1);
  assert.equal(run("fixtures/bad.tsx", "--fail-on=error").status, 2);
  assert.equal(run("fixtures/motion.css", "--fail-on=error").status, 0);
  const rules = JSON.parse(
    spawnSync(process.execPath, ["cli.mjs", "rules", "manual"], {
      encoding: "utf8",
    }).stdout,
  );
  assert.ok(rules.length >= 5 && rules.every((r) => !r.automated));
});
test("every theme preset keeps WCAG AA contrast and the default matches style.css", async () => {
  const { contrast } = await import("./check.mjs");
  const themes = JSON.parse(readFileSync("themes.json", "utf8"));
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const pairs = [
    ["ink", "bg", 4.5],
    ["ink", "soft", 4.5],
    ["muted", "bg", 4.5],
    ["muted", "soft", 4.5],
    ["accent", "bg", 4.5],
    ["accent", "soft", 4.5],
    ["on", "accent", 4.5],
    ["danger", "bg", 4.5],
    ["danger", "soft", 4.5],
    ["on", "danger", 4.5],
    ["border", "bg", 3],
    ["border", "soft", 3],
  ];
  for (const t of themes)
    for (const [mode, tokens] of [
      ["light", t.light],
      ["dark", { ...t.light, ...t.dark }],
    ])
      for (const [fg, bg, min] of pairs) {
        const r = contrast(hex(tokens[fg]), hex(tokens[bg]));
        assert.ok(
          r >= min,
          `${t.name} ${mode}: ${fg} on ${bg} is ${r.toFixed(2)}:1`,
        );
      }
  const css = readFileSync("src/style.css", "utf8");
  for (const [k, v] of Object.entries(themes[0].light))
    assert.ok(
      css.includes(`--ul-${k}: ${v};`),
      `style.css default --ul-${k} differs from themes.json`,
    );
  const out = spawnSync(
    process.execPath,
    ["cli.mjs", "themes", "ledger", "--json"],
    { encoding: "utf8" },
  );
  assert.equal(
    JSON.parse(out.stdout).fieldwork.ledger.light.accent.$type,
    "color",
  );
  assert.match(
    readFileSync("themes.css", "utf8"),
    /data-ul-theme="press"\]\[data-theme="dark"\]/,
  );
});
test("new components render accessible markup", async () => {
  const ui = await import("./dist/index.js");
  const pages = render(
    h(ui.Pagination, { page: 5, total: 20, href: (p) => `?p=${p}` }),
  );
  assert.match(
    pages,
    /aria-current="page" href="\?p=5"|href="\?p=5" aria-current="page"/,
  );
  assert.match(pages, /…/);
  assert.match(
    render(h(ui.Pagination, { page: 1, total: 1, href: String })),
    /aria-disabled="true">Previous/,
  );
  assert.match(
    render(h(ui.Steps, { label: "Setup", steps: ["A", "B"], current: 1 })),
    /Completed: <\/span>A.*aria-current="step"/s,
  );
  assert.match(
    render(h(ui.Slider, { label: "Radius", unit: " km", defaultValue: 12 })),
    /<output[^>]*>12 km<\/output>/,
  );
  assert.match(render(h(ui.Skeleton, {})), /role="status"/);
  assert.match(
    render(h(ui.Toast, { title: "Saved" }, "Done")),
    /role="status"/,
  );
  assert.equal(
    (
      render(
        h(ui.SegmentedControl, { label: "Units", options: ["A", "B"] }),
      ).match(/checked=""/g) || []
    ).length,
    1,
  );
});
test("spacing stays on a 4px grid with 2px half steps", () => {
  const css = readFileSync("src/style.css", "utf8");
  const off = [];
  for (const m of css.matchAll(
    /^\s+((?:padding|margin|gap|row-gap|column-gap)[\w-]*)\s*:\s*([^;]+);/gm,
  ))
    for (const v of m[2].matchAll(/(?<![\w.-])(\d*\.?\d+)(rem|em|px)\b/g)) {
      const px = v[2] === "px" ? +v[1] : +v[1] * 16;
      if (px % 2 && !(v[2] === "px" && px === 1)) off.push(`${m[1]}: ${m[2]}`);
    }
  assert.deepEqual(off, []);
});
test("every style is defined, paired with a theme and ships its fonts", () => {
  const styles = JSON.parse(readFileSync("styles.json", "utf8"));
  const themes = JSON.parse(readFileSync("themes.json", "utf8")).map((t) => t.name);
  const css = readFileSync("src/styles.css", "utf8");
  assert.ok(styles.length >= 6);
  for (const s of styles) {
    assert.ok(themes.includes(s.theme), `${s.name} pairs with unknown theme ${s.theme}`);
    if (s.name !== "field")
      assert.match(css, new RegExp(`\\.ul-kit\\[data-ul-style="${s.name}"\\] \\{`));
    for (const f of s.fonts) assert.match(css, new RegExp(`font-family: "?${f}"?;`));
  }
  for (const [, file] of css.matchAll(/url\("\.\.\/fonts\/([\w-]+\.woff2)"\)/g)) {
    assert.ok(readFileSync(`fonts/${file}`).length > 10000, file);
    readFileSync(`fonts/${file.replace(".woff2", "-OFL.txt")}`, "utf8");
  }
});
test("highlight colours keep AA contrast with their ink", async () => {
  const { contrast } = await import("./check.mjs");
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  for (const t of JSON.parse(readFileSync("themes.json", "utf8")))
    for (const [mode, k] of [["light", t.light], ["dark", { ...t.light, ...t.dark }]]) {
      if (!k.pop) continue;
      const r = contrast(hex(k["pop-ink"] || k.ink), hex(k.pop));
      assert.ok(r >= 4.5, `${t.name} ${mode}: pop ink ${r.toFixed(2)}:1`);
    }
});
test("1.4 components render accessible markup", async () => {
  const ui = await import("./dist/index.js");
  const combo = render(h(ui.Combobox, { label: "Station", options: ["A", "B"] }));
  assert.match(combo, /role="combobox"/);
  assert.match(combo, /aria-controls="[^"]+"/);
  assert.match(combo, /role="listbox"[^>]*hidden/);
  const date = render(h(ui.DatePicker, { label: "Date", value: "2026-02-10" }));
  assert.match(date, /aria-label="February 2026"/);
  assert.equal((date.match(/data-date=/g) || []).length, 28);
  assert.match(date, /aria-pressed="true"[^>]*aria-label="10 February 2026"/);
  assert.match(
    render(h(ui.StatCard, { label: "Sales", value: "9", delta: "2%", trend: "down" })),
    /data-tone="negative"/,
  );
  assert.match(
    render(h(ui.AvatarGroup, { label: "Team", names: ["A B", "C D", "E F"], max: 2 })),
    /aria-label="1 more"/,
  );
  assert.match(
    render(h(ui.Tooltip, { tip: "Hint" }, h("button", null, "Go"))),
    /aria-describedby="([^"]+)".*role="tooltip" id="\1"/s,
  );
  assert.match(
    render(h(ui.Sidebar, { label: "App", sections: [{ title: "Main", items: [{ title: "Home", href: "/", current: true }] }] })),
    /aria-current="page"/,
  );
  assert.match(render(h(ui.CommandPalette, { label: "Search", groups: [] })), /<kbd>Ctrl K<\/kbd>/);
  assert.match(render(h(ui.Drawer, { trigger: "Open", title: "Filters" }, "x")), /class="ul-modal ul-drawer"/);
  assert.match(render(h(ui.FileUpload, { label: "Drop" })), /type="file"/);
  assert.match(render(h(ui.Card, { title: "T", href: "/t" })), /<h3><a href="\/t">T<\/a><\/h3>/);
});
test("1.5 dashboard and page parts render accessible markup", async () => {
  const ui = await import("./dist/index.js");
  const data = [3, 5, 9, 4].map((value, i) => ({ label: `D${i}`, value }));
  const cols = render(h(ui.ColumnChart, { label: "Sign-ups", data, highlight: [1, 2], marker: { index: 2, text: "Peak" } }));
  assert.match(cols, /role="img" aria-label="Sign-ups: D0 3, D1 5, D2 9, D3 4"/);
  assert.equal((cols.match(/ul-columns-on/g) || []).length, 2);
  assert.match(render(h(ui.ColumnChart, { label: "x", data: [] })), /No data/);
  assert.match(
    render(h(ui.Funnel, { label: "P", stages: [{ label: "Leads", value: 200 }, { label: "Won", value: 50 }] })),
    /25% of leads/,
  );
  const gauge = render(h(ui.Gauge, { label: "Goal", value: 85 }));
  assert.match(gauge, /role="meter"/);
  assert.equal((gauge.match(/ul-gauge-on/g) || []).length, 41);
  const heat = render(h(ui.Heatmap, { label: "Calls", rows: ["Mon"], columns: ["8", "9"], values: [[0, 4]] }));
  assert.match(heat, /<caption>Calls<\/caption>/);
  assert.match(heat, /data-level="0".*data-level="4"/s);
  assert.match(heat, /<span class="ul-sr">4<\/span>/);
  assert.match(
    render(h(ui.LevelMeter, { label: "Battery", value: 50, projected: 70, segments: 10 })),
    /aria-valuetext="50%, 70% after charging"/,
  );
  assert.equal(
    (render(h(ui.LevelMeter, { label: "B", value: 50, projected: 70 })).match(/data-state="next"/g) || []).length,
    2,
  );
  assert.match(
    render(h(ui.Stepper, { label: "Guests", defaultValue: 1, min: 1 })),
    /aria-label="Decrease guests" disabled=""/,
  );
  assert.match(render(h(ui.PromptBox, { label: "Ask", options: ["A", "B"] })), /aria-label="Ask"/);
  assert.match(
    render(h(ui.SearchBar, { label: "Find", fields: [{ label: "Where" }] })),
    /role="search" aria-label="Find"/,
  );
  assert.match(
    render(h(ui.Ruler, { label: "Lesson", total: 60, parts: [{ label: "Intro", start: 0, end: 15 }] })),
    /left:0%;width:25%/,
  );
  assert.match(render(h(ui.CodeWindow, { title: "Run", lines: ["$ npm test", "ok"] })), /data-kind="command"/);
  assert.match(render(h(ui.Ticket, { title: "10K", fields: [], stub: "Bib", code: "7" })), /ul-ticket-stub/);
});
test("every example and screen type-checks against the public declarations", async () => {
  const { default: ts } = await import("typescript");
  const load = (p) => JSON.parse(readFileSync(p, "utf8"));
  const rows = [
    ...load("examples.json").map((c) => [c.name, c.example]),
    ...load("screens.json").map((s) => [s.name, s.code]),
  ];
  const names = load("examples.json").map((c) => c.name);
  const file = "build/examples.check.tsx";
  const source =
    `import {${names.join(",")}} from "../dist/index.js";\n` +
    rows.map(([n, code]) => `export const ${n.replace(/-/g, "_")}Example = (${code.replace(/\n/g, " ")});`).join("\n");
  writeFileSync(file, source);
  const program = ts.createProgram([file], {
    jsx: ts.JsxEmit.ReactJSX,
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
    target: ts.ScriptTarget.ES2022,
    lib: ["lib.es2022.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"],
    strict: true,
    noEmit: true,
    skipLibCheck: false,
    types: [],
  });
  const problems = ts.getPreEmitDiagnostics(program).map((d) => {
    const line = d.file ? d.file.getLineAndCharacterOfPosition(d.start).line : -1;
    const where = d.file?.fileName.endsWith(file) ? (rows[line - 1]?.[0] ?? "import") : d.file?.fileName;
    return `${where}: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`;
  });
  assert.deepEqual(problems, []);
});
test("the CLI prints every screen as JSX and as a standalone page", async () => {
  const { execFileSync, spawnSync } = await import("node:child_process");
  const run = (...args) => execFileSync(process.execPath, ["cli.mjs", ...args], { encoding: "utf8" });
  const screens = JSON.parse(run("screens"));
  assert.equal(screens.length, 12);
  for (const { name } of screens) {
    assert.match(run("screens", name), /ul-page/);
    assert.match(run("screens", name, "--html"), /^<!doctype html>/);
  }
  assert.notEqual(spawnSync(process.execPath, ["cli.mjs", "screens", "nope"]).status, 0);
});

test("reference matches resolve to local recipes or screens", () => {
  const { references, components } = JSON.parse(readFileSync("catalog.json"));
  const names = new Set(components.map(c => c.name));
  for (const r of references) {
    if (r.match === "screen") {
      assert.ok(existsSync(`html/screens/${r.local}.html`));
      continue;
    }
    assert.ok(names.has(r.local), `${r.source}/${r.name}`);
    assert.ok(["name", "related"].includes(r.match));
  }
  const search = (...terms) => JSON.parse(spawnSync(process.execPath, ["cli.mjs", "search", ...terms]).stdout);
  assert.deepEqual(search("shadcn", "sheet").map(c => c.name), ["Drawer"]);
  assert.ok(search("tailark", "veil-hero-section-1").some(c => c.name === "Hero"));
});
test("calendar, count, area and distribution boundary cases", async () => {
  const {Calendar, Textarea, LineChart, Distribution} = await import("./dist/index.js");
  const month = render(h(Calendar, {month:"2024-02"}));
  assert.match(month, /2024-02-29/);
  assert.doesNotMatch(month, /2024-02-30/);
  assert.throws(() => render(h(Calendar, {month:"2025-13"})), RangeError);
  assert.match(render(h(Textarea, {label:"Note",count:true,maxLength:8,defaultValue:"Hi"})), /6 characters left/);
  for (const values of [[], [0,0], [-4, -1, 2], [NaN]]) {
    const markup = render(h(Distribution, {label:"Samples", values}));
    assert.doesNotMatch(markup, /NaN|Infinity/);
    assert.match(markup, values.some(Number.isFinite) ? /Median/ : /No data/);
    assert.doesNotMatch(render(h(LineChart,{label:"A", area:true, labels:values.map(String), series:[{name:"A",values}]})), /NaN|Infinity/);
  }
});

test("reject unsafe exit URLs and invalid masks", async () => {
  const {ExitThisPage,InputMask} = await import("./dist/index.js");
  for (const href of ["javascript:void(0)","http://example.org", "https://user@example.org/"]) {
    assert.throws(() => render(h(ExitThisPage,{href})),TypeError);
  }
  for (const groups of [[],[0],[2.5],[40,30]]) assert.throws(() => render(h(InputMask,{label:"ID",groups})),RangeError);
});
