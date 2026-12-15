#!/usr/bin/env node
/*!
 * Quicktoolls static site builder.
 *
 * Reads the browser modules (registry, tools, content, pages), validates them,
 * then writes index.html, tools/<id>/, categories/<category>/, pages/<slug>/,
 * 404.html, robots.txt, sitemap.xml and the web manifest.
 *
 * Usage:
 *   node build.js
 *   node build.js --base=https://owner.github.io/repo
 *
 * When baseUrl is empty the build still works: canonical links stay relative,
 * Open Graph URLs are omitted and sitemap.xml is not written, because a sitemap
 * with relative URLs would be invalid.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const load = require("./scripts/load.js");
const localeCatalog = require("./locales.js");
const LOCALES = localeCatalog.QT_LOCALES;
const LOCALE_ORDER = localeCatalog.QT_LOCALE_ORDER;
const SEO_LOCALE_ORDER = localeCatalog.QT_SEO_LOCALE_ORDER || ["en", "ar"];
const HREFLANG = {
  en: "en", ar: "ar", fr: "fr", es: "es", de: "de", pt: "pt-BR", tr: "tr",
  hi: "hi", zh: "zh-CN", ja: "ja", ko: "ko", ru: "ru", id: "id", bn: "bn", ur: "ur"
};
const OG_LOCALE = {
  en: "en_US", ar: "ar_AR", fr: "fr_FR", es: "es_ES", de: "de_DE", pt: "pt_BR", tr: "tr_TR",
  hi: "hi_IN", zh: "zh_CN", ja: "ja_JP", ko: "ko_KR", ru: "ru_RU", id: "id_ID", bn: "bn_BD", ur: "ur_PK"
};

const ROOT = __dirname;
const SITE_NAME = "Quicktoolls";
const BUILD_DATE = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "script-src 'self' 'wasm-unsafe-eval' https://www.googletagmanager.com https://pagead2.googlesyndication.com https://ep2.adtrafficquality.google https://fundingchoicesmessages.google.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://ep1.adtrafficquality.google",
  "font-src 'self'",
  "worker-src 'self' blob:",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://pagead2.googlesyndication.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://fundingchoicesmessages.google.com",
  "frame-src https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://ep2.adtrafficquality.google https://www.google.com https://fundingchoicesmessages.google.com",
  "media-src 'self' blob:",
  "form-action 'none'"
].join("; ");

const LOGO_SVG = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.1-3.1a6 6 0 0 1-7.9 7.9l-7 7a2.1 2.1 0 0 1-3-3l7-7a6 6 0 0 1 7.9-7.9z"/></svg>';
const SUN_SVG = '<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON_SVG = '<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const MENU_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
const SEARCH_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.4-3.4"/></svg>';
const SHIELD_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v6c0 4.4 3 7.7 7 9 4-1.3 7-4.6 7-9V6z"/><path d="m9 12 2 2 4-4"/></svg>';
const BOLT_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>';
const DEVICE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>';
const LOCK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';

const CAT_ICON = {
  text: "🔤", dev: "⚙️", calc: "🧮", conv: "🔁", time: "🕒", design: "🎨",
  image: "🖼️", pdf: "📄", data: "📊", life: "🧰", productivity: "✅"
};

const POPULAR = ["word-counter", "json-formatter", "image-tool", "avif-to-jpg", "pdf-merge", "percentage-calculator", "qr-code-generator"];
const HOME_FAQ = [
  ["Are all the tools free?", "Yes. Every tool is free to use, with no account, no trial and no paywall. There is nothing to install."],
  ["Are my files uploaded to a server?", "No. Text, images and PDFs are processed by JavaScript in your browser. The PDF and QR engines are served from this site, not from a third-party CDN, and there is no upload endpoint."],
  ["Do the tools work on a phone or tablet?", "Yes. Every page is responsive and the controls are touch friendly. Very large images may take longer on older phones because all processing happens on the device."],
  ["Do I need an account?", "No. There is no sign-up, no login and no email required. Preferences such as the theme and favourites are stored only in your browser."],
  ["Can I use the output commercially?", "The text and files you create are yours to use. Make sure you have the rights to the material you put in, especially images, fonts and documents."],
  ["Why do the tools need JavaScript?", "All processing happens in your browser, so JavaScript is the engine. Without it the pages remain readable, but the interactive tools cannot run."]
];

/* ------------------------------------------------------------------ *
 * Helpers
 * ------------------------------------------------------------------ */
function fail(message) {
  console.error("BUILD ERROR: " + message);
  process.exitCode = 1;
  throw new Error(message);
}

function esc(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

function clamp(value, max) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  const candidate = text.slice(0, max - 1);
  const sentenceEnds = Array.from(candidate.matchAll(/[.!?؟。！？।۔](?=\s|$)/g));
  const sentenceEnd = sentenceEnds.length ? sentenceEnds[sentenceEnds.length - 1].index : -1;
  if (sentenceEnd >= Math.floor(max * 0.55)) return candidate.slice(0, sentenceEnd + 1).trim();
  const wordEnd = candidate.lastIndexOf(" ");
  if (wordEnd >= Math.floor(max * 0.55)) {
    return candidate.slice(0, wordEnd).replace(/[,;:\-–—]+$/, "").trim() + "…";
  }
  // Never split a long word merely to satisfy a character budget.
  return text;
}

function jsonld(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}

function plural(count, one, many) {
  return count + " " + (count === 1 ? one : many);
}

function prettyDate(iso) {
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
  if (!match) return String(iso || "");
  return Number(match[3]) + " " + months[Number(match[2]) - 1] + " " + match[1];
}

function stripTags(html) {
  return String(html || "").replace(/<[^>]+>/g, " ").replace(/\{\{[A-Z_]+\}\}/g, " ").replace(/\s+/g, " ").trim();
}

