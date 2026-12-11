"use strict";
/* IK-5 — a consistent icon set from parametric recipes.
   Every icon is drawn from primitives on a 24x24 grid, so one style
   change (stroke, colour, background, fill) restyles the whole set and
   exports stay consistent. Zero dependencies; runs in Node and browser. */

// Primitive forms:
//   ["path", "M4 12h16"]            ["circle", cx, cy, r]
//   ["rect", x, y, w, h, rx]       ["line", x1, y1, x2, y2]
//   ["poly", "4,20 12,4 20,20"]    ["dot", cx, cy, r]  (filled)
const ICONS = {
  home:       { cat: "ui",       kw: "house main start",        p: [["path","M4 11l8-7 8 7"],["path","M6 9.5V20h12V9.5"],["path","M10 20v-5h4v5"]] },
  search:     { cat: "ui",       kw: "find magnifier look",     p: [["circle",11,11,6.5],["line",16,16,20.5,20.5]] },
  settings:   { cat: "ui",       kw: "gear options config cog", p: [["circle",12,12,3.2],["path","M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"]] },
  user:       { cat: "people",   kw: "person profile account",  p: [["circle",12,8,4],["path","M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"]] },
  users:      { cat: "people",   kw: "team group people",       p: [["circle",9,8.5,3.5],["path","M2.5 20c.9-3.2 3.3-5 6.5-5s5.6 1.8 6.5 5"],["path","M16 5.6a3.5 3.5 0 0 1 0 5.8M18.5 15.4c1.6.7 2.6 2.2 3 4.6"]] },
  heart:      { cat: "social",   kw: "like love favourite",     p: [["path","M12 20s-7.5-4.6-9.3-9A5.2 5.2 0 0 1 12 6.4 5.2 5.2 0 0 1 21.3 11C19.5 15.4 12 20 12 20z"]] },
  star:       { cat: "social",   kw: "favourite rating bookmark", p: [["poly","12,3.5 14.7,9.3 21,10 16.3,14.2 17.6,20.5 12,17.3 6.4,20.5 7.7,14.2 3,10 9.3,9.3"]] },
  bell:       { cat: "ui",       kw: "notification alert ring", p: [["path","M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15z"],["path","M10 21a2.2 2.2 0 0 0 4 0"]] },
  calendar:   { cat: "time",     kw: "date schedule month",     p: [["rect",3.5,5,17,16,2],["line",3.5,10,20.5,10],["line",8,3,8,7],["line",16,3,16,7],["dot",8,14.5,1.1],["dot",12,14.5,1.1],["dot",16,14.5,1.1]] },
  clock:      { cat: "time",     kw: "time hour watch",         p: [["circle",12,12,8.5],["poly","12,7.5 12,12 15.5,14"]] },
  mail:       { cat: "comms",    kw: "email envelope message",  p: [["rect",3,5.5,18,13,2],["poly","3.5,7 12,13.5 20.5,7"]] },
  message:    { cat: "comms",    kw: "chat comment talk",       p: [["path","M4 5h16v11H9l-5 4z"],["dot",8.5,10.5,1],["dot",12,10.5,1],["dot",15.5,10.5,1]] },
  phone:      { cat: "comms",    kw: "call telephone",          p: [["path","M5 4h4l1.5 4.5L8 10a12 12 0 0 0 6 6l1.5-2.5L20 15v4a2 2 0 0 1-2.2 2A17 17 0 0 1 3 6.2 2 2 0 0 1 5 4z"]] },
  camera:     { cat: "media",    kw: "photo picture shoot",     p: [["rect",3,7,18,13,2],["path","M8.5 7l1.5-2.5h4L15.5 7"],["circle",12,13.5,3.5]] },
  image:      { cat: "media",    kw: "photo picture gallery",   p: [["rect",3.5,4.5,17,15,2],["circle",9,10,1.8],["poly","4,18 10,12 13.5,15.5 16.5,13 20,16.5"]] },
  music:      { cat: "media",    kw: "song audio note",         p: [["path","M9 18V5l11-2v13"],["circle",6.5,18,2.5],["circle",17.5,16,2.5]] },
  play:       { cat: "media",    kw: "start video run",         p: [["poly","7,4.5 19.5,12 7,19.5"]] },
  pause:      { cat: "media",    kw: "stop hold video",         p: [["line",8,5,8,19],["line",16,5,16,19]] },
  download:   { cat: "files",    kw: "save get arrow down",     p: [["line",12,4,12,15],["poly","6.5,10 12,15.5 17.5,10"],["path","M4 19.5h16"]] },
  upload:     { cat: "files",    kw: "send share arrow up",     p: [["line",12,15,12,4.5],["poly","6.5,9.5 12,4 17.5,9.5"],["path","M4 19.5h16"]] },
  trash:      { cat: "ui",       kw: "delete remove bin",       p: [["path","M4.5 6.5h15M9.5 6V4h5v2M6.5 6.5l1 13.5h9l1-13.5"],["line",10,10.5,10,16.5],["line",14,10.5,14,16.5]] },
  edit:       { cat: "ui",       kw: "pencil write change",     p: [["path","M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"],["line",14.5,6.5,17.5,9.5]] },
  check:      { cat: "ui",       kw: "done tick ok yes",        p: [["poly","4.5,12.5 9.5,17.5 19.5,6.5"]] },
  x:          { cat: "ui",       kw: "close cancel cross no",   p: [["line",6,6,18,18],["line",18,6,6,18]] },
  plus:       { cat: "ui",       kw: "add new create",          p: [["line",12,5,12,19],["line",5,12,19,12]] },
  minus:      { cat: "ui",       kw: "remove subtract",         p: [["line",5,12,19,12]] },
  "arrow-right": { cat: "nav",   kw: "next forward go",         p: [["line",4,12,19,12],["poly","13.5,6 19.5,12 13.5,18"]] },
  "arrow-left":  { cat: "nav",   kw: "back previous",           p: [["line",20,12,5,12],["poly","10.5,6 4.5,12 10.5,18"]] },
  "chevron-down": { cat: "nav",  kw: "expand dropdown down",    p: [["poly","5.5,9 12,15.5 18.5,9"]] },
  external:   { cat: "nav",      kw: "open link out new tab",   p: [["path","M14 4h6v6"],["line",20,4,11,13],["path","M19 13.5V19a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4 19V7a1.5 1.5 0 0 1 1.5-1.5H11"]] },
  link:       { cat: "nav",      kw: "url chain connect",       p: [["path","M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 1 0-6.4-6.4l-1.5 1.5"],["path","M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 1 0 6.4 6.4l1.5-1.5"]] },
  lock:       { cat: "security", kw: "password secure private", p: [["rect",5,10.5,14,9.5,2],["path","M8 10.5V8a4 4 0 0 1 8 0v2.5"],["dot",12,15.2,1.3]] },
  eye:        { cat: "ui",       kw: "view show watch visible", p: [["path","M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"],["circle",12,12,3]] },
  bookmark:   { cat: "ui",       kw: "save mark ribbon",        p: [["path","M6.5 3.5h11V21L12 16.5 6.5 21z"]] },
  folder:     { cat: "files",    kw: "directory files open",    p: [["path","M3.5 6.5A1.5 1.5 0 0 1 5 5h4.5l2 2.5H19A1.5 1.5 0 0 1 20.5 9v9A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18z"]] },
  file:       { cat: "files",    kw: "document page doc",       p: [["path","M6 3.5h8L19 8.5v12H6z"],["poly","14,3.5 14,8.5 19,8.5"],["line",9,13,15.5,13],["line",9,16.5,15.5,16.5]] },
  cloud:      { cat: "files",    kw: "sync storage sky",        p: [["path","M7 18.5h10.5a4 4 0 0 0 .8-7.9A6 6 0 0 0 6.6 12 3.8 3.8 0 0 0 7 18.5z"]] },
  sun:        { cat: "weather",  kw: "light day bright theme",  p: [["circle",12,12,4],["path","M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2L19 19M19 5l-1.8 1.8M6.8 17.2L5 19"]] },
  moon:       { cat: "weather",  kw: "night dark theme sleep",  p: [["path","M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"]] },
  zap:        { cat: "ui",       kw: "bolt lightning fast power", p: [["poly","13,2.5 4.5,13.5 11,13.5 10,21.5 19,10 12.5,10"]] },
  shield:     { cat: "security", kw: "protect safe guard",      p: [["path","M12 3l7.5 2.8v5.7c0 4.8-3.2 7.8-7.5 9.5C7.7 19.3 4.5 16.3 4.5 11.5V5.8z"],["poly","8.8,12 11.2,14.4 15.5,9.8"]] },
  globe:      { cat: "nav",      kw: "world web earth language", p: [["circle",12,12,8.5],["path","M3.5 12h17M12 3.5c2.5 2.4 3.7 5.3 3.7 8.5s-1.2 6.1-3.7 8.5c-2.5-2.4-3.7-5.3-3.7-8.5S9.5 5.9 12 3.5z"]] },
  "map-pin":  { cat: "nav",      kw: "location place marker",   p: [["path","M12 21s-6.5-5.4-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21z"],["circle",12,10.5,2.4]] },
  cart:       { cat: "commerce", kw: "shopping buy basket store", p: [["path","M3 4h2.5l2.2 11h10.6l2-8H6"],["circle",9,20,1.6],["circle",17.5,20,1.6]] },
  card:       { cat: "commerce", kw: "credit payment bank",     p: [["rect",3,5.5,18,13,2],["line",3,10,21,10],["line",6.5,15,10.5,15]] },
  wifi:       { cat: "comms",    kw: "wireless signal internet", p: [["path","M3 10a13 13 0 0 1 18 0M6.2 13.5a8.5 8.5 0 0 1 11.6 0M9.3 16.8a4.5 4.5 0 0 1 5.4 0"],["dot",12,19.8,1.2]] },
  battery:    { cat: "ui",       kw: "power charge level",      p: [["rect",2.5,8,17,8.5,2],["line",21.5,11,21.5,13.5],["path","M6 11v2.5M9.5 11v2.5M13 11v2.5"]] },
  filter:     { cat: "ui",       kw: "funnel sort refine",      p: [["poly","4,5 20,5 13.5,12.5 13.5,19 10.5,20.5 10.5,12.5"]] },
  grid:       { cat: "ui",       kw: "apps layout tiles menu",  p: [["rect",4,4,7,7,1.5],["rect",13,4,7,7,1.5],["rect",4,13,7,7,1.5],["rect",13,13,7,7,1.5]] },
  list:       { cat: "ui",       kw: "menu rows lines",         p: [["line",9,6,20,6],["line",9,12,20,12],["line",9,18,20,18],["dot",5,6,1.1],["dot",5,12,1.1],["dot",5,18,1.1]] },
  share:      { cat: "social",   kw: "send forward nodes",      p: [["circle",6,12,2.8],["circle",17.5,5.5,2.8],["circle",17.5,18.5,2.8],["line",8.5,10.8,15,6.8],["line",8.5,13.2,15,17.2]] },
  copy:       { cat: "files",    kw: "duplicate clone pages",   p: [["rect",9,9,11.5,11.5,2],["path","M5.5 15H5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 5 3h9A1.5 1.5 0 0 1 15.5 4.5V5"]] },
  refresh:    { cat: "ui",       kw: "reload sync again rotate", p: [["path","M20 12a8 8 0 1 1-2.3-5.6M20 3.5V8h-4.5"]] },
  alert:      { cat: "ui",       kw: "warning danger triangle", p: [["poly","12,4 21,19.5 3,19.5"],["line",12,10,12,14.5],["dot",12,17.2,1.1]] },
  info:       { cat: "ui",       kw: "information about help",  p: [["circle",12,12,8.5],["line",12,11,12,16.5],["dot",12,7.8,1.2]] },
  help:       { cat: "ui",       kw: "question support faq",    p: [["circle",12,12,8.5],["path","M9.5 9.3A2.6 2.6 0 1 1 12 12.5V14"],["dot",12,17,1.1]] },
  send:       { cat: "comms",    kw: "paper plane submit message", p: [["poly","21,3.5 10.5,14"],["poly","21,3.5 14.5,20.5 10.5,14 3.5,10"]] },
  wallet:     { cat: "commerce", kw: "money pay purse",         p: [["path","M4 7.5A2.5 2.5 0 0 1 6.5 5H19v2.5H6.8A1.8 1.8 0 0 0 5 9.3V17A2.5 2.5 0 0 0 7.5 19.5H20V10H7.5A2.5 2.5 0 0 1 5 7.5"],["dot",16.8,14.8,1.2]] },
  gift:       { cat: "commerce", kw: "present box reward",      p: [["rect",4,10,16,4,0.5],["path","M6 14v6.5h12V14M12 10v10.5"],["path","M12 10a3 3 0 1 1 3-3c0 2-3 3-3 3zM12 10a3 3 0 1 0-3-3c0 2 3 3 3 3z"]] },
  chart:      { cat: "data",     kw: "graph bars analytics stats", p: [["line",4,4,4,20],["line",4,20,20.5,20],["path","M8 16v-5M12.5 16V8M17 16v-8"]] },
  code:       { cat: "dev",      kw: "developer brackets program", p: [["poly","8.5,7 4,12 8.5,17"],["poly","15.5,7 20,12 15.5,17"],["line",13.5,4.5,10.5,19.5]] },
  terminal:   { cat: "dev",      kw: "console shell command cli", p: [["rect",3.5,4.5,17,15,2],["poly","7,9 10.5,12 7,15"],["line",12.5,15.5,17,15.5]] },
  database:   { cat: "dev",      kw: "storage sql data server", p: [["path","M5 5.5C5 4.1 8.1 3 12 3s7 1.1 7 2.5v13C19 19.9 15.9 21 12 21s-7-1.1-7-2.5z"],["path","M5 5.5C5 6.9 8.1 8 12 8s7-1.1 7-2.5M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"]] },
  sparkles:   { cat: "ai",       kw: "ai magic generate stars", p: [["path","M11 4l1.6 4.9L17.5 10.5l-4.9 1.6L11 17l-1.6-4.9L4.5 10.5l4.9-1.6z"],["path","M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"]] },
  bot:        { cat: "ai",       kw: "robot ai agent assistant", p: [["rect",4.5,9,15,10.5,2.5],["line",12,9,12,5.5],["dot",12,4,1.3],["dot",9,13.5,1.2],["dot",15,13.5,1.2],["line",9.5,17,14.5,17]] },
};

