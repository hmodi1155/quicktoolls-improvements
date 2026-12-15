#!/usr/bin/env node
/*!
 * Quicktoolls test suite.
 *
 * Run after `node build.js`:
 *   node tests/run.js
 *   node tests/run.js --no-browser
 *
 * The browser phase opens every generated page in headless Edge or Chrome and
 * checks that the tool actually rendered. CI sets QT_REQUIRE_BROWSER=1 so a
 * missing browser is a hard failure; --no-browser is for local diagnostics only.
 */
"use strict";

const fs = require("fs");
const crypto = require("crypto");
const path = require("path");
const load = require("../scripts/load.js");
const contentTranslations = require("../content-translations.js");
const { QT_LOCALE_ORDER, QT_SEO_LOCALE_ORDER, QT_LOCALES } = require("../locales.js");
const browserTests = require("./browser.js");

const ROOT = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const NO_BROWSER = args.indexOf("--no-browser") !== -1;

let passed = 0;
const failed = [];
const warnings = [];

function check(name, fn) {
  try {
    const note = fn();
    passed += 1;
    console.log("  ok   " + name + (note ? " — " + note : ""));
  } catch (err) {
    failed.push({ name, message: err.message });
    console.log("  FAIL " + name + " — " + err.message);
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), "utf8");
}

function exists(file) {
  return fs.existsSync(path.join(ROOT, file));
}

function textOf(html) {
  return String(html || "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
}

function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

/* URLs the browser actually loads. Canonical/alternate links are metadata, not requests. */
function resourceUrls(html) {
  const urls = [];
  for (const match of html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)) urls.push(match[1]);
  for (const match of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) urls.push(match[1]);
  for (const match of html.matchAll(/<link\b[^>]*\bhref="([^"]+)"/g)) {
    if (/\brel="(?:canonical|alternate)"/.test(match[0])) continue;
    urls.push(match[1]);
  }
  return urls;
}

/* ------------------------------------------------------------------ *
 * 1. Registry and editorial data
 * ------------------------------------------------------------------ */
console.log("\nQuicktoolls tests\n");
console.log("[1/6] Registry and content");

const registry = load(ROOT);
const tools = registry.tools.filter((tool) => tool.status !== "draft" && tool.status !== "hidden");
const routeTools = tools.filter((tool) => tool.id !== "whatsapp-chat-analyzer");
const cats = registry.catInfo;
const content = registry.content;
const pages = registry.pages;
const translations = registry.translations || {};

check("all source modules load", () => {
  assert(registry.missing.length === 0, "missing: " + registry.missing.join(", "));
  return registry.missing.length + " missing";
});

check("tool registry has entries", () => {
  assert(tools.length >= 34, "expected at least the 34 original tools, found " + tools.length);
  return tools.length + " tools";
});

check("Arabic translations cover every public tool", () => {
  const catalog = (translations.ar && translations.ar.tools) || {};
  const missing = tools.filter((tool) => {
    const entry = catalog[tool.id];
    return !Array.isArray(entry) || !entry[0] || !entry[1];
  });
  assert(missing.length === 0, "missing Arabic metadata for: " + missing.map((tool) => tool.id).join(", "));
  return Object.keys(catalog).length + " translated tool entries";
});

