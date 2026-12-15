#!/usr/bin/env node
"use strict";

/* Read-only unit coverage: evaluate definitions before the locale-writing loop. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { createRequire } = require("node:module");
const script = path.resolve(__dirname, "../scripts/build-locales.js");
const source = fs.readFileSync(script, "utf8");
const cutoff = source.indexOf("for (const locale of QT_LOCALE_ORDER) {");
assert(cutoff > 0, "Read-only test boundary must exist");
assert(!/fs\.rmSync\(/.test(source), "Locale trees must never be recursively deleted");

function harness(withoutBase = false) {
  let definitions = source.slice(0, cutoff);
  if (withoutBase) definitions = definitions.replace("const base = String(", 'cfg.baseUrl = "";\nconst base = String(');
  const context = vm.createContext({
    require: createRequire(script), __dirname: path.dirname(script),
    process: { env: withoutBase ? { GITHUB_REPOSITORY: "unrelated/host" } : {} },
    console, module: { exports: {} }
  });
  vm.runInContext(definitions + "\nmodule.exports = { localize, retainedFaqPairs, localizedSeoParagraph, sourceHtml, sourceRegistry, CONTENT_TRANSLATIONS, TOOL_TRANSLATIONS, QT_LOCALE_ORDER, QT_SEO_LOCALE_ORDER, esc, urlFor };", context, { filename: script });
  return context.module.exports;
}

const api = harness();
const id = "word-counter";
const tool = api.sourceRegistry.tools.find(tool => tool.id === id);
const editorial = api.sourceRegistry.content[id];
const rel = "tools/word-counter/index.html";
const expectedTitle = "Curated English title | Quicktoolls";
const expectedDescription = "Specific English description & accurate limits.";

function fixture(route = rel) {
  const faq = editorial.faq.map(pair => `<details><summary>${api.esc(pair[0])}</summary><p>${api.esc(pair[1])}</p></details>`).join("");
  const steps = editorial.how.split("|").map(step => `<li>${api.esc(step)}</li>`).join("");
  const data = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebApplication", name: tool.name, description: "old", inLanguage: "en" },
    { "@type": "HowTo", name: "old", step: [] },
    { "@type": "FAQPage", mainEntity: [] }
  ] };
  return `<!doctype html><html lang="en" dir="ltr" class="no-js" data-locale="en" data-root="../../"><head><title>${expectedTitle}</title><meta name="description" content="${api.esc(expectedDescription)}"><meta name="robots" content="index,follow"><link rel="canonical" href="https://quicktoolls.com/${route.replace(/index\.html$/, "")}"><meta property="og:title" content="${expectedTitle}"><meta property="og:description" content="${api.esc(expectedDescription)}"><script type="application/ld+json">${JSON.stringify(data)}</script></head><body><label class="language-picker"><select id="locale-select"><option value="en">English</option></select></label><h1>${api.esc(tool.name)}</h1><p class="lede">${api.esc(tool.desc)}</p><h2>About this tool</h2><p data-seo-intro>${api.esc(tool.intro)}</p><h2>How to use it</h2><ol class="steps">${steps}</ol><h2>FAQ</h2><div class="faq">${faq}</div><a href="https://example.test/Word%20&amp;%20Character%20Counter/">URL test</a></body></html>`;
}

api.sourceHtml.set(rel, fixture());
const expectedLocales = ["en", "es", "ar"];
assert.deepEqual(Array.from(api.QT_LOCALE_ORDER), expectedLocales, "Only English, Spanish and Arabic route trees are generated");
assert.deepEqual(Array.from(api.QT_SEO_LOCALE_ORDER), expectedLocales, "Only English, Spanish and Arabic are indexable");
const pickerHtml = api.localize(fixture(), "en", rel);
for (const code of expectedLocales) {
  assert(pickerHtml.includes('<option value="' + code + '">'), "Language picker must include " + code);
}
const retiredLocale = api.localize(fixture(), "hi", rel);
assert(/content="noindex,follow"/.test(retiredLocale), "Retired language output must be noindex");
assert(!retiredLocale.includes('hreflang="hi"'), "Retired language must not be emitted as an alternate");
const customH1Fixture = fixture().replace("<h1>" + api.esc(tool.name) + "</h1>", "<h1>Custom optimized English headline</h1>");
function schema(html) {
  return JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
}
const english = api.localize(customH1Fixture, "en", rel);
assert(english.includes(`<title>${expectedTitle}</title>`));
assert(english.includes(`content="${api.esc(expectedDescription)}"`));
assert.equal(schema(english)[0].description, expectedDescription);
assert(english.includes("<h1>Custom optimized English headline</h1>"), "English SEO H1 must be preserved");
assert(english.includes(`<p data-seo-intro>${api.esc(tool.intro)}</p>`));
assert(!english.includes("Is this tool free to use?"));
assert(!english.includes('hreflang="hi"'), "Retired Hindi must not be an alternate");

for (const locale of ["ar", "es"]) {
  const output = api.localize(customH1Fixture, locale, rel);
  const nodes = schema(output);
  const translatedName = (api.TOOL_TRANSLATIONS[locale].tools[id] || [tool.name])[0];
  assert(output.includes("<h1>" + api.esc(translatedName) + "</h1>"), locale + " H1 must use the translated tool name");
  assert.equal(nodes[0].name, translatedName, locale + " WebApplication schema name must match its translated H1");
  for (const node of nodes) assert.equal(node.inLanguage, locale);
  const visibleQuestions = Array.from(output.matchAll(/<summary>([\s\S]*?)<\/summary>/g)).map(match => match[1]);
  assert.deepEqual(nodes[2].mainEntity.map(pair => api.esc(pair.name)), visibleQuestions);
  const visibleSteps = Array.from(output.matchAll(/<li>([\s\S]*?)<\/li>/g)).map(match => match[1]);
  assert.deepEqual(nodes[1].step.map(step => api.esc(step.text)), visibleSteps);
  const headDescription = output.match(/<meta name="description" content="([^"]*)">/)[1];
  assert.equal(api.esc(nodes[0].description), headDescription);
  assert(output.includes('href="https://example.test/Word%20&amp;%20Character%20Counter/"'), "Translations must not mutate URLs");
  for (const code of expectedLocales) assert(output.includes(`href="https://quicktoolls.com/${code === "en" ? "" : code + "/"}tools/word-counter/" lang="${code}"`));
}

const arabic = api.localize(fixture(), "ar", rel);
const translated = api.TOOL_TRANSLATIONS.ar.tools[id];
assert(arabic.includes(`<p data-seo-intro>${api.esc(translated[1])}</p>`));
assert.equal(schema(arabic)[2].mainEntity[0].name, api.CONTENT_TRANSLATIONS.ar[id].faq[0][0]);
const pairs = api.retainedFaqPairs({ faq: [["First specific?", "a"], ["Is this tool free to use?", "b"], ["Last specific?", "c"]] }, { faq: [["uno", "1"], ["generic", "2"], ["tres", "3"]] });
assert.equal(pairs.length, 2);
assert.equal(pairs[1].index, 2);
assert.equal(pairs[1].target[0], "tres");
const longIntro = Array(170).fill("specific").join(" ");
assert.equal(api.localizedSeoParagraph("ar", "name", "description", { intro: longIntro, who: "never append" }), longIntro);

const reviewed = "tools/compress-image-to-50kb/index.html";
api.sourceHtml.set(reviewed, fixture(reviewed));
assert(!api.localize(fixture(reviewed), "en", reviewed).includes('hreflang="hi"'));
const missing = "tools/nonexistent/index.html";
assert(!api.localize(fixture(missing), "en", missing).includes('hreflang="'));
const errorPage = api.localize(fixture("404.html"), "en", "404.html");
assert(!errorPage.includes('rel="canonical"'));
assert(!errorPage.includes('hreflang="'));
const noBase = harness(true);
noBase.sourceHtml.set(rel, fixture());
const localOnly = noBase.localize(fixture(), "ar", rel);
assert(!localOnly.includes('rel="canonical"'));
assert(!localOnly.includes('hreflang="'));
assert.equal(noBase.urlFor("ar", rel), "/ar/tools/word-counter/");
console.log("Locale SEO tests passed (read-only; no build executed).");