function normalizeBase(value) {
  let base = String(value || "").trim().replace(/\/+$/, "");
  if (!base) return "";
  if (!/^https:\/\//i.test(base)) fail("baseUrl must start with https:// (got " + base + ")");
  if (/[?#\s]/.test(base)) fail("baseUrl must not contain a query string, a hash or spaces");
  try {
    const parsed = new URL(base);
    if (parsed.pathname === "/") base = parsed.origin;
  } catch (err) {
    fail("baseUrl is not a valid URL: " + base);
  }
  return base;
}

function detectBase(cfg) {
  const arg = process.argv.slice(2).find((item) => item.indexOf("--base=") === 0);
  if (arg) return normalizeBase(arg.slice("--base=".length));
  if (process.env.SITE_BASE_URL) return normalizeBase(process.env.SITE_BASE_URL);
  if (cfg && String(cfg.baseUrl || "").trim()) return normalizeBase(cfg.baseUrl);
  if (process.env.GITHUB_REPOSITORY) {
    const parts = process.env.GITHUB_REPOSITORY.split("/");
    const owner = (parts[0] || "").toLowerCase();
    const repo = parts[1] || "";
    if (owner && repo) {
      if (repo.toLowerCase() === owner + ".github.io") return normalizeBase("https://" + owner + ".github.io");
      return normalizeBase("https://" + owner + ".github.io/" + repo);
    }
  }
  return "";
}

function hashes() {
  const files = ["style.css", "theme.js", "ui.js", "app.js", "page.js", "registry.js", "tools.js", "tools2.js", "tools3.js", "tools4.js", "tools5.js", "locales.js", "tool-translations.js", "consent.js"];
  const out = {};
  for (const file of files) {
    const full = path.join(ROOT, file);
    if (fs.existsSync(full)) out[file] = crypto.createHash("sha1").update(fs.readFileSync(full)).digest("hex").slice(0, 8);
  }
  return out;
}

/* ------------------------------------------------------------------ *
 * Build
 * ------------------------------------------------------------------ */
function build(options) {
  options = options || {};
  let cfg = {};
  const cfgPath = path.join(ROOT, "site.json");
  if (fs.existsSync(cfgPath)) {
    try {
      cfg = JSON.parse(fs.readFileSync(cfgPath, "utf8").replace(/^\uFEFF/, ""));
    } catch (err) {
      fail("site.json is not valid JSON (" + err.message + ")");
    }
  }
  if (cfg.contactEmail && !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(String(cfg.contactEmail).trim())) {
    fail("site.json contactEmail is not a valid email address");
  }
  if (cfg.googleSiteVerification && !/^[\w-]+$/.test(String(cfg.googleSiteVerification))) {
    fail("site.json googleSiteVerification should contain only the content value");
  }
  if (cfg.googleAdSenseAccount && !/^ca-pub-\d{16}$/.test(String(cfg.googleAdSenseAccount).trim())) {
    fail("site.json googleAdSenseAccount must be a valid ca-pub ID with 16 digits");
  }

  const base = Object.prototype.hasOwnProperty.call(options, "base") ? normalizeBase(options.base) : detectBase(cfg);
  const abs = (p) => (base ? base + "/" + String(p || "") : "");
  const canonical = (p) => (base ? abs(p) : "./");
  const version = hashes();
  const v = (file) => (version[file] ? "?v=" + version[file] : "");
  const articleRoutes = (() => {
    try {
      const value = JSON.parse(fs.readFileSync(path.join(ROOT, "seo", "published-article-routes.json"), "utf8"));
      return new Set(Array.isArray(value) ? value : (value.routes || []));
    } catch (_) {
      return new Set();
    }
  })();

  const registry = load(ROOT);
  if (registry.missing.length) fail("missing source files: " + registry.missing.join(", "));
  const allTools = registry.tools;
  const tools = allTools.filter((tool) => tool.status !== "draft" && tool.status !== "hidden");
  const content = registry.content;
  const contentSeo = registry.contentSeo || {};
  for (const [id, extra] of Object.entries(contentSeo.en || {})) {
    const item = content[id];
    if (!item) continue;
    if (Array.isArray(extra.tips)) item.tips = extra.tips;
    if (Array.isArray(extra.faqAdd)) item.faq = item.faq.concat(extra.faqAdd);
  }
  const pages = registry.pagesEn && Object.keys(registry.pagesEn).length ? registry.pagesEn : registry.pages;
  const cats = Object.fromEntries(Object.entries(registry.catInfo).map(([key, category]) =>
    [key, { ...category, ...((LOCALES.en.categories || {})[key] || {}) }]
  ));
  const origin = registry.origin;
  const byId = {};
  tools.forEach((tool) => { byId[tool.id] = tool; });
  const catKeys = Object.keys(cats);
  const catTools = {};
  catKeys.forEach((key) => { catTools[key] = tools.filter((tool) => tool.cat === key); });

  const warnings = [];

  /* ------------------------------ validation ------------------------------ */
  if (!tools.length) fail("the registry contains no tools");
  if (new Set(allTools.map((tool) => tool.id)).size !== allTools.length) fail("duplicate tool ids in the registry");
  for (const tool of allTools) {
    if (!tool.id || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(tool.id)) fail("invalid tool id: " + tool.id);
    if (!tool.name || !tool.desc) fail("tool " + tool.id + " is missing a name or description");
    if (!cats[tool.cat]) fail("tool " + tool.id + " uses unknown category " + tool.cat);
    if (typeof tool.render !== "function") fail("tool " + tool.id + " has no render function");
    if (!origin[tool.id]) fail("tool " + tool.id + " is not defined in a tools module");
    if (!content[tool.id]) fail("missing editorial content for tool " + tool.id);
    const item = content[tool.id];
    if (!item.how || !item.who || !item.ex || !item.lim) fail("content for " + tool.id + " needs how, who, ex and lim");
    if (!Array.isArray(item.faq) || item.faq.some((pair) => !Array.isArray(pair) || pair.length !== 2)) {
      fail("content for " + tool.id + " has an invalid faq array");
    }
    for (const related of tool.related || []) {
      if (!byId[related]) fail(tool.id + " has unknown related tool " + related);
      if (related === tool.id) fail(tool.id + " lists itself as a related tool");
    }
    if (tool.desc.length > 180) warnings.push(tool.id + ": description is " + tool.desc.length + " characters (search engines truncate around 160)");
  }
  for (const key of Object.keys(content)) {
    if (!byId[key]) warnings.push("content.js has an entry for unknown or hidden tool " + key);
  }
  for (const key of catKeys) {
    if (!catTools[key].length) warnings.push("category " + key + " has no tools and will not be linked");
  }
  for (const file of ["assets/vendor/pdf-lib.min.js", "assets/vendor/qrcode.js"]) {
    if (!fs.existsSync(path.join(ROOT, file))) warnings.push("missing vendor file " + file + " (PDF and QR tools will fail until it is added)");
  }
  if (!base) warnings.push("baseUrl is empty: canonical links are relative, Open Graph URLs are omitted and sitemap.xml is skipped");
  if (!String(cfg.contactEmail || "").trim()) warnings.push("site.json contactEmail is empty: the contact page explains that no address is published yet");
  if (!String(cfg.operatorName || "").trim()) warnings.push("site.json operatorName is empty: legal pages say \"the owner of this website\"");
  if (!fs.existsSync(path.join(ROOT, "assets/og.png"))) warnings.push("assets/og.png is missing: social previews will not include an image");

  /* ------------------------------ shell ------------------------------ */
  function head(o) {
    const image = base && fs.existsSync(path.join(ROOT, "assets/og.png")) ? base + "/assets/og.png" : "";
    const ld = (o.ld || []).map((item) => '<script type="application/ld+json">' + jsonld(item) + "</script>").join("\n");
    const alternateLinks = SEO_LOCALE_ORDER.map((code) => '<link rel="alternate" hreflang="' + (HREFLANG[code] || code) + '" href="' + esc(base ? abs((code === "en" ? "" : code + "/") + String(o.path || "")) : "./") + '">').join("\n") +
      '<link rel="alternate" hreflang="x-default" href="' + esc(base ? abs(String(o.path || "")) : "./") + '">';
    const ogLocales = SEO_LOCALE_ORDER.filter((code) => code !== "en")
      .map((code) => '<meta property="og:locale:alternate" content="' + (OG_LOCALE[code] || code) + '">').join("\n");
    return "<!doctype html>\n" +
      '<html lang="en" dir="ltr" class="no-js" data-locale="en" data-root="' + esc(o.root) + '">\n' +
      "<head>\n" +
      '<meta charset="utf-8">\n' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
      '<meta http-equiv="Content-Security-Policy" content="' + esc(CSP) + '">\n' +
      "<title>" + esc(o.title) + "</title>\n" +
      '<meta name="description" content="' + esc(o.desc) + '">\n' +
      '<meta name="robots" content="' + (o.noindex ? "noindex,nofollow" : "index,follow,max-image-preview:large,max-snippet:-1") + '">\n' +
      '<meta name="color-scheme" content="light dark">\n' +
      '<meta name="theme-color" content="#f6f7fb" media="(prefers-color-scheme: light)">\n' +
      '<meta name="theme-color" content="#080b13" media="(prefers-color-scheme: dark)">\n' +
      '<meta name="generator" content="Quicktoolls static builder">\n' +
      (o.canonical === null ? "" : '<link rel="canonical" href="' + esc(o.canonical || canonical(o.path)) + '">\n' + alternateLinks + "\n") +
      '<meta property="og:type" content="' + esc(o.ogType || "website") + '">\n' +
      '<meta property="og:site_name" content="' + SITE_NAME + '">\n' +
      '<meta property="og:locale" content="' + OG_LOCALE.en + '">\n' +
      ogLocales + "\n" +
      '<meta property="og:title" content="' + esc(o.title) + '">\n' +
      '<meta property="og:description" content="' + esc(o.desc) + '">\n' +
      (base && o.canonical !== null ? '<meta property="og:url" content="' + esc(o.canonical || canonical(o.path)) + '">\n' : "") +
      (image ? '<meta property="og:image" content="' + esc(image) + '">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:image:alt" content="Quicktoolls — free browser-based tools">\n' : "") +
      '<meta name="twitter:card" content="' + (image ? "summary_large_image" : "summary") + '">\n' +
      '<meta name="twitter:title" content="' + esc(o.title) + '">\n' +
      '<meta name="twitter:description" content="' + esc(o.desc) + '">\n' +
      (image ? '<meta name="twitter:image" content="' + esc(image) + '">\n<meta name="twitter:image:alt" content="Quicktoolls — free browser-based tools">\n' : "") +
      (cfg.googleSiteVerification ? '<meta name="google-site-verification" content="' + esc(cfg.googleSiteVerification) + '">\n' : "") +
       (cfg.googleAdSenseAccount ? '<meta name="google-adsense-account" content="' + esc(cfg.googleAdSenseAccount) + '">\n' : "") +
      '<link rel="icon" href="' + o.root + 'assets/favicon.svg" type="image/svg+xml">\n' +
      '<link rel="manifest" href="' + o.root + 'manifest.webmanifest">\n' +
      '<script defer src="' + o.root + 'locales.js' + v("locales.js") + '"></script>\n' +
      '<script defer src="' + o.root + 'consent.js' + v("consent.js") + '"></script>\n' +
      '<script src="' + o.root + 'theme.js' + v("theme.js") + '"></script>\n' +
      '<link rel="stylesheet" href="' + o.root + 'style.css' + v("style.css") + '">\n' +
      '<link rel="stylesheet" href="' + o.root + 'assets/css/quicktoolls-v2.css">\n' +
      ld + "\n" +
      "</head>\n";
  }

  function header(root, current) {
    const links = [
      [root + "#directory", "All tools", "tools"],
      [root + "real-estate-tools/", "Real Estate", "real-estate"],
      [root + "categories/", "Categories", "categories"],
      [root + "articles/", "Articles and guides", "articles"],
      [root + "pages/studio/", "Studio", "studio"],
      [root + "pages/about/", "About", "about"],
      [root + "pages/contact/", "Contact", "contact"]
    ];
    const nav = links.map(([href, label, key]) =>
      '<a href="' + href + '"' + (current === key ? ' aria-current="page"' : "") + ">" + label + "</a>"
    ).join("");
    const mobile = links.map(([href, label]) => '<a href="' + href + '">' + label + "</a>").join("") +
      '<a href="' + root + 'pages/privacy/">Privacy</a>';
    const languageOptions = ["en", "es", "ar"].map((code) => '<option value="' + code + '">' + esc(LOCALES[code].native) + '</option>').join("");
    return '<a class="skip" href="#main">Skip to content</a>\n' +
      '<header class="site">\n' +
      '<div class="w nav">\n' +
      '<a class="logo" href="' + root + '" aria-label="' + SITE_NAME + ' home"><span class="logo-mark" aria-hidden="true">' + LOGO_SVG + "</span><span>Quick<b>toolls</b></span></a>\n" +
      '<nav class="nav-links" aria-label="Main">' + nav + "</nav>\n" +
      '<div class="nav-tools">\n' +
      '<label class="language-picker"><span class="language-label">Language</span><select id="locale-select" data-locale-select aria-label="Language">' + languageOptions + '</select></label>\n' +
      '<button type="button" class="icon-btn bookmark-btn" id="bookmark-toggle" aria-label="Add Quicktoolls to bookmarks" title="Add Quicktoolls to bookmarks"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4z"/></svg><span data-bookmark-label>Save</span></button>' + "\n" +
      '<button type="button" class="icon-btn" id="theme-toggle" aria-label="Switch theme" title="Switch theme">' + SUN_SVG + MOON_SVG + "</button>\n" +
      '<button type="button" class="icon-btn menu-btn" id="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">' + MENU_SVG + "</button>\n" +
      "</div>\n</div>\n" +
      '<div class="mobile-menu" id="mobile-menu">' + mobile + "</div>\n" +
      "</header>\n";
  }

  function footer(root) {
    const catLinks = catKeys.filter((key) => catTools[key].length)
      .map((key) => '<a href="' + root + 'categories/' + key + '/">' + esc(cats[key].name) + "</a>").join("");
    const popular = POPULAR.filter((id) => byId[id])
      .map((id) => '<a href="' + root + 'tools/' + id + '/">' + esc(byId[id].name) + "</a>").join("");
    return '<footer class="site">\n<div class="w">\n<div class="footer-grid">\n' +
      '<div class="footer-brand"><a class="logo" href="' + root + '"><span class="logo-mark" aria-hidden="true">' + LOGO_SVG + "</span><span>Quick<b>toolls</b></span></a>" +
      "<p>Free, browser-based tools for text, files, data and everyday calculations. No accounts and no uploads.</p>" +
      '<p><span class="badge"><span class="dot"></span>100% client-side</span></p></div>\n' +
      "<div><h3>Categories</h3>" + catLinks + '<a href="' + root + 'categories/">All categories</a></div>\n' +
      "<div><h3>Popular tools</h3>" + popular + "</div>\n" +
      "<div><h3>Site</h3>" +
      '<a href="' + root + 'real-estate-tools/">US Real Estate Tools</a>' +
      '<a href="' + root + 'pages/studio/">Studio</a>' +
      '<a href="' + root + 'pages/about/">About</a>' +
      '<a href="' + root + 'pages/contact/">Contact</a>' +
      '<a href="' + root + 'pages/privacy/">Privacy policy</a>' +
      '<a href="' + root + 'pages/terms/">Terms of use</a>' +
      '<a href="' + root + 'pages/cookies/">Cookie policy</a>' +
      '<a href="' + root + 'pages/accessibility/">Accessibility</a>' +
      '<a href="' + root + 'pages/disclaimer/">Disclaimer</a>' +
      '<a href="' + root + 'pages/editorial/">Editorial policy</a>' +
      "</div>\n</div>\n" +
      '<div class="footer-bottom"><p>© <span data-year>2026</span> ' + SITE_NAME + ". Free to use. Not affiliated with Google.</p>" +
      "<p>Built with plain HTML, CSS and JavaScript.</p></div>\n</div>\n</footer>\n";
  }

  function crumbs(items) {
    return '<nav class="crumbs" aria-label="Breadcrumb">' + items.map((item, index) =>
      (index ? '<span class="sep" aria-hidden="true">/</span>' : "") +
      (item.href ? '<a href="' + item.href + '">' + esc(item.label) + "</a>" : '<span aria-current="page">' + esc(item.label) + "</span>")
    ).join("") + "</nav>";
  }


  // Purpose-built inline SVGs keep every tool card visual, fast and self-contained.
  function toolArtwork(tool) {
    const glyphs = {
      "compress-image-to-50kb":"50K", "avif-to-jpg":"AVIF", "word-counter":"123", "case-converter":"Aa", "text-diff":"≠",
      "json-formatter":"{}", "base64":"64", "url-codec":"↗", "password-generator":"KEY",
      "percentage-calculator":"%", "age-calculator":"AGE", "date-calculator":"DATE", "unit-converter":"cm",
      "color-converter":"HEX", "image-tool":"IMG", "discount-calculator":"SALE", "sales-tax-calculator":"TAX",
      "tip-calculator":"TIP", "loan-calculator":"LOAN", "compound-interest-calculator":"APR", "line-tools":"LINE",
      "text-cleaner":"CLR", "uuid-generator":"UUID", "hash-generator":"#H", "csv-viewer":"CSV",
      "csv-json-converter":"⇄", "contrast-checker":"◐", "palette-generator":"PAL", "stopwatch-timer":"00",
      "checklist":"✓", "time-zone-converter":"UTC", "image-crop-rotate":"CROP", "image-watermark":"WM",
      "pdf-merge":"＋", "pdf-extract-pages":"EXT", "pdf-to-jpg":"PDF", "compress-pdf-to-100kb":"100K",
      "compress-pdf-to-200kb":"200K", "images-to-pdf":"IMG→PDF", "lorem-ipsum-generator":"LOREM",
      "slug-generator":"URL", "find-replace":"A↔B", "markdown-preview":"MD", "word-frequency":"FREQ",
      "regex-tester":".*", "jwt-decoder":"JWT", "html-entities":"&lt;", "timestamp-converter":"UNIX",
      "url-parser":"URL?", "number-base-converter":"2↔10", "qr-code-generator":"QR", "bmi-calculator":"BMI",
      "statistics-calculator":"Σ", "fraction-calculator":"½", "random-number-generator":"RND",
      "scientific-calculator":"π", "days-until":"D−", "business-days":"BIZ", "gradient-generator":"GRAD",
      "box-shadow-generator":"SHDW", "image-filters":"FX", "image-to-base64":"IMG64", "pdf-rotate":"↻",
      "password-strength":"SAFE", "random-picker":"PICK", "text-to-speech":"▶",
      "pdf-organize-pages":"SORT", "sign-pdf":"SIGN", "heic-to-jpg":"HEIC", "ocr-pdf":"OCR",
      "pdf-page-numbers":"123", "pdf-watermark":"STAMP", "pdf-metadata-remover":"META",
      "pdf-flattener":"FLAT", "pdf-split-by-size":"SPLIT", "image-resizer":"SIZE",
      "png-to-webp":"WEBP", "compress-image-to-100kb":"100K", "sql-formatter":"SQL",
      "xml-formatter":"XML", "html-minifier":"HTML", "css-minifier":"CSS"
    };
    const glyph = glyphs[tool.id] || "TOOL";
    const compact = glyph.length > 4;
    return '<svg viewBox="0 0 48 48" role="img" aria-label="' + esc(tool.name) + '" focusable="false">' +
      '<title>' + esc(tool.name) + '</title>' +
      '<rect x="3" y="3" width="42" height="42" rx="13" fill="var(--art-a)" opacity=".12"/>' +
      '<path d="M10 35.5h28" stroke="var(--art-a)" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>' +
      '<text x="24" y="' + (compact ? '27' : '29') + '" text-anchor="middle" fill="var(--art-a)" font-family="ui-rounded,system-ui,sans-serif" font-size="' + (compact ? '8.5' : '13') + '" font-weight="800" letter-spacing="-.45">' + glyph + '</text>' +
      '<circle cx="37" cy="11" r="3" fill="var(--art-a)" opacity=".7"/>' +
      '</svg>';
  }

  function card(tool, root) {
    const cat = cats[tool.cat];
    return '<article class="card" data-tool-card data-id="' + tool.id + '" data-cat="' + tool.cat + '" data-name="' + esc(tool.name) +
      '" data-desc="' + esc(tool.desc) + '" data-kw="' + esc(tool.kw || "") + '" data-added="' + esc(tool.added || "") + '">' +
      '<div class="card-art" aria-hidden="true"><span class="art-orbit art-orbit-one"></span><span class="art-orbit art-orbit-two"></span><span class="ic">' + toolArtwork(tool) + '</span><span class="art-label">' + esc(cat.short) + '</span><span class="art-spark art-spark-one">✦</span><span class="art-spark art-spark-two">✧</span></div>' +
      '<a class="title" href="' + root + "tools/" + tool.id + '/">' + esc(tool.name) + "</a>" +
      "<p>" + esc(tool.desc) + "</p>" +
      '<div class="meta"><span>' + esc(cat.short) + '</span><span aria-hidden="true">→</span></div>' +
      "</article>";
  }

  function catCard(key, root) {
    return '<a class="cat-card" href="' + root + "categories/" + key + '/">' +
      '<span class="cat-icon" aria-hidden="true">' + (CAT_ICON[key] || "•") + "</span>" +
      "<h3>" + esc(cats[key].name) + "</h3><p>" + esc(cats[key].blurb) + "</p>" +
      '<span class="cat-count">' + plural(catTools[key].length, "tool", "tools") + " →</span></a>";
  }

  function faqHtml(list) {
    return '<div class="faq">' + list.map((pair) =>
      "<details><summary>" + esc(pair[0]) + "</summary><p>" + esc(pair[1]) + "</p></details>"
    ).join("") + "</div>";
  }

  function kvHtml(pairs) {
    return '<dl class="kv">' + pairs.map((pair) => "<dt>" + esc(pair[0]) + "</dt><dd>" + pair[1] + "</dd>").join("") + "</dl>";
  }

  function breadcrumbLd(items) {
    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((item, index) => {
        const node = { "@type": "ListItem", position: index + 1, name: item.name };
        if (base) node.item = abs(item.path || "");
        return node;
      })
    };
  }

  function faqLd(list) {
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: list.map((pair) => ({
        "@type": "Question",
        name: pair[0],
        acceptedAnswer: { "@type": "Answer", text: pair[1] }
      }))
    };
  }

  function pageHtml(o) {
    const scripts = String(o.scripts || "").replace(/<script src=/g, "<script defer src=");
    return head(o) + "<body" + (o.bodyAttrs ? " " + o.bodyAttrs : "") + ">\n" + header(o.root, o.current) + '<main id="main">' + o.body + "</main>\n" + footer(o.root) + scripts + "</body>\n</html>\n";
  }

  /* ------------------------------ home ------------------------------ */
  const homeTitle = "Free Online Tools for Text, PDF & Images | " + SITE_NAME;
  const homeDesc = clamp(tools.length + " free online tools for text, images, PDFs and calculations. No sign-up or daily quota. Fast browser-based tools designed with privacy in mind.", 158);
  const homeLd = [{
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    description: homeDesc,
    inLanguage: "en",
    ...(base ? {
      url: abs(""),
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: abs("?q={search_term_string}") },
        "query-input": "required name=search_term_string"
      }
    } : {})
  }, ...(base ? [{
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: base + "/",
    logo: { "@type": "ImageObject", url: base + "/assets/icon.svg" },
    description: homeDesc
  }] : []),
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: homeTitle,
    description: homeDesc,
    inLanguage: "en",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: POPULAR.filter((id) => byId[id]).map((id, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: byId[id].name,
        url: base ? abs("tools/" + id + "/") : undefined
      }))
    }
  }, {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQ.map((pair) => ({
      "@type": "Question",
      name: pair[0],
      acceptedAnswer: { "@type": "Answer", text: pair[1] }
    }))
  }];

  const chips = '<a class="chip is-active" href="#directory" data-filter-cat="" aria-current="true">All <span class="count">' + tools.length + "</span></a>" +
    catKeys.filter((key) => catTools[key].length).map((key) =>
      '<a class="chip" href="categories/' + key + '/" data-filter-cat="' + key + '">' + esc(cats[key].short) + ' <span class="count">' + catTools[key].length + "</span></a>"
    ).join("");

  const whatsappHomeCard = '<article class="card whatsapp-feature-card" data-tool-card data-id="whatsapp-chat-analyzer" data-cat="life" data-name="WhatsApp Chat Analyzer" data-desc="Analyze WhatsApp group chats, find funny awards and create a shareable Wrapped story. Private, free and processed on your device." data-kw="whatsapp chat analyzer, whatsapp wrapped, whatsapp group analyzer, chat statistics, whatsapp summary" data-added="2026-12-13"><a class="card-art whatsapp-feature-art" href="whatsapp-chat-analyzer/" aria-label="Open WhatsApp Chat Analyzer"><img src="assets/whatsapp-wrapped/cover.svg" alt="WhatsApp chat analyzer preview" loading="lazy" width="640" height="360"></a><a class="title" href="whatsapp-chat-analyzer/">WhatsApp Chat Analyzer &amp; Wrapped 2026</a><p>Discover who chats the most, peak group hours and funny awards. Create a shareable chat summary — your messages stay on your device.</p><div class="meta"><span>Privacy · Chat</span><span aria-hidden="true">→</span></div></article>';
  const popularHomeLinks = whatsappHomeCard + POPULAR.filter((id) => byId[id]).map((id) =>
    card(byId[id], "")
  ).join("");
  const homeCategoryLinks = '<span class="home-category-links">' + catKeys.filter((key) => catTools[key].length).map((key) =>
    '<a href="categories/' + key + '/">' + esc(cats[key].name) + '</a>'
  ).join("") + '</span>';

  const homeBody =
    '<section class="hero"><div class="w">' +
    '<span class="badge"><span class="dot"></span>Free · no sign-up · nothing uploaded</span>' +
    "<h1>Free online tools.<br><span class=\"grad\">Zero uploads.</span></h1>" +
    '<p class="lede">' + tools.length + " free tools for text, images, PDFs, data and calculations. Everything runs on your device, so nothing you paste or open is sent to a server.</p>" +
    '<form class="search js-only" role="search" action="/" method="get">' + SEARCH_SVG +
    '<input id="tool-search" type="search" name="q" placeholder="Search ' + tools.length + ' tools — try “PDF”, “JSON” or “BMI”" aria-label="Search tools" autocomplete="off" spellcheck="false">' +
    '<button type="submit" class="search-submit" aria-label="Search tools">Search</button><kbd>/</kbd></form>' +
    '<div class="hero-stats">' +
    "<span>" + BOLT_SVG + "<b>" + tools.length + "</b> tools</span>" +
    "<span>" + SHIELD_SVG + "<b>0</b> uploads</span>" +
    "<span>" + LOCK_SVG + "<b>0</b> accounts</span>" +
    "<span>" + DEVICE_SVG + "<b>11</b> categories</span>" +
    "</div></div></section>" +
    '<section class="w section popular-home" aria-labelledby="popular-home-title"><div class="section-head"><div><h2 id="popular-home-title">Popular tools</h2><p>Quick links to useful free online tools.</p></div></div><nav class="grid popular-tool-grid" aria-label="Popular tools">' + popularHomeLinks + '</nav></section>' +
    '<section class="w section articles-promo" aria-labelledby="articles-promo-title"><a class="articles-promo-card" href="articles/"><span class="articles-promo-icon" aria-hidden="true">✦</span><span class="articles-promo-copy"><strong id="articles-promo-title">Articles and guides</strong><span>Practical tips, step-by-step guides, and answers to everyday digital tasks.</span></span><span class="articles-promo-arrow" aria-hidden="true">↗</span></a></section>' +
    '<section class="w section re-home-promo" data-en-only-block="true" aria-labelledby="re-home-promo-title"><a class="re-home-promo-card" href="real-estate-tools/"><span class="re-home-promo-icon" aria-hidden="true">$</span><span class="re-home-promo-copy"><strong id="re-home-promo-title">US Real Estate Tools — 51 Free Calculators</strong><span>Mortgages, FHA/VA/USDA loans, property taxes, closing costs, rental ROI, Cap Rate, DSCR, BRRRR, rent vs. buy, and lot converters for the US market.</span></span><span class="re-home-promo-arrow" aria-hidden="true">↗</span></a></section>' +
    '<section class="w section" id="directory">' +
    '<div class="section-head"><div><h2>Browse every tool</h2><p>Filter by category or search by name, task or keyword.</p></div></div>' +
    '<div class="chips">' + chips + "</div>" +
    '<div class="toolbar js-only">' +
    '<label class="field"><span class="field-label">Sort by</span><select id="tool-sort"><option value="az">Name A–Z</option><option value="new">Newest first</option></select></label>' +
    '<label class="check"><input type="checkbox" id="fav-only"> <span>Favourites only</span></label>' +
    '<span class="result-count" id="result-count">' + tools.length + " tools</span></div>" +
    '<noscript><p class="msg warn">JavaScript is off, so search and sorting are hidden. All ' + tools.length + " tools are listed below.</p></noscript>" +
    '<div class="grid" id="tool-grid">' + tools.map((tool) => card(tool, "")).join("") +
    '<div class="empty" id="empty-state" hidden><b>No tools match that search.</b><p>Try a shorter word, or clear the filters.</p></div></div>' +
    "</section>" +
    '<section class="w section"><div class="section-head"><div><h2>Free online tools, built for privacy and speed</h2><p>Small, focused pages instead of an app you have to trust.</p></div></div>' +
    '<div class="cat-grid">' +
    '<div class="cat-card"><span class="cat-icon" aria-hidden="true">' + SHIELD_SVG + "</span><h3>Private by design</h3><p>Text is processed in your browser\'s memory, images are handled on a canvas, and PDF files use an engine served from this site. Your files are processed on your device, not uploaded to Quicktoolls.</p></div>" +
    '<div class="cat-card"><span class="cat-icon" aria-hidden="true">' + BOLT_SVG + "</span><h3>No account. No daily quota.</h3><p>Open a tool and get started. No sign-up, email address or account is required, and there is no daily usage quota or countdown before downloads.</p></div>" +
    '<div class="cat-card"><span class="cat-icon" aria-hidden="true">' + DEVICE_SVG + "</span><h3>Fast on every screen</h3><p>Lightweight, static pages load quickly without a large app framework. Use Quicktoolls on your phone, tablet or desktop.</p></div>" +
    "</div></section>" +
    '<section class="w section home-seo-copy"><div class="section-head"><div><h2>Free online tools for everyday tasks</h2><p>Find the right tool, learn what it does and move between related tasks.</p></div></div>' +
    '<p>Quicktoolls brings together free online tools for text editing, developer utilities, calculators, unit conversion, date and time, image editing, PDF tasks and data conversion. Each tool has its own page with practical instructions, clear limitations and links to related tools. Processing takes place in your browser for supported tasks, so your files are not uploaded to Quicktoolls.</p>' +
    '<p>Explore the <a href="categories/">all tool categories</a>: ' + homeCategoryLinks + '. You can also start with popular tools above, then follow the related-tool links on each tool page to complete the next step in your workflow.</p></section>' +
    '<section class="w section"><div class="section-head"><div><h2>Questions, answered</h2><p>The short version before you trust a tool with a file.</p></div></div>' + faqHtml(HOME_FAQ) + "</section>";

  const home = pageHtml({
    root: "",
    current: "tools",
    title: homeTitle,
    desc: homeDesc,
    path: "",
    ld: homeLd,
    body: homeBody,
    scripts: '<script src="ui.js' + v("ui.js") + '"></script><script src="app.js' + v("app.js") + '"></script>'
  });

  /* ------------------------------ categories index ------------------------------ */
  const catIndexBody =
    '<div class="w">' + crumbs([{ label: "Home", href: "" }, { label: "Categories" }]) +
    '<header class="page-head"><h1>Free online tools by category</h1><p class="lede">' + tools.length + " tools grouped by the job they do. Every tool is free and runs in your browser.</p></header>" +
    '<div class="cat-grid">' + catKeys.filter((key) => catTools[key].length).map((key) => catCard(key, "../")).join("") + "</div>" +
    '<section class="section"><div class="section-head"><h2>Not sure where to start?</h2><p>These are the tools people open most often.</p></div>' +
    '<div class="grid">' + POPULAR.filter((id) => byId[id]).map((id) => card(byId[id], "../")).join("") + "</div></section></div>";

  const catIndex = pageHtml({
    root: "../",
    current: "categories",
    title: "Free Online Tools by Category — " + tools.length + " Tools | " + SITE_NAME,
    desc: clamp("Browse " + tools.length + " free browser-based tools by category: text, developer, calculators, converters, date and time, design, images, PDF, data and everyday utilities.", 158),
    path: "categories/",
    ld: [{
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Free online tools by category",
      description: "Every Quicktoolls category.",
      inLanguage: "en",
      ...(base ? { url: abs("categories/") } : {})
    }, breadcrumbLd([{ name: "Home", path: "" }, { name: "Categories", path: "categories/" }])],
    body: catIndexBody,
    scripts: '<script src="../ui.js' + v("ui.js") + '"></script>'
  });

  /* ------------------------------ category pages ------------------------------ */
  const categoryGuide = {
    text: ["Use free online text tools to prepare, understand and improve written content without switching apps. Count words and characters, clean copied text, change letter case, compare drafts and organise wording for school, work, publishing or everyday communication. Each tool is designed for a specific task and runs in your browser, so you can get a quick result without creating an account or uploading text.", "Check length and readability, change letter case, compare drafts and prepare text before publishing or sharing.", "Choose a tool based on the result you need: counting, cleanup, conversion or comparison. Review the output before using it."],
    dev: ["Use browser-based developer tools for common coding and data tasks, from formatting structured content to encoding values and inspecting URLs. Validate JSON, encode or decode Base64, calculate hashes, test regular expressions and inspect URL components before using them in an application. These free utilities help with quick checks and routine development work; avoid entering passwords, API keys or confidential production data.", "Format and validate JSON, encode or decode Base64, calculate hashes, test regular expressions and inspect URL components.", "Use the tool that matches the data format, and never paste passwords, API keys or private production data into an online utility."],
    calc: ["Explore free online calculators for percentages, everyday money questions and common numerical checks. Estimate discounts, compare prices, calculate percentage changes, work through interest examples and review statistical values with clear inputs and instant results. Select the calculator that matches your question, enter values with the correct units and use the result as a practical estimate. Verify important financial or professional decisions independently.", "Estimate discounts, compare prices, calculate percentages and explore payment or statistical values with clear inputs.", "Enter values with the correct units and treat estimates as planning aids; verify important financial decisions independently."],
    conv: ["Convert measurements between common units with quick, consistent results for study, work, travel and daily life. Switch between length, mass, temperature, area, volume, speed, data and other supported measurement units without looking up manual formulas. Choose the source and target units carefully, enter the value and review the converted result before using it in a calculation or document.", "Switch between length, mass, temperature, data and other supported measurement units without manual formulas.", "Confirm the source and target units before converting, especially when similar abbreviations represent different quantities."],
    time: ["Make date and time calculations easier with free tools for planning, scheduling and understanding time differences. Calculate ages and date intervals, compare time zones, count working days, and create countdowns for upcoming events or deadlines. Check the selected date, time zone, weekends and holiday assumptions before relying on a result for travel, payroll, project planning or an important appointment.", "Calculate ages and date intervals, compare time zones, count working days and create countdowns for upcoming events.", "Check the selected date, time zone and calendar assumptions before relying on a result for travel or deadlines."],
    design: ["Create, convert and inspect colour values for websites, interfaces, presentations and visual projects. Convert between common colour formats, build coordinated palettes, preview CSS gradients, generate box-shadow values and check contrast between foreground and background colours. Use these tools while designing or refining a page, then test the final colours on the actual screen and background where people will see them.", "Convert colour formats, build coordinated palettes, preview gradients and generate CSS box-shadow values.", "Check colour contrast and test the result on the actual background where your design will appear."],
    image: ["Prepare images directly on your device with browser tools for common editing, resizing and format tasks. Crop, rotate, compress, resize and convert images before using them on websites, in documents, forms or messages. Choose dimensions and output quality that suit the destination, keep an original copy before editing and review the exported image to make sure it remains clear and correctly oriented.", "Resize, crop, compress and convert images before using them on websites, in documents or in messages.", "Keep an original copy before editing and review dimensions and image quality after exporting."],
    pdf: ["Handle common PDF tasks in your browser when you need to organise, compress or prepare document pages. Merge files, extract selected pages, rotate documents, add page numbers, remove metadata and reduce file size for online forms or email attachments. Review the output before sharing it, especially after strong compression, and keep an original copy when you need selectable text, links or form fields.", "Compress PDFs toward upload limits such as 100 KB or 200 KB, merge documents, extract or rotate pages and create PDFs without a desktop editor.", "Strong size-target compression turns pages into images, so keep your original when selectable text, links or form fields matter."],
    data: ["Work with tabular and structured data using simple browser tools for viewing, checking and converting common formats. Open CSV files as searchable tables, inspect rows and columns, and convert records between CSV and JSON for spreadsheets, scripts or data workflows. Before importing a result elsewhere, check delimiters, headers, character encoding and data types so values are interpreted correctly.", "Inspect CSV content and convert records between CSV and JSON for spreadsheets, scripts and data workflows.", "Check delimiters, headers, character encoding and data types before importing converted files into another system."],
    life: ["Find small everyday utilities for quick tasks that do not need a dedicated app, installation or account. Generate passwords and QR codes, make random selections, check useful values and use supported browser features such as speech tools. Review generated results before sharing them, store passwords in a trusted password manager and verify QR destinations before opening unfamiliar links.", "Generate passwords and QR codes, make random selections and use supported browser speech features.", "Store generated passwords safely, verify QR destinations before opening them and check browser permissions for speech."],
    productivity: ["Boost everyday organisation with free browser-based productivity tools for planning tasks, tracking time and keeping simple routines on track. Use checklists to break projects into manageable actions, timers and stopwatches to structure focused work sessions, and date calculators to plan deadlines or count days between events. These lightweight tools work without an account, making it easy to start a task, monitor progress and return to your work.", "Use timers and checklists to break work into manageable steps, track sessions and remember simple actions.", "Choose realistic time blocks, take breaks when needed and keep important task details backed up elsewhere."]
  };
  const categoryPages = {};
  const categorySeoTitles = {
    text: (count) => "Free Online Text Tools — " + count + " Tools | Quicktoolls",
    dev: (count) => "Free Online Developer Tools — " + count + " Tools | Quicktoolls",
    calc: (count) => "Free Online Calculators — " + count + " Tools | Quicktoolls",
    conv: (count) => "Free Unit Converter — " + count + (count === 1 ? " Tool" : " Tools") + " | Quicktoolls",
    time: (count) => "Date and Time Tools — " + count + " Free Tools | Quicktoolls",
    design: (count) => "Color and Design Tools — " + count + " Free Tools | Quicktoolls",
    image: (count) => "Free Image Tools Online — " + count + " Tools | Quicktoolls",
    pdf: (count) => "PDF Tools Online — " + count + " Free Tools | Quicktoolls",
    data: (count) => "CSV and JSON Tools — " + count + " Free Tools | Quicktoolls",
    life: (count) => "Everyday Online Tools — " + count + " Free Tools | Quicktoolls",
    productivity: () => "Free Online Productivity Tools – Timers, Checklists & More | Quicktoolls"
  };
  for (const key of catKeys) {
    if (!catTools[key].length) continue;
    const cat = cats[key];
    const list = catTools[key];
    const latest = list.map((tool) => tool.updated || tool.added || BUILD_DATE).sort().pop();
    const body =
      '<div class="w">' + crumbs([{ label: "Home", href: "../../" }, { label: "Categories", href: "../../categories/" }, { label: cat.name }]) +
      '<header class="page-head"><span class="badge">' + plural(list.length, "tool", "tools") + "</span><h1>" + esc(cat.name) + "</h1><p class=\"lede\">" + esc(cat.blurb) + "</p></header>" +
      '<section class="category-guide" data-category-guide="' + key + '"><p class="guide-intro">' + esc(categoryGuide[key][0]) + '</p><h2>Popular tasks</h2><p class="guide-use">' + esc(categoryGuide[key][1]) + '</p><h2>Choosing the right tool</h2><p class="guide-tip">' + esc(categoryGuide[key][2]) + '</p></section>' +
      '<div class="grid">' + list.map((tool) => card(tool, "../../")).join("") + "</div>" +
      '<section class="section"><div class="section-head"><h2>Other categories</h2><p>Jump to another group of tools.</p></div><div class="chips">' +
      catKeys.filter((other) => other !== key && catTools[other].length).map((other) =>
        '<a class="chip" href="../../categories/' + other + '/">' + esc(cats[other].short) + ' <span class="count">' + catTools[other].length + "</span></a>"
      ).join("") + "</div></section></div>";

    categoryPages[key] = pageHtml({
      root: "../../",
      current: "categories",
      title: categorySeoTitles[key] ? categorySeoTitles[key](list.length) : cat.name + " — " + plural(list.length, "Free Online Tool", "Free Online Tools") + " | " + SITE_NAME,
      desc: clamp(cat.blurb + " " + categoryGuide[key][0], 158),
      path: "categories/" + key + "/",
      ld: [{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: cat.name,
        description: cat.blurb,
        inLanguage: "en",
        ...(base ? { url: abs("categories/" + key + "/") } : {}),
        mainEntity: {
          "@type": "ItemList",
          itemListElement: list.map((tool, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: tool.name,
            identifier: tool.id,
            ...(base ? { url: abs("tools/" + tool.id + "/") } : {})
          }))
        }
      }, breadcrumbLd([{ name: "Home", path: "" }, { name: "Categories", path: "categories/" }, { name: cat.name, path: "categories/" + key + "/" }])],
      body,
      scripts: '<script src="../../ui.js' + v("ui.js") + '"></script>'
    });
  }

  function wordCount(value) { return String(value || "").trim().split(/\s+/).filter(Boolean).length; }
  const SEO_TAILS = {
    "bmi-calculator": "See the healthy weight range for your height.",
    "box-shadow-generator": "Adjust offset, blur, spread and colour, preview live, then copy the CSS rule.",
    "color-converter": "Copy any value, explore tints and shades, or check contrast.",
    "compound-interest-calculator": "Enter a starting balance, monthly deposit, rate and years to see the final value.",
    "contrast-checker": "See the ratio and adjust colours until both pass.",
    "css-minifier": "Paste a stylesheet, then copy the compressed CSS.",
    "csv-json-converter": "Paste or upload a file and download the converted result.",
    "days-until": "Pick a future date to see the remaining days, hours and minutes.",
    "find-replace": "Paste text, set options, preview matches and copy the result.",
    "gradient-generator": "Tweak colour stops and angle, preview live and copy the CSS.",
    "hash-generator": "Paste text or choose a file, then compare the checksum.",
    "html-entities": "Paste markup or text, choose encode or decode, and copy the result.",
    "image-crop-rotate": "Upload a photo, set the crop box, rotate or flip it, then download the PNG.",
    "image-filters": "Upload a photo, adjust the controls, compare and download it.",
    "image-to-base64": "Paste a data URI or choose an image, then copy the code or save the file.",
    "image-watermark": "Upload a photo, type your text, set opacity and position, then download it.",
    "jwt-decoder": "Paste a token to inspect its header, payload and expiry without sending it.",
    "line-tools": "Paste a list, choose the operation and copy or download the cleaned result.",
    "lorem-ipsum-generator": "Choose paragraphs, sentences or words, set the count and copy the text.",
    "markdown-preview": "Type or paste Markdown, check the sanitised preview, then copy the HTML.",
    "number-base-converter": "Enter a value, pick the source and target bases, and copy the result.",
    "palette-generator": "Copy the hex codes or export a palette for your next design.",
    "password-generator": "Choose length and character sets, then copy the password.",
    "password-strength": "See entropy, character variety and estimated crack time as you type.",
    "random-picker": "Paste names, set the number of picks and let the tool choose fairly.",
    "regex-tester": "See matches, positions and captured groups as you type.",
    "sales-tax-calculator": "Enter a price and rate to see the tax amount and final total.",
    "scientific-calculator": "Use degrees or radians and keep a history of recent calculations.",
    "slug-generator": "Paste a title, choose a separator and remove stop words if needed.",
    "sql-formatter": "Paste a query, choose the dialect and copy the formatted SQL.",
    "statistics-calculator": "Paste numbers to see the five-number summary and a quick distribution check.",
    "stopwatch-timer": "Start, pause and record laps, or set a countdown with a gentle beep.",
    "text-to-speech": "Choose a voice, adjust speed and pitch, then play or pause the reading.",
    "time-zone-converter": "Pick two zones, choose a date and time, and compare the result.",
    "timestamp-converter": "Paste a timestamp or pick a date to convert it both ways.",
    "tip-calculator": "Enter the bill, tip percentage and party size to see each share.",
    "url-codec": "Paste a URL or parameter, choose encode or decode, and copy it.",
    "uuid-generator": "Choose how many you need, then copy the list or download it.",
    "word-frequency": "Paste text to see common words, phrases and their share of the total.",
    "xml-formatter": "Paste XML to validate it, choose indentation and copy the result.",
  };
  const TOOL_META = {
    "word-counter": {
      title: "Word Counter & Character Count Online | Quicktoolls",
      desc: "Count words, characters, sentences, paragraphs, and reading time in real time. Free, private online word counter with no signup required."
    },
    "text-diff": {
      title: "Text Diff Checker \u2014 Compare Text Online | Quicktoolls",
      desc: "Compare two text blocks or code files side by side and highlight every difference instantly. Free, fast, and 100% private in-browser tool."
    },
    "base64": {
      title: "Base64 Encode & Decode Online Free | Quicktoolls",
      desc: "Encode text to Base64 or decode Base64 strings to plain text in seconds. Supports UTF-8 and runs locally in your browser for full privacy."
    },
    "json-formatter": {
      title: "JSON Formatter & Validator Online Free | Quicktoolls",
      desc: "Format, validate, and beautify JSON data online with syntax highlighting and instant error detection. 100% client-side privacy."
    },
    "business-days": {
      title: "Business Days Calculator: 5, 10, 15 & 30 Days | Quicktoolls",
      desc: "Add 5, 10, 15 or 30 business days from today, or count working days between dates. Exclude weekends and add custom holidays with this free calculator.",
      h1: "Business Days Calculator",
      lede: "Add common working-day periods from today or count business days between two dates. Exclude weekends and enter the holidays that apply to your schedule."
    },
    "date-calculator": {
      title: "Online Date Calculator – Days Between Dates | Quicktoolls",
      desc: "Use this online date calculator to find days between dates or add and subtract days, weeks, months and years. See the exact date and weekday instantly.",
      h1: "Online Date Calculator"
    },
    "checklist": {
      title: "Checklist Maker – Create & Track To-Do Lists | Quicktoolls",
      desc: "Create a custom checklist, add tasks, track completion and export your list as text. Your checklist is saved in this browser and does not sync to a server.",
      h1: "Online Checklist Maker"
    },
    "case-converter": {
      title: "Text Case Converter – Uppercase & Lowercase | Quicktoolls",
      desc: "Convert text to uppercase, lowercase, title case, sentence case, camelCase, snake_case and more. Preview, copy or download the result in your browser.",
      h1: "Text Case Converter"
    },
    "url-parser": {
      title: "URL Parser – Query Parameters & Components | Quicktoolls",
      desc: "Parse URLs online and inspect protocol, hostname, port, path, fragment, and decoded query parameters. Free browser-based URL parser."
    },
    "pdf-organize-pages": {
      title: "Organize PDF Pages Online – Reorder & Rotate | Quicktoolls",
      desc: "Reorder, rotate, duplicate or delete PDF pages in your browser. Download a new PDF without installation. Free and private.",
      h1: "Organize PDF Pages"
    },
    "pdf-merge": {
      title: "Merge PDF Online Free — Combine PDF Files | Quicktoolls",
      desc: "Combine several PDF files into one document, set the page order and download the merged PDF. Free, private and processed in your browser — no uploads.",
      h1: "Merge PDF Files Online Free"
    },
    "percentage-calculator": {
      title: "Percentage Calculator – Increase & Decrease | Quicktoolls",
      desc: "Calculate percentages, percentage increase, decrease and discounts in seconds. Free online percentage calculator with instant results and no sign-up.",
      h1: "Free Online Percentage Calculator"
    },
    "date-calculator": {
      title: "Date Calculator – Days Between Dates | Quicktoolls",
      desc: "Calculate days between dates or add and subtract time. Free online date calculator with instant, private results and no sign-up.",
      h1: "Date Calculator for Days Between Dates"
    },
    "csv-viewer": {
      title: "CSV Viewer Online – Open & Search Files | Quicktoolls",
      desc: "Open CSV files in a searchable table in your browser. No Excel or sign-up needed. Private, client-side CSV viewing with a 20 MB file limit.",
      h1: "Free Online CSV Viewer"
    },
    "image-tool": {
      title: "Compress Image Online Free — Resize & Convert | Quicktoolls",
      desc: "Compress, resize and convert JPG, PNG, WebP and AVIF images in your browser. Set a target size or quality and download the result. Free and private.",
      h1: "Compress Image Online Free"
    },
    "unit-converter": {
      title: "Free Online Unit Converter \u2014 Instant | Quicktoolls",
      desc: "Convert length, weight, temperature, volume, speed, and area with instant precision. Clean, fast, private online converter with no signup."
    },
    "qr-code-generator": {
      title: "Free QR Code Generator – Create & Download | Quicktoolls",
      desc: "Generate static QR codes for URLs, Wi-Fi, text, email and contacts. Customize colors and download PNG or SVG. Free, with no sign-up.",
      h1: "Free QR Code Generator"
    },
    "checklist": {
      title: "Free Checklist Maker – Create & Print Lists | Quicktoolls",
      desc: "Create and manage free online checklists for daily tasks, travel and projects. Check off items and export a text copy. No account required.",
      h1: "Free Online Checklist Maker"
    },
        "find-replace": {
      title: "Find & Replace Text Online | Quicktoolls",
      desc: "Find and replace words, phrases or regex patterns in text. Use case-sensitive or whole-word matching for quick bulk edits. Free and browser-based.",
      h1: "Find and Replace Text Online"
    },
    "text-cleaner": {
      title: "Free Online Text Cleaner \u2014 Fix Spaces | Quicktoolls",
      desc: "Clean messy text in one click. Remove extra spaces, empty lines, duplicate lines, and unwanted formatting instantly in your browser.",
      h1: "Text Cleaner"
    },
    "stopwatch-timer": {
      title: "Online Stopwatch & Countdown Timer – Free | Quicktoolls",
      desc: "Use a free online stopwatch with lap times or set a countdown with presets and an alert. Start, pause and reset instantly in your browser."
    },
    "url-codec": {
      title: "URL Encode & Decode Online Free Tool | Quicktoolls",
      desc: "Encode or decode URLs, query parameters, and special characters safely in one click. Fast, free, and processed privately in your browser."
    },
    "password-generator": {
      title: "Random Password Generator \u2014 Secure | Quicktoolls",
      desc: "Generate strong, random passwords with custom length, symbols, and numbers. Created locally in your browser so passwords never leave."
    },
    "case-converter": {
      title: "Text Case Converter – Uppercase & Lowercase | Quicktoolls",
      desc: "Convert text to UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case and more. Free, fast and browser-based.",
      h1: "Free Text Case Converter"
    },
    "url-parser": {
      title: "URL Parser Online — Parse URL Components | Quicktoolls",
      desc: "Parse a URL's protocol, host, port, path, fragment and decoded query parameters. Copy query data as JSON; the destination is never fetched.",
      h1: "URL Parser Online"
    },
    "pdf-metadata-remover": {
      title: "PDF Metadata Remover Online | Quicktoolls",
      desc: "Remove common PDF metadata in your browser and download a cleaned copy. Page text, annotations and attachments stay unchanged.",
      h1: "Remove Metadata From a PDF Online"
    },
    "pdf-extract-pages": {
      title: "Split PDF Online Free — Extract Pages & Save | Quicktoolls",
      desc: "Split a PDF online or extract selected pages and page ranges. Download each part or one extracted PDF — free, private and processed in your browser.",
      h1: "Split PDF Online Free"
    },
    "pdf-rotate": {
      title: "Rotate PDF Pages Online — Free Tool | Quicktoolls",
      desc: "Rotate all or selected PDF pages by 90, 180 or 270 degrees, then download the corrected file. Free, private and processed in your browser."
    },
        "image-resizer": {
      title: "Free Image Resizer & Pixel Reducer Online | Quicktoolls",
      desc: "Resize images to exact pixel limits while preserving aspect ratio. Export PNG, JPG or WebP and adjust quality in your browser. Free and private.",
      h1: "Free Image Resizer by Pixels"
    },
    "png-to-webp": {
      title: "PNG to WebP Converter Online Free & Private | Quicktoolls",
      desc: "Convert PNG images to smaller WebP files online. Adjust quality, keep transparency where supported and download the result — free and private.",
      h1: "PNG to WebP Converter Online"
    },
    "compress-image-to-50kb": {
      title: "Compress Image to 50KB Online Free — JPG & PNG | Quicktoolls",
      desc: "Compress an image to 50 KB online for forms and websites. Reduce JPG or PNG size in your browser and download the result — free and private.",
      h1: "Compress Image to 50KB Online"
    },
    "compress-image-to-100kb": {
      title: "Compress Image to 100KB Free — JPG & PNG | Quicktoolls",
      desc: "Compress an image to 100 KB online. The tool tests smaller dimensions and JPEG quality in your browser, then downloads the smallest result it can reach.",
      h1: "Compress Image to 100KB Online"
    },
    "heic-to-jpg": {
      title: "HEIC to JPG Converter Online Free & Private | Quicktoolls",
      desc: "Convert HEIC and HEIF iPhone photos to JPG online. Choose quality, convert up to 20 photos and download the JPEGs privately in your browser.",
      h1: "HEIC to JPG Converter Online"
    },
    "pdf-to-jpg": {
      title: "PDF to JPG Converter Online Free & Private | Quicktoolls",
      desc: "Convert PDF pages to JPG images online. Choose resolution and quality, preview pages and download every image in one ZIP. Free, private, no uploads.",
      h1: "PDF to JPG Converter Online"
    },
    "compress-pdf-to-100kb": {
      title: "Compress PDF to 100KB Online Free & Private | Quicktoolls",
      desc: "Compress a PDF toward 100 KB for strict upload limits. Adjust quality and check readability before downloading. Free, private and processed locally.",
      h1: "Compress PDF to 100KB Online"
    },
    "compress-pdf-to-200kb": {
      title: "Compress PDF to 200KB Online Free & Private | Quicktoolls",
      desc: "Compress a PDF toward 200 KB for forms and attachments. Adjust quality, check the file size and download it — free, private and processed locally.",
      h1: "Compress PDF to 200KB Online"
    },
    "avif-to-jpg": {
      title: "AVIF to JPG Converter Online Free & Private | Quicktoolls",
      desc: "Convert AVIF images to JPG online. Choose JPG quality, handle transparency and download the converted image privately in your browser.",
      h1: "AVIF to JPG Converter Online"
    },
        "images-to-pdf": {
      title: "JPG to PDF Converter – Free & Private | Quicktoolls",
      desc: "Convert JPG, JPEG, PNG and WebP images into one multi-page PDF. Choose page size and margins; files stay on your device. Free, no upload.",
      h1: "JPG to PDF Converter Online"
    },
    "age-calculator": {
      title: "Age Calculator — Years, Months & Days | Quicktoolls",
      desc: "Calculate exact age in years, months and days, including total days and the next birthday. Free online calculator with no account required."
    },
    "business-days": {
      title: "Business Days Calculator From Today | Quicktoolls",
      desc: "Calculate 5, 10, or any business days from today, or count working days between dates excluding weekends and holidays. Free and instant.",
      h1: "Calculate Business Days Between Dates"
    },
    "discount-calculator": {
      title: "Discount Calculator — Sale Price & Savings | Quicktoolls",
      desc: "Calculate the sale price and money saved from a discount, or find the original price. Free online calculator with clear results and no sign-up."
    },
    "loan-calculator": {
      title: "Loan Calculator — Payment & Interest | Quicktoolls",
      desc: "Estimate monthly payments, total interest and repayment time for a fixed-rate loan. Free calculator for planning; verify important decisions independently."
    },
    "random-number-generator": {
      title: "Random Number Generator — Free Online Tool | Quicktoolls",
      desc: "Generate random integers within a range, with optional unique values and sorting. Free online tool that runs in your browser with no account."
    },
        "box-shadow-generator": {
      title: "CSS Box Shadow Generator – Visual Shadow Maker | Quicktoolls",
      desc: "Create CSS box shadows with live preview. Adjust offsets, blur, spread, color and inset settings, then copy the CSS code instantly.",
      h1: "CSS Box Shadow Generator"
    },
    "slug-generator": {
      title: "URL Slug Generator – SEO-Friendly URLs | Quicktoolls",
      desc: "Turn a title or text into a clean, lowercase URL slug. Choose hyphens or underscores, remove filler words and normalize accents. Free and browser-based.",
      h1: "Free URL Slug Generator"
    },
    "random-picker": {
      title: "Random Picker – Names & Winners | Quicktoolls",
      desc: "Pick random names or items from a list, draw multiple winners and remove selected entries to avoid repeats. Free random picker with no sign-up.",
      h1: "Free Random Name Picker"
    },
    "password-strength": {
      title: "Password Strength Checker – Free Online | Quicktoolls",
      desc: "Check password strength, estimated entropy and approximate crack time in your browser. Your input is not sent to Quicktoolls. Free and private.",
      h1: "Password Strength Checker"
    },
    "xml-formatter": {
      title: "Free XML Formatter & Beautifier Online | Quicktoolls",
      desc: "Format and validate XML syntax with readable indentation in your browser. Detect malformed tags and download the formatted XML. Free and private.",
      h1: "XML Formatter Online"
    },
  };
  function seoTitle(name, toolId) {
    if (TOOL_META[toolId]) return TOOL_META[toolId].title;
    if (toolId === "pdf-to-jpg") return "PDF to JPG Converter Online Free & Private | Quicktoolls";

    if (toolId === "pdf-organize-pages") return "Organize PDF Pages Online Free & Private Tool | Quicktoolls";
    if (toolId === "sign-pdf") return "Draw a Signature on PDF Online Free & Private | Quicktoolls";
    if (toolId === "heic-to-jpg") return "HEIC to JPG Converter Online Free & Private | Quicktoolls";
    if (toolId === "ocr-pdf") return "OCR PDF Online Free: Extract Text from PDFs | Quicktoolls";

    if (toolId === "compress-pdf-to-100kb") return "Compress PDF to 100KB Online Free & Private | Quicktoolls";
    if (toolId === "compress-pdf-to-200kb") return "Compress PDF to 200KB Online Free & Private | Quicktoolls";
    if (toolId === "compress-image-to-50kb") return "Compress Image to 50KB Online Free & Private | Quicktoolls";
    const brand = " | Quicktoolls";
    const preferred = name + " — Free Online" + brand;
    if (preferred.length <= 60) return preferred;
    const compact = name + " — Free" + brand;
    if (compact.length <= 60) return compact;
    const plain = name + brand;
    if (plain.length <= 60) return plain;
    return clamp(name, 60 - brand.length) + brand;
  }
  function seoDescription(tool) {
    if (TOOL_META[tool.id]) return TOOL_META[tool.id].desc;
    if (tool.id === "pdf-to-jpg") return "Convert PDF pages to JPG images online. Preview each page and download every image in one ZIP. Free, private and processed in your browser—no uploads.";

    if (tool.id === "pdf-organize-pages") return "Reorder, rotate, duplicate or delete PDF pages online. Preview changes and download your organized PDF in your browser, free and without an account.";
    if (tool.id === "sign-pdf") return "Draw a signature and add it to a PDF online. Choose a page, adjust signature size and download a signed copy. Free, private and processed in your browser.";
    if (tool.id === "heic-to-jpg") return "Convert HEIC and HEIF iPhone photos to JPG online. Set quality and convert multiple photos. Download your JPEGs free, privately in your browser now.";
    if (tool.id === "ocr-pdf") return "Extract text from scanned PDFs with OCR. Recognize English, Arabic, Hindi or Spanish and download editable text files. Free, private and processed locally.";

    if (tool.id === "compress-pdf-to-100kb") {
      return "Reduce PDF size toward a 100 KB upload limit in your browser. Adjust quality and check readability before downloading. Exact target size is not guaranteed.";
    }
    if (tool.id === "compress-pdf-to-200kb") {
      return "Compress PDF files toward a 200 KB limit for forms and attachments. Process locally, then check file size and page quality. No account or upload required.";
    }
    if (tool.id === "compress-image-to-50kb") {
      return "Compress an image to 50 KB online for forms and websites. Resize and adjust JPG quality in your browser. Free, private and no upload or sign-up required.";
    }
    const description = tool.desc.replace(/[.。]+$/, "") + ".";
    const tail = SEO_TAILS[tool.id] ? " " + SEO_TAILS[tool.id] : " No account required.";
    const value = description + tail;
    return value.length <= 158 ? value : clamp(description + tail, 158);
  }
  function seoParagraph(tool, item, privacy) {
    // Existing authored introductions describe real capabilities; never pad or cut sentences.
    return String(tool.intro || tool.desc).trim();
  }
  /* ------------------------------ tool pages ------------------------------ */
  const toolPages = {};
  for (const tool of tools) {
    const item = content[tool.id];
    const cat = cats[tool.cat];
    const root = "../../";
    const urlPath = "tools/" + tool.id + "/";
    const toolFaq = item.faq.filter(pair => !/(Is this tool free to use|Can I use this tool on a phone|Do I need to install an app|Is my input uploaded to a server)/i.test(pair[0]));
    const steps = String(item.how).split("|").map((step) => step.trim()).filter(Boolean);
    const updated = tool.updated || tool.added || BUILD_DATE;
    const relatedIds = new Set(tool.related || []);
    tools.filter(other => other.cat === tool.cat && other.id !== tool.id).slice(0, 3).forEach(other => {
      if (relatedIds.size < 3) relatedIds.add(other.id);
    });
    const related = Array.from(relatedIds).map(id => byId[id]).filter(Boolean);
    const privacy = tool.cat === "image" || tool.cat === "pdf"
      ? "Files you open are read by your browser and processed on this device. They are not uploaded to Quicktoolls or to any third party. Closing the tab discards them."
      : "What you type or paste is processed in memory in this tab. It is not sent to a server, and nothing is saved after you close the page unless the tool says otherwise.";

    const ld = [{
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: tool.name,
      description: seoDescription(tool),
      applicationCategory: "UtilitiesApplication",
      applicationSubCategory: cat.name,
      operatingSystem: "Any (modern web browser)",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      dateModified: updated,
      inLanguage: "en",
      ...(base ? {
        url: abs(urlPath),
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: base + "/",
          logo: { "@type": "ImageObject", url: base + "/assets/icon.svg" }
        }
      } : {})
    },
    breadcrumbLd([{ name: "Home", path: "" }, { name: cat.name, path: "categories/" + tool.cat + "/" }, { name: tool.name, path: urlPath }]),
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to use the " + tool.name,
      step: steps.map((step, index) => ({ "@type": "HowToStep", position: index + 1, text: step }))
    },
    faqLd(toolFaq)];

    const body =
      '<div class="w">' +
      crumbs([{ label: "Home", href: root }, { label: cat.name, href: root + "categories/" + tool.cat + "/" }, { label: tool.name }]) +
      '<header class="page-head"><span class="badge">' + esc(cat.name) + "</span><h1>" + esc((TOOL_META[tool.id] && TOOL_META[tool.id].h1) || tool.name) + "</h1>" +
      '<p class="lede">' + esc((TOOL_META[tool.id] && TOOL_META[tool.id].lede) || tool.desc) + "</p>" +
      '<p class="meta-line">Updated <time datetime="' + esc(updated) + '">' + esc(prettyDate(updated)) + "</time> · Free · No sign-up · Runs on your device</p></header>" +
      '<div class="tool-layout">' +
      '<div class="tool-panel"><h2 class="sr">Use ' + esc(tool.name) + '</h2><div id="tool-mount"><p class="loading">Loading the tool…</p>' +
      '<noscript><p class="msg warn">This tool needs JavaScript. Everything still runs on your device.</p></noscript></div></div>' +
      '<aside class="ad-slot ad-slot-tool" aria-label="Advertisement"><span class="ad-slot-label">Advertisement</span><div class="ad-slot-inner" data-ad-slot="tool-square" aria-hidden="true"></div></aside><p class="ad-support-note">Ads help keep this tool free.</p>' +
      '<article class="prose">' +
      "<h2>About this tool</h2><p data-seo-intro>" + (tool.id === "date-calculator" ? esc(seoParagraph(tool, item, privacy)).replace("the Business Days Calculator", 'the <a href="' + root + 'tools/business-days/">Business Days Calculator</a>') : esc(seoParagraph(tool, item, privacy))) + "</p>" +
      "<h2>How to use it</h2><ol class=\"steps\">" + steps.map((step) => "<li>" + esc(step) + "</li>").join("") + "</ol>" +
      "<h2>Who it helps</h2><p>" + esc(item.who) + "</p>" +
      "<h2>Worked example</h2><p>" + esc(item.ex) + "</p>" +
      (Array.isArray(item.tips) && item.tips.length ? "<h2>Good to know</h2><ul class=\"tips\">" + item.tips.map((tip) => "<li>" + esc(tip) + "</li>").join("") + "</ul>" : "") +
      "<h2>Limitations</h2><p>" + esc(item.lim) + "</p>" +
      "<h2>Privacy</h2><p>" + esc(privacy) + "</p>" +
      "<h2>FAQ</h2>" + faqHtml(toolFaq) +
      "<h2>Quick facts</h2>" + kvHtml([
        ["Category", '<a href="' + root + "categories/" + tool.cat + '/">' + esc(cat.name) + "</a>"],
        ["Works on", "Phone, tablet and desktop"],
        ["Account", "Not required"],
        ["Price", "Free"],
        ["Data", "Stays on your device"],
        ["Updated", '<time datetime="' + esc(updated) + '">' + esc(prettyDate(updated)) + "</time>"]
      ]) +
      "</article>" +
      (articleRoutes.has("/articles/" + tool.id + "/") ? '<p class="tool-guide-link"><a href="' + root + "articles/" + tool.id + '/">Read the step-by-step guide</a></p>' : "") +
      (related.length ? '<section class="related"><div class="section-head"><h2>Related tools</h2><p>More tools for the same kind of job.</p></div><div class="grid">' +
        related.map((other) => card(other, root)).join("") + "</div></section>" : "") +
      "</div></div>";

    toolPages[tool.id] = pageHtml({
      root,
      current: "tools",
      bodyAttrs: 'data-tool="' + tool.id + '" data-page="tool"',
      title: seoTitle(tool.name, tool.id),
      desc: seoDescription(tool),
      path: urlPath,
      ld,
      body,
      scripts: '<script src="' + root + "ui.js" + v("ui.js") + '"></script>' +
        '<script src="' + root + "tool-translations.js" + v("tool-translations.js") + '"></script>' +
        '<script src="' + root + "registry.js" + v("registry.js") + '"></script>' +
        '<script src="' + root + origin[tool.id] + v(origin[tool.id]) + '"></script>' +
        '<script src="' + root + "page.js" + v("page.js") + '"></script>'
    });
  }

  /* ------------------------------ static pages ------------------------------ */
  const staticDescriptions = {
    about: "Learn how Quicktoolls builds free browser-based tools, who operates the site, how tools are tested and how to report a problem or suggest improvements.",
    contact: "Contact Quicktoolls to report a tool error, suggest a useful feature or ask a privacy question. Include your browser and steps, not confidential files.",
    privacy: "Read how Quicktoolls handles tool inputs, browser storage and consent-based analytics, plus your privacy choices and how to contact the site operator.",
    terms: "Review the terms for using Quicktoolls: permitted use, ownership of your files, tool limitations, availability and responsibility for checking results."
  };
  const staticTitles = {
    about: "About Quicktoolls — Free Online Tools, Built Privately",
    contact: "Contact Quicktoolls — Report a Bug or Suggest a Tool",
    privacy: "Privacy Policy — How Quicktoolls Handles Your Data",
    terms: "Terms of Use — Quicktoolls Free Online Tools",
    cookies: "Cookie Policy — How Quicktoolls Uses Cookies",
    accessibility: "Accessibility — Using Quicktoolls on Any Device",
    disclaimer: "Disclaimer — Quicktoolls Free Online Tools"
  };
  function renderPageHtml(html) {
    const email = String(cfg.contactEmail || "").trim();
    const operator = String(cfg.operatorName || "").trim();
    const address = String(cfg.address || "").trim();
    const mail = email ? '<a href="mailto:' + esc(email) + '">' + esc(email) + "</a>" : "";
    const contactBlock = email
      ? "For questions, bug reports or tool suggestions, email " + mail + "." + (address ? " Postal address: " + esc(address) + "." : "")
      : "No contact address has been published yet. This page will be updated when one is available.";
    return String(html)
      .split("{{OPERATOR}}").join(operator ? esc(operator) : "the owner of this website")
      .split("{{EMAIL_REF}}").join(email ? mail : "the contact details on this page")
      .split("{{CONTACT_BLOCK}}").join(contactBlock);
  }

  const staticPages = {};
  for (const key of Object.keys(pages)) {
    const entry = pages[key];
    if (!Array.isArray(entry) || entry.length < 2) fail("page " + key + " must be [title, html]");
    const title = String(entry[0]);
    const html = renderPageHtml(entry[1]);
    if (/\{\{[A-Z_]+\}\}/.test(html)) fail("page " + key + " still contains an unresolved placeholder");
    const text = stripTags(html);
    const description = staticDescriptions[key] || clamp(text, 158);
    const isContact = key === "contact";
    const body =
      '<div class="w">' + crumbs([{ label: "Home", href: "../../" }, { label: title }]) +
      '<header class="page-head"><h1>' + esc(title) + "</h1></header>" +
      '<article class="prose">' + html + "</article>" +
      (isContact && !String(cfg.contactEmail || "").trim()
        ? '<p class="msg warn">The site owner has not configured a contact address yet. Set <code>contactEmail</code> in <code>site.json</code> and rebuild to publish one.</p>'
        : "") +
      "</div>";
    staticPages[key] = pageHtml({
      root: "../../",
      current: key === "about" ? "about" : key === "contact" ? "contact" : "",
      title: staticTitles[key] || title + " | " + SITE_NAME,
      desc: description,
      path: "pages/" + key + "/",
      ld: [{
        "@context": "https://schema.org",
        "@type": key === "about" ? "AboutPage" : key === "contact" ? "ContactPage" : "WebPage",
        name: title,
        description,
        inLanguage: "en",
        ...(base ? { url: abs("pages/" + key + "/") } : {})
      }, breadcrumbLd([{ name: "Home", path: "" }, { name: title, path: "pages/" + key + "/" }])],
      body,
      scripts: '<script src="../../ui.js' + v("ui.js") + '"></script>'
    });
  }

  /* ------------------------------ Quicktoolls Studio ------------------------------ */
  const studioBody =
    '<div class="w studio-page">' +
    '<nav class="crumbs" aria-label="Breadcrumb"><a href="../../">Home</a><span class="sep">/</span><span aria-current="page">Studio</span></nav>' +
    '<header class="page-head studio-hero"><span class="badge">PRIVATE WORKSPACE · BROWSER-BASED</span><h1>Quicktoolls Studio</h1><p class="lede">A focused workspace for your everyday files, writing and developer tasks. Your work stays in this browser.</p></header>' +
    '<section class="studio-panel" id="workspace"><div class="section-head"><div><h2>My workspace</h2><p>Your favourites and recently opened tools, saved on this device only.</p></div></div><div class="studio-columns"><div><h3>Favourites</h3><div id="studio-favourites" class="studio-link-list"><p class="hint">Loading favourites…</p></div></div><div><h3>Recently opened</h3><div id="studio-recent" class="studio-link-list"><p class="hint">Your recent tools will appear here.</p></div></div></div><button class="btn" id="studio-clear-recent" type="button">Clear recent history</button></section>' +
    '<section class="studio-panel" id="batch-images"><div class="section-head"><div><h2>Batch image converter</h2><p>Convert several images at once, resize them and download the results individually. Files are processed locally.</p></div></div><label class="field"><span class="field-label">Choose images</span><input id="studio-images" type="file" accept="image/*" multiple></label><div class="row"><label class="field"><span class="field-label">Output format</span><select id="studio-format"><option value="image/webp">WebP</option><option value="image/jpeg">JPEG</option><option value="image/png">PNG</option></select></label><label class="field"><span class="field-label">Maximum width (px, optional)</span><input id="studio-width" type="number" min="1" max="12000" placeholder="Keep original"></label><label class="field"><span class="field-label">Quality (JPEG/WebP)</span><input id="studio-quality" type="number" min="10" max="100" value="85"></label></div><div class="tool-actions"><button class="btn primary" id="studio-convert" type="button">Convert images</button><span id="studio-image-status" class="hint" aria-live="polite">No images selected.</span></div><div id="studio-image-results" class="studio-results" aria-live="polite"></div>' + "<article class=\"studio-guide studio-editorial\" data-studio-copy=\"batch-images\"><p>Batch image conversion is useful when a collection of photographs, product pictures, screenshots or illustrations needs a consistent format and maximum width. Select only the files you intend to process. Choose WebP for compact modern web images, JPEG for broadly compatible photographs, or PNG when transparency and lossless detail matter. Set a maximum width only when smaller dimensions are required; leaving the field empty preserves each image's original width. Quality affects JPEG and WebP output, so compare a sample before converting a large collection. Processing takes place in this browser and produces separate files for download. Keep the originals until you have checked the converted images at their intended display size. Review edges, small text, transparency and colour, because formats handle these details differently. For important work, test one representative image first and confirm that it looks right on the backgrounds where it will appear. Smaller files can improve page loading, but the best result is the smallest file that still looks clear to visitors. Consider the actual display dimensions so you do not resize an image unnecessarily or discard details you may need later. Compare quality and file size before applying the same settings to every image.</p></article>" + '</section>' +
    '<section class="studio-panel" id="pdf-center"><div class="section-head"><div><h2>PDF toolkit</h2><p>Choose a focused PDF task. Your files are processed in your browser.</p></div></div><div class="studio-feature-grid">' +
    '<a class="studio-feature" href="../../tools/pdf-merge/"><b>Merge PDFs</b><span>Combine documents into one file.</span></a><a class="studio-feature" href="../../tools/pdf-extract-pages/"><b>Extract PDF pages</b><span>Save selected pages separately.</span></a><a class="studio-feature" href="../../tools/pdf-rotate/"><b>Rotate PDF pages</b><span>Correct page orientation.</span></a><a class="studio-feature" href="../../tools/images-to-pdf/"><b>Images to PDF</b><span>Turn multiple images into a PDF.</span></a></div>' + "<article class=\"studio-guide studio-editorial\" data-studio-copy=\"pdf-center\"><p>Choose a PDF task according to the result you need rather than changing a document unnecessarily. Merge PDFs when several related files should become one document, and arrange their order before you begin. Extract pages when you need a smaller document containing selected sections; check page numbers carefully, especially when the source includes a cover, contents page or blank pages. Rotate pages to correct sideways or upside-down scans, then inspect the result to make sure the intended pages changed. If your source material consists of pictures, the images-to-PDF tool can place them into a single document. Before sharing any output, open it in a PDF reader and review page order, orientation, legibility and file size. Keep a copy of the source files until the final document has been checked. When documents contain forms or signatures, confirm that important fields remain readable and the page layout has not shifted. These focused workflows help with routine document preparation while keeping original material available if you need to repeat a step or compare versions. For important records, work from a copy and do not replace the original until you verify the completed file on your device. Check the final pages too, because they may contain notes or attachments that were not obvious in the first preview.</p></article>" + '</section>' +
    '<section class="studio-panel" id="writing-lab"><div class="section-head"><div><h2>Writing lab</h2><p>Check text length, sentence patterns and repeated words without sending text anywhere.</p></div></div><label class="field"><span class="field-label">Paste or type your text</span><textarea id="studio-writing" class="area tall" rows="7" placeholder="Paste your draft here…"></textarea></label><div id="studio-writing-stats" class="stats-grid"><div class="stat"><span>Words</span><b>0</b></div><div class="stat"><span>Characters</span><b>0</b></div><div class="stat"><span>Sentences</span><b>0</b></div><div class="stat"><span>Paragraphs</span><b>0</b></div></div><div id="studio-writing-details" class="hint" aria-live="polite">Your text analysis will appear here.</div><div class="tool-actions"><button class="btn" id="studio-copy-report" type="button">Copy text report</button></div>' + "<article class=\"studio-guide studio-editorial\" data-studio-copy=\"writing-lab\"><p>Use the writing lab as a first-pass review of a draft, not as a substitute for reading it carefully. Word and character counts help you meet length limits for forms, descriptions, applications and publishing platforms. Sentence and paragraph counts give a quick view of structure and can reveal sections that may be difficult to scan. Repeated-word information can point to unnecessary repetition, although a repeated term may be important for clarity or subject accuracy. Paste or type text into the editor and review the results as you revise. The analysis is performed in this page, so the text is not sent to a writing service by this tool. Before publishing, check spelling, names, dates, facts, tone and whether the message suits its audience. Read the final version aloud when possible; awkward phrasing and missing transitions are often easier to notice when you hear the text. A count cannot judge whether an argument is convincing or a claim is correct, so use the numbers as helpful signals rather than a quality score. Copy the report if you want to keep a quick record of the analysis. Also review headings, paragraph flow and whether every section supports the main point. The tool measures patterns; careful human review is still needed for meaning and accuracy.</p></article>" + '</section>' +
    '<section class="studio-panel" id="developer-desk"><div class="section-head"><div><h2>Developer desk</h2><p>Format and validate JSON instantly, or jump to a specialist developer tool.</p></div></div><label class="field"><span class="field-label">JSON input</span><textarea id="studio-json" class="area tall" rows="6" spellcheck="false" placeholder="{ &quot;name&quot;: &quot;Quicktoolls&quot; }"></textarea></label><div class="tool-actions"><button class="btn primary" id="studio-json-format" type="button">Format JSON</button><button class="btn" id="studio-json-minify" type="button">Minify JSON</button><button class="btn" id="studio-json-copy" type="button">Copy result</button></div><p id="studio-json-status" class="hint" aria-live="polite">Enter JSON to validate it.</p><div class="studio-feature-grid"><a class="studio-feature" href="../../tools/base64/"><b>Base64 encoder</b><span>Encode and decode text.</span></a><a class="studio-feature" href="../../tools/hash-generator/"><b>Hash generator</b><span>Generate common cryptographic hashes.</span></a><a class="studio-feature" href="../../tools/regex-tester/"><b>Regex tester</b><span>Test regular expressions.</span></a><a class="studio-feature" href="../../tools/url-parser/"><b>URL parser</b><span>Inspect URL components.</span></a></div>' + "<article class=\"studio-guide studio-editorial\" data-studio-copy=\"developer-desk\"><p>The developer desk provides a convenient starting point for inspecting JSON and opening related utilities. JSON is strict about its syntax: property names and text values use double quotation marks, items are separated by commas, and the final item must not have a trailing comma. A formatter adds indentation so nested objects and arrays are easier to inspect; minification removes unnecessary whitespace for compact storage or transfer. Validation can identify malformed input, but it cannot determine whether the data matches the requirements of your application. After formatting, review property names, value types, arrays and nested structures against the API or configuration you are working with. Avoid pasting passwords, private keys, access tokens or confidential customer data into any online tool. For encoding, hashes, regular expressions and URL inspection, use the linked specialist tools and confirm that their output matches your intended use. Keep an unchanged copy of important source data before making edits. When troubleshooting, reduce a large example to the smallest sample that still reproduces the problem, and record the exact error message so you can compare changes reliably. A valid JSON structure does not guarantee that values are correct for your application's business rules. Treat formatting as a readability aid, then test the data in the system that will consume it.</p></article>" + '</section>' +
    '<section class="studio-panel" id="guides"><div class="section-head"><div><h2>Practical guides</h2><p>Short, task-focused guides to help you get better results from the tools.</p></div></div><article class="studio-guide"><h3>How to prepare images for the web</h3><p>Choose WebP for a good balance of quality and file size when your destination supports it. Resize images to the largest dimensions actually needed on the page, keep the original as a backup, and inspect fine text or transparent edges after conversion.</p><a href="#batch-images">Open batch image converter →</a></article><article class="studio-guide"><h3>How to combine PDF documents</h3><p>Put files in the intended order before merging. After creating the combined document, check page orientation, page count and whether the result opens correctly in your PDF reader. Keep the original documents until you have verified the output.</p><a href="#pdf-center">Explore PDF tools →</a></article><article class="studio-guide"><h3>How to validate JSON data</h3><p>JSON requires double-quoted property names and strings, commas between items, and no trailing comma after the last item. If validation fails, use the reported line and column as a starting point, then format the data to make its structure easier to inspect.</p><a href="#developer-desk">Open JSON formatter →</a></article></section>' +
    '<p class="studio-privacy-note">Privacy note: image conversion, writing analysis and JSON formatting run in this page. The workspace stores only tool IDs in your browser local storage; it does not upload your files or text.</p></div>';

  const studioPage = pageHtml({
    root: "../../",
    current: "",
    title: "Quicktoolls Studio — Private Workspace & PDF Tools",
    desc: "Convert images in batches, analyze writing, format JSON and open practical PDF workflows in one private workspace that runs in your browser.",
    path: "pages/studio/",
    ld: [{
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Quicktoolls Studio",
      description: "A private browser-based workspace for image conversion, writing analysis, JSON formatting and PDF workflows.",
      inLanguage: "en",
      ...(base ? { url: abs("pages/studio/") } : {})
    }, breadcrumbLd([{ name: "Home", path: "" }, { name: "Studio", path: "pages/studio/" }])],
    body: studioBody,
    scripts: '<script src="../../ui.js' + v("ui.js") + '"></script><script src="../../studio.js' + v("studio.js") + '"></script>'
  });

  /* ------------------------------ 404 ------------------------------ */
  const homeHref = base ? abs("") : "/";
  const notFound = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n" +
    '<meta name="robots" content="noindex,nofollow">\n' +
    "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'\">\n" +
    '<title>Page not found | ' + SITE_NAME + "</title>\n" +
    "<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f6f7fb;color:#111827;font:16px/1.6 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:24px}" +
    ".box{max-width:520px;text-align:center}.mark{width:56px;height:56px;border-radius:16px;background:linear-gradient(135deg,#4f46e5,#0891b2);display:grid;place-items:center;margin:0 auto 20px;color:#fff;font-size:26px;font-weight:800}" +
    "h1{font-size:clamp(1.8rem,5vw,2.4rem);margin:0 0 10px;letter-spacing:-.03em}p{color:#4b5563;margin:0 0 22px}" +
    "a{display:inline-block;background:#4f46e5;color:#fff;text-decoration:none;padding:11px 20px;border-radius:10px;font-weight:650}a:focus-visible{outline:3px solid #c7d2fe;outline-offset:2px}" +
    "@media (prefers-color-scheme:dark){body{background:#080b13;color:#e5e7eb}p{color:#9aa4b2}}" +
    "</style>\n</head>\n<body><div class=\"box\"><div class=\"mark\" aria-hidden=\"true\">Q</div><h1>Page not found</h1>" +
    "<p>The page you asked for does not exist. It may have moved, or the address may have a typo.</p>" +
    '<p><a href="' + esc(homeHref) + '">Back to all tools</a></p></div>\n' +
    "</body>\n</html>\n";

  /* ------------------------------ files ------------------------------ */
  // Overwrite only owned generated files; preserve custom and historical pages.

  let written = 0;
  function write(rel, data) {
    const full = path.join(ROOT, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    const buffer = Buffer.isBuffer(data) ? data : Buffer.from(String(data), "utf8");
    if (fs.existsSync(full) && fs.readFileSync(full).equals(buffer)) return false;
    fs.writeFileSync(full, buffer);
    written += 1;
    return true;
  }

  write("index.html", home);
  write("categories/index.html", catIndex);
  for (const key of Object.keys(categoryPages)) write("categories/" + key + "/index.html", categoryPages[key]);
  for (const id of Object.keys(toolPages)) write("tools/" + id + "/index.html", toolPages[id]);
  for (const key of Object.keys(staticPages)) write("pages/" + key + "/index.html", staticPages[key]);
  write("pages/studio/index.html", studioPage);
  write("404.html", notFound);
  write(".nojekyll", "");

  const robots = "User-agent: *\nAllow: /\n\nSitemap: " + (base ? abs("sitemap.xml") : "") + "\n";
  write("robots.txt", base ? robots : "User-agent: *\nAllow: /\n");

  if (base) {
    const urls = [
      { loc: abs(""), lastmod: tools.map((tool) => tool.updated || tool.added || BUILD_DATE).sort().pop(), changefreq: "weekly", priority: "1.0" },
      ...tools.filter((tool) => tool.id !== "whatsapp-chat-analyzer").map((tool) => ({
        loc: abs("tools/" + tool.id + "/"),
        lastmod: tool.updated || tool.added || BUILD_DATE,
        changefreq: "monthly",
        priority: "0.8"
      })),
      ...catKeys.filter((key) => catTools[key].length).map((key) => ({
        loc: abs("categories/" + key + "/"),
        lastmod: catTools[key].map((tool) => tool.updated || tool.added || BUILD_DATE).sort().pop(),
        changefreq: "monthly",
        priority: "0.6"
      })),
      { loc: abs("categories/"), changefreq: "monthly", priority: "0.6" },
      { loc: abs("pages/studio/"), changefreq: "monthly", priority: "0.6" },
      { loc: abs("articles/"), changefreq: "weekly", priority: "0.7" },
      { loc: abs("whatsapp-chat-analyzer/"), lastmod: "2026-12-13", changefreq: "monthly", priority: "0.8" },
      { loc: abs("ar/whatsapp-chat-analyzer/"), lastmod: "2026-12-13", changefreq: "monthly", priority: "0.6" },
      { loc: abs("es/whatsapp-chat-analyzer/"), lastmod: "2026-12-13", changefreq: "monthly", priority: "0.6" },
      { loc: abs("tools/text-redactor/"), lastmod: BUILD_DATE, changefreq: "monthly", priority: "0.7" },
      { loc: abs("ar/tools/text-redactor/"), lastmod: BUILD_DATE, changefreq: "monthly", priority: "0.6" },
      { loc: abs("es/tools/text-redactor/"), lastmod: BUILD_DATE, changefreq: "monthly", priority: "0.6" },
      ...["compress-pdf-to-100kb","compress-pdf-to-200kb","merge-pdf-files-in-order","convert-pdf-pages-to-jpg","turn-images-into-one-pdf","make-image-50kb","reduce-photo-to-100kb","png-vs-webp-convert","create-qr-code-that-scans","fix-common-json-errors"].map((slug) => ({ loc: abs("articles/" + slug + "/"), changefreq: "monthly", priority: "0.6" })),
      ...Object.keys(staticPages).map((key) => ({
        loc: abs("pages/" + key + "/"),
        changefreq: "yearly",
        priority: ["about", "contact"].indexOf(key) === -1 ? "0.3" : "0.4"
      }))
    ];
    write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.map((url) => "<url><loc>" + esc(url.loc) + "</loc>" + (url.lastmod ? "<lastmod>" + url.lastmod + "</lastmod>" : "") + "<changefreq>" + url.changefreq + "</changefreq><priority>" + url.priority + "</priority></url>").join("\n") +
      "\n</urlset>\n");
  } else {
    fs.rmSync(path.join(ROOT, "sitemap.xml"), { force: true });
  }

  write("manifest.webmanifest", JSON.stringify({
    name: SITE_NAME + " — free browser tools",
    short_name: SITE_NAME,
    description: homeDesc,
    start_url: "./",
    scope: "./",
    display: "standalone",
    background_color: "#f6f7fb",
    theme_color: "#4f46e5",
    lang: "en",
    categories: ["utilities", "productivity"],
    icons: [{ src: "assets/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }]
  }, null, 2) + "\n");

  const summary = {
    base,
    tools: tools.length,
    categories: catKeys.filter((key) => catTools[key].length).length,
    staticPages: Object.keys(staticPages).length,
    toolPages: Object.keys(toolPages).length,
    written,
    warnings
  };

  console.log("Quicktoolls build");
  console.log("  base URL : " + (base || "(not set — relative canonical, no sitemap)"));
  console.log("  tools    : " + summary.tools + " in " + summary.categories + " categories");
  console.log("  pages    : home + " + summary.toolPages + " tools + " + summary.categories + " categories + " + summary.staticPages + " static + categories index + 404");
  console.log("  files    : " + written + " written this run");
  for (const warning of warnings) console.log("  warning  : " + warning);
  return summary;
}

if (require.main === module) {
  try {
    build();
  } catch (err) {
    if (!process.exitCode) process.exitCode = 1;
    console.error(err && err.message ? err.message : err);
  }
}

module.exports = { build };
