// A custom glyph in the same system: recipe + shared style.
const ik = require("../src/ik5.js");
const recipe = [["poly", "4,20 12,4 20,20"], ["dot", 12, 15, 1.4]];
console.log(ik.validateRecipe(recipe));
console.log(ik.renderCustom("peak", recipe,
  { size: 48, background: "squircle", color: "#ffffff", backgroundColor: "#2563eb" }));
console.log("suggest:", ik.suggestFor("Notifications"), ik.suggestFor("Checkout"));
console.log("audit:", ik.auditSet("all").score + "/100");
