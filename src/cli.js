#!/usr/bin/env node
"use strict";
const fs = require("fs"), path = require("path"), http = require("http");
const ik = require("./ik5.js");

function flags(args) {
  const out = { _: [] };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a.startsWith("--")) { const k = a.slice(2); out[k] = args[i + 1] && !args[i + 1].startsWith("--") ? args[++i] : true; }
    else out._.push(a);
  }
  return out;
}
function styleFrom(f) {
  const s = {};
  if (f.size) s.size = +f.size;
  if (f.stroke) s.strokeWidth = +f.stroke;
  if (f.color) s.color = f.color;
  if (f.bg) s.background = f.bg;
  if (f["bg-color"]) s.backgroundColor = f["bg-color"];
  if (f.filled) s.filled = true;
  if (f.cap) s.linecap = f.cap;
  return s;
}
const HELP = `ik5 — consistent icon sets from parametric recipes

Usage:
  ik5 list [--category ui]
  ik5 search <query>
  ik5 suggest <label...>            best icon for a UI label
  ik5 show <name> [--size 32] [--stroke 2] [--color #2563eb]
                  [--bg rounded|squircle|circle] [--bg-color #111827] [--filled]
  ik5 export [--out dir] [--format svg|sprite|css|react|json] [--icons a,b,c] [style flags]
  ik5 zip [--out icons.zip] [--icons a,b,c] [style flags]
  ik5 audit [--icons a,b,c] [style flags]
  ik5 serve [--port 4175]           web studio
`;

function main(argv) {
  const f = flags(argv);
  const cmd = f._[0];
  const names = f.icons ? String(f.icons).split(",").map(x => x.trim()).filter(Boolean) : "all";
  try {
    switch (cmd) {
      case "list": {
        const list = ik.listIcons(f.category);
        for (const n of list) console.log(`${n.padEnd(16)} ${ik.ICONS[n].cat}`);
        console.log(`\n${list.length} icons · categories: ${ik.categories().join(", ")}`);
        break;
      }
      case "search": console.log(ik.searchIcons(f._.slice(1).join(" ")).join("\n") || "no matches"); break;
      case "suggest": {
        const hit = ik.suggestFor(f._.slice(1).join(" "));
        console.log(hit || "no suggestion"); if (!hit) process.exitCode = 1;
        break;
      }
      case "show": console.log(ik.renderIcon(f._[1], styleFrom(f))); break;
      case "export": {
        const out = f.out || "ik5-export";
        const files = ik.renderSet(names, styleFrom(f), f.format || "svg");
        fs.mkdirSync(out, { recursive: true });
        for (const [name, content] of Object.entries(files)) fs.writeFileSync(path.join(out, name), content);
        console.log(`wrote ${Object.keys(files).length} file(s) to ${out}/`);
        break;
      }
      case "zip": {
        const out = f.out || "ik5-icons.zip";
        const files = ik.renderSet(names, styleFrom(f), "svg");
        files["sprite.svg"] = ik.renderSprite(names, styleFrom(f));
        fs.writeFileSync(out, ik.zipStore(files));
        console.log(`wrote ${out} (${Object.keys(files).length} files)`);
        break;
      }
      case "audit": {
        const r = ik.auditSet(names, styleFrom(f));
        console.log(`score ${r.score}/100 across ${r.icons} icons`);
        for (const x of r.findings) console.log(`  [${x.level}] ${x.icon}: ${x.message}`);
        if (r.findings.some(x => x.level === "error")) process.exitCode = 1;
        break;
      }
      case "serve": serve(+(f.port || 4175)); break;
      default: console.log(HELP); if (cmd) process.exitCode = 1;
    }
  } catch (e) { console.error("error: " + e.message); process.exitCode = 1; }
}

function serve(port) {
  const root = path.join(__dirname, "..");
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" };
  http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split("?")[0]);
    if (url.startsWith("/api/icon/")) {
      try { res.writeHead(200, { "Content-Type": "image/svg+xml" });
        return res.end(ik.renderIcon(url.slice(10))); }
      catch (e) { res.writeHead(404); return res.end(e.message); }
    }
    const file = url === "/" ? path.join(root, "web/index.html") : path.join(root, url);
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404); return res.end("not found");
    }
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
    res.end(fs.readFileSync(file));
  }).listen(port, () => console.log(`IK-5 studio at http://localhost:${port}`));
}

if (require.main === module) main(process.argv.slice(2));
module.exports = { main };
