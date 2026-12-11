# IK-5

**A consistent icon set from parametric recipes.** 65 icons, each drawn from
primitives on one 24×24 grid — so one style change (stroke width, colour,
background tile, soft fill) restyles the *whole set* at once, and every export
stays optically consistent. Zero dependencies, works in Node and the browser.

Inspired by [Jaksenc/icon-design](https://github.com/Jaksenc/icon-design) —
the idea that an app's icons should match each other or be drawn as one
crisp set. IK-5 is an original implementation: its own glyphs, engine and API.

## Why parametric?

Most icon sets ship as frozen SVG files. Change your brand colour or stroke
weight and you edit 65 files — or accept a mismatched UI. In IK-5 every icon
is data:

```js
home: [["path","M4 11l8-7 8 7"], ["path","M6 9.5V20h12V9.5"], ["path","M10 20v-5h4v5"]]
```

Style is applied at render time, so the set can never drift apart.

## Quick start

```bash
git clone https://github.com/tunnabri-ops/IK-5.git
cd IK-5
node src/cli.js list                 # all 65 icons + categories
node src/cli.js search delete        # -> trash
node src/cli.js suggest "Dark mode"  # -> moon
node src/cli.js show sparkles --bg squircle --color '#ffffff' --bg-color '#7c3aed'
node src/cli.js export --out icons --format svg --stroke 2 --color '#2563eb'
node src/cli.js zip --out icons.zip  # every SVG + sprite, one archive
node src/cli.js audit                # consistency score (98/100 by default)
npm start                            # web studio at http://localhost:4175
npm test                             # 18 tests
```

No install step: there are no dependencies. Node ≥ 18 for the CLI/tests;
the core (`src/ik5.js`) also runs directly in a browser (`window.IK5`).

## Library

```js
const ik = require("./src/ik5.js");

ik.renderIcon("heart", { size: 32, strokeWidth: 2, color: "#e11d48", filled: true });
ik.renderIcon("bot", { background: "squircle", backgroundColor: "#111827", color: "#fff" });
ik.searchIcons("favourite");            // ["star", "heart", ...]
ik.suggestFor("Delete account");        // "trash"
ik.renderSprite(["home", "search"]);    // <symbol> sprite; use with ik.spriteUse("home")
ik.renderSet("all", { strokeWidth: 1.5 }, "react");  // { "icons.jsx": "..." }
ik.auditSet("all");                     // { icons: 65, score: 98, findings: [...] }
ik.zipStore(ik.renderSet("all", {}, "svg"));         // Uint8Array, stored ZIP
```

### Style options

| Option | Values | Default |
|---|---|---|
| `size` | 8–512 (px) | `24` |
| `strokeWidth` | 0.5–4 (grid units) | `1.8` |
| `color` | CSS colour / `currentColor` | `currentColor` |
| `background` | `none` `rounded` `squircle` `circle` | `none` |
| `backgroundColor` | CSS colour | `#111827` |
| `filled` | soft translucent fill on closed shapes | `false` |
| `linecap` / `linejoin` | SVG values | `round` |
| `title` | accessible `<title>` text | — |

With a background tile the glyph scales to 70% so padding stays optical,
not mechanical.

### Export formats

`svg` (one file per icon) · `sprite` (`<symbol>` + `<use>`) · `css`
(data-URI classes) · `react` (components) · `json` (recipes + style) ·
ZIP archive of SVGs + sprite, written by a built-in stored-ZIP encoder.

### Your own icons, same system

```js
ik.renderCustom("my-mark", [["poly", "4,20 12,4 20,20"], ["dot", 12, 15, 1.4]],
                { background: "rounded", color: "#fff", backgroundColor: "#2563eb" });
ik.validateRecipe(recipe);  // { ok, errors } — rejects unsafe path data
```

Primitives: `path`, `circle`, `rect`, `line`, `poly`, `dot` (filled).

## Audit

`auditSet` checks what actually makes a set look broken: glyphs clipping the
grid edge at the chosen stroke, off-centre glyphs (real arc/curve bounds,
not just endpoints), icons with far less optical area than the set average,
and glyph/tile contrast below the WCAG 3:1 graphics minimum.

## Web studio

`npm start` serves a studio: search, category filter, live stroke/size/
colour/tile controls, click-to-copy SVG, one-click ZIP of the styled set,
sprite copy, and the live audit score. It is a single HTML file using the
same `src/ik5.js` engine — no build step.

## MCP server (for coding agents)

```bash
node src/mcp.js   # stdio JSON-RPC
```

Tools: `search_icons`, `suggest_icon`, `render_icon`, `audit_set` — so an
agent can pick the right icon for a label and emit matching SVG instead of
inventing a one-off glyph. See `SKILL.md` for agent guidance.

## Honest limits

- 65 icons, not thousands: it covers common UI/commerce/media/dev/AI needs,
  not brand logos or niche pictograms. Custom recipes fill the gaps.
- Bounds in the audit are computed from primitive geometry (curves use
  control points), so they are a safe over-estimate, not pixel measurement.
- The ZIP writer stores entries uncompressed — fine for SVGs, not a general
  archiver.
- React export targets plain JSX components; no TypeScript types are emitted.

## Licence

MIT — see `LICENSE`. Use the icons in commercial products freely.
