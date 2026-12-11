#!/usr/bin/env node
"use strict";
/* Minimal MCP stdio server (JSON-RPC 2.0, newline-delimited). */
const ik = require("./ik5.js");
const TOOLS = [
  { name: "search_icons", description: "Search the IK-5 icon set by name, category or keyword. Returns matching icon names.",
    inputSchema: { type: "object", properties: { query: { type: "string" }, limit: { type: "number" } } } },
  { name: "suggest_icon", description: "Suggest the best icon name for a UI label such as 'Delete account' or 'Notifications'.",
    inputSchema: { type: "object", properties: { label: { type: "string" } }, required: ["label"] } },
  { name: "render_icon", description: "Render one icon as SVG. Style: size, strokeWidth, color, background (none|rounded|squircle|circle), backgroundColor, filled.",
    inputSchema: { type: "object", properties: { name: { type: "string" }, style: { type: "object" } }, required: ["name"] } },
  { name: "audit_set", description: "Audit icon-set consistency (edge clipping, centring, optical area, tile contrast). Returns a 0-100 score and findings.",
    inputSchema: { type: "object", properties: { names: { type: "array", items: { type: "string" } }, style: { type: "object" } } } },
];
function call(name, args = {}) {
  switch (name) {
    case "search_icons": return ik.searchIcons(args.query || "", args.limit || 12).join("\n");
    case "suggest_icon": return ik.suggestFor(args.label) || "no suggestion";
    case "render_icon": return ik.renderIcon(args.name, args.style || {});
    case "audit_set": return JSON.stringify(ik.auditSet(args.names || "all", args.style || {}), null, 2);
    default: throw new Error("unknown tool " + name);
  }
}
let buf = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", chunk => {
  buf += chunk;
  let i;
  while ((i = buf.indexOf("\n")) >= 0) {
    const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
    if (!line) continue;
    let msg; try { msg = JSON.parse(line); } catch { continue; }
    const reply = result => process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: msg.id, result }) + "\n");
    try {
      if (msg.method === "initialize") reply({ protocolVersion: "2024-11-05", capabilities: { tools: {} },
        serverInfo: { name: "ik-5", version: "1.0.0" } });
      else if (msg.method === "tools/list") reply({ tools: TOOLS });
      else if (msg.method === "tools/call") reply({ content: [{ type: "text", text: call(msg.params.name, msg.params.arguments) }] });
      else if (msg.id !== undefined) process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: msg.id,
        error: { code: -32601, message: "method not found" } }) + "\n");
    } catch (e) {
      process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: msg.id,
        result: { content: [{ type: "text", text: "error: " + e.message }], isError: true } }) + "\n");
    }
  }
});
