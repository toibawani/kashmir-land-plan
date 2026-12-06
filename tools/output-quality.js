#!/usr/bin/env node
/**
 * Output quality check: enumerate input combinations (district x altitude
 * zone x water x constraint) and report how often the resulting option list
 * is identical to another combination's, plus how often it is empty or a
 * single generic answer.
 *
 * This is a reporting tool, not a pass/fail test. It prints a summary so the
 * maintainer can see whether the tool really differs by case, or whether
 * several different inputs collapse to the same three options.
 *
 * Run: node tools/output-quality.js
 */
"use strict";

var fs = require("fs");
var path = require("path");
var vm = require("vm");

var root = path.resolve(__dirname, "..");
var sandbox = { window: {} };
sandbox.window.localStorage = {
  getItem: function () { return null; },
  setItem: function () {},
  removeItem: function () {},
};

[
  "regions.js",
  "reviews.js",
  "catalogue.js",
  "sources.js",
  "activities.js",
  "schemes.js",
  "questions.js",
  "land.js",
].forEach(function (name) {
  new vm.Script(fs.readFileSync(path.join(root, "js", name), "utf8"), {
    filename: "js/" + name,
  }).runInNewContext(sandbox);
});

var R = sandbox.window.MLMP_REGIONS;
var CATALOGUE = sandbox.window.MLMP_CATALOGUE;
var ACT = sandbox.window.MLMP_ACTIVITIES;
var DISTRICTS = R.names.slice();
var ALTITUDES = Object.keys(R.ALTITUDE_ZONES);
var WATERS = ["reliable", "seasonal", "limited", "unknown"];
var CONSTRAINTS = ["water", "cost", "labour", "advice", "market", "unsure"];

// Reproduce the scoring from app.js in miniature. We only need the resulting
// option id list, not the reasons, so the ranking function is enough.
function computeOptionIds(district, altitudeId, water, constraint) {
  var zone = R.catalogueZoneFor(altitudeId);
  var zoneId = zone ? zone.id : null;
  if (!zoneId) return [];
  var scores = {};
  ACT.ids.forEach(function (id) { scores[id] = 0; });
  function bump(id, pts) {
    if (scores[id] === -999) return;
    scores[id] += pts;
  }
  ACT.ids.forEach(function (id) {
    var a = ACT.ALL[id];
    if (a.zones.indexOf(zoneId) === -1) scores[id] = -999;
    if (a.districtsOnly && a.districtsOnly.indexOf(district) === -1) scores[id] = -999;
  });
  // Zone fit
  if (zoneId === "valley_temperate") {
    bump("orchard_temp", 4); bump("intercrop_or_improve", 2); bump("fodder_or_pasture", 1); bump("protected_cultivation", 1);
  } else if (zoneId === "jammu_plains") {
    bump("orchard_subtrop", 4); bump("kitchen_garden", 1); bump("fodder_or_pasture", 1); bump("intercrop_or_improve", 1);
  } else if (zoneId === "jammu_hills") {
    bump("fodder_or_pasture", 2); bump("intercrop_or_improve", 2); bump("orchard_temp", 2); bump("orchard_subtrop", 1);
  }
  var districtInfo = R.district(district);
  if (districtInfo && districtInfo.saffron) bump("saffron_karewa", 4);
  // Water
  if (water === "limited" || water === "unknown") {
    bump("protected_cultivation", 3); bump("kitchen_garden", 2); bump("fodder_or_pasture", 2); bump("beekeeping", 2);
  } else if (water === "seasonal") {
    bump("kitchen_garden", 2); bump("fodder_or_pasture", 2); bump("orchard_temp", 1); bump("saffron_karewa", 1);
  } else if (water === "reliable") {
    bump("orchard_temp", 3); bump("orchard_subtrop", 2); bump("intercrop_or_improve", 2); bump("kitchen_garden", 2);
  }
  // Terrain (flat assumed for scoring comparison)
  bump("kitchen_garden", 2); bump("protected_cultivation", 1); bump("intercrop_or_improve", 1); bump("orchard_subtrop", 1);
  // Constraint
  if (constraint === "water") { bump("protected_cultivation", 2); bump("beekeeping", 2); bump("kitchen_garden", 1); }
  else if (constraint === "cost") { bump("kitchen_garden", 2); bump("fodder_or_pasture", 2); bump("beekeeping", 1); bump("intercrop_or_improve", 1); bump("protected_cultivation", -2); }
  else if (constraint === "labour") { bump("fodder_or_pasture", 2); bump("orchard_temp", 1); bump("beekeeping", 1); bump("protected_cultivation", -1); }
  else if (constraint === "advice") { bump("kitchen_garden", 1); bump("intercrop_or_improve", 1); }
  else if (constraint === "market") { bump("kitchen_garden", 2); bump("fodder_or_pasture", 1); bump("beekeeping", -1); }
  // Rank
  var ranked = ACT.ids
    .filter(function (id) { return scores[id] > -900; })
    .map(function (id, i) { return { id: id, score: scores[id], order: i }; })
    .sort(function (a, b) { return b.score - a.score || a.order - b.order; })
    .slice(0, 3)
    .map(function (row) { return row.id; });
  return ranked;
}

var combinations = 0;
var empty = 0;
var single = 0;
var signatures = Object.create(null);
var distinct = 0;

DISTRICTS.forEach(function (district) {
  ALTITUDES.forEach(function (altitudeId) {
    WATERS.forEach(function (water) {
      CONSTRAINTS.forEach(function (constraint) {
        combinations++;
        var ids = computeOptionIds(district, altitudeId, water, constraint);
        if (ids.length === 0) { empty++; return; }
        if (ids.length === 1) single++;
        var sig = ids.join(",");
        if (!signatures[sig]) { signatures[sig] = []; distinct++; }
        signatures[sig].push(district + "/" + altitudeId + "/" + water + "/" + constraint);
      });
    });
  });
});

console.log("Combinations tested: " + combinations);
console.log("Empty results: " + empty);
console.log("Single-option results: " + single);
console.log("Distinct option sets: " + distinct);
console.log("Duplicate option sets: " + (combinations - empty - distinct));

// Show the most common option sets
var sorted = Object.keys(signatures).sort(function (a, b) {
  return signatures[b].length - signatures[a].length;
});
console.log("\nTop 10 most common option sets:");
sorted.slice(0, 10).forEach(function (sig, i) {
  console.log("  " + (i + 1) + ". [" + sig + "] x" + signatures[sig].length);
});

// Flag sets that appear for more than 5 combinations
var overused = sorted.filter(function (sig) { return signatures[sig].length > 5; });
if (overused.length) {
  console.log("\nWARNING: " + overused.length + " option sets appear for more than 5 different inputs.");
  overused.forEach(function (sig) {
    console.log("  [" + sig + "] x" + signatures[sig].length + " — e.g. " + signatures[sig][0]);
  });
} else {
  console.log("\nNo option set appears for more than 5 different inputs. Good variety.");
}
console.log("\nDone.");