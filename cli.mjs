#!/usr/bin/env node
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
const { components, references } = JSON.parse(read("catalog.json"));
const [, , cmd = "search", ...terms] = process.argv;
const query = terms.join(" ").toLowerCase();
const entry = components.find((c) => c.name.toLowerCase() === query);
if (cmd === "search" || cmd === "refs") {
  const matches = (cmd === "refs" ? references : components).filter((c) =>
    terms.every((t) =>
      Object.values(c).join(" ").toLowerCase().includes(t.toLowerCase()),
    ),
  );
  console.log(JSON.stringify(matches, null, 2));
} else if (entry && cmd === "show") console.log(JSON.stringify(entry, null, 2));
else if (entry && cmd === "html") console.log(read(`html/${entry.name}.html`));
else {
  console.error("ui-lib search [words] | refs [words] | show NAME | html NAME");
  process.exitCode = 1;
}