const BACKGROUNDS = ["none", "rounded", "squircle", "circle"];
const DEFAULTS = { size: 24, strokeWidth: 1.8, color: "currentColor",
  background: "none", backgroundColor: "#111827", filled: false,
  linecap: "round", linejoin: "round", title: null };

function esc(s) { return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
function num(n) { const v = Math.round(n * 100) / 100; return Number.isInteger(v) ? String(v) : String(v); }
function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

function normalizeStyle(opts = {}) {
  const s = Object.assign({}, DEFAULTS, opts);
  s.size = clamp(Number(s.size) || 24, 8, 512);
  s.strokeWidth = clamp(Number(s.strokeWidth) || 1.8, 0.5, 4);
  if (!BACKGROUNDS.includes(s.background)) throw new Error("background must be one of " + BACKGROUNDS.join(", "));
  if (!["round","square","butt"].includes(s.linecap)) throw new Error("linecap must be round, square or butt");
  if (!["round","miter","bevel"].includes(s.linejoin)) throw new Error("linejoin must be round, miter or bevel");
  for (const k of ["color","backgroundColor"]) {
    if (!/^(currentColor|#[0-9a-fA-F]{3,8}|[a-zA-Z]{3,20}|rgba?\([\d.,\s%]+\)|hsla?\([\d.,\s%deg]+\))$/.test(String(s[k])))
      throw new Error(k + " is not a safe CSS colour: " + s[k]);
  }
  s.filled = !!s.filled;
  return s;
}

function shapeSvg(prim, s) {
  const fill = s.filled ? ` fill="${esc(s.color)}" fill-opacity="0.14"` : ` fill="none"`;
  const [kind, ...a] = prim;
  switch (kind) {
    case "path":   return `<path d="${esc(a[0])}"${fill}/>`;
    case "circle": return `<circle cx="${num(a[0])}" cy="${num(a[1])}" r="${num(a[2])}"${fill}/>`;
    case "rect":   return `<rect x="${num(a[0])}" y="${num(a[1])}" width="${num(a[2])}" height="${num(a[3])}" rx="${num(a[4] || 0)}"${fill}/>`;
    case "line":   return `<line x1="${num(a[0])}" y1="${num(a[1])}" x2="${num(a[2])}" y2="${num(a[3])}"/>`;
    case "poly":   return `<polyline points="${esc(a[0])}"${fill}/>`;
    case "dot":    return `<circle cx="${num(a[0])}" cy="${num(a[1])}" r="${num(a[2])}" fill="${esc(s.color)}" stroke="none"/>`;
    default: throw new Error("unknown primitive: " + kind);
  }
}

function backgroundSvg(s) {
  if (s.background === "none") return "";
  const c = esc(s.backgroundColor);
  if (s.background === "circle") return `<circle cx="12" cy="12" r="12" fill="${c}"/>`;
  const rx = s.background === "squircle" ? 7.5 : 5;
  return `<rect width="24" height="24" rx="${rx}" fill="${c}"/>`;
}

function innerSvg(prims, s) {
  // With a background tile the glyph shrinks to keep optical padding.
  const body = prims.map(p => shapeSvg(p, s)).join("");
  const glyph = s.background === "none" ? body
    : `<g transform="translate(3.6 3.6) scale(0.7)">${body}</g>`;
  return backgroundSvg(s) + glyph;
}

function getIcon(name) {
  const icon = ICONS[name];
  if (!icon) throw new Error("unknown icon: " + name + " (try searchIcons)");
  return icon;
}

function renderIcon(name, opts = {}) {
  const s = normalizeStyle(opts);
  const icon = getIcon(name);
  const title = s.title ? `<title>${esc(s.title)}</title>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${num(s.size)}" height="${num(s.size)}" viewBox="0 0 24 24" fill="none" stroke="${esc(s.color)}" stroke-width="${num(s.strokeWidth)}" stroke-linecap="${s.linecap}" stroke-linejoin="${s.linejoin}" role="img" aria-label="${esc(name)}">${title}${innerSvg(icon.p, s)}</svg>`;
}

function validateRecipe(prims) {
  const errors = [];
  if (!Array.isArray(prims) || prims.length === 0) return { ok: false, errors: ["recipe must be a non-empty array of primitives"] };
  prims.forEach((prim, i) => {
    if (!Array.isArray(prim)) { errors.push(`#${i} is not an array`); return; }
    const [kind, ...a] = prim;
    const need = { path: 1, circle: 3, rect: 4, line: 4, poly: 1, dot: 3 }[kind];
    if (need === undefined) { errors.push(`#${i} unknown primitive "${kind}"`); return; }
    if (a.length < need) errors.push(`#${i} ${kind} needs ${need} values`);
    if ((kind === "path" || kind === "poly") && typeof a[0] !== "string") errors.push(`#${i} ${kind} needs a string`);
    if (["circle","rect","line","dot"].includes(kind) && a.slice(0, need).some(v => !Number.isFinite(v)))
      errors.push(`#${i} ${kind} values must be numbers`);
    if (kind === "path" && /[<>"']|url\(|javascript:/i.test(String(a[0]))) errors.push(`#${i} path contains unsafe characters`);
  });
  return { ok: errors.length === 0, errors };
}

function renderCustom(name, prims, opts = {}) {
  const v = validateRecipe(prims);
  if (!v.ok) throw new Error("invalid recipe: " + v.errors.join("; "));
  if (!/^[a-z0-9][a-z0-9-]*$/.test(name)) throw new Error("name must be lowercase kebab-case");
  const s = normalizeStyle(opts);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${num(s.size)}" height="${num(s.size)}" viewBox="0 0 24 24" fill="none" stroke="${esc(s.color)}" stroke-width="${num(s.strokeWidth)}" stroke-linecap="${s.linecap}" stroke-linejoin="${s.linejoin}" role="img" aria-label="${esc(name)}">${innerSvg(prims, s)}</svg>`;
}

function listIcons(category) {
  return Object.keys(ICONS).filter(n => !category || ICONS[n].cat === category).sort();
}
function categories() { return [...new Set(Object.values(ICONS).map(i => i.cat))].sort(); }

function searchIcons(query, limit = 12) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return listIcons().slice(0, limit);
  const scored = [];
  for (const name of Object.keys(ICONS)) {
    const hay = name + " " + ICONS[name].cat + " " + ICONS[name].kw;
    let score = 0;
    if (name === q) score += 100;
    else if (name.startsWith(q)) score += 60;
    else if (name.includes(q)) score += 40;
    if (ICONS[name].kw.split(" ").includes(q)) score += 35;
    else if (hay.includes(q)) score += 15;
    // subsequence match (fuzzy): "srch" -> search
    let i = 0; for (const ch of name) if (ch === q[i]) i++;
    if (i === q.length && q.length > 2) score += 10;
    if (score) scored.push({ name, score });
  }
  return scored.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, limit).map(r => r.name);
}

const SYNONYMS = { favourite: "star", favorite: "star", like: "heart", notifications: "bell",
  profile: "user", account: "user", options: "settings", preferences: "settings",
  delete: "trash", remove: "trash", add: "plus", create: "plus", close: "x",
  done: "check", save: "bookmark", location: "map-pin", buy: "cart", pay: "card",
  analytics: "chart", stats: "chart", ai: "sparkles", assistant: "bot",
  checkout: "cart", basket: "cart", inbox: "mail", dashboard: "grid",
  dark: "moon", light: "sun", password: "lock", secure: "shield", warning: "alert" };
function suggestFor(label) {
  const words = String(label || "").toLowerCase().split(/[^a-z]+/).filter(Boolean);
  for (const w of words) if (SYNONYMS[w]) return SYNONYMS[w];
  for (const w of words) { const hit = searchIcons(w, 1); if (hit.length) return hit[0]; }
  return null;
}

function resolveNames(names) {
  const list = !names || names === "all" ? listIcons() : names;
  list.forEach(getIcon);
  return list;
}

function renderSprite(names, opts = {}) {
  const s = normalizeStyle(opts);
  const symbols = resolveNames(names).map(name =>
    `<symbol id="ik-${name}" viewBox="0 0 24 24">${innerSvg(ICONS[name].p, s)}</symbol>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" style="display:none" fill="none" stroke="${esc(s.color)}" stroke-width="${num(s.strokeWidth)}" stroke-linecap="${s.linecap}" stroke-linejoin="${s.linejoin}">${symbols}</svg>`;
}
function spriteUse(name, size = 24) {
  getIcon(name);
  return `<svg width="${num(clamp(size,8,512))}" height="${num(clamp(size,8,512))}" aria-hidden="true"><use href="#ik-${name}"/></svg>`;
}

function dataUri(svg) { return "data:image/svg+xml," + encodeURIComponent(svg); }

function renderCss(names, opts = {}) {
  return resolveNames(names).map(name =>
    `.ik-${name}{display:inline-block;width:${num(normalizeStyle(opts).size)}px;height:${num(normalizeStyle(opts).size)}px;background:url("${dataUri(renderIcon(name, opts))}") center/contain no-repeat}`)
    .join("\n") + "\n";
}

function pascal(name) { return name.split("-").map(w => w[0].toUpperCase() + w.slice(1)).join(""); }
function renderReact(names, opts = {}) {
  const s = normalizeStyle(opts);
  const comps = resolveNames(names).map(name => {
    const inner = innerSvg(ICONS[name].p, s)
      .replace(/stroke-width/g, "strokeWidth").replace(/stroke-linecap/g, "strokeLinecap")
      .replace(/stroke-linejoin/g, "strokeLinejoin").replace(/fill-opacity/g, "fillOpacity");
    return `export function ${pascal(name)}Icon({ size = ${num(s.size)}, ...props }) {\n  return (\n    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="${esc(s.color)}" strokeWidth={${num(s.strokeWidth)}} strokeLinecap="${s.linecap}" strokeLinejoin="${s.linejoin}" {...props}>${inner}</svg>\n  );\n}`;
  });
  return comps.join("\n\n") + "\n";
}

function renderSet(names, opts = {}, format = "svg") {
  const list = resolveNames(names);
  switch (format) {
    case "svg":    return Object.fromEntries(list.map(n => [n + ".svg", renderIcon(n, opts)]));
    case "sprite": return { "sprite.svg": renderSprite(list, opts) };
    case "css":    return { "ik5.css": renderCss(list, opts) };
    case "react":  return { "icons.jsx": renderReact(list, opts) };
    case "json":   return { "icons.json": JSON.stringify({ style: normalizeStyle(opts),
                       icons: Object.fromEntries(list.map(n => [n, ICONS[n]])) }, null, 2) + "\n" };
    default: throw new Error("format must be svg, sprite, css, react or json");
  }
}

/* Bounds of a recipe, approximated from primitive coordinates (path curves
   use their control points, so bounds are a safe over-estimate). */
function pathBounds(d, eat) {
  // Walk the path tracking the current point; control points are eaten too,
  // so bounds are a safe over-estimate for curves and arcs.
  const tokens = String(d).match(/[MLHVCSQAZmlhvcsqaz]|-?\d*\.?\d+/g) || [];
  let i = 0, cmd = "M", x = 0, y = 0, sx = 0, sy = 0;
  const isCmd = t => /^[A-Za-z]$/.test(t);
  const n = () => parseFloat(tokens[i++]);
  while (i < tokens.length) {
    if (isCmd(tokens[i])) { cmd = tokens[i++]; if (cmd === "Z" || cmd === "z") { x = sx; y = sy; eat(x, y); continue; } }
    const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase();
    if (C === "M" || C === "L") { const a = n(), b = n(); x = rel ? x + a : a; y = rel ? y + b : b;
      if (C === "M") { sx = x; sy = y; cmd = rel ? "l" : "L"; } eat(x, y); }
    else if (C === "H") { const a = n(); x = rel ? x + a : a; eat(x, y); }
    else if (C === "V") { const a = n(); y = rel ? y + a : a; eat(x, y); }
    else if (C === "C") { for (let k = 0; k < 3; k++) { const a = n(), b = n();
      eat(rel ? x + a : a, rel ? y + b : b); if (k === 2) { x = rel ? x + a : a; y = rel ? y + b : b; } } }
    else if (C === "S" || C === "Q") { for (let k = 0; k < 2; k++) { const a = n(), b = n();
      eat(rel ? x + a : a, rel ? y + b : b); if (k === 1) { x = rel ? x + a : a; y = rel ? y + b : b; } } }
    else if (C === "A") { let rx = Math.abs(n()), ry = Math.abs(n()); n(); const fa = n(), fs = n();
      const a = n(), b = n(), nx = rel ? x + a : a, ny = rel ? y + b : b;
      // Endpoint-to-centre conversion (phi = 0), then sample the arc.
      const dx = (x - nx) / 2, dy = (y - ny) / 2;
      const lam = (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry);
      if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
      const numr = rx * rx * ry * ry - rx * rx * dy * dy - ry * ry * dx * dx;
      const den = rx * rx * dy * dy + ry * ry * dx * dx;
      const co = (fa !== fs ? 1 : -1) * Math.sqrt(Math.max(0, numr / den));
      const cx = co * rx * dy / ry + (x + nx) / 2, cy = -co * ry * dx / rx + (y + ny) / 2;
      let t1 = Math.atan2((y - cy) / ry, (x - cx) / rx);
      let dt = Math.atan2((ny - cy) / ry, (nx - cx) / rx) - t1;
      if (fs && dt < 0) dt += 2 * Math.PI;
      if (!fs && dt > 0) dt -= 2 * Math.PI;
      for (let k = 0; k <= 16; k++) { const t = t1 + dt * k / 16;
        eat(cx + rx * Math.cos(t), cy + ry * Math.sin(t)); }
      x = nx; y = ny; }
    else break;
  }
}
function recipeBounds(prims) {
  let minX = 24, minY = 24, maxX = 0, maxY = 0;
  const eat = (x, y) => { if (Number.isFinite(x) && Number.isFinite(y)) {
    minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x); maxY = Math.max(maxY, y); } };
  for (const [kind, ...a] of prims) {
    if (kind === "circle" || kind === "dot") { eat(a[0]-a[2], a[1]-a[2]); eat(a[0]+a[2], a[1]+a[2]); }
    else if (kind === "rect") { eat(a[0], a[1]); eat(a[0]+a[2], a[1]+a[3]); }
    else if (kind === "line") { eat(a[0], a[1]); eat(a[2], a[3]); }
    else if (kind === "poly") { const nums = String(a[0]).match(/-?\d*\.?\d+/g) || [];
      for (let i = 0; i + 1 < nums.length; i += 2) eat(+nums[i], +nums[i+1]); }
    else if (kind === "path") pathBounds(a[0], eat);
  }
  return { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY };
}

function auditSet(names, opts = {}) {
  const s = normalizeStyle(opts);
  const list = resolveNames(names);
  const findings = [];
  const areas = [];
  for (const name of list) {
    const b = recipeBounds(ICONS[name].p);
    areas.push(b.width * b.height);
    const pad = Math.min(b.minX, b.minY, 24 - b.maxX, 24 - b.maxY);
    if (pad < s.strokeWidth / 2) findings.push({ icon: name, level: "warn",
      message: `glyph comes within ${num(pad)} of the edge; stroke ${num(s.strokeWidth)} may clip` });
    if (Math.abs((b.minX + b.maxX) / 2 - 12) > 2.5 || Math.abs((b.minY + b.maxY) / 2 - 12) > 2.5)
      findings.push({ icon: name, level: "warn", message: "glyph is off-centre on the 24 grid" });
  }
  const mean = areas.reduce((x, y) => x + y, 0) / areas.length;
  list.forEach((name, i) => {
    if (areas[i] < mean * 0.35) findings.push({ icon: name, level: "info",
      message: "much smaller optical area than the set average; it will look light next to others" });
  });
  if (s.background !== "none" && s.color === "currentColor")
    findings.push({ icon: "*", level: "warn", message: "background tile with currentColor glyph: set an explicit glyph colour for contrast" });
  if (s.background !== "none" && s.color !== "currentColor") {
    const ratio = contrastRatio(s.color, s.backgroundColor);
    if (ratio !== null && ratio < 3) findings.push({ icon: "*", level: "error",
      message: `glyph/background contrast ${ratio.toFixed(2)}:1 is below 3:1 for graphics` });
  }
  const errors = findings.filter(f => f.level === "error").length;
  const warns = findings.filter(f => f.level === "warn").length;
  const score = Math.max(0, 100 - errors * 25 - warns * 4 - findings.filter(f => f.level === "info").length);
  return { icons: list.length, score, findings };
}

function parseHex(c) {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(c).trim());
  if (!m) return null;
  let h = m[1]; if (h.length === 3) h = h.split("").map(x => x + x).join("");
  return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
}
function contrastRatio(a, b) {
  const ca = parseHex(a), cb = parseHex(b);
  if (!ca || !cb) return null;
  const lum = c => c.map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4))
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  const [l1, l2] = [lum(ca), lum(cb)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

/* Minimal stored (uncompressed) ZIP writer — enough for icon-set export. */
const CRC_TABLE = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(bytes) { let c = 0xFFFFFFFF; for (const b of bytes) c = CRC_TABLE[(c ^ b) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function zipStore(files) {
  const enc = new TextEncoder();
  const chunks = [], central = [];
  let offset = 0;
  for (const [name, content] of Object.entries(files)) {
    const nameB = enc.encode(name), data = typeof content === "string" ? enc.encode(content) : content;
    const crc = crc32(data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true); local.setUint16(4, 20, true);
    local.setUint32(14, crc, true); local.setUint32(18, data.length, true); local.setUint32(22, data.length, true);
    local.setUint16(26, nameB.length, true);
    chunks.push(new Uint8Array(local.buffer), nameB, data);
    const cen = new DataView(new ArrayBuffer(46));
    cen.setUint32(0, 0x02014b50, true); cen.setUint16(4, 20, true); cen.setUint16(6, 20, true);
    cen.setUint32(16, crc, true); cen.setUint32(20, data.length, true); cen.setUint32(24, data.length, true);
    cen.setUint16(28, nameB.length, true); cen.setUint32(42, offset, true);
    central.push(new Uint8Array(cen.buffer), nameB);
    offset += 30 + nameB.length + data.length;
  }
  const centralSize = central.reduce((n, c) => n + c.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, Object.keys(files).length, true); end.setUint16(10, Object.keys(files).length, true);
  end.setUint32(12, centralSize, true); end.setUint32(16, offset, true);
  const all = [...chunks, ...central, new Uint8Array(end.buffer)];
  const out = new Uint8Array(all.reduce((n, c) => n + c.length, 0));
  let pos = 0; for (const c of all) { out.set(c, pos); pos += c.length; }
  return out;
}

const api = { ICONS, BACKGROUNDS, DEFAULTS, normalizeStyle, renderIcon, renderCustom,
  validateRecipe, listIcons, categories, searchIcons, suggestFor, renderSprite, spriteUse,
  renderCss, renderReact, renderSet, recipeBounds, auditSet, contrastRatio, crc32, zipStore, dataUri };
if (typeof module !== "undefined" && module.exports) module.exports = api;
if (typeof window !== "undefined") window.IK5 = api;
