#!/usr/bin/env node
// Read-only CLI: it prints JSON or text and never writes files or installs anything.
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
const [, , cmd = "search", ...args] = process.argv;
const flags = Object.fromEntries(
  args
    .filter((a) => a.startsWith("--"))
    .map((a) => a.slice(2).split("="))
    .map(([k, v = true]) => [k, v]),
);
const terms = args.filter((a) => !a.startsWith("--"));
const query = terms.join(" ").toLowerCase();
const matchAll = (rows) =>
  rows.filter((c) =>
    terms.every((t) =>
      Object.values(c).join(" ").toLowerCase().includes(t.toLowerCase()),
    ),
  );
const usage = `fieldwork search [words]                 local components
fieldwork show NAME | html NAME           one JSX recipe or static fragment
fieldwork screens [NAME] [--html]         whole pages: JSX, or a standalone HTML file
fieldwork refs [words]                    external references (links only)
fieldwork themes [NAME] [--css | --json]  theme presets and their tokens
fieldwork styles [NAME]                   visual styles: type, shape, depth, motion
fieldwork rules [words | manual]          design and accessibility rules
fieldwork check PATH... [--format=text|json|sarif|github] [--fail-on=error|warning|info]`;

if (["search", "refs", "show", "html"].includes(cmd)) {
  const { components, references } = JSON.parse(read("catalog.json"));
  const matches = new Set(cmd === "search" ? matchAll(references.map(({source, name, local}) => ({source, name, local}))).map(r => r.local) : []);
  const entry = components.find((c) => c.name.toLowerCase() === query);
  if (cmd === "search" || cmd === "refs")
    console.log(
      JSON.stringify(
        cmd === "refs" ? matchAll(references) : components.filter(c =>
          matchAll([c]).length || matches.has(c.name)
        ),
        null,
        2,
      ),
    );
  else if (entry && cmd === "show") console.log(JSON.stringify(entry, null, 2));
  else if (entry && cmd === "html")
    console.log(read(`html/${entry.name}.html`));
  else fail();
} else if (cmd === "screens") {
  const { screens } = JSON.parse(read("catalog.json"));
  const screen = screens.find((s) => s.name === query);
  if (!terms.length)
    console.log(
      JSON.stringify(
        screens.map(({ name, title, when }) => ({ name, title, when })),
        null,
        2,
      ),
    );
  else if (!screen) fail();
  else if (flags.html) console.log(read(`html/screens/${screen.name}.html`));
  else console.log(screen.code);
} else if (cmd === "themes") {
  const themes = JSON.parse(read("themes.json"));
  const theme = themes.find((t) => t.name === query);
  if (!terms.length)
    console.log(
      JSON.stringify(
        themes.map(({ name, subject, mood }) => ({ name, subject, mood })),
        null,
        2,
      ),
    );
  else if (!theme) fail();
  else if (flags.css) {
    const block = (sel, t) =>
      `${sel} {\n${Object.entries(t)
        .map(([k, v]) => `  --ul-${k}: ${v};`)
        .join("\n")}\n}`;
    console.log(
      `/* Fieldwork theme "${theme.name}". Load after style.css and add data-ul-theme="${theme.name}" to .ul-kit. */\n` +
        `${block(`.ul-kit[data-ul-theme="${theme.name}"]`, theme.light)}\n` +
        block(
          `.ul-kit[data-ul-theme="${theme.name}"][data-theme="dark"]`,
          theme.dark,
        ),
    );
  } else if (flags.json) {
    // Design Tokens Community Group (DTCG) format.
    const type = (k, v) =>
      /^#/.test(v) ? "color" : /font/.test(k) ? "fontFamily" : "dimension";
    const group = (t) =>
      Object.fromEntries(
        Object.entries(t).map(([k, v]) => [
          k,
          { $value: v, $type: type(k, v) },
        ]),
      );
    console.log(
      JSON.stringify(
        {
          fieldwork: {
            [theme.name]: {
              light: group(theme.light),
              dark: group(theme.dark),
            },
          },
        },
        null,
        2,
      ),
    );
  } else console.log(JSON.stringify(theme, null, 2));
} else if (cmd === "styles") {
  const styles = JSON.parse(read("styles.json"));
  const style = styles.find((s) => s.name === query);
  if (!terms.length) console.log(JSON.stringify(styles, null, 2));
  else if (!style) fail();
  else
    console.log(
      JSON.stringify(
        {
          ...style,
          usage: `<main class="ul-kit" data-ul-style="${style.name}" data-ul-theme="${style.theme}">`,
          css: ["style.css", "themes.css", "styles.css"],
        },
        null,
        2,
      ),
    );
} else if (cmd === "rules") {
  const { guidelines } = await import("./check.mjs");
  const rows =
    terms[0] === "manual"
      ? guidelines.filter((g) => !g.automated)
      : matchAll(guidelines);
  console.log(JSON.stringify(rows, null, 2));
} else if (cmd === "check" && terms.length) {
  const { checkPaths, format, failing } = await import("./check.mjs");
  const result = checkPaths(terms);
  const out = format(result, flags.format || "text");
  if (out) console.log(out);
  for (const e of result.errors) console.error(`could not read ${e}`);
  process.exitCode =
    result.errors.length || !result.files.length
      ? 1
      : failing(result.findings, flags["fail-on"] || "warning")
        ? 2
        : 0;
} else fail();

function fail() {
  console.error(usage);
  process.exitCode = 1;
}
