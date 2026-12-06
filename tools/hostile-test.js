#!/usr/bin/env node
/** Test that the html tagged template auto-escapes hostile markup. */

/* Run with: node tools/hostile-test.js */

"use strict";

var vm = require("vm");
var fs = require("fs");
var path = require("path");

var root = path.resolve(__dirname, "..");
var htmlScript = fs.readFileSync(path.join(root, "js", "html.js"), "utf8");

// Compile the html module in a sandbox, capturing the html function
var sandbox = { window: {}, document: {}, module: { exports: {} }, exports: {} };
var script = new vm.Script(htmlScript, { filename: "js/html.js" });
script.runInNewContext(sandbox);

var html = sandbox.html || sandbox.module.exports || sandbox.exports.html || sandbox.MLMP_HTML;
if (!html) {
  console.error("Could not find html export in html.js");
  process.exit(1);
}

var testsPassed = 0;
var testsFailed = 0;

function test(description, markup, expectedEscaped) {
  try {
    var result = html(markup);
    var escaped = String(result).indexOf("<") > -1 || String(result).indexOf(">") > -1;
    var ok = expectedEscaped ? escaped : !escaped;
    if (ok) {
      console.log("  PASS: " + description);
      testsPassed++;
    } else {
      console.log("  FAIL: " + description + " - got: " + JSON.stringify(result));
      testsFailed++;
    }
  } catch (e) {
    console.log("  ERROR: " + description + " - " + e.message);
    testsFailed++;
  }
}

console.log("Hostile string tests for html tagged template\n");

// Test cases: HTML that should be escaped
test("script tag is escaped", "<script>alert('xss')</script>", true);
test("div tag is escaped", "<div>hello</div>", true);
test("nasty angle brackets", "<<< >>>>>", true);
test("normal text is preserved", "hello world", false);
test("numbers are preserved", "42", false);
test("apostrophe in text", "don't", false);
test("url in text", "visit http://example.com", false);

// Test cases: Safe text that should NOT be escaped (the template should
// preserve plain text, only escape actual HTML tags)
test("plain word with angle-bracket lookalike", "5 > 3", false);
test("smiley with colon", ":)", false);
test("email address", "user@domain.com", false);
test("line break preserved", "hello\nworld", false);

console.log("\nResults: " + testsPassed + " passed, " + testsFailed + " failed");
process.exit(testsFailed > 0 ? 1 : 0);