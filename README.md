# Fieldwork · ui-lib

A small, source-owned interface kit for applications, data views and product pages. **30 local React components with TypeScript declarations and HTML examples**. No Tailwind, API key, MCP server or CSS reset required. Open `index.html` directly for a searchable offline gallery with both themes and example code. Data and copy there are fixtures.

## Use from a private GitHub account

With existing repository access and Git authentication, in a React app:

```sh
npm install git+https://github.com/gege010/ui-lib.git#v1.0.0
```

```tsx
import { Analytics, Button } from '@gege010/ui-lib'
import '@gege010/ui-lib/style.css'

export function Report({series, refresh}: {series: {label:string; value:number}[]; refresh:()=>void}) {
  return <main className="ul-kit" data-theme="dark">
    <Analytics label="Requests" data={series} />
    <Button onClick={refresh}>Refresh</Button>
  </main>
}
```

ESM. Use a client boundary for callbacks in server-component frameworks; import CSS once in your app entry. React 19 tested; React 18.3 is a peer target. Override `--ul-accent`, `--ul-on`, `--ul-radius`, `--ul-gap`, `--ul-font` on your scope and check contrast in both themes. Pass trusted destinations only. Supply ordered, equally spaced finite observations for trend charts, nonnegative values for bars and matching row widths for tables. Tables sort client-side; not virtualized. Localize built-in English fallback strings in source as needed.

## Agent workflow

```sh
gh repo clone gege010/ui-lib
cd ui-lib
node cli.mjs search analytics
node cli.mjs show Dialog
node cli.mjs html Accordion
node cli.mjs refs tremor chart
node cli.mjs refs tailark hero
```

No install for the CLI in a clone. Inside a consuming app use `./node_modules/.bin/ui-lib` instead of `node cli.mjs`. See [AGENTS.md](AGENTS.md), [llms.txt](llms.txt), [skill](skills/ui-lib/SKILL.md) and [types](dist/index.d.ts). Agents need permission to clone this private repository. No credentials belong in prompts.

**HTML:** copy `src/style.css` and a fragment from `html/`. Include `html-behavior.js` once for dialog, tabs, table sorting and search. No React needed. Regenerate unique IDs and corresponding ARIA references when repeating the same snippet. For repeated static `RadioGroup` fragments, give each group a unique `name` shared by all radios within that group. Fragments are sample markup, not data bindings. Do not load this script over React.

## Composition guide

| Task | Local building blocks | Optional external source |
|---|---|---|
| Settings | Field, Switch, Select, Dialog, Alert | [Coss UI](https://coss.com/ui) |
| Product page | Header, Hero, FeatureList, Pricing, Accordion, Footer | [Tailark OSS](https://tailark.com/docs/quick-setup) |
| Analysis | Analytics, Metric, TrendChart, DataTable, BarList | [Tremor](https://www.tremor.so/docs/getting-started/installation) |
| Custom application | Tabs, Breadcrumbs, SearchList, EmptyState | [shadcn/ui](https://ui.shadcn.com/docs/components) |
| Static sites | HTML fragments and native controls | [Basecoat](https://basecoatui.com/) |

`references.json` indexes 388 external entries: Coss 56, Tailark OSS 160, Tremor 40, shadcn 66 and Basecoat 66. These are discovery links, not redistributed implementations. Some docs cover multiple variants. Artifact URLs may point to a different variant (shadcn new-york-v4 vs Base docs), need extra files or change upstream. Check source, license and compatibility before reuse. No upstream code or paid assets are bundled. No external item is needed to run this kit.

## Development

Node 22, npm and Chrome (`CHROME=/path/to/chrome` if not `/usr/bin/google-chrome`).

```sh
npm ci
npm test
npm run browser
```

Tests build the ESM package, HTML fragments, offline gallery and catalog. Chrome smoke tests cover responsive layout, sorting, keyboard tabs, filtering, dialogs and theme switching. Not a full accessibility or cross-browser certification. Source maintained in `src/`; registry metadata and trusted JSX examples are build inputs. Repository is private; external licenses are separate.
