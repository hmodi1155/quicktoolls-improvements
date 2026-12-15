"use strict";

const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "site.json"), "utf8"));
const base = String(cfg.baseUrl || "").replace(/\/+$/, "");
const RETIRED = ["bn", "de", "fr", "hi", "id", "ja", "ko", "pt", "ru", "tr", "ur", "zh"];
const LEGACY = ["en", ...RETIRED];

function htmlFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...htmlFiles(full));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) out.push(full);
  }
  return out;
}

function noindexPage(html) {
  html = html.replace(/<link\b(?=[^>]*\brel=["']alternate["'])(?=[^>]*\bhreflang=["'][^"']+["'])[^>]*>\s*/gi, "");
  html = html.replace(/<link\b[^>]*\brel=["']canonical["'][^>]*>\s*/i, "");
  if (/<meta\s+name=["']robots["'][^>]*>/i.test(html)) {
    return html.replace(/<meta\s+name=["']robots["'][^>]*>/i, '<meta name="robots" content="noindex,follow">');
  }
  return html.replace("</head>", '<meta name="robots" content="noindex,follow">\n</head>');
}

function redirectPage(targetUrl) {
  return "<!doctype html>\n" +
    '<html lang="en"><head><meta charset="utf-8">' +
    '<meta name="robots" content="noindex,follow">' +
    '<link rel="canonical" href="' + targetUrl + '">' +
    '<meta http-equiv="refresh" content="0;url=' + targetUrl + '">' +
    "<title>Page moved | Quicktoolls</title></head>" +
    '<body><p>This page has moved. <a href="' + targetUrl + '">Continue to Quicktoolls</a>.</p>' +
    "<script>location.replace(" + JSON.stringify(targetUrl) + ");</script></body></html>\n";
}

let redirected = 0;
let noindexed = 0;
const redirectRows = [];
for (const locale of LEGACY) {
  const localeRoot = path.join(ROOT, locale);
  for (const file of htmlFiles(localeRoot)) {
    const rel = path.relative(localeRoot, file).split(path.sep).join("/");
    const englishTarget = path.join(ROOT, rel);
    const targetHtml = fs.existsSync(englishTarget) ? fs.readFileSync(englishTarget, "utf8") : "";
    const hasEnglishTarget = /<html\b/i.test(targetHtml) && !/<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(targetHtml);
    const original = fs.readFileSync(file, "utf8");
    let output = original;

    if (hasEnglishTarget && base) {
      const route = rel.replace(/index\.html$/, "");
      const sourceUrl = base.replace(/^https?:\/\//, "") + "/" + locale + "/" + route;
      const targetUrl = base + "/" + route;
      output = redirectPage(targetUrl);
      redirectRows.push([sourceUrl, targetUrl, "301", "true", "false", "false", "false"]);
      redirected++;
    } else {
      output = noindexPage(original);
      noindexed++;
    }

    if (output !== original) fs.writeFileSync(file, output, "utf8");
  }
}

const sitemapPath = path.join(ROOT, "sitemap.xml");
if (fs.existsSync(sitemapPath)) {
  const retiredPath = new RegExp("^/(" + LEGACY.join("|") + ")/");
  const sitemap = fs.readFileSync(sitemapPath, "utf8");
  const blocks = sitemap.match(/<url>[\s\S]*?<\/url>/g) || [];
  const kept = blocks.filter(block => {
    const match = block.match(/<loc>([\s\S]*?)<\/loc>/);
    if (!match) return false;
    try { return !retiredPath.test(new URL(match[1]).pathname); }
    catch (_) { return false; }
  });

  // Remove stale hreflang links from every canonical page in the final sitemap.
  // Some legacy hub pages were authored before the locale policy changed.
  const retiredHreflang = /<link\b(?=[^>]*\brel=["']alternate["'])(?=[^>]*\bhreflang=["'](?:bn|de|fr|hi|id|ja|ko|pt|ru|tr|ur|zh)["'])[^>]*>\s*/gi;
  for (const block of kept) {
    const match = block.match(/<loc>([\s\S]*?)<\/loc>/);
    if (!match) continue;
    try {
      const pathname = new URL(match[1]).pathname;
      const relative = pathname.replace(/^\/+/, "");
      const file = path.resolve(ROOT, relative, relative.endsWith("/") || !relative ? "index.html" : "");
      if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file)) continue;
      const original = fs.readFileSync(file, "utf8");
      const sanitized = original
        .replace(retiredHreflang, "")
        .replace(/<meta\s+property=["']og:locale:alternate["']\s+content=["'](?:fr_FR|de_DE|ja_JP|pt_PT|hi_IN|ru_RU|tr_TR|ko_KR|zh_CN|id_ID|bn_BD|ur_PK)["']\s*\/?>(?:\r?\n)?/gi, "");
      if (sanitized !== original) fs.writeFileSync(file, sanitized, "utf8");
    } catch (_) {
      // A malformed sitemap entry is excluded by the deployment validation step.
    }
  }

  const header = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  fs.writeFileSync(sitemapPath, header + kept.join("\n") + "\n</urlset>\n", "utf8");
}

const redirectDir = path.join(ROOT, "seo");
fs.mkdirSync(redirectDir, { recursive: true });
fs.writeFileSync(
  path.join(redirectDir, "cloudflare-bulk-redirects.csv"),
  redirectRows.map(row => row.join(",")).join("\n") + "\n",
  "utf8"
);

console.log("Legacy locale retirement: " + redirected + " client-redirect pages; " + noindexed + " unmatched pages retained as noindex.");