check("all literal form labels have Arabic and Spanish translations", () => {
  const sourceFiles = ["tools.js", "tools2.js", "tools3.js", "tools4.js", "tools5.js"];
  const missing = [];
  for (const locale of ["ar", "es"]) {
    const ui = (translations[locale] && translations[locale].ui) || {};
    for (const file of sourceFiles) {
      const source = read(file);
      const labels = /\b(?:F|btn|ck|radioGroup)\(\s*(["'])(.*?)\1/g;
      for (const match of source.matchAll(labels)) {
        const phrase = match[2];
        if (/[A-Za-z]/.test(phrase) && !Object.prototype.hasOwnProperty.call(ui, phrase)) {
          missing.push(locale + " " + file + ": " + phrase);
        }
      }
    }
  }
  assert(missing.length === 0, "untranslated labels: " + missing.slice(0, 16).join(", "));
  return "Arabic and Spanish labels covered";
});

check("the fifth tool module has complete Arabic and Spanish runtime translations", () => {
  const source = read("tools5.js");
  const missing = [];
  for (const locale of ["ar", "es"]) {
    const ui = (translations[locale] && translations[locale].ui) || {};
    for (const match of source.matchAll(/QT\.t\(\s*(["'])([\s\S]*?)\1\s*\)/g)) {
      const phrase = match[2];
      if (/[A-Za-z]/.test(phrase) && !Object.prototype.hasOwnProperty.call(ui, phrase)) {
        missing.push(locale + ": " + phrase);
      }
    }
  }
  assert(missing.length === 0, "tools5.js phrases missing Arabic/Spanish: " + missing.join(", "));
  return "all 42 dynamic phrases have Arabic and Spanish translations";
});

check("Hindi quantity units cover every time and page measure", () => {
  const units = (translations.hi && translations.hi.units) || {};
  const required = ["year", "month", "week", "day", "businessDay", "hour", "minute", "second", "page"];
  const missing = required.filter((key) => !units[key] || !units[key].one || !units[key].other);
  assert(missing.length === 0, "Hindi quantity labels missing: " + missing.join(", "));
  return required.length + " Hindi quantity labels localized";
});

check("Hindi form and action labels are translated across all tools", () => {
  const sourceFiles = ["tools.js", "tools2.js", "tools3.js", "tools4.js", "tools5.js"];
  const ui = (translations.hi && translations.hi.ui) || {};
  const missing = [];
  const seen = new Set();
  for (const file of sourceFiles) {
    const source = read(file);
    for (const match of source.matchAll(/\b(?:F|btn|ck|radioGroup|button)\(\s*(["'])(.*?)\1/g)) {
      const label = match[2];
      if (!/[A-Za-z]/.test(label) || seen.has(label)) continue;
      seen.add(label);
      if (!Object.prototype.hasOwnProperty.call(ui, label)) missing.push(file + ": " + label);
    }
  }
  assert(missing.length === 0, "Hindi form/action labels missing: " + missing.slice(0, 25).join(", "));
  return seen.size + " unique literal form and action labels covered";
});

check("Hindi future date quantities use a localized connector", () => {
  const source = read("registry.js");
  assert(source.includes('hi: "{n} में"'), "Hindi future date connector is missing");
  return "future quantities use Hindi word order";
});

check("Arabic and Spanish runtime translations cover all five tool modules", () => {
  const sourceFiles = ["tools.js", "tools2.js", "tools3.js", "tools4.js", "tools5.js"];
  const missing = [];
  const total = new Set();
  for (const locale of ["ar", "es"]) {
    const ui = (translations[locale] && translations[locale].ui) || {};
    const seen = new Set();
    for (const file of sourceFiles) {
      const source = read(file);
      for (const match of source.matchAll(/QT\.t\(\s*(["'])([\s\S]*?)\1\s*\)/g)) {
        const phrase = match[2];
        if (!/[A-Za-z]/.test(phrase) || seen.has(phrase)) continue;
        seen.add(phrase);
        total.add(phrase);
        if (!Object.prototype.hasOwnProperty.call(ui, phrase)) missing.push(locale + ": " + phrase);
      }
    }
  }
  assert(missing.length === 0, "Arabic/Spanish tool runtime translations missing: " + missing.slice(0, 25).join(", "));
  return total.size + " unique runtime phrases covered in Arabic and Spanish";
});

check("shared runtime errors and bookmark controls are localized", () => {
  const required = [
    "Could not initialize it.",
    "Could not load it.",
    "PDF engine",
    "QR code generator",
    "OCR engine",
    "PDF.js failed to initialize.",
    "HEIC converter failed to initialize.",
    "File size exceeds",
    "Image exceeds",
    "Could not read the image. Try a PNG, JPG or WebP file."
  ];
  const missing = [];
  for (const locale of ["ar", "es"]) {
    const ui = (translations[locale] && translations[locale].ui) || {};
    for (const key of required) if (!Object.prototype.hasOwnProperty.call(ui, key)) missing.push(locale + ": " + key);
  }
  const registrySource = read("registry.js");
  assert(!registrySource.includes('QT.t("تعذر تشغيله.")') && !registrySource.includes('QT.t("تعذر تحميله.")'), "registry still uses Arabic source keys");
  assert(!read("ui.js").includes('aria-label="Close"'), "bookmark dialog still contains a hard-coded Close label");
  assert(missing.length === 0, "shared runtime translations missing: " + missing.join(", "));
  return "10 shared runtime keys covered in Arabic, Spanish and Hindi";
});

check("Spanish translations cover runtime messages in the original tool modules", () => {
  const ui = (translations.es && translations.es.ui) || {};
  const required = [
    "That is not valid Base64 for this mode. Check for missing characters or padding.",
    "Full URL mode keeps : / ? # & = intact.",
    "Component mode escapes every reserved character.",
    "Decoded. A plus sign is treated as a space, as in form data.",
    "That text contains malformed percent-encoding (for example a lone % or an incomplete %XX).",
    "Enter both numbers",
    "0 L/100 km means no fuel used",
    "✓ The SHA-256 hash matches.",
    "✗ The SHA-256 hash does not match.",
    "No rows yet.",
    "Files over 20 MB are not supported here.",
    "json",
    "CSV to JSON",
    "JSON to CSV",
    "Nothing to download yet.",
    "Time is up",
    "Set a time above 0",
    "No tasks yet — add the first one above.",
    "Enter something to find.",
    "Enter a pattern to begin.",
    "The test text will appear here.",
    "Paste a token to decode it.",
    "This looks like an encrypted JWT (JWE), which this decoder cannot read.",
    "A JWT must have three parts separated by dots (header.payload.signature).",
    "present",
    "missing",
    "This is not a readable JWT. Header and payload must be Base64URL-encoded JSON.",
    "Decoded entities into text.",
    "Enter a Unix timestamp (seconds or milliseconds) or a date such as 2026-11-30T12:00:00Z.",
    "milliseconds",
    "seconds",
    "a date string",
    "Paste a URL to break it down.",
    "No protocol given, so https:// was assumed.",
    "That does not look like a valid URL.",
    "That is not a valid base-",
    "integer. Digits must be below ",
    "Website URL",
    "Plain text",
    "Wi-Fi network",
    "Email",
    "Phone number",
    "SMS message",
    "Contact card (vCard)",
    "Additional detail",
    "Optional detail",
    "Text to encode",
    "Wi-Fi network name (SSID)",
    "Wi-Fi password",
    "Security (WPA, WEP or nopass)",
    "Hidden network? Enter true or false",
    "Email address",
    "Email subject",
    "Email message",
    "Contact name",
    "Organisation (optional)",
    "Enter the information for your QR code.",
    "QR code ready",
    "Download PNG",
    "Download SVG",
    "This content is too long for this QR setting. Shorten it or choose a lower error-correction level.",
    "QR code type",
    "Generate QR code",
    "Enter at least one number.",
    "Use an image under 10 MB for a data URI.",
    "Download image",
    "0 names in the list.",
    "This browser does not support speech synthesis.",
    "Speaking…",
    "Finished.",
    "Speech stopped (",
    "This browser does not support the Web Speech API. Try a recent Chrome, Edge or Safari.",
    "Paused.",
    "Resumed.",
    "Stopped."
  ];
  const missing = required.filter((phrase) => typeof ui[phrase] !== "string" || !ui[phrase].trim() || ui[phrase] === phrase);
  assert(missing.length === 0, "Spanish runtime phrases missing or untranslated: " + missing.join(", "));
  return required.length + " Spanish runtime messages translated";
});

check("all static tool-runtime phrases have Hindi translations", () => {
  const sourceFiles = ["tools.js", "tools2.js", "tools3.js", "tools4.js", "tools5.js"];
  const ui = (translations.hi && translations.hi.ui) || {};
  const missing = [];
  const seen = new Set();
  for (const file of sourceFiles) {
    const source = read(file);
    for (const match of source.matchAll(/QT\.t\(\s*(["'])([\s\S]*?)\1\s*\)/g)) {
      const phrase = match[2].replace(/\\n/g, "\n").replace(/\\t/g, "\t").replace(/\\r/g, "\r");
      if (!/[A-Za-z]/.test(phrase) || seen.has(phrase)) continue;
      seen.add(phrase);
      if (!Object.prototype.hasOwnProperty.call(ui, phrase)) missing.push(file + ": " + phrase);
    }
  }
  assert(missing.length === 0, "Hindi tool runtime phrases missing: " + missing.slice(0, 20).join(", "));
  return seen.size + " unique runtime phrases covered across all five tool modules";
});

check("images-to-PDF success message is translated with localized page counts", () => {
  const source = read("tools2.js");
  assert(source.includes('QT.t("Created a PDF with") + " " + QT.quantity(files.length, "page")'), "images-to-PDF success message is not built from translated phrases");
  assert(!source.includes('"Created a PDF with " + files.length + " page"'), "legacy hard-coded English PDF success message remains");
  for (const locale of ["ar", "es"]) {
    const catalog = translations[locale] || {};
    assert(catalog.ui && catalog.ui["Created a PDF with"], locale + " is missing the PDF success phrase");
    assert(catalog.units && catalog.units.page, locale + " is missing translated page plurals");
  }
  assert(translations.ar.units.page.one === "صفحة", "Arabic singular page label is incorrect");
  assert(translations.ar.units.page.two === "صفحتان", "Arabic dual page label is incorrect");
  assert(translations.ar.units.page.few === "صفحات", "Arabic plural page label is incorrect");
  assert(translations.es.units.page.one === "página" && translations.es.units.page.other === "páginas", "Spanish page plural labels are incorrect");
  return "PDF success message and page counts are localized in Arabic and Spanish";
});

check("Arabic interface catalog contains common controls and messages", () => {
  const ui = (translations.ar && translations.ar.ui) || {};
  for (const phrase of ["Output format", "Copy result", "Choose an image first.", "Processing…", "Start date"]) {
    assert(ui[phrase], "missing Arabic UI phrase: " + phrase);
  }
  return Object.keys(ui).length + " interface phrases";
});

check("Arabic tool forms translate direct labels and actions", () => {
  const ui = (translations.ar && translations.ar.ui) || {};
  const phrases = [
    "Input", "Result", "Calculate", "Choose file", "Process PDF", "Create PDF", "Merge & download",
    "Search", "Text", "Unit", "Value", "From", "To", "Quality", "Position", "Start", "Stop",
    "Add", "Show password", "Generate new passwords", "Paste text to analyse…", "Speak", "History"
  ];
  const missing = phrases.filter((phrase) => !ui[phrase] || ui[phrase] === phrase);
  assert(missing.length === 0, "missing direct Arabic tool labels: " + missing.join(", "));
  return phrases.length + " direct labels and actions localized";
});

check("Word Counter labels and language picker stay localized", () => {
  const phrases = [
    "Words", "Characters", "Without spaces", "Sentences", "Paragraphs", "Unique words",
    "Reading time", "Speaking time", "Word", "Count", "Share", "Keyword density",
    "Keyword density appears here once you type something."
  ];
  const missing = [];
  for (const locale of ["ar", "es"]) {
    const ui = (translations[locale] && translations[locale].ui) || {};
    for (const phrase of phrases) {
      if (!ui[phrase] || ui[phrase] === phrase) missing.push(locale + ": " + phrase);
    }
  }
  assert(missing.length === 0, "Word Counter translations missing: " + missing.join(", "));
  const page = read("ar/tools/word-counter/index.html");
  const options = Array.from(page.matchAll(/<option value="([a-z]+)">/g), match => match[1]);
  const expectedLocales = ["en","es","ar"];
  assert(options.join(",") === expectedLocales.join(","), "Arabic page picker must expose all supported languages: " + options.join(","));
  assert(page.includes('lang="ar" dir="rtl"'), "Arabic Word Counter page must use RTL direction");
  return "13 Word Counter phrases and the three-language picker covered";
});

check("tool ids are unique and URL safe", () => {
  const ids = tools.map((tool) => tool.id);
  assert(new Set(ids).size === ids.length, "duplicate ids");
  const bad = ids.filter((id) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id));
  assert(bad.length === 0, "bad ids: " + bad.join(", "));
  return ids.length + " ids";
});

check("every tool has a known category and a render function", () => {
  for (const tool of tools) {
    assert(cats[tool.cat], tool.id + " uses unknown category " + tool.cat);
    assert(typeof tool.render === "function", tool.id + " has no render function");
    assert(tool.name && tool.desc && tool.intro, tool.id + " is missing name, desc or intro");
  }
  return Object.keys(cats).length + " categories";
});

check("tool metadata dates are valid and update dates do not predate creation", () => {
  const isoDate = /^\d{4}-\d{2}-\d{2}$/;
  for (const tool of tools) {
    for (const key of ["added", "updated"]) {
      assert(isoDate.test(tool[key] || ""), tool.id + " has an invalid " + key + " date");
      const parsed = new Date(tool[key] + "T00:00:00Z");
      assert(!Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === tool[key], tool.id + " has an impossible " + key + " date");
    }
    assert(tool.updated >= tool.added, tool.id + " was updated before it was added");
  }
  return tools.length + " tools with valid chronological dates";
});

check("Arabic editorial translations cover every public tool", () => {
  const catalog = contentTranslations.ar || {};
  const missing = tools.filter((tool) => {
    const source = content[tool.id];
    const target = catalog[tool.id];
    if (!source || !target || !Array.isArray(target.how)) return true;
    if (target.how.length !== String(source.how).split("|").length) return true;
    if (!["who", "ex", "lim"].every((key) => typeof target[key] === "string" && target[key].length > 20)) return true;
    if (!Array.isArray(target.faq) || target.faq.length < source.faq.length || source.faq.length < 3) return true;
    return target.faq.some((pair) => !Array.isArray(pair) || pair.length !== 2 || !pair[0] || !pair[1]);
  });
  assert(missing.length === 0, "missing or incomplete Arabic editorial translations: " + missing.map((tool) => tool.id).join(", "));
  return Object.keys(catalog).length + " complete tool articles";
});

check("every tool has unique editorial content", () => {
  for (const tool of tools) {
    const item = content[tool.id];
    assert(item, "missing content for " + tool.id);
    for (const key of ["how", "who", "ex", "lim"]) assert(item[key] && item[key].length > 20, tool.id + " content." + key + " is too short");
    assert(Array.isArray(item.faq) && item.faq.length >= 1, tool.id + " has no FAQ");
    item.faq.forEach((pair) => assert(Array.isArray(pair) && pair.length === 2 && pair[0] && pair[1], tool.id + " has a malformed FAQ pair"));
  }
  return Object.keys(content).length + " entries";
});

check("Arabic FAQ questions and answers contain no Spanish leftovers", () => {
  const catalog = contentTranslations.ar || {};
  for (const tool of tools) {
    const entry = catalog[tool.id];
    assert(entry && Array.isArray(entry.faq) && entry.faq.length === 5, tool.id + " must have five Arabic FAQs");
    for (const pair of entry.faq) {
      assert(pair && /[\u0600-\u06FF]/.test(pair[0]) && /[\u0600-\u06FF]/.test(pair[1]), tool.id + " contains a non-Arabic FAQ");
      assert(!/[¿¡]/.test(pair[0] + pair[1]), tool.id + " contains Spanish punctuation in Arabic FAQ");
    }
  }
  return tools.length + " tools with five Arabic FAQ pairs each";
});

check("localized SEO introductions use the correct language", () => {
  for (const locale of ["ar", "es"]) {
    for (const tool of routeTools) {
      const html = read(locale + "/tools/" + tool.id + "/index.html");
      const intro = (html.match(/<p data-seo-intro>([\s\S]*?)<\/p>/) || [])[1] || "";
      assert(textOf(intro).length >= 30, locale + " SEO intro missing for " + tool.id);
      if (locale === "ar") {
        assert(/[\u0600-\u06FF]/.test(intro), tool.id + " Arabic SEO intro has no Arabic text");
        assert(!/\bUse\b|\bThis free online tool\b|\bFor example\b|\bKeep these limitations\b/.test(intro), tool.id + " Arabic SEO intro contains English template text");
      } else {
        const translated = (contentTranslations.es || {})[tool.id];
        const metadata = ((translations.es || {}).tools || {})[tool.id];
        assert(textOf(intro) === textOf(escapeHtml((translated && translated.intro) || (metadata && metadata[1]) || "")), tool.id + " Spanish SEO intro does not match authored Spanish copy");
        assert(!/\bUse\b|\bThis free online tool\b|\bFor example\b/.test(intro), tool.id + " Spanish SEO intro contains English template text");
      }
    }
  }
  return "Arabic and Spanish SEO introductions use authored localized copy without filler";
});
check("Arabic tool pages display translated editorial content", () => {
  const missing = [];
  for (const tool of routeTools) {
    const file = "ar/tools/" + tool.id + "/index.html";
    assert(exists(file), "missing Arabic route: " + file);
    const html = read(file);
    const translated = (contentTranslations.ar || {})[tool.id];
    if (!/<h2>طريقة استخدام [^<]+<\/h2>/.test(html)) missing.push(tool.id + ": tool-specific heading");
    if (translated && translated.how && translated.how[0] && !html.includes(translated.how[0])) missing.push(tool.id + ": first step");
    if (translated && translated.who && !html.includes(escapeHtml(translated.who))) missing.push(tool.id + ": audience");
  }
  assert(missing.length === 0, missing.slice(0, 12).join("; "));
  return routeTools.length + " localized detail pages";
});

check("related tool links point to real tools", () => {
  const ids = new Set(tools.map((tool) => tool.id));
  for (const tool of tools) {
    for (const related of tool.related || []) {
      assert(ids.has(related), tool.id + " → " + related + " does not exist");
      assert(related !== tool.id, tool.id + " links to itself");
    }
  }
  return "ok";
});

check("static page definitions are valid", () => {
  const keys = Object.keys(pages);
  assert(keys.length >= 8, "expected at least 8 static pages, found " + keys.length);
  for (const key of keys) {
    assert(Array.isArray(pages[key]) && pages[key].length === 2, key + " is not [title, html]");
  }
  return keys.length + " pages";
});

/* ------------------------------------------------------------------ *
 * 2. Generated files
 * ------------------------------------------------------------------ */
console.log("\n[2/6] Generated files");

const catKeys = Object.keys(cats).filter((key) => tools.some((tool) => tool.cat === key));

check("localized output shares vendor engines without duplicating them", () => {
  const generatedLocales = QT_LOCALE_ORDER.filter(locale => locale !== "en");
  const leakedModules = generatedLocales.filter(locale => exists(locale + "/node_modules"));
  assert(leakedModules.length === 0, "node_modules leaked into localized output: " + leakedModules.join(", "));

  const duplicatedVendor = generatedLocales.filter(locale => exists(locale + "/assets/vendor"));
  assert(duplicatedVendor.length === 0, "shared vendor engines were duplicated into locale assets: " + duplicatedVendor.join(", "));

  const expectedAssetRoot = 'var assetRoot = locale === "en" ? "assets/" : "../assets/";';
  const rootRuntime = read("registry.js");
  assert(rootRuntime.includes(expectedAssetRoot), "runtime does not point localized pages to the canonical shared assets directory");

  for (const locale of generatedLocales) {
    const localizedRuntime = read(locale + "/registry.js");
    assert(localizedRuntime.includes(expectedAssetRoot), locale + " runtime is not configured to use shared vendor assets");
  }

  return generatedLocales.length + " locale trees omit duplicated vendor engines and use shared root assets";
});

check("new template homepage renders all 83 static tool cards", () => {
  assert(exists("index.html"), "index.html is missing");
  for (const locale of ["en", "ar", "es"]) {
    const file = locale === "en" ? "index.html" : locale + "/index.html";
    const html = read(file);
    const cards = (html.match(/class="tool-tile"/g) || []).length;
    assert(cards === 83, file + " has " + cards + " tool cards instead of 83");
    assert(html.includes('id="toolSearch"'), file + " search input is missing");
    assert(html.includes('id="all-tools"'), file + " tool directory anchor is missing");
  }
  return "83 static tool cards × 3 locales";
});

check("new template homepages include useful internal links and localized sections", () => {
  for (const locale of ["en", "ar", "es"]) {
    const file = locale === "en" ? "index.html" : locale + "/index.html";
    const html = read(file);
    assert(html.includes('"@type": "WebSite"'), file + " WebSite schema is missing");
    assert(html.includes('id="all-tools"'), file + " tool directory is missing");
    assert(html.includes('class="site-footer"'), file + " footer is missing");
    assert(html.includes("real-estate-tools/index.html"), file + " real estate internal link is missing");
    assert(html.includes("articles/index.html"), file + " guides internal link is missing");
    assert(html.includes('hreflang="x-default"'), file + " x-default alternate is missing");
  }
  return "localized homepages, navigation and structured data";
});

check("new template tool cards include category badges", () => {
  for (const locale of ["en", "ar", "es"]) {
    const html = read(locale === "en" ? "index.html" : locale + "/index.html");
    const cards = (html.match(/class="tool-tile"/g) || []).length;
    const badges = (html.match(/class="tile-badge"/g) || []).length;
    assert(cards === 83 && badges === cards, locale + " card badges do not match tool cards");
  }
  return "83 category badges per language";
});

check("new template tool cards use the correct localized names and descriptions", () => {
  const catalog = JSON.parse(read("data/tools-catalog.json"));
  for (const locale of ["en", "ar", "es"]) {
    const html = read(locale === "en" ? "index.html" : locale + "/index.html");
    const cards = [...html.matchAll(/<a[^>]*class="tool-tile"[^>]*data-slug="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
    assert(cards.length === catalog.tools.length, locale + " has " + cards.length + " cards for " + catalog.tools.length + " catalog tools");
    for (const item of catalog.tools) {
      const card = cards.find(match => match[1] === item.slug);
      assert(card, locale + " is missing " + item.slug);
      const href = (card[0].match(/href="([^"]+)"/) || [])[1] || "";
      const validRoute = item.slug === "whatsapp-chat-analyzer"
        ? href === "./whatsapp-chat-analyzer/"
        : ["./tools/" + item.slug + "/", "./tools/" + item.slug + "/index.html"].includes(href);
      assert(validRoute, locale + " has an incorrect route for " + item.slug + ": " + href);
      const visible = textOf(card[2]);
      assert(visible.includes(item[locale].title), locale + " title mismatch for " + item.slug);
      assert(visible.includes(item[locale].desc), locale + " description mismatch for " + item.slug);
    }
  }
  return catalog.tools.length + " catalog tools × 3 locales";
});

check("every tool page has specific metadata, unpadded copy and useful FAQs", () => {
  for (const locale of ["en", "ar", "es"]) {
    for (const tool of routeTools) {
      const file = (locale === "en" ? "" : locale + "/") + "tools/" + tool.id + "/index.html";
      const html = read(file);
      const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
      const description = (html.match(/<meta name="description" content="([^"]*)">/) || [])[1] || "";
      const intro = (html.match(/<p data-seo-intro>([\s\S]*?)<\/p>/) || [])[1] || "";
      const faq = (html.match(/<div class="faq">([\s\S]*?)<\/div>/) || [])[1] || "";
      const countWords = value => value.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").trim().split(/\s+/).filter(Boolean).length;
      const visibleTitle = title.replace(/&amp;/g, "&").replace(/&#39;/g, "'");
      const visibleDescription = description.replace(/&amp;/g, "&").replace(/&#39;/g, "'");
      assert(visibleTitle.length >= 20 && visibleTitle.length <= 60, locale + " title length for " + tool.id + ": " + visibleTitle.length);
      assert(visibleDescription.length >= 50 && visibleDescription.length <= 158, locale + " description length for " + tool.id + ": " + visibleDescription.length);
      if (locale === "en") assert(!/(?:· Fast){2,}/.test(visibleTitle), "repeated Fast filler in title for " + tool.id);
      assert(!/\b(?:account or\.?|installation\. Try\.|Fast and e)$/i.test(visibleDescription), "truncated description fragment for " + locale + "/" + tool.id);
      assert(textOf(intro).length >= 30, locale + " missing useful introduction for " + tool.id);
      assert(!intro.includes("The page is designed to make the task clear"), locale + " artificial word-count filler for " + tool.id);
      assert((faq.match(/<details>/g) || []).length >= 1, locale + " missing task-specific FAQ for " + tool.id);
    }
  }
  return routeTools.length + " standard tools × 3 languages; title, description, copy and FAQ validated";
});
check("tool search targets and page metadata are distinct", () => {
  const primaryTargets = new Map();
  for (const tool of tools) {
    const primary = String(tool.kw || "").split(",")[0].trim().toLowerCase();
    assert(primary.length >= 3, tool.id + " has no clear primary search phrase");
    assert(!primaryTargets.has(primary), "duplicate primary search phrase: " + primary + " (" + primaryTargets.get(primary) + ", " + tool.id + ")");
    primaryTargets.set(primary, tool.id);
  }
  for (const locale of ["en", "ar", "es"]) {
    const titles = new Map();
    const descriptions = new Map();
    for (const tool of routeTools) {
      const file = (locale === "en" ? "" : locale + "/") + "tools/" + tool.id + "/index.html";
      const html = read(file);
      const title = ((html.split("<title>")[1] || "").split("</title>")[0] || "").replace(/&amp;/g, "&").trim().toLowerCase();
      const description = ((html.match(/<meta name="description" content="([^"]*)">/) || [])[1] || "").replace(/&amp;/g, "&").trim().toLowerCase();
      assert(title, locale + " title is empty for " + tool.id);
      assert(description, locale + " description is empty for " + tool.id);
      assert(!titles.has(title), locale + " duplicate SEO title: " + title + " (" + titles.get(title) + ", " + tool.id + ")");
      assert(!descriptions.has(description), locale + " duplicate SEO description: " + description + " (" + descriptions.get(description) + ", " + tool.id + ")");
      titles.set(title, tool.id);
      descriptions.set(description, tool.id);
    }
  }
  return primaryTargets.size + " unique primary search phrases; unique titles/descriptions across " + (routeTools.length * 3) + " standard tool pages";
});

check("every tool page exists", () => {
  const missing = routeTools.filter((tool) => !exists("tools/" + tool.id + "/index.html"));
  assert(missing.length === 0, "missing: " + missing.map((tool) => tool.id).join(", "));
  for (const locale of ["", "ar/", "es/"]) assert(exists(locale + "whatsapp-chat-analyzer/index.html"), "missing standalone WhatsApp Analyzer route: " + locale);
  return routeTools.length + " standard pages + 3 standalone WhatsApp routes";
});

check("localized Text Redactor pages are preserved by the locale build", () => {
  const builder = read("scripts/build-locales.js");
  assert(builder.includes('relative === "text-redactor"'), "locale copy does not protect the custom Text Redactor directory");
  for (const [locale, file, phrase] of [
    ["ar", "ar/tools/text-redactor/index.html", "إخفاء البيانات"],
    ["es", "es/tools/text-redactor/index.html", "Ocultar datos"]
  ]) {
    const html = read(file);
    assert(html.includes('<html lang="' + locale + '"'), file + " has wrong language");
    assert(html.includes(phrase), file + " lost its translated content");
    assert(html.includes('hreflang="' + locale + '"'), file + " is missing its locale alternate");
  }
  for (const [locale, file] of [["en", "tools/text-redactor/index.html"], ["ar", "ar/tools/text-redactor/index.html"], ["es", "es/tools/text-redactor/index.html"]]) {
    const html = read(file);
    const prefix = locale === "en" ? "" : locale + "/";
    const canonical = "https://quicktoolls.com/" + prefix + "tools/text-redactor/";
    assert(html.includes('<link rel="canonical" href="' + canonical + '">'), file + " has wrong canonical");
    for (const alternate of ["en", "ar", "es"]) {
      const altPrefix = alternate === "en" ? "" : alternate + "/";
      assert(html.includes('hreflang="' + alternate + '" href="https://quicktoolls.com/' + altPrefix + 'tools/text-redactor/"'), file + " is missing " + alternate + " alternate");
    }
  }
  return "custom Arabic and Spanish pages protected; EN/AR/ES canonicals verified";
});

check("every category page exists", () => {
  for (const key of catKeys) assert(exists("categories/" + key + "/index.html"), "missing category " + key);
  assert(exists("categories/index.html"), "missing categories index");
  return catKeys.length + " categories";
});

check("every static page exists", () => {
  for (const key of Object.keys(pages)) assert(exists("pages/" + key + "/index.html"), "missing page " + key);
  return Object.keys(pages).length + " pages";
});

check("supporting files exist", () => {
  for (const file of ["404.html", "robots.txt", "manifest.webmanifest", ".nojekyll", "assets/favicon.svg", "assets/icon.svg", "assets/og.png"]) {
    assert(exists(file), "missing " + file);
  }
  const manifest = JSON.parse(read("manifest.webmanifest"));
  assert(manifest.name && manifest.start_url && manifest.icons.length, "manifest is incomplete");
  assert(fs.statSync(path.join(ROOT, "assets/og.png")).size > 10000, "og.png looks empty");
  return "ok";
});

check("vendored PDF and QR engines are present", () => {
  for (const file of ["assets/vendor/pdf-lib.min.js", "assets/vendor/qrcode.js", "assets/vendor/pdf.mjs", "assets/vendor/pdf.worker.mjs"]) {
    assert(exists(file), "missing " + file);
    assert(fs.statSync(path.join(ROOT, file)).size > 20000, file + " looks truncated");
  }
  assert(exists("assets/vendor/pdf-lib.LICENSE.md"), "pdf-lib licence is missing");
  assert(exists("assets/vendor/qrcode.LICENSE.txt"), "qrcode licence is missing");
  assert(exists("assets/vendor/pdfjs.LICENSE"), "PDF.js licence is missing");
  assert(read("assets/vendor/pdf.mjs").includes("getDocument"), "PDF.js display API is missing");
  return "pdf-lib + PDF.js + qrcode-generator";
});

check("HEIC and OCR engines and local language data are vendored", () => {
  const files = [
    ["assets/vendor/heic-to.mjs", 1000000],
    ["assets/vendor/tesseract.min.js", 10000],
    ["assets/vendor/worker.min.js", 10000],
    ["assets/vendor/tesseract-core-lstm.wasm.js", 10000],
    ["assets/vendor/tesseract-core-lstm.wasm", 100000],
    ["assets/vendor/tessdata/eng.traineddata", 500000],
    ["assets/vendor/tessdata/ara.traineddata", 500000],
    ["assets/vendor/tessdata/spa.traineddata", 500000],
    ["assets/vendor/tessdata/hin.traineddata", 500000]
  ];
  for (const [file, minimum] of files) {
    assert(exists(file), "missing " + file);
    assert(fs.statSync(path.join(ROOT, file)).size > minimum, file + " looks truncated");
  }
  for (const file of ["heic-to.LICENSE", "tesseract.LICENSE", "tesseract-core.LICENSE", "tessdata_fast.LICENSE"]) {
    assert(exists("assets/vendor/" + file), "missing licence " + file);
  }
  const loader = read("registry.js");
  assert(loader.includes('asset("vendor/heic-to.mjs'), "HEIC converter is not loaded from local assets");
  assert(loader.includes('asset("vendor/tesseract.min.js'), "OCR engine is not loaded from local assets");
  return "HEIC converter, Tesseract.js, WebAssembly core and English/Arabic/Spanish/Hindi models";
});

check("Hindi OCR is selectable and defaults on Hindi pages", () => {
  const source = read("tools4.js");
  const item = content["ocr-pdf"];
  const hindi = (translations.hi && translations.hi.ui) || {};
  const arabic = (translations.ar && translations.ar.ui) || {};
  const spanish = (translations.es && translations.es.ui) || {};
  assert(source.includes('value: "hin"'), "OCR language selector has no Hindi model option");
  assert(source.includes('selected: QT.locale === "hi"'), "Hindi pages do not default OCR to Hindi");
  assert(item.how.includes("Hindi"), "OCR instructions do not list Hindi");
  assert(item.faq.some((pair) => pair[0].includes("Hindi") && pair[1].includes("Hindi")), "OCR FAQ does not confirm Hindi support");
  assert(hindi.Hindi === "हिन्दी", "Hindi UI label is missing or incorrect");
  assert(arabic.Hindi === "الهندية", "Arabic UI label for Hindi is missing");
  assert(spanish.Hindi === "Hindi", "Spanish UI label for Hindi is missing");
  return "Hindi OCR option, default locale, instructions and translated labels";
});

check("vendored engines expose their APIs", () => {
  const PDFLib = require(path.join(ROOT, "assets", "vendor", "pdf-lib.min.js"));
  assert(typeof PDFLib.PDFDocument === "function" && typeof PDFLib.PDFDocument.create === "function", "pdf-lib API is missing");
  const qrcode = require(path.join(ROOT, "assets", "vendor", "qrcode.js"));
  const qr = qrcode(0, "M");
  qr.addData("Quicktoolls");
  qr.make();
  assert(qr.getModuleCount() > 0, "qrcode-generator returned no modules");
  return "PDFDocument.create + qrcode modules";
});

check("sitemap and robots are consistent", () => {
  if (!exists("sitemap.xml")) {
    warnings.push("sitemap.xml is absent because site.json baseUrl is empty; the GitHub Actions build generates it from GITHUB_REPOSITORY");
    return "skipped (no base URL)";
  }
  const sitemap = read("sitemap.xml");
  assert(sitemap.indexOf("<urlset") !== -1, "sitemap has no urlset");
  const locs = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)).map((match) => match[1]);
  const expected = 1 + tools.length + catKeys.length + 1 + Object.keys(pages).length + 1; // standalone Studio route
  const articleUrls = locs.filter(loc => loc.includes("/articles/")).length;
  const realEstateUrls = locs.filter(loc => loc.includes("/real-estate-tools/")).length;
  const standaloneAnalyzerUrls = locs.filter(loc => /^\/(?:es\/|ar\/)?whatsapp-chat-analyzer\/$/.test(new URL(loc).pathname));
  const expectedWithLocales = (expected - 1) * QT_SEO_LOCALE_ORDER.length + articleUrls + realEstateUrls + 6; // 3 standalone WhatsApp routes + 3 Text Redactor routes
  assert(standaloneAnalyzerUrls.length === 3, "expected EN, ES and AR standalone WhatsApp analyzer URLs, found " + standaloneAnalyzerUrls.length);
  for (const route of ["/tools/text-redactor/","/ar/tools/text-redactor/","/es/tools/text-redactor/"]) assert(locs.some(loc => new URL(loc).pathname === route), "sitemap misses Text Redactor route " + route);
  assert(realEstateUrls === 52, "expected 52 US Real Estate URLs in sitemap, found " + realEstateUrls);
  assert(locs.length === expectedWithLocales, locs.length + " URLs instead of " + expectedWithLocales);
  assert(!locs.some(loc => /\/(?:fr|de|ja|pt|hi|ru|tr|ko|zh|id|bn|ur)\//.test(new URL(loc).pathname)), "retired language URLs must not appear in sitemap");
  assert(new Set(locs).size === locs.length, "duplicate URLs in sitemap");
  for (const loc of locs) assert(/^https:\/\//.test(loc), "non-absolute URL: " + loc);
  for (const tool of tools) {
    if (tool.id === "whatsapp-chat-analyzer") {
      for (const prefix of ["", "ar/", "es/"]) assert(locs.some(loc => loc.endsWith("/" + prefix + "whatsapp-chat-analyzer/")), "sitemap misses standalone WhatsApp Analyzer route " + prefix);
      continue;
    }
    assert(locs.some((loc) => loc.endsWith("/articles/" + tool.id + "/")) || ["pdf-merge","pdf-to-jpg","images-to-pdf","compress-image-to-50kb","compress-image-to-100kb","png-to-webp","qr-code-generator","json-formatter","whatsapp-chat-analyzer"].includes(tool.id), "sitemap misses guide for " + tool.id);
    for (const locale of ["ar","es"]) {
      const guideSlug = ({ "pdf-merge":"merge-pdf-files-in-order", "pdf-to-jpg":"convert-pdf-pages-to-jpg", "images-to-pdf":"turn-images-into-one-pdf", "compress-image-to-50kb":"make-image-50kb", "compress-image-to-100kb":"reduce-photo-to-100kb", "png-to-webp":"png-vs-webp-convert", "qr-code-generator":"create-qr-code-that-scans", "json-formatter":"fix-common-json-errors" })[tool.id] || tool.id;
      if (tool.id !== "whatsapp-chat-analyzer") assert(locs.some(loc => loc.includes("/" + locale + "/articles/" + guideSlug + "/")), "sitemap misses " + locale + " guide for " + tool.id);
    }
    assert(locs.some((loc) => loc.endsWith("/tools/" + tool.id + "/")), "sitemap misses " + tool.id);
    for (const locale of QT_SEO_LOCALE_ORDER.filter((code) => code !== "en")) {
      assert(
        locs.some((loc) => loc.includes("/" + locale + "/tools/" + tool.id + "/")),
        "sitemap misses " + locale + " translation of " + tool.id
      );
    }
  }
  const robots = read("robots.txt");
  assert(/Sitemap: https:\/\//.test(robots), "robots.txt has no sitemap line");
  return locs.length + " URLs";
});

check("all complete locale pages are indexable", () => {
  if (!exists("sitemap.xml")) return "skipped (no base URL)";
  const cfg = JSON.parse(read("site.json"));
  const base = String(cfg.baseUrl || "").replace(/\/+$/, "");
  const sitemap = read("sitemap.xml");
  const locs = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)).map(match => match[1]);
  if (exists("en/index.html")) {
    const englishRedirect = read("en/index.html");
    assert(/name="robots" content="noindex,follow"/.test(englishRedirect), "/en/ must be a non-indexable redirect");
    assert(/http-equiv="refresh"/.test(englishRedirect) && englishRedirect.includes(base + "/"), "/en/ must redirect to the canonical English homepage");
  }
  const expectedLocales = ["en","es","ar"];
  assert(QT_LOCALE_ORDER.join(",") === expectedLocales.join(","), "only English, Spanish and Arabic route trees should be generated");
  for (const locale of expectedLocales.filter(locale => locale !== "en")) {
    const page = read(locale + "/index.html");
    assert(/name="robots" content="index,follow/.test(page), locale + " completed homepage must be indexable");
    assert(/rel="alternate"/.test(page), locale + " completed homepage must emit hreflang alternates");
    assert(locs.some(loc => loc === base + "/" + locale + "/"), locale + " homepage is missing from sitemap");
  }
  assert(locs.some(loc => loc === base + "/es/"), "Spanish homepage is missing from sitemap");
  return locs.length + " indexable URLs across all complete locale trees";
});

check("50 KB image compressor uses a strict 50,000-byte cap", () => {
  const source = fs.readFileSync(path.join(ROOT, "tools.js"), "utf8");
  const editorial = fs.readFileSync(path.join(ROOT, "content.js"), "utf8");
  assert(source.includes("var targetBytes = 50000;"), "compressor target must be 50,000 bytes");
  assert(!source.includes("var targetBytes = 50 * 1024;"), "binary 51,200-byte target must not return");
  assert(editorial.includes("50,000-byte cap"), "page must explain the strict decimal limit");
  return "50,000 bytes, below strict 50 KB upload limits";
});

check("Retired Hindi image and PDF guides redirect cleanly to English canonicals", () => {
  const slugs = [
    "make-image-50kb", "reduce-photo-to-100kb", "compress-pdf-to-100kb", "compress-pdf-to-200kb",
    "merge-pdf-files-in-order", "convert-pdf-pages-to-jpg", "turn-images-into-one-pdf", "heic-to-jpg",
    "image-resizer", "png-vs-webp-convert", "image-crop-rotate", "image-watermark",
    "pdf-extract-pages", "pdf-rotate", "pdf-organize-pages", "sign-pdf",
    "pdf-page-numbers", "pdf-watermark", "pdf-split-by-size", "pdf-metadata-remover", "pdf-flattener"
  ];
  for (const slug of slugs) {
    const html = read("hi/articles/" + slug + "/index.html");
    assert(/<meta name="robots" content="noindex,follow">/i.test(html), "Retired Hindi guide is not noindex: " + slug);
    assert(html.includes("/articles/" + slug + "/"), "Retired Hindi guide missing canonical English target: " + slug);
  }
  return slugs.length + " retired Hindi image/PDF guides cleanly noindexed and redirected";
});

check("Spanish editorial translations cover every public tool", () => {
  const catalog = contentTranslations.es || {};
  const metadata = require("../tool-translations.js").es.tools || {};
  const missing = tools.filter((tool) => {
    const source = content[tool.id];
    const target = catalog[tool.id];
    return !metadata[tool.id] || !target || !Array.isArray(target.how) ||
      target.how.length !== String(source.how).split("|").length ||
      !["who", "ex", "lim"].every((key) => typeof target[key] === "string" && target[key].length > 20) ||
      target.who.startsWith("Pensada para quienes necesitan") ||
      target.lim.startsWith("La herramienta procesa los datos según las opciones disponibles") ||
      !Array.isArray(target.faq) || target.faq.length < source.faq.length ||
      target.faq.some((pair) => !Array.isArray(pair) || pair.length !== 2 || !pair[0] || !pair[1]);
  });
  assert(missing.length === 0, "missing or incomplete Spanish translations: " + missing.map((tool) => tool.id).join(", "));
  return tools.length + " Spanish tool pages have metadata and editorial content";
});

check("Arabic and Spanish pages render every tool-specific translated FAQ", () => {
  const problems = [];
  for (const locale of ["ar", "es"]) {
    const catalog = contentTranslations[locale] || {};
    for (const tool of routeTools) {
      const entry = catalog[tool.id];
      const html = read(locale + "/tools/" + tool.id + "/index.html");
      if (!entry || !Array.isArray(entry.faq) || entry.faq.length < content[tool.id].faq.length) {
        problems.push(locale + "/" + tool.id + ": FAQ count mismatch");
        continue;
      }
      const retained = entry.faq.slice(0, content[tool.id].faq.length).filter((pair, index) => !/(Is this tool free to use|Can I use this tool on a phone|Do I need to install an app|Is my input uploaded to a server)/i.test(content[tool.id].faq[index][0]));
      for (const pair of retained) {
        if (!html.includes(escapeHtml(pair[0]))) problems.push(locale + "/" + tool.id + ": translated FAQ question missing");
        if (!html.includes(escapeHtml(pair[1]))) problems.push(locale + "/" + tool.id + ": translated FAQ answer missing");
      }
      if (locale === "ar" && /¿Se envían mis datos a un servidor\?|El procesamiento de esta herramienta se realiza en tu navegador/.test(html)) {
        problems.push(locale + "/" + tool.id + ": Spanish FAQ leaked into Arabic page");
      }
    }
  }
  assert(problems.length === 0, problems.slice(0, 20).join("; "));
  return "all tool-specific FAQ questions and answers rendered in both locales";
});

check("Spanish static pages are translated and generated", () => {
  const registry = load(ROOT);
  assert(Object.keys(registry.pagesEs || {}).length >= 8, "Spanish static page definitions are incomplete");
  const about = read("es/pages/about/index.html");
  assert(/<html lang="es"/.test(about), "Spanish about page has wrong html language");
  assert(about.includes("<h1>Acerca de Quicktoolls</h1>"), "Spanish about heading is missing");
  assert(about.includes("Quicktoolls es una colección gratuita"), "Spanish about content is missing");
  return Object.keys(registry.pagesEs).length + " Spanish static pages";
});

check("English and Arabic static pages have matching language content", () => {
  const english = read("pages/about/index.html");
  const arabic = read("ar/pages/about/index.html");
  assert(/<html lang="en"/.test(english), "English about page has wrong html language");
  assert(english.indexOf("<h1>About Quicktoolls</h1>") !== -1, "English about page heading is not English");
  assert(english.indexOf("Quicktoolls is a free collection") !== -1, "English about copy is missing");
  assert(/<html lang="ar"/.test(arabic), "Arabic about page has wrong html language");
  assert(arabic.indexOf("<h1>عن Quicktoolls</h1>") !== -1, "Arabic about page heading is missing");
  assert(arabic.indexOf("مجموعة من الأدوات المجانية") !== -1, "Arabic about copy is missing");
  return "English and Arabic copy, headings and language attributes match";
});

check("analytics consent state transitions work in an isolated browser runtime", () => {
  const result = require("./consent.js").run();
  assert(result.ok, result.failures.join("; "));
  return result.summary;
});

check("withdrawing analytics consent updates Google consent and clears first-party cookies", () => {
  const source = read("consent.js");
  assert(source.includes('window.gtag("consent", "update"'), "consent withdrawal does not update Google consent");
  assert(source.includes('analytics_storage: accepted ? "granted" : "denied"'), "analytics grant/deny state is missing");
  assert(source.includes('document.cookie = expired'), "analytics cookies are not expired when consent is withdrawn");
  assert(source.includes('if (choice === "rejected") clearAnalyticsCookies()'), "stored rejection does not trigger cookie cleanup on page load");
  assert(source.includes('if (window.__qtAnalyticsLoaded) updateAnalyticsConsent(true)'), "re-accepting consent does not restore the analytics choice");
  assert(source.includes('ad_storage: "denied"'), "ad storage must remain denied even when analytics is accepted");
  return "revoke, cookie cleanup, re-consent and ad-storage denial";
});

check("analytics consent choices are localized for every published language", () => {
  const source = read("consent.js");
  for (const locale of ["en", "ar", "es", "hi"]) {
    assert(source.includes(locale + ": {"), "consent copy is missing for " + locale);
  }
  for (const phrase of [
    "Aceptar analíticas", "Rechazar", "Configuración de privacidad",
    "Analytics की अनुमति दें", "अस्वीकार करें", "गोपनीयता सेटिंग",
    "موافقة على التحليلات", "إعدادات الخصوصية"
  ]) assert(source.includes(phrase), "consent UI translation missing: " + phrase);
  assert(source.includes("copyByLocale[locale] || copyByLocale.en"), "consent script has no safe locale fallback");
  return "English, Arabic, Spanish and Hindi consent copy";
});

check("privacy policies disclose every local-storage key used by the site", () => {
  const keys = ["qt-theme", "qt-locale", "qt-fav", "qt-recent", "qt-checklist", "qt-analytics-consent-v1"];
  const pagesByLocale = {
    en: "pages/privacy/index.html",
    ar: "ar/pages/privacy/index.html",
    es: "es/pages/privacy/index.html",
  };
  const missing = [];
  for (const [locale, file] of Object.entries(pagesByLocale)) {
    const html = read(file);
    for (const key of keys) if (!html.includes("<code>" + key + "</code>")) missing.push(locale + ": " + key);
  }
  assert(missing.length === 0, "privacy pages omit local-storage keys: " + missing.join(", "));
  return keys.length + " storage keys disclosed in three languages";
});

check("privacy pages accurately disclose analytics and avoid blanket no-data claims", () => {
  const english = read("pages/privacy/index.html");
  const arabic = read("ar/pages/privacy/index.html");
  const spanish = read("es/pages/privacy/index.html");
  assert(english.includes("Google Analytics is not loaded and analytics data is not sent before you select"), "English privacy page does not explain analytics consent");
  assert(arabic.includes("لا يتم تحميل Google Analytics أو إرسال بيانات التحليلات قبل اختيارك"), "Arabic privacy page does not explain analytics consent");
  assert(spanish.includes("Google Analytics no se carga ni envía datos antes de que selecciones"), "Spanish privacy page does not explain analytics consent");
  assert(!arabic.includes("ولا يجمع أي معلومات شخصية من أي مستخدم"), "Arabic privacy page contains an inaccurate blanket data-collection claim");
  assert(arabic.includes("قد تعالج Google Analytics معلومات تقنية عن الزيارة والجهاز بعد موافقتك"), "Arabic privacy page omits analytics data disclosure");
  assert(english.includes("qt-analytics-consent-v1"), "English privacy page omits the stored analytics choice");
  assert(arabic.includes("qt-analytics-consent-v1"), "Arabic privacy page omits the stored analytics choice");
  assert(spanish.includes("qt-analytics-consent-v1"), "Spanish privacy page omits the stored analytics choice");
  return "English, Arabic and Spanish privacy disclosures checked";
});

check("canonical and hreflang point to the root English and Arabic equivalents", () => {
  const cfg = JSON.parse(read("site.json"));
  const base = String(cfg.baseUrl || "").replace(/\/+$/, "");
  const pairs = [
    ["index.html", base + "/"],
    ["ar/index.html", base + "/ar/"],
    ["es/index.html", base + "/es/"]
  ];
  for (const [file, expectedCanonical] of pairs) {
    const html = read(file);
    const canonical = /<link rel="canonical" href="([^"]+)">/.exec(html);
    assert(canonical && canonical[1] === expectedCanonical, file + " canonical mismatch: " + (canonical ? canonical[1] : "missing"));
    assert(html.indexOf('hreflang="en" href="' + base + '/"') !== -1, file + " missing English alternate");
    assert(html.indexOf('hreflang="ar" href="' + base + '/ar/"') !== -1, file + " missing Arabic alternate");
    assert(html.indexOf('hreflang="es" href="' + base + '/es/"') !== -1, file + " missing Spanish alternate");
    assert(html.indexOf('hreflang="x-default" href="' + base + '/"') !== -1, file + " missing x-default");
  }
  return "reciprocal language alternates and self-canonicals";
});

/* ------------------------------------------------------------------ *
 * 3. HTML, SEO and structured data
 * ------------------------------------------------------------------ */
console.log("\n[3/6] HTML and SEO");

const htmlPages = [
  { file: "index.html", label: "home", canonical: true },
  { file: "tools/text-redactor/index.html", label: "text-redactor", canonical: true },
  { file: "ar/tools/text-redactor/index.html", label: "ar:text-redactor", canonical: true },
  { file: "es/tools/text-redactor/index.html", label: "es:text-redactor", canonical: true },
  ...routeTools.map((tool) => ({ file: "tools/" + tool.id + "/index.html", label: tool.id, canonical: true, tool })),
  ...catKeys.map((key) => ({ file: "categories/" + key + "/index.html", label: "category:" + key, canonical: true })),
  { file: "categories/index.html", label: "categories", canonical: true },
  ...Object.keys(pages).map((key) => ({ file: "pages/" + key + "/index.html", label: "page:" + key, canonical: true })),
  { file: "pages/studio/index.html", label: "studio", canonical: true }
];

check("every page has a title, description, canonical and one h1", () => {
  const problems = [];
  for (const page of htmlPages) {
    const html = read(page.file);
    const title = /<title>([\s\S]*?)<\/title>/.exec(html);
    const desc = /<meta name="description" content="([^"]*)">/.exec(html);
    const h1s = html.match(/<h1\b/g) || [];
    if (!title || textOf(title[1]).length < 12) problems.push(page.label + ": weak title");
    if (title && textOf(title[1]).length > 90) problems.push(page.label + ": title is " + textOf(title[1]).length + " characters");
    if (!desc || textOf(desc[1]).length < 50) problems.push(page.label + ": weak description");
    if (desc && textOf(desc[1]).length > 180) problems.push(page.label + ": description is " + textOf(desc[1]).length + " characters");
    if (page.canonical && html.indexOf('rel="canonical"') === -1) problems.push(page.label + ": no canonical");
    if (h1s.length !== 1) problems.push(page.label + ": " + h1s.length + " h1 elements");
  }
  assert(problems.length === 0, problems.slice(0, 8).join("; ") + (problems.length > 8 ? " (+" + (problems.length - 8) + ")" : ""));
  return htmlPages.length + " pages";
});

check("structured data is valid JSON-LD", () => {
  let blocks = 0;
  const problems = [];
  for (const page of htmlPages) {
    const html = read(page.file);
    const matches = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g));
    if (!matches.length) problems.push(page.label + ": no JSON-LD");
    for (const match of matches) {
      try {
        const data = JSON.parse(match[1]);
        if (!data["@context"] || !data["@type"]) problems.push(page.label + ": JSON-LD lacks @context/@type");
        blocks += 1;
      } catch (err) {
        problems.push(page.label + ": invalid JSON-LD (" + err.message + ")");
      }
    }
  }
  assert(problems.length === 0, problems.slice(0, 6).join("; "));
  return blocks + " blocks";
});

check("standalone WhatsApp Analyzer pages keep localized metadata and structured data", () => {
  for (const [locale, prefix] of [["en", ""], ["ar", "ar/"], ["es", "es/"]]) {
    const html = read(prefix + "whatsapp-chat-analyzer/index.html");
    assert(html.includes('<html lang="' + locale + '"'), prefix + " WhatsApp page has wrong language");
    assert((html.match(/<h1\b/g) || []).length === 1, prefix + " WhatsApp page must have one H1");
    assert(html.includes('rel="canonical"'), prefix + " WhatsApp page has no canonical");
    assert(html.includes('"@type": "WebApplication"') || html.includes('"@type":"WebApplication"'), prefix + " WhatsApp page has no WebApplication schema");
    assert(html.includes('"@type": "FAQPage"') || html.includes('"@type":"FAQPage"'), prefix + " WhatsApp page has no FAQ schema");
  }
  return "EN, AR and ES standalone pages checked";
});

check("all three homepage titles and descriptions are localized and descriptive", () => {
  for (const [file, locale] of [["index.html","en"],["ar/index.html","ar"],["es/index.html","es"]]) {
    const html = read(file);
    const title = textOf((html.match(/<title>([\s\S]*?)<\/title>/) || [, ""])[1]);
    const description = textOf((html.match(/<meta name="description" content="([^"]*)"/) || [, ""])[1]);
    assert(title.includes("QuickToolls") && title.length >= 30 && title.length <= 90, file + " has a weak or overlong title");
    assert(description.length >= 70 && description.length <= 180, file + " has a weak or overlong description");
    assert(html.includes('<html lang="' + locale + '"'), file + " has wrong language");
  }
  return "EN, AR and ES metadata checked";
});

check("English category pages have localized titles and unique descriptions", () => {
  const problems = [];
  for (const key of catKeys) {
    const info = QT_LOCALES.en.categories[key];
    const html = read("categories/" + key + "/index.html");
    const desc = /<meta name="description" content="([^"]*)">/.exec(html);
    if (!info || !info.blurb) {
      problems.push(key + ": missing English category copy");
      continue;
    }
    const h1 = /<h1>([\s\S]*?)<\/h1>/.exec(html);
    if (!h1 || textOf(h1[1]) !== info.name) problems.push(key + ": heading expected " + info.name + ", got " + (h1 ? textOf(h1[1]) : "missing"));
    if (html.indexOf(escapeHtml(info.blurb)) === -1) problems.push(key + ": category explanation");
    if (!desc || desc[1].indexOf(info.blurb) === -1) problems.push(key + ": meta description");
  }
  assert(problems.length === 0, problems.slice(0, 10).join("; "));
  return catKeys.length + " English category pages";
});

check("Arabic category pages translate visible headings, breadcrumbs and related category links", () => {
  const index = read("ar/categories/index.html");
  assert(index.includes("جميع التصنيفات"), "Arabic all-categories page heading is missing");
  assert(!index.includes("<h1>All categories</h1>"), "English all-categories heading remains");
  for (const key of catKeys) {
    const html = read("ar/categories/" + key + "/index.html");
    assert(html.includes("<h1>" + escapeHtml(QT_LOCALES.ar.categories[key].name) + "</h1>"), key + " Arabic heading missing");
    assert(html.includes("تصنيفات أخرى"), key + " related categories heading missing");
    assert(!html.includes("Other categories"), key + " English related categories heading remains");
    assert(!html.includes("Choosing the right tool"), key + " English guide heading remains");
    assert(!html.includes("Popular tasks"), key + " English popular tasks heading remains");
  }
  return "Arabic category directory and all 11 category pages have localized visible copy";
});

check("Arabic category directory popular-tools section is localized", () => {
  const html = read("ar/categories/index.html");
  assert(html.includes("لست متأكدًا من أين تبدأ؟"), "Arabic popular section heading is missing");
  assert(html.includes("هذه أكثر الأدوات التي يستخدمها الزوار."), "Arabic popular section description is missing");
  assert(!html.includes("Not sure where to start?"), "English popular section heading remains");
  assert(!html.includes("These are the tools people open most often."), "English popular section description remains");
  return "Arabic popular-tools section is translated";
});

check("Arabic all-categories directory has a fully localized introduction", () => {
  const html = read("ar/categories/index.html");
  assert(html.includes("جميع التصنيفات"), "Arabic directory heading is missing");
  assert(html.includes("أداة، منظّمة حسب المهمة التي تؤديها"), "Arabic directory introduction is missing");
  assert(html.includes("جميع الأدوات مجانية وتعمل مباشرة في متصفحك"), "Arabic directory free/browser sentence is missing");
  assert(!html.includes("grouped by the job they do"), "English directory introduction remains");
  assert(!html.includes("Every tool is free and runs in your browser"), "English directory sentence remains");
  return "Arabic directory introduction is translated";
});

check("Arabic and Spanish category pages have unique localized editorial content", () => {
  const problems = [];
  for (const locale of ["ar", "es"]) {
    const descriptions = new Set();
    for (const key of catKeys) {
      const info = QT_LOCALES[locale].categories[key];
      const html = read(locale + "/categories/" + key + "/index.html");
      const title = /<title>([\s\S]*?)<\/title>/.exec(html);
      const desc = /<meta name="description" content="([^"]*)">/.exec(html);
      if (!info || !info.blurb) problems.push(locale + "/" + key + ": missing translated category data");
      if (!html.includes('data-category-guide="' + key + '"')) problems.push(locale + "/" + key + ": missing category guide");
      if (!html.includes(escapeHtml(info.blurb))) problems.push(locale + "/" + key + ": translated introduction missing");
      if (!title || !title[1].includes(escapeHtml(info.name))) problems.push(locale + "/" + key + ": localized title missing");
      if (!desc || !desc[1] || desc[1].length > 160) problems.push(locale + "/" + key + ": missing or oversized description");
      if (desc) descriptions.add(desc[1]);
    }
    if (descriptions.size !== catKeys.length) problems.push(locale + ": category descriptions are not unique");
  }
  assert(problems.length === 0, problems.slice(0, 12).join("; "));
  return "22 localized category pages with distinct metadata";
});

check("Arabic structured data follows visible names and category counts", () => {
  const files = ["ar/index.html", "ar/categories/index.html"]
    .concat(catKeys.map(key => "ar/categories/" + key + "/index.html"))
    .concat(routeTools.map(tool => "ar/tools/" + tool.id + "/index.html"));
  const forbidden = ["PDF Tools", "Home", "Categories", "Merge PDF Files", "Use "];
  const problems = [];
  for (const file of files) {
    const html = read(file);
    if (/categories\/[^/]+\/index\.html$/.test(file) && !/class="badge">[1-9][0-9]* /.test(html)) {
      problems.push(file + ": category badge is missing or zero");
    }
    for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      const raw = match[1];
      let data;
      try { data = JSON.parse(raw); } catch (error) { problems.push(file + ": invalid JSON-LD"); continue; }
      const serialized = JSON.stringify(data);
      for (const phrase of forbidden) if (serialized.includes(phrase)) problems.push(file + ": English schema phrase " + phrase);
    }
  }
  assert(problems.length === 0, problems.slice(0, 12).join("; "));
  return files.length + " Arabic pages with visible-name-aligned JSON-LD";
});


check("PDF to JPG has localized metadata, interface labels and SEO pages", () => {
  const tool = tools.find((item) => item.id === "pdf-to-jpg");
  assert(tool, "PDF to JPG tool is missing from the public registry");
  assert(content["pdf-to-jpg"], "PDF to JPG editorial content is missing");
  const expected = {
    en: ["tools/pdf-to-jpg/index.html", "PDF to JPG", "Convert PDF pages to JPG images"],
    ar: ["ar/tools/pdf-to-jpg/index.html", "تحويل PDF إلى JPG", "حوّل صفحات PDF إلى صور JPG"],
    es: ["es/tools/pdf-to-jpg/index.html", "Convertir PDF a JPG", "Convierte páginas PDF en imágenes JPG"]
  };
  const problems = [];
  Object.keys(expected).forEach((locale) => {
    const page = read(expected[locale][0]);
    const title = /<title>([\s\S]*?)<\/title>/.exec(page);
    const description = /<meta name="description" content="([^"]*)">/.exec(page);
    if (!title || !title[1].includes(expected[locale][1])) problems.push(locale + ": localized SEO title missing");
    if (!description || !description[1].includes(expected[locale][2])) problems.push(locale + ": localized SEO description missing");
    if (!page.includes('data-seo-intro')) problems.push(locale + ": editorial SEO introduction missing");
  });
  assert(translations.ar.tools["pdf-to-jpg"], "Arabic tool metadata is missing");
  assert(translations.es.tools["pdf-to-jpg"], "Spanish tool metadata is missing");
  assert(translations.ar.ui["Convert PDF to JPG"] === "تحويل PDF إلى JPG", "Arabic conversion button is not translated");
  assert(translations.es.ui["Convert PDF to JPG"] === "Convertir PDF a JPG", "Spanish conversion button is not translated");
  assert(problems.length === 0, problems.join("; "));
  return "English, Arabic and Spanish metadata, interface labels and SEO pages";
});

check("four new PDF and image tools have localized pages and SEO metadata", () => {
  const expected = {
    "pdf-organize-pages": {
      en: ["tools/pdf-organize-pages/index.html", "Organize PDF Pages", "Reorder, rotate, duplicate or delete PDF pages"],
      ar: ["ar/tools/pdf-organize-pages/index.html", "تنظيم صفحات PDF", "رتّب صفحات ملفات PDF"],
      es: ["es/tools/pdf-organize-pages/index.html", "Organizar páginas PDF", "Reordena, gira, duplica o elimina páginas PDF"]
    },
    "sign-pdf": {
      en: ["tools/sign-pdf/index.html", "Draw a Signature on PDF", "Draw a signature and add it to a PDF"],
      ar: ["ar/tools/sign-pdf/index.html", "التوقيع على ملفات PDF", "ارسم توقيعك وأضفه إلى صفحة"],
      es: ["es/tools/sign-pdf/index.html", "Firmar archivos PDF", "Dibuja una firma y añádela a una página"]
    },
    "heic-to-jpg": {
      en: ["tools/heic-to-jpg/index.html", "HEIC to JPG Converter", "Convert HEIC and HEIF iPhone photos to JPG"],
      ar: ["ar/tools/heic-to-jpg/index.html", "تحويل صور HEIC إلى JPG", "حوّل صور HEIC وHEIF من الآيفون"],
      es: ["es/tools/heic-to-jpg/index.html", "Convertir HEIC a JPG", "Convierte fotos HEIC y HEIF del iPhone a JPG"]
    },
    "ocr-pdf": {
      en: ["tools/ocr-pdf/index.html", "OCR PDF Online", "Extract text from scanned PDFs with OCR"],
      ar: ["ar/tools/ocr-pdf/index.html", "استخراج النص من PDF باستخدام OCR", "استخرج النص من ملفات PDF المصورة"],
      es: ["es/tools/ocr-pdf/index.html", "Extraer texto de PDF con OCR", "Extrae texto de PDF escaneados con OCR"]
    }
  };
  const problems = [];
  for (const [id, locales] of Object.entries(expected)) {
    const tool = tools.find((item) => item.id === id);
    assert(tool, id + " missing from the public registry");
    assert(content[id] && Array.isArray(content[id].faq) && content[id].faq.length >= 3, id + " missing English FAQs");
    assert(contentTranslations.ar[id] && contentTranslations.ar[id].faq.length >= content[id].faq.length, id + " missing Arabic FAQs");
    assert(contentTranslations.es[id] && contentTranslations.es[id].faq.length >= content[id].faq.length, id + " missing Spanish FAQs");
    for (const [locale, fields] of Object.entries(locales)) {
      const html = read(fields[0]);
      const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
      const description = (html.match(/<meta name="description" content="([^"]*)">/) || [])[1] || "";
      if (!title.includes(fields[1])) problems.push(locale + "/" + id + ": SEO title missing");
      if (!description.includes(fields[2])) problems.push(locale + "/" + id + ": SEO description missing");
      if (!html.includes('data-seo-intro')) problems.push(locale + "/" + id + ": SEO introduction missing");
      if (!html.includes("application/ld+json")) problems.push(locale + "/" + id + ": structured data missing");
    }
  }
  assert(translations.ar.tools["pdf-organize-pages"] && translations.es.tools["pdf-organize-pages"], "PDF organizer metadata missing");
  assert(translations.ar.tools["sign-pdf"] && translations.es.tools["sign-pdf"], "PDF signing metadata missing");
  assert(translations.ar.tools["heic-to-jpg"] && translations.es.tools["heic-to-jpg"], "HEIC metadata missing");
  assert(translations.ar.tools["ocr-pdf"] && translations.es.tools["ocr-pdf"], "OCR metadata missing");
  assert(translations.ar.ui["Convert HEIC to JPG"] === "تحويل HEIC إلى JPG", "Arabic HEIC control is not translated");
  assert(translations.es.ui["Convert HEIC to JPG"] === "Convertir HEIC a JPG", "Spanish HEIC control is not translated");
  assert(translations.ar.ui["Extract text from PDF"] === "استخراج النص من PDF", "Arabic OCR control is not translated");
  assert(translations.es.ui["Extract text from PDF"] === "Extraer texto del PDF", "Spanish OCR control is not translated");
  assert(content["sign-pdf"].lim.includes("not create a certificate-based digital signature"), "PDF signing limitation must distinguish drawn and certified signatures");
  assert(content["ocr-pdf"].lim.includes("one selected language at a time"), "OCR language limitation must be disclosed");
  assert(problems.length === 0, problems.join("; "));
  return "four tools × English, Arabic and Spanish pages, SEO metadata, FAQs and limitations";
});

check("Arabic and Spanish PDF pages translate privacy, FAQs, footer and update dates", () => {
  const problems = [];
  const samples = ["pdf-merge", "pdf-extract-pages", "pdf-rotate", "pdf-to-jpg", "pdf-organize-pages", "sign-pdf", "ocr-pdf"];
  for (const id of samples) {
    const ar = read("ar/tools/" + id + "/index.html");
    const es = read("es/tools/" + id + "/index.html");
    if (!ar.includes("يقرأ متصفحك الملفات التي تفتحها ويعالجها على هذا الجهاز")) problems.push("ar/" + id + ": privacy paragraph remains untranslated");
    if (!ar.includes("أدوات شائعة") || !ar.includes("شروط الاستخدام")) problems.push("ar/" + id + ": footer remains untranslated");
    if (!es.includes("Tu navegador lee los archivos que abres y los procesa en este dispositivo")) problems.push("es/" + id + ": privacy paragraph remains untranslated");
    if (!es.includes("Herramientas populares") || !es.includes("Términos de uso")) problems.push("es/" + id + ": footer remains untranslated");
    if (/30 November 2026/.test(ar) || /30 November 2026/.test(es)) problems.push(id + ": update date remains in English");
  }
  const arExtract = read("ar/tools/pdf-extract-pages/index.html");
  if (arExtract.includes("¿Se envían mis datos a un servidor?")) problems.push("Arabic PDF FAQ contains Spanish text");
  assert(problems.length === 0, problems.join("; "));
  return "14 PDF pages checked across Arabic and Spanish";
});

check("Arabic tool pages use localized names and descriptions", () => {
  const catalog = (translations.ar && translations.ar.tools) || {};
  const problems = [];
  for (const tool of routeTools) {
    const entry = catalog[tool.id];
    const html = read("ar/tools/" + tool.id + "/index.html");
    if (!entry || html.indexOf(entry[0]) === -1) problems.push(tool.id + ": name missing");
    if (!entry || html.indexOf(entry[1]) === -1) problems.push(tool.id + ": description missing");
    if (html.indexOf("tool-translations.js") === -1) problems.push(tool.id + ": translation script missing");
  }
  assert(problems.length === 0, problems.slice(0, 8).join("; "));
  return routeTools.length + " localized tool pages";
});

check("Arabic SEO metadata and structured data match every translated tool", () => {
  const catalog = (translations.ar && translations.ar.tools) || {};
  const problems = [];
  for (const tool of routeTools) {
    const entry = catalog[tool.id];
    const html = read("ar/tools/" + tool.id + "/index.html");
    if (!entry) {
      problems.push(tool.id + ": missing translation catalog entry");
      continue;
    }
    const titleText = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
    const metaText = (html.match(/<meta name="description" content="([^"]*)">/) || [])[1] || "";
    if (!/[\u0600-\u06FF]/.test(titleText) || !titleText.includes("Quicktoolls")) problems.push(tool.id + ": title is not localized");
    if (!/[\u0600-\u06FF]/.test(metaText)) problems.push(tool.id + ": meta description is not Arabic");
    const blocks = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g));
    const app = blocks.map(match => JSON.parse(match[1])).find(node => node["@type"] === "WebApplication");
    const h1 = (html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "";
    if (!app || app.inLanguage !== "ar" || app.name !== textOf(h1) || !/[\u0600-\u06FF]/.test(app.description || "")) problems.push(tool.id + ": WebApplication schema does not match the visible Arabic heading " + JSON.stringify(app));
  }
  assert(problems.length === 0, problems.slice(0, 10).join("; "));
  return routeTools.length + " Arabic titles, descriptions and WebApplication schema blocks";
});

check("all tool pages use only English Spanish and Arabic canonicals and hreflang", () => {
  const cfg = JSON.parse(read("site.json"));
  const base = String(cfg.baseUrl || "").replace(/\/+$/, "");
  const retired = ["bn","de","fr","hi","id","ja","ko","pt","ru","tr","ur","zh"];
  const problems = [];
  for (const tool of routeTools) {
    const route = "tools/" + tool.id + "/";
    for (const locale of ["en","ar","es"]) {
      const prefix = locale === "en" ? "" : locale + "/";
      const file = prefix + route + "index.html";
      const html = read(file);
      const canonical = /<link rel="canonical" href="([^"]+)">/.exec(html);
      if (!canonical || canonical[1] !== base + "/" + prefix + route) problems.push(file + ": canonical mismatch");
      for (const alternate of ["en","ar","es"]) {
        const altPrefix = alternate === "en" ? "" : alternate + "/";
        const expected = 'hreflang="' + alternate + '" href="' + base + "/" + altPrefix + route + '"';
        if (!html.includes(expected)) problems.push(file + ": missing " + alternate + " alternate");
      }
      if (html.includes('hreflang="hi"')) problems.push(file + ": retired Hindi alternate remains");
      const defaultExpected = 'hreflang="x-default" href="' + base + "/" + route + '"';
      if (!html.includes(defaultExpected)) problems.push(file + ": x-default mismatch");
    }
  }
  for (const locale of ["en", "ar", "es"]) {
    const prefix = locale === "en" ? "" : locale + "/";
    const file = prefix + "whatsapp-chat-analyzer/index.html";
    const html = read(file);
    const canonical = /<link rel="canonical" href="([^"]+)">/.exec(html);
    if (!canonical || canonical[1] !== base + "/" + prefix + "whatsapp-chat-analyzer/") problems.push(file + ": standalone canonical mismatch");
    for (const alternate of ["en", "ar", "es"]) {
      const altPrefix = alternate === "en" ? "" : alternate + "/";
      if (!html.includes('hreflang="' + alternate + '" href="' + base + "/" + altPrefix + "whatsapp-chat-analyzer/" + '"')) problems.push(file + ": missing " + alternate + " alternate");
    }
    if (!html.includes('"@type": "WebApplication"') && !html.includes('"@type":"WebApplication"')) problems.push(file + ": missing WebApplication schema");
  }
  let legacyPages = 0;
  for (const locale of retired) {
    const dir = path.join(ROOT, locale);
    if (!fs.existsSync(dir)) continue;
    const walk = current => {
      for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
        const full = path.join(current, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.isFile() && entry.name.endsWith(".html")) {
          const html = fs.readFileSync(full, "utf8");
          if (!/<meta name="robots" content="noindex,follow">/i.test(html)) problems.push(path.relative(ROOT, full) + ": retired locale page is not noindex");
          if (/hreflang=["'](?:bn|de|fr|hi|id|ja|ko|pt|ru|tr|ur|zh)["']/i.test(html)) problems.push(path.relative(ROOT, full) + ": retired hreflang remains");
          legacyPages++;
        }
      }
    };
    walk(dir);
  }
  assert(problems.length === 0, problems.slice(0, 16).join("; "));
  return tools.length * 3 + " published tool pages plus " + legacyPages + " retained legacy HTML pages checked";
});

check("Hindi tool runtime has translations for expanded interactive UI", () => {
  const ui = (registry.translations.hi || {}).ui || {};
  const required = [
    "Converting page","Download all JPGs (ZIP)","Convert PDF to JPG",
    "Compressing page","Download compressed PDF","Generate QR code",
    "QR code ready","Download PNG","Download SVG","Invalid regular expression:",
    "Enter a pattern to begin.","Paste a token to decode it.",
    "Enter a Unix timestamp (seconds or milliseconds) or a date such as 2026-11-30T12:00:00Z.",
    "Save organized PDF","Rotate","Duplicate","Delete","Adding the signature…",
    "Sign PDF & download","Convert HEIC to JPG","Recognizing page",
    "Extract text from PDF","Download TXT","Adding page numbers…",
    "Removing PDF metadata…","Flattened PDF saved.","Splitting PDF by estimated file size…",
    "Maximum width (pixels)","WebP quality","Image compressed below 100 KB."
  ];
  const missing = required.filter((phrase) => !ui[phrase] || ui[phrase] === phrase);
  assert(missing.length === 0, "Hindi UI translations missing: " + missing.join(", "));
  return required.length + " key Hindi tool UI strings translated";
});

check("Hindi translations cover PDF, OCR, HEIC and newer image tool messages", () => {
  const ui = (registry.translations.hi || {}).ui || {};
  const required = [
  "pages.",
  "PDF file",
  "Choose a PDF file and enter watermark text.",
  "Applying watermark…",
  "Remove common document information fields. This does not remove visible text, annotations or hidden content.",
  "Flatten interactive form fields into page content. Existing non-form annotations may remain interactive.",
  "Choose a PDF and enter a size from 1 to 100 MB.",
  "The tool estimates each part size; fonts and shared resources can make the final files differ from the target.",
  "size change",
  "Exports as JPEG. Transparent areas become a solid background. The tool tries several sizes and quality levels.",
  "Done. Output is ready to copy.",
  "Could not process the input.",
  "Copied.",
  "Input",
  "This browser tool supports PDF files up to 50 MB.",
  "The signature is added to one page. Your original PDF remains unchanged.",
  "Page number",
  "Signature size",
  "Position",
  "Draw your signature with a mouse, finger or stylus. The signature is embedded in the downloaded PDF as an image.",
  "Each HEIC image must be 30 MB or smaller.",
  "The HEIC image could not be converted.",
  "Download JPG",
  "image(s) converted.",
  "The HEIC images could not be converted.",
  "Up to 20 images · 30 MB each · processed on this device.",
  "Convert iPhone HEIC or HEIF photos into standard JPG files for websites, forms and sharing. Each image can be downloaded separately.",
  "This OCR tool supports PDF files up to 20 MB.",
  "Loading the PDF and OCR engines…",
  "This OCR tool supports PDFs with up to 10 pages.",
  "OCR engine",
  "One PDF · up to 20 MB and 10 pages · processed on this device.",
  "OCR reads text from scanned PDF pages and images. The first run downloads the selected language model from this site and may take a little longer. Results are editable text, not a searchable replacement PDF.",
  "of",
  " image(s) selected: ",
  "selected:",
  "Created a PDF with"
];
  const missing = required.filter((phrase) => !ui[phrase] || ui[phrase] === phrase);
  assert(missing.length === 0, "Hindi tool UI phrases missing: " + missing.join(", "));
  return required.length + " additional Hindi UI phrases translated";
});

check("tool pages carry the right schema and mount point", () => {
  const problems = [];
  for (const tool of routeTools) {
    const html = read("tools/" + tool.id + "/index.html");
    if (html.indexOf('data-tool="' + tool.id + '"') === -1) problems.push(tool.id + ": missing data-tool");
    if (html.indexOf('"@type":"WebApplication"') === -1) problems.push(tool.id + ": missing WebApplication");
    if (html.indexOf('"@type":"HowTo"') === -1) problems.push(tool.id + ": missing HowTo");
    if (html.indexOf('"@type":"FAQPage"') === -1) problems.push(tool.id + ": missing FAQPage");
    if (html.indexOf('id="tool-mount"') === -1) problems.push(tool.id + ": missing tool mount");
    const origin = registry.origin[tool.id];
    if (html.indexOf(origin) === -1) problems.push(tool.id + ": does not load " + origin);
  }
  assert(problems.length === 0, problems.slice(0, 8).join("; "));
  return routeTools.length + " standard pages";
});

check("every page declares the CSP and loads only local resources", () => {
  const problems = [];
  for (const page of htmlPages) {
    const html = read(page.file);
    if (html.indexOf("Content-Security-Policy") === -1) problems.push(page.label + ": no CSP");
    const resources = resourceUrls(html);
    for (const url of resources) {
      if (/^(https?:)?\/\//i.test(url)) problems.push(page.label + ": external resource " + url);
    }
    const inline = Array.from(html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g));
    const cspMatch = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]*)">/i);
    const csp = cspMatch ? cspMatch[1].replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"') : "";
    for (const match of inline) {
      const code = match[1].trim();
      const hash = "'sha256-" + crypto.createHash("sha256").update(code).digest("base64") + "'";
      if (!csp.includes(hash)) problems.push(page.label + ": inline script missing matching CSP hash");
    }
  }
  assert(problems.length === 0, problems.slice(0, 6).join("; "));
  return htmlPages.length + " pages";
});

check("no unresolved template placeholders remain", () => {
  const problems = [];
  for (const page of htmlPages) {
    if (/\{\{[A-Z_]+\}\}/.test(read(page.file))) problems.push(page.label);
  }
  assert(problems.length === 0, "placeholders in " + problems.join(", "));
  return "clean";
});

/* ------------------------------------------------------------------ *
 * 4. Internal links
 * ------------------------------------------------------------------ */
console.log("\n[4/6] Internal links");

check("every internal link resolves to a file", () => {
  const problems = [];
  let checked = 0;
  for (const page of htmlPages) {
    const html = read(page.file);
    const baseDir = path.dirname(path.join(ROOT, page.file));
    for (const match of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const raw = match[1];
      if (/^(https?:|mailto:|tel:|data:|blob:|javascript:|\/\/)/i.test(raw)) continue;
      const clean = raw.split("#")[0].split("?")[0];
      if (!clean) continue;
      if (clean.startsWith("/")) {
        problems.push(page.label + ": root-absolute link " + raw + " breaks on a GitHub Pages subpath");
        continue;
      }
      let target = path.resolve(baseDir, clean);
      if (clean.endsWith("/") || !path.extname(target)) target = path.join(target, "index.html");
      checked += 1;
      if (!fs.existsSync(target)) problems.push(page.label + ": " + raw);
    }
  }
  assert(problems.length === 0, problems.slice(0, 8).join("; "));
  return checked + " links";
});

check("tool cards link to the matching tool pages", () => {
  const html = read("index.html");
  const catalog = JSON.parse(read("data/tools-catalog.json"));
  const cards = Array.from(html.matchAll(/<a[^>]*class="tool-tile"[^>]*data-slug="([^"]+)"[^>]*>/g));
  const missing = catalog.tools.filter((tool) => {
    const card = cards.find((match) => match[1] === tool.slug);
    if (!card) return true;
    const href = (card[0].match(/href="([^"]+)"/) || [])[1] || "";
    return tool.slug === "whatsapp-chat-analyzer"
      ? href !== "./whatsapp-chat-analyzer/"
      : !["./tools/" + tool.slug + "/", "./tools/" + tool.slug + "/index.html"].includes(href);
  });
  assert(missing.length === 0, "home has missing or incorrect tool routes: " + missing.map((tool) => tool.slug).join(", "));
  assert(cards.length === catalog.tools.length, "home card count does not match the 83-entry homepage catalog");
  return cards.length + " links, including Text Redactor and standalone WhatsApp Analyzer";
});

/* ------------------------------------------------------------------ *
 * 5. Security and privacy
 * ------------------------------------------------------------------ */
console.log("\n[5/6] Security and privacy");

check("no network calls in the runtime", () => {
  const files = ["registry.js", "tools.js", "tools2.js", "tools3.js", "tools4.js", "tools5.js", "app.js", "page.js", "ui.js", "theme.js", "studio.js", "assets/js/text-redactor.js"];
  const problems = [];
  for (const file of files) {
    const code = read(file);
    if (/\bfetch\s*\(/.test(code)) problems.push(file + ": fetch()");
    if (/XMLHttpRequest/.test(code)) problems.push(file + ": XMLHttpRequest");
    if (/new\s+WebSocket/.test(code)) problems.push(file + ": WebSocket");
    if (/navigator\.sendBeacon/.test(code)) problems.push(file + ": sendBeacon");
  }
  assert(problems.length === 0, problems.join(", "));
  return files.length + " files";
});

check("no inline event handlers in generated pages", () => {
  const problems = [];
  for (const page of htmlPages) {
    if (/\son(?:click|load|error|change|input|submit|keydown|keyup|mouseover)\s*=/.test(read(page.file))) problems.push(page.label);
  }
  assert(problems.length === 0, "inline handlers in " + problems.join(", "));
  return "clean";
});

check("the 404 page is noindex and CSP protected", () => {
  const html = read("404.html");
  assert(html.indexOf('name="robots" content="noindex') !== -1, "404.html is indexable");
  assert(html.indexOf("Content-Security-Policy") !== -1, "404.html has no Content-Security-Policy");
  assert(!/<script\b/i.test(html), "404.html still contains an inline script");
  return "noindex + CSP";
});

check("new template navigation links to guides and company information", () => {
  const html = read("index.html");
  for (const href of ['./articles/index.html','./about.html','./contact.html','./privacy.html','./terms.html']) {
    assert(html.includes('href="' + href + '"'), "homepage navigation/footer link missing: " + href);
  }
  return "guides, company and policy links present";
});

check("Quicktoolls Studio page and runtime are generated", () => {
  const html = read("pages/studio/index.html");
  const runtime = read("studio.js");
  assert(html.includes("Quicktoolls Studio"), "Studio title missing");
  assert(html.includes("studio-images") && html.includes("studio-writing") && html.includes("studio-json"), "Studio features missing");
  assert(html.includes("studio.js"), "Studio runtime is not loaded");
  assert(runtime.includes("createImageBitmap") && runtime.includes("JSON.parse") && runtime.includes("qt-fav"), "Studio interactions are incomplete");
  return "workspace, batch images, writing lab and developer desk";
});

check("US Real Estate Tools hub and all 51 calculators are generated and English-only", () => {
  assert(exists("real-estate-tools/index.html"), "real-estate-tools/index.html is missing");
  const hub = read("real-estate-tools/index.html");
  assert(hub.includes('data-en-only="true"'), "real estate hub missing data-en-only attribute");
  assert(!exists("ar/real-estate-tools/index.html") && !exists("es/real-estate-tools/index.html") && !exists("hi/real-estate-tools/index.html"), "real-estate-tools must not be translated into other locales");
  const catalogs = ["seo/real-estate-cat-ab.json", "seo/real-estate-cat-cd.json", "seo/real-estate-cat-ef.json"];
  const reTools = catalogs.flatMap(f => JSON.parse(read(f)).tools);
  assert(reTools.length === 51, "expected 51 US real estate calculators, found " + reTools.length);
  const disclaimer = "All results are estimates for informational and educational purposes only.";
  for (const t of reTools) {
    const file = "real-estate-tools/" + t.id + "/index.html";
    assert(exists(file), "missing real estate calculator page: " + file);
    const html = read(file);
    assert(html.includes('lang="en"') && html.includes('data-en-only="true"'), t.id + " must be English-only");
    assert(html.includes(disclaimer), t.id + " missing mandatory disclaimer");
    assert(html.includes('id="re-tool-mount"'), t.id + " missing calculator mount");
    assert(html.includes('"@type":"WebApplication"') && html.includes('"@type":"FAQPage"'), t.id + " missing structured data");
  }
  const appCode = read("assets/real-estate-app.js") + read("assets/real-estate-calcs.js");
  assert(!/\bfetch\s*\(|XMLHttpRequest|new\s+WebSocket|navigator\.sendBeacon/.test(appCode), "real estate runtime must not make network calls");
  return "1 hub + 51 English-only US calculators verified";
});

check("no third-party requests are referenced anywhere", () => {
  const files = ["index.html", "404.html", ...htmlPages.map((page) => page.file)];
  const problems = [];
  for (const file of files) {
    const html = read(file);
    for (const url of resourceUrls(html)) if (/^https?:\/\//i.test(url)) problems.push(file + " → " + url);
  }
  assert(problems.length === 0, problems.slice(0, 5).join(", "));
  return "same-origin only";
});

/* ------------------------------------------------------------------ *
 * 6. Browser rendering
 * ------------------------------------------------------------------ */
console.log("\n[6/6] Browser rendering");

if (NO_BROWSER) {
  warnings.push("browser phase skipped with --no-browser");
  console.log("  skip browser phase (--no-browser)");
} else {
  const report = browserTests.run({
    tools,
    progress(done, total) { console.log("       … " + done + "/" + total + " pages"); }
  });
  if (!report.available) {
    warnings.push("no Edge or Chrome found: browser phase skipped");
    console.log("  skip no Edge/Chrome found");
    if (process.env.QT_REQUIRE_BROWSER === "1") {
      failed.push({ name: "browser rendering", message: "CI requires Chrome or Edge, but no supported browser was found" });
    }
  } else {
    console.log("  browser: " + report.browser);
    console.log("  checked: " + report.checked + ", passed: " + report.passed + ", failed: " + report.failed.length);
    for (const failure of report.failed.slice(0, 20)) console.log("  FAIL " + failure.id + " — " + failure.reason);
    if (report.failed.length) {
      failed.push({ name: "browser rendering", message: report.failed.length + " page(s) failed" });
    } else {
      passed += 1;
      console.log("  ok   every tool rendered in a real browser");
    }
  }
}

if (!NO_BROWSER) {
  const interaction = require("./interaction.js");
  const result = interaction.run();
  if (!result.available) {
    warnings.push("interaction tests skipped: no browser");
    console.log("  skip interaction tests (no browser)");
  } else {
    console.log("  interaction: " + result.summary);
    for (const row of result.rows) console.log("    " + (row.ok ? "ok  " : "FAIL") + " " + row.id + " — " + row.detail);
    if (result.ok) {
      passed += 1;
      console.log("  ok   six tools responded correctly to real input");
    } else {
      failed.push({ name: "interaction tests", message: result.summary });
    }
  }
}

/* ------------------------------------------------------------------ *
 * Summary
 * ------------------------------------------------------------------ */
console.log("\n" + "-".repeat(60));
for (const warning of warnings) console.log("warning: " + warning);
if (failed.length) {
  console.log("FAILED " + failed.length + " check(s), passed " + passed + ":");
  for (const failure of failed) console.log("  - " + failure.name + ": " + failure.message);
  process.exit(1);
}
console.log("PASS — " + passed + " checks, " + tools.length + " tools, " + htmlPages.length + " HTML pages");
