#!/usr/bin/env node
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const ROOT = path.resolve(__dirname, "..");
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
if (!(pkg.scripts.build || "").includes("scripts/restore-template-home.js")) throw new Error("Production build does not restore the clean homepage templates.");
const pages = [
  ["index.html", "en", "https://quicktoolls.com/"],
  ["ar/index.html", "ar", "https://quicktoolls.com/ar/"],
  ["es/index.html", "es", "https://quicktoolls.com/es/"]
];
for (const [route, lang, canonical] of pages) {
  const html = fs.readFileSync(path.join(ROOT, route), "utf8");
  const source = fs.readFileSync(path.join(ROOT, "templates", "home-" + lang + ".html"), "utf8");
  if (html !== source) throw new Error(route + " does not match its maintained source template");
  const langMatch = html.match(/<html\b[^>]*\blang=["']([^"']+)["']/i);
  if (!langMatch || langMatch[1] !== lang) throw new Error("Incorrect language: " + route);
  if (!html.includes('<link rel="canonical" href="' + canonical + '">')) throw new Error("Incorrect canonical: " + route);
  if ((html.match(/class="tool-tile"/g) || []).length !== 83) throw new Error("Homepage tool count mismatch: " + route);
  if ((html.match(/class="cat-tab/g) || []).length !== 9) throw new Error("Homepage category count mismatch: " + route);
  if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(html)) throw new Error("External font dependency remains: " + route);
}
console.log("Homepage templates: 3 locales, 83 tools each, 9 categories each — PASS.");
