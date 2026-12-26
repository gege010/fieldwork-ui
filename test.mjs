import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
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
  assert.equal(new Set(cat.references.map((x) => x.source)).size, 5);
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
  for (const dir of [".claude-plugin", ".agents/plugins"]) {
    const market = load(dir + "/marketplace.json");
    assert.equal(market.name, "gege010-ui");
    assert.equal(market.plugins[0].name, plugin.name);
  }
  assert.equal(plugin.version, pkg.version);
  assert.equal(plugin.version, load(".claude-plugin/plugin.json").version);
  const skill = readFileSync("skills/ui-lib/SKILL.md", "utf8");
  assert.doesNotMatch(skill, /CLAUDE_PLUGIN_ROOT|CODEX_HOME/);
  assert.match(skill, /name: ui-lib/);
  assert.match(
    readFileSync("skills/ui-lib/agents/openai.yaml", "utf8"),
    /\$ui-lib/,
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
    readFileSync("skills/ui-lib/agents/openai.yaml", "utf8"),
    /display_name: "Fieldwork"/,
  );
  assert.match(readFileSync("README.md", "utf8"), /^# Fieldwork\n/);
});
