#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const ROOT = path.resolve(__dirname, "..");
const pages = [
  { source: "templates/home-en.html", target: "index.html", lang: "en", canonical: "https://quicktoolls.com/" },
  { source: "templates/home-ar.html", target: "ar/index.html", lang: "ar", canonical: "https://quicktoolls.com/ar/" },
  { source: "templates/home-es.html", target: "es/index.html", lang: "es", canonical: "https://quicktoolls.com/es/" }
];
for (const page of pages) {
  const source = path.join(ROOT, page.source);
  const target = path.join(ROOT, page.target);
  if (!fs.existsSync(source)) throw new Error("Missing homepage source template: " + page.source);
  const html = fs.readFileSync(source, "utf8");
  const langMatch = html.match(/<html\b[^>]*\blang=["']([^"']+)["']/i);
  if (!langMatch || langMatch[1] !== page.lang) throw new Error("Wrong language in homepage template: " + page.source);
  if (!html.includes('<link rel="canonical" href="' + page.canonical + '">')) throw new Error("Wrong canonical URL in homepage template: " + page.source);
  if (!html.includes('Content-Security-Policy')) throw new Error(page.source + " is missing the local-resource Content Security Policy");
  if (/<script(?![^>]*\\bsrc=)(?![^>]*application\\/ld\\+json)[^>]*>/i.test(html)) throw new Error(page.source + " contains an inline executable script");
  if (/<(?:a|link)\\b[^>]*\\b(?:href|src)=["']\\/(?!\\/)/i.test(html)) throw new Error(page.source + " contains a root-relative asset or link that can break on project subpaths");
  const tools = (html.match(/class="tool-tile"/g) || []).length;
  if (tools !== 83) throw new Error(page.source + " must contain 83 static tool cards; found " + tools);
  const tabs = (html.match(/class="cat-tab/g) || []).length;
  if (tabs !== 9) throw new Error(page.source + " must contain all 9 category filters; found " + tabs);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
  console.log("Restored " + page.target + " (" + tools + " tools, " + tabs + " filters).");
}
