"use strict";
const test = require("node:test");
const assert = require("node:assert");
const ik = require("../src/ik5.js");

test("set has 65 icons across categories", () => {
  assert.equal(ik.listIcons().length, 65);
  assert.ok(ik.categories().includes("ai"));
  assert.ok(ik.listIcons("ui").includes("home"));
});
test("every icon renders valid standalone SVG", () => {
  for (const name of ik.listIcons()) {
    const svg = ik.renderIcon(name);
    assert.match(svg, /^<svg xmlns=/);
    assert.match(svg, /viewBox="0 0 24 24"/);
    assert.ok(!/undefined|NaN/.test(svg), name);
  }
});
test("style options apply and clamp", () => {
  const svg = ik.renderIcon("heart", { size: 9999, strokeWidth: 99, color: "#ff0000" });
  assert.match(svg, /width="512"/);
  assert.match(svg, /stroke-width="4"/);
  assert.match(svg, /stroke="#ff0000"/);
});
test("unsafe colours and bad backgrounds are rejected", () => {
  assert.throws(() => ik.renderIcon("home", { color: 'red" onload="x' }));
  assert.throws(() => ik.renderIcon("home", { background: "blob" }));
  assert.throws(() => ik.renderIcon("nope"));
});
test("background tile shrinks glyph and draws tile", () => {
  const svg = ik.renderIcon("home", { background: "squircle", backgroundColor: "#111827", color: "#ffffff" });
  assert.match(svg, /rx="7.5"/);
  assert.match(svg, /scale\(0.7\)/);
});
test("filled mode adds translucent fill, dots stay solid", () => {
  assert.match(ik.renderIcon("star", { filled: true }), /fill-opacity="0.14"/);
  assert.match(ik.renderIcon("calendar"), /stroke="none"/);
});
test("search ranks exact, keyword and fuzzy matches", () => {
  assert.equal(ik.searchIcons("search")[0], "search");
  assert.ok(ik.searchIcons("delete").includes("trash"));
  assert.ok(ik.searchIcons("srch").includes("search"));
  assert.deepEqual(ik.searchIcons("zzzzzz"), []);
});
test("suggest maps labels to icons", () => {
  assert.equal(ik.suggestFor("Notifications"), "bell");
  assert.equal(ik.suggestFor("Delete account"), "trash");
  assert.equal(ik.suggestFor("Dark mode"), "moon");
  assert.equal(ik.suggestFor(""), null);
});
test("sprite contains symbols and use snippet works", () => {
  const s = ik.renderSprite(["home", "search"]);
  assert.match(s, /id="ik-home"/); assert.match(s, /id="ik-search"/);
  assert.match(ik.spriteUse("home", 32), /href="#ik-home"/);
});
test("css export uses data URIs", () => {
  const css = ik.renderCss(["home"]);
  assert.match(css, /\.ik-home\{/);
  assert.match(css, /data:image\/svg\+xml,/);
});
test("react export produces components with camelCase attrs", () => {
  const jsx = ik.renderReact(["arrow-right"]);
  assert.match(jsx, /export function ArrowRightIcon/);
  assert.match(jsx, /strokeWidth=/);
  assert.ok(!/stroke-width/.test(jsx));
});
test("renderSet formats", () => {
  assert.deepEqual(Object.keys(ik.renderSet(["home"], {}, "svg")), ["home.svg"]);
  assert.ok(ik.renderSet("all", {}, "json")["icons.json"].includes('"home"'));
  assert.throws(() => ik.renderSet(["home"], {}, "png"));
});
test("custom recipes validate and render", () => {
  assert.equal(ik.validateRecipe([["circle", 12, 12, 8]]).ok, true);
  assert.equal(ik.validateRecipe([["blob", 1]]).ok, false);
  assert.equal(ik.validateRecipe([["path", 'M1 1" onload="x']]).ok, false);
  assert.match(ik.renderCustom("my-mark", [["poly", "4,20 12,4 20,20"]]), /aria-label="my-mark"/);
  assert.throws(() => ik.renderCustom("Bad Name", [["circle", 1, 1, 1]]));
});
test("bounds are sane", () => {
  const b = ik.recipeBounds(ik.ICONS.search.p);
  assert.ok(b.width > 12 && b.maxX <= 24.5);
});
test("audit scores the default set and flags low contrast tiles", () => {
  const good = ik.auditSet("all");
  assert.equal(good.icons, 65);
  assert.ok(good.score >= 70, "score " + good.score);
  const bad = ik.auditSet(["home"], { background: "rounded", backgroundColor: "#ffffff", color: "#fefefe" });
  assert.ok(bad.findings.some(f => f.level === "error"));
  const warn = ik.auditSet(["home"], { background: "circle" });
  assert.ok(warn.findings.some(f => /currentColor/.test(f.message)));
});
test("contrast ratio follows WCAG", () => {
  assert.ok(Math.abs(ik.contrastRatio("#000000", "#ffffff") - 21) < 0.1);
  assert.equal(ik.contrastRatio("red", "#fff"), null);
});
test("zip writer produces a readable stored archive", () => {
  const zip = ik.zipStore({ "a.txt": "hello", "b/home.svg": ik.renderIcon("home") });
  assert.equal(zip[0], 0x50); assert.equal(zip[1], 0x4b); // PK
  const text = Buffer.from(zip).toString("latin1");
  assert.ok(text.includes("a.txt") && text.includes("hello") && text.includes("b/home.svg"));
  assert.equal(ik.crc32(new TextEncoder().encode("123456789")), 0xcbf43926);
});
test("title is escaped", () => {
  assert.match(ik.renderIcon("home", { title: "<b>x</b>" }), /&lt;b&gt;/);
});
