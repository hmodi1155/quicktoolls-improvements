#!/usr/bin/env node
"use strict";
const fs = require("fs");
const path = require("path");
const assert = require("assert");
const ROOT = path.resolve(__dirname, "..");
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "site.json"), "utf8"));
const base = cfg.baseUrl.replace(/\/$/, "");
const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
const unescape = value => String(value).replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const text = value => unescape(value.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
function fileFor(url) {
  assert(url.startsWith(base + "/"), "URL outside canonical origin: " + url);
  const route = url.slice(base.length + 1).split(/[?#]/)[0];
  return path.join(ROOT, route.endsWith("/") || !route ? route + "index.html" : route);
}
assert.equal(new Set(urls).size, urls.length, "duplicate sitemap URL");
const pages = new Map(urls.map(url => [url, fs.readFileSync(fileFor(url), "utf8")]));
let faqBlocks = 0;
let alternateLinks = 0;
const seen = new Map();
for (const [url, html] of pages) {
  assert(!/<meta name="robots" content="[^"]*noindex/.test(html), "noindex URL in sitemap: " + url);
  assert(!/http-equiv="refresh"/i.test(html), "redirect URL in sitemap: " + url);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, "one H1 required: " + url);
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  assert.equal(unescape(canonical || ""), url, "canonical mismatch: " + url);
  const title = (html.match(/<title>(.*?)<\/title>/s) || [])[1];
  const description = (html.match(/<meta name="description" content="([^"]+)"/) || [])[1];
  assert(title && text(title), "missing title: " + url);
  assert(description && text(description), "missing description: " + url);
  const lang = (html.match(/<html[^>]*lang="([^"]+)"/) || [])[1];
  if (/\/tools\//.test(url)) {
    const key = lang + ":" + text(title).toLowerCase();
    assert(!seen.has(key), "duplicate tool title: " + url + " and " + seen.get(key));
    seen.set(key, url);
    assert(!html.includes("The page is designed to make the task clear"), "forced word-count filler: " + url);
  }
  const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
  for (const match of alternates) {
    const target = unescape(match[2]);
    assert(pages.has(target), "alternate must be an indexable canonical page: " + url + " -> " + target);
    const other = pages.get(target);
    const back = [...other.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].some(m => unescape(m[2]) === url);
    assert(back, "non-reciprocal hreflang: " + url + " -> " + target);
    alternateLinks++;
  }
  for (const match of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    const data = JSON.parse(match[1]);
    if (data["@type"] !== "FAQPage") continue;
    const faqHtml = (html.match(/<div class="faq">(.*?)<\/div>/s) || [])[1];
    if (!faqHtml) continue; // Existing guides may use another semantic FAQ wrapper.
    const pairs = [...faqHtml.matchAll(/<details><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/gs)].map(m => [text(m[1]), text(m[2])]);
    assert.deepEqual(data.mainEntity.map(q => [q.name, q.acceptedAnswer.text]), pairs, "FAQ schema does not match visible content: " + url);
    faqBlocks++;
  }
}
assert(fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8").includes("Sitemap: " + base + "/sitemap.xml"), "robots sitemap origin mismatch");
const publishedFile = path.join(ROOT, "seo", "published-article-routes.json");
if (fs.existsSync(publishedFile)) {
  const data = JSON.parse(fs.readFileSync(publishedFile, "utf8"));
  const routes = Array.isArray(data) ? data : (data.routes || []);
  for (const route of routes) assert(fs.existsSync(fileFor(base + "/" + route.replace(/^\//, ""))), "published article route lost: " + route);
}
console.log("PASS SEO: " + pages.size + " sitemap pages, " + alternateLinks + " reciprocal alternates, " + faqBlocks + " visible FAQ blocks.");
