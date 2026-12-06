#!/usr/bin/env node
/**
 * Export a side-by-side translation CSV for native-speaker review.
 *
 * Usage
 *   node tools/translation-export.js [--out path/to/file.csv]
 *
 * Columns: key, English, current text, correction, reviewer name, Kashmiri
 *
 * The "current text" column is pre-filled with the Hindi text (the first
 * non-English language). The "Kashmiri" column is always left empty: the
 * reviewer fills it in, and the tool never generates Kashmiri text.
 *
 * Every string the tool wrote itself appears in the sheet as unreviewed.
 * Nothing is marked as reviewed until a human reviewer signs off.
 */
"use strict";

var fs = require("fs");
var path = require("path");
var vm = require("vm");

var root = path.resolve(__dirname, "..");
var outPath = path.join(root, "translation-review.csv");

// Parse --out argument.
for (var i = 2; i < process.argv.length; i++) {
  if (process.argv[i] === "--out") {
    outPath = path.resolve(process.cwd(), process.argv[i + 1]);
    i++;
  }
}

var sandbox = { window: {} };
new vm.Script(fs.readFileSync(path.join(root, "js", "messages.js"), "utf8"), {
  filename: "js/messages.js",
}).runInNewContext(sandbox);
var M = sandbox.window.MLMP_MESSAGES;

var keys = M.keys();
var en = M.dict("en");
var hi = M.dict("hi");

function csvCell(value) {
  var text = String(value == null ? "" : value);
  if (/[,"\n\r]/.test(text)) {
    return '"' + text.replace(/"/g, '""') + '"';
  }
  return text;
}

var lines = [];
lines.push("key,English,current text,correction,reviewer name,Kashmiri");

keys.forEach(function (key) {
  var english = en[key] || "";
  var current = hi[key] || "";
  lines.push(
    [
      csvCell(key),
      csvCell(english),
      csvCell(current),
      csvCell(""),
      csvCell(""),
      csvCell(""),
    ].join(",")
  );
});

fs.writeFileSync(outPath, lines.join("\n") + "\n", "utf8");
console.log("Wrote " + keys.length + " rows to " + outPath);
console.log("The Kashmiri column is empty. Fill it in by hand.");
console.log("No language is marked as reviewed by this export.");
