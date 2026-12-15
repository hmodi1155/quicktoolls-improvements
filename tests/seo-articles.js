#!/usr/bin/env node
"use strict";
const assert = require("assert/strict");
const fs = require("fs");
const path = require("path");
const articles = require("../scripts/build-articles.js");
const root = path.resolve(__dirname,"..");
const plan = articles.articlePlan();
const routes = articles.published.routes;
assert.equal(routes.length,249);
assert.equal(plan.filter(entry => entry.slug).length,246);
assert.equal(plan.filter(entry => !entry.slug).length,3);
assert.equal(plan.filter(entry => entry.locale === "hi").length,0);
assert(plan.filter(entry => entry.slug).every(entry => entry.tool),"Every captured published guide maps to a current tool");
const capture = path.resolve(root,"../quicktools-seo/audit/live-sitemap.xml");
if (fs.existsSync(capture)) {
  const saved = [...fs.readFileSync(capture,"utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).pathname).filter(route => route.includes("/articles/"));
  assert.deepEqual([...routes].sort(),saved.sort(),"Allowlist must exactly preserve saved live article routes, including hubs");
}
assert.throws(() => articles.buildArticle({ id: "never-published-tool" },"en"),/not published/);
assert.throws(() => articles.buildArticle({ id: "word-counter" },"hi"),/not published/);
assert.deepEqual(articles.articleLocales("word-counter"),["en","es","ar"]);
assert(!articles.alternateLinks("word-counter").includes('hreflang="hi"'));
// AVIF is in the captured sitemap; preserve it rather than relying on an assumption.
assert.deepEqual(articles.articleLocales("avif-to-jpg"),["en","es","ar"]);
let rendered = 0;
for (const entry of plan.filter(entry => entry.slug)) {
  const built = articles.buildArticle(entry.tool,entry.locale);
  assert.equal(built.canonical,articles.published.origin + entry.route);
  assert(built.html.includes('<html lang="' + entry.locale + '"'));
  assert(!built.html.includes('noindex'));
  assert(!built.html.includes("Before you begin, identify the exact result"));
  assert(!built.html.includes("For repeat work, keep a simple record"));
  const schema = JSON.parse(built.html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(schema[0].headline,built.title);
  assert.equal(schema[0].description,built.meta);
  assert.equal(schema[0].inLanguage,entry.locale);
  assert.equal(schema[0].mainEntityOfPage,built.canonical);
  assert(!schema[0].datePublished && !schema[0].dateModified,"Do not invent article dates from tool/build dates");
  if (schema[1]) {
    for (const question of schema[1].mainEntity) {
      const escape = value => value.replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
      assert(built.html.includes('<summary>' + escape(question.name) + '</summary>'));
      assert(built.html.includes('<p>' + escape(question.acceptedAnswer.text) + '</p>'));
    }
  }
  assert(!built.html.includes("/hi/articles/"),"Retired Hindi article routes must not be linked");
  for (const match of built.html.matchAll(/hreflang="[^"\s]+" href="https:\/\/quicktoolls.com([^"\s]*)"/g)) assert(routes.includes(match[1]),"All article alternates are published");
  rendered++;
}
const fixture = '<html lang="ar"><head><meta name="description" content="شرح عربي &amp; مثال"><link rel="canonical" href="https://quicktoolls.com/articles/fix-common-json-errors/"><link rel="alternate" hreflang="hi" href="https://quicktoolls.com/hi/articles/fix-common-json-errors/"><script type="application/ld+json">{"@type":"Article","headline":"English stale headline","description":"English","dateModified":"2026-12-06","datePublished":"2026-12-01"}</script></head><body><h1>شرح JSON</h1><time datetime="2026-12-03">تاريخ المراجعة</time><select id="locale-select"><option value="hi">Hindi</option></select><p>authored body stays intact</p></body></html>';
const entry = plan.find(entry => entry.route === "/ar/articles/fix-common-json-errors/");
const preserved = articles.normalizePreservedArticle(fixture,entry);
const preservedSchema = JSON.parse(preserved.match(/application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
assert.equal(preservedSchema.headline,"شرح JSON");
assert.equal(preservedSchema.description,"شرح عربي & مثال");
assert.equal(preservedSchema.inLanguage,"ar");
assert.equal(preservedSchema.mainEntityOfPage,articles.published.origin + entry.route);
assert.equal(preservedSchema.dateModified,"2026-12-03");
assert.equal(preservedSchema.datePublished,"2026-12-01");
assert(preserved.includes("authored body stays intact"));
assert(!preserved.includes('hreflang="hi"') && !preserved.includes('value="hi"'));
assert.equal(articles.normalizePreservedArticle(preserved,entry),preserved,"Preserved guide normalization is idempotent");
const xml = '<?xml version="1.0"?><urlset><url><loc>https://quicktoolls.com/tools/new-tool/</loc><lastmod>2026-12-01</lastmod></url><url><loc>https://quicktoolls.com/articles/never-published-tool/</loc><lastmod>2099-01-01</lastmod></url><url><loc>https://quicktoolls.com/hi/articles/word-counter/</loc></url><url><loc>https://quicktoolls.com/articles/word-counter/</loc><lastmod>2099-01-01</lastmod></url></urlset>';
const sitemap = articles.updateSitemap(xml);
assert(sitemap.includes('/tools/new-tool/</loc><lastmod>2026-12-01</lastmod>'));
assert(!sitemap.includes('never-published-tool') && !sitemap.includes('/hi/articles/word-counter/') && !sitemap.includes('2099-01-01'));
const actual = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).pathname).filter(route => route.includes('/articles/'));
assert.deepEqual(actual,routes);
assert.equal(new Set(actual).size,actual.length);
assert.deepEqual([...articles.updateSitemap(sitemap).matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]),[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]));
for (const route of routes) assert(sitemap.includes('<loc>' + articles.published.origin + route + '</loc><lastmod>' + articles.published.lastmod[route] + '</lastmod>'));
console.log('SEO articles: passed; ' + rendered + ' pure renders checked, 249 exact published routes across three languages, stable sitemap dates, no filesystem build or deletions.');
