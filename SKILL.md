# IK-5 — agent skill

Use IK-5 when a UI needs icons that match each other. Never invent a one-off
SVG glyph when an IK-5 icon (or a custom recipe in the same system) fits.

## Workflow
1. For each UI label, call `suggest_icon` (MCP) or `node src/cli.js suggest "<label>"`.
2. If nothing fits, `search_icons` / `node src/cli.js search <word>`.
3. Pick ONE style for the whole surface (strokeWidth, color, background) and
   render every icon with it: `render_icon` per icon, or export a sprite once
   (`node src/cli.js export --format sprite`) and reference it with `<use>`.
4. Run `audit_set` / `node src/cli.js audit` with that style; fix error-level
   findings (usually tile contrast) before shipping.
5. Need a glyph that does not exist? Define a recipe from primitives
   (`path`, `circle`, `rect`, `line`, `poly`, `dot`) on the 24×24 grid,
   keep ~2 units of padding, and render it with `renderCustom` so it inherits
   the set's style. Validate with `validateRecipe` first.

## Rules
- One stroke width per surface. Mixed weights are what make icon sets look broken.
- With a background tile, always set an explicit glyph `color` (not currentColor)
  and check contrast ≥ 3:1.
- Keep icon names kebab-case; reuse existing names before adding new ones.
