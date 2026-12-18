#!/usr/bin/env node
/* Local validation mirroring .github/workflows/deploy.yml.
 * Run with: node scripts/validate.mjs
 */

import { readFileSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createContext, runInContext } from "node:vm";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
let failed = false;

function fail(msg) {
  console.error("FAIL:", msg);
  failed = true;
}

// 1. Required non-empty files
for (const f of ["index.html", "assets/style.css", "assets/app.js", "data/tools.js", "LICENSE"]) {
  try {
    if (statSync(join(ROOT, f)).size === 0) fail(`${f} is empty`);
  } catch {
    fail(`${f} is missing`);
  }
}

// 2. JS syntax checks
for (const f of ["assets/app.js", "assets/i18n.js", "data/tools.js", "data/tools.fa.js", "scripts/build-static.mjs", "scripts/validate.mjs"]) {
  try {
    execFileSync(process.execPath, ["--check", join(ROOT, f)], { stdio: "pipe" });
  } catch (err) {
    fail(`syntax error in ${f}: ${err.stderr?.toString() || err.message}`);
  }
}

// 3. Load and validate data/tools.js schema
const sandbox = { window: {} };
createContext(sandbox);
const dataSrc = readFileSync(join(ROOT, "data/tools.js"), "utf8");
runInContext(dataSrc, sandbox);
const tools = sandbox.window.TOOLS;
const sources = sandbox.window.SOURCES || {};

const required = ["id", "url", "name", "tier", "tagline", "free", "howPaid", "catch", "surfaces", "licence", "evidence", "verified"];
const ids = new Set();
const counts = { forever: 0, limited: 0, reference: 0 };

for (const t of tools) {
  for (const k of required) {
    if (t[k] === undefined || t[k] === "") fail(`${t.id || "?"} is missing ${k}`);
  }
  if (ids.has(t.id)) fail(`duplicate id: ${t.id}`);
  ids.add(t.id);
  if (!["forever", "limited", "reference"].includes(t.tier)) fail(`${t.id} has bad tier: ${t.tier}`);
  else counts[t.tier] += 1;
  if (!Array.isArray(t.catch) || !t.catch.length) fail(`${t.id} has no catch`);
  for (const s of t.sources || []) {
    if (!sources[s]) fail(`${t.id} references unknown source key: ${s}`);
  }
}

const dataFaSrc = readFileSync(join(ROOT, "data/tools.fa.js"), "utf8");
runInContext(dataFaSrc, sandbox);
const toolsFa = sandbox.window.TOOLS_FA || {};
for (const t of tools) {
  if (!toolsFa[t.id]) fail(`data/tools.fa.js is missing Persian translation for: ${t.id}`);
}

if (dataSrc.includes("\u2014")) {
  fail("data/tools.js contains an em dash (see DESIGN.md copy rules)");
}

// 4. Share card counts match data/tools.js
const card = readFileSync(join(ROOT, "assets/og-card.html"), "utf8");
const nums = [...card.matchAll(/<b>(\d+)<\/b>/g)].map((m) => Number(m[1]));
const want = [counts.forever, counts.limited, counts.reference];
if (JSON.stringify(nums) !== JSON.stringify(want)) {
  fail(`assets/og-card.html counts (${nums.join("/")}) do not match data (${want.join("/")})`);
}
const totalMatch = card.match(/(\d+) tools/);
if (!totalMatch || Number(totalMatch[1]) !== tools.length) {
  fail(`assets/og-card.html total does not match data (${tools.length})`);
}

// 5. Generated SEO surface is current
try {
  execFileSync(process.execPath, [join(ROOT, "scripts/build-static.mjs"), "--check"], { stdio: "inherit" });
} catch {
  fail("generated files are stale (run: node scripts/build-static.mjs)");
}

if (failed) process.exit(1);
console.log(`ok: ${tools.length} entries (${counts.forever} forever, ${counts.limited} limited, ${counts.reference} reference)`);
