#!/usr/bin/env node
/*!
 * Quicktoolls — US Real Estate Tools Static Site Builder
 *
 * Generates the 100% English-only US Real Estate Tools section:
 *   - /real-estate-tools/index.html (premium category hub & interactive directory)
 *   - /real-estate-tools/<slug>/index.html (all 51 SEO calculator pages)
 * Uses 51 bespoke inline SVG icons from seo/real-estate-icons.json and appends
 * all 52 URLs idempotently to sitemap.xml.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const SITE_NAME = "Quicktoolls";
const BUILD_DATE = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

const DISCLAIMER_TEXT =
  "Disclaimer: All results are estimates for informational and educational purposes only. " +
  "They are not guaranteed to be 100% accurate and do not constitute financial, legal, tax, or real estate advice. " +
  "Actual results may vary depending on your location, lender, property, interest rates, taxes, insurance, and individual circumstances. " +
  "Consult qualified professionals before making financial or real estate decisions.";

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
const SEARCH_SVG = '<svg class="re-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.4-3.4"/></svg>';
const BOOKMARK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4z"/></svg>';
const ARROW_RIGHT_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';
const ALL_GRID_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.75" y="3.75" width="7" height="7" rx="1.5"/><rect x="13.25" y="3.75" width="7" height="7" rx="1.5"/><rect x="3.75" y="13.25" width="7" height="7" rx="1.5"/><rect x="13.25" y="13.25" width="7" height="7" rx="1.5"/></svg>';

const HUB_FAQ = [
  [
    "Are all 51 US real estate calculators free to use?",
    "Yes. Every mortgage, homeownership, real estate investing, renting, selling, and property area calculator on Quicktoolls is free to use in your browser with no account, paywall, or usage limit."
  ],
  [
    "Do these calculators use US dollars and American real estate standards?",
    "Yes. This section is built specifically for the United States market using USD ($), square feet, acres, and American housing concepts including PITI, PMI, FHA MIP, VA Funding Fees, USDA Guarantee Fees, RESPA escrow cushions, Cap Rate, NOI, DSCR, and IRS Section 121 exclusions."
  ],
  [
    "Are the results guaranteed to match my lender quote or county tax bill?",
    "No. All outputs are estimates for informational and educational purposes only. Actual figures depend on your US state, county, lender underwriting, credit profile, insurance market, and property specifics."
  ],
  [
    "Is my financial data uploaded or stored on a server?",
    "No. Every calculation runs locally in your web browser via JavaScript. Your income, home price, loan balance, and rental numbers stay on your device."
  ]
];

function esc(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

function jsonld(value) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function loadConfig() {
  const cfgPath = path.join(ROOT, "site.json");
  if (!fs.existsSync(cfgPath)) return { baseUrl: "https://quicktoolls.com", googleAdSenseAccount: "" };
  return JSON.parse(fs.readFileSync(cfgPath, "utf8").replace(/^\uFEFF/, ""));
}

function loadCatalog() {
  const files = [
    "seo/real-estate-cat-ab.json",
    "seo/real-estate-cat-cd.json",
    "seo/real-estate-cat-ef.json"
  ];
  const categories = [];
  const tools = [];
  for (const rel of files) {
    const data = JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8"));
    categories.push(...data.categories);
    tools.push(...data.tools);
  }
  const icons = JSON.parse(fs.readFileSync(path.join(ROOT, "seo/real-estate-icons.json"), "utf8"));
  return { categories, tools, icons };
}

function assetHashes() {
  const files = [
    "style.css", "assets/real-estate.css", "theme.js", "ui.js", "locales.js",
    "consent.js", "assets/real-estate-app.js", "assets/real-estate-calcs.js"
  ];
  const out = {};
  for (const file of files) {
    const full = path.join(ROOT, file);
    if (fs.existsSync(full)) {
      out[file] = crypto.createHash("sha1").update(fs.readFileSync(full)).digest("hex").slice(0, 8);
    }
  }
  return out;
}

function build() {
  const cfg = loadConfig();
  const base = String(process.env.SITE_BASE_URL || cfg.baseUrl || "").trim().replace(/\/+$/, "");
  const abs = (p) => (base ? base + "/" + String(p || "") : "");
  const ver = assetHashes();
  const v = (file) => (ver[file] ? "?v=" + ver[file] : "");

  const { categories, tools, icons } = loadCatalog();
  if (tools.length !== 51) {
    throw new Error("Expected 51 US Real Estate tools, found " + tools.length);
  }

  const catById = Object.fromEntries(categories.map((c) => [c.id, c]));
  const toolById = Object.fromEntries(tools.map((t) => [t.id, t]));
  const seenTitles = new Set();
  const seenDescs = new Set();
  const seenIcons = new Set();

  for (const cat of categories) {
    if (!icons.categories || !icons.categories[cat.id]) {
      throw new Error("Missing SVG icon for category: " + cat.id);
    }
  }

  for (const tool of tools) {
    if (!catById[tool.cat]) throw new Error("Unknown category for " + tool.id);
    const svg = icons.tools && icons.tools[tool.id];
    if (!svg || !svg.includes("<svg")) throw new Error("Missing SVG icon for tool: " + tool.id);
    if (seenIcons.has(svg)) throw new Error("Duplicate SVG icon detected for tool: " + tool.id);
    seenIcons.add(svg);
    if (seenTitles.has(tool.seoTitle.toLowerCase())) throw new Error("Duplicate SEO title: " + tool.seoTitle);
    if (seenDescs.has(tool.seoDesc.toLowerCase())) throw new Error("Duplicate SEO desc: " + tool.seoDesc);
    seenTitles.add(tool.seoTitle.toLowerCase());
    seenDescs.add(tool.seoDesc.toLowerCase());
    for (const relId of tool.related || []) {
      if (!toolById[relId]) throw new Error("Unknown related tool " + relId + " on " + tool.id);
    }
  }

  function breadcrumbLd(items) {
    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((item, idx) => {
        const node = { "@type": "ListItem", position: idx + 1, name: item.name };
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

  function faqHtml(list) {
    return '<div class="faq">' + list.map((pair) =>
      "<details><summary>" + esc(pair[0]) + "</summary><p>" + esc(pair[1]) + "</p></details>"
    ).join("") + "</div>";
  }

  function crumbsHtml(items) {
    return '<nav class="crumbs" aria-label="Breadcrumb">' + items.map((item, idx) =>
      (idx ? '<span class="sep" aria-hidden="true">/</span>' : "") +
      (item.href ? '<a href="' + item.href + '">' + esc(item.label) + "</a>" : '<span aria-current="page">' + esc(item.label) + "</span>")
    ).join("") + "</nav>";
  }

  function headerHtml(root, current) {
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
    return '<a class="skip" href="#main">Skip to content</a>\n' +
      '<header class="site">\n' +
      '<div class="w nav">\n' +
      '<a class="logo" href="' + root + '" aria-label="Quicktoolls home"><span class="logo-mark" aria-hidden="true">' + LOGO_SVG + '</span><span>Quick<b>toolls</b></span></a>\n' +
      '<nav class="nav-links" aria-label="Main">' + nav + "</nav>\n" +
      '<div class="nav-tools">\n' +
      '<button type="button" class="icon-btn bookmark-btn" id="bookmark-toggle" aria-label="Add Quicktoolls to bookmarks" title="Add Quicktoolls to bookmarks">' + BOOKMARK_SVG + '<span data-bookmark-label>Save</span></button>\n' +
      '<button type="button" class="icon-btn" id="theme-toggle" aria-label="Switch theme" title="Switch theme">' + SUN_SVG + MOON_SVG + "</button>\n" +
      '<button type="button" class="icon-btn menu-btn" id="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">' + MENU_SVG + "</button>\n" +
      "</div>\n</div>\n" +
      '<div class="mobile-menu" id="mobile-menu">' + mobile + "</div>\n" +
      "</header>\n";
  }

  function footerHtml(root) {
    const catLinks = categories.map((c) =>
      '<a href="' + root + 'real-estate-tools/#cat-' + c.id + '">' + esc(c.name) + "</a>"
    ).join("");
    const popularSlugs = [
      "mortgage-calculator",
      "home-affordability-calculator",
      "fha-loan-calculator",
      "cap-rate-calculator",
      "rent-vs-buy-calculator",
      "home-sale-net-proceeds-calculator",
      "capital-gains-tax-estimator"
    ];
    const popLinks = popularSlugs.map((id) =>
      '<a href="' + root + 'real-estate-tools/' + id + '/">' + esc(toolById[id].name) + "</a>"
    ).join("");
    return '<footer class="site">\n<div class="w">\n<div class="footer-grid">\n' +
      '<div class="footer-brand"><a class="logo" href="' + root + '"><span class="logo-mark" aria-hidden="true">' + LOGO_SVG + '</span><span>Quick<b>toolls</b></span></a>' +
      "<p>Free, browser-based US real estate calculators and everyday digital tools. No accounts, no uploads, and instant estimates.</p>" +
      '<p><span class="badge"><span class="dot"></span>US Market · English Only · 100% Client-Side</span></p></div>\n' +
      '<div><h3>US Real Estate Categories</h3>' + catLinks + '<a href="' + root + 'real-estate-tools/">All 51 Real Estate Tools</a></div>\n' +
      '<div><h3>Popular Real Estate Tools</h3>' + popLinks + "</div>\n" +
      '<div><h3>Site</h3>' +
      '<a href="' + root + '">All Quicktoolls</a>' +
      '<a href="' + root + 'categories/">Categories</a>' +
      '<a href="' + root + 'pages/about/">About</a>' +
      '<a href="' + root + 'pages/contact/">Contact</a>' +
      '<a href="' + root + 'pages/privacy/">Privacy policy</a>' +
      '<a href="' + root + 'pages/terms/">Terms of use</a>' +
      '<a href="' + root + 'pages/disclaimer/">Disclaimer</a>' +
      "</div>\n</div>\n" +
      '<div class="footer-bottom"><p>© <span class="re-num" dir="ltr" lang="en-US" translate="no" data-year>2026</span> ' + SITE_NAME + ". Free US Real Estate Calculators. Estimates only; not financial, legal, or tax advice.</p>" +
      "<p>Built with plain HTML, CSS and JavaScript.</p></div>\n</div>\n</footer>\n";
  }

  function headHtml(o) {
    const image = base && fs.existsSync(path.join(ROOT, "assets/og.png")) ? base + "/assets/og.png" : "";
    const canon = base ? abs(o.path) : "./";
    const ldBlocks = (o.ld || []).map((item) => '<script type="application/ld+json">' + jsonld(item) + "</script>").join("\n");
    return "<!doctype html>\n" +
      '<html lang="en" dir="ltr" class="no-js" data-locale="en" data-en-only="true" data-root="' + esc(o.root) + '">\n' +
      "<head>\n" +
      '<meta charset="utf-8">\n' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
      '<meta http-equiv="Content-Security-Policy" content="' + esc(CSP) + '">\n' +
      "<title>" + esc(o.title) + "</title>\n" +
      '<meta name="description" content="' + esc(o.desc) + '">\n' +
      '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">\n' +
      '<meta name="color-scheme" content="light dark">\n' +
      '<meta name="theme-color" content="#f6f7fb" media="(prefers-color-scheme: light)">\n' +
      '<meta name="theme-color" content="#080b13" media="(prefers-color-scheme: dark)">\n' +
      '<meta name="generator" content="Quicktoolls US Real Estate builder">\n' +
      '<link rel="canonical" href="' + esc(canon) + '">\n' +
      '<meta property="og:type" content="website">\n' +
      '<meta property="og:site_name" content="' + SITE_NAME + '">\n' +
      '<meta property="og:locale" content="en_US">\n' +
      '<meta property="og:title" content="' + esc(o.title) + '">\n' +
      '<meta property="og:description" content="' + esc(o.desc) + '">\n' +
      (base ? '<meta property="og:url" content="' + esc(canon) + '">\n' : "") +
      (image ? '<meta property="og:image" content="' + esc(image) + '">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:image:alt" content="Quicktoolls US Real Estate Calculators">\n' : "") +
      '<meta name="twitter:card" content="' + (image ? "summary_large_image" : "summary") + '">\n' +
      '<meta name="twitter:title" content="' + esc(o.title) + '">\n' +
      '<meta name="twitter:description" content="' + esc(o.desc) + '">\n' +
      (image ? '<meta name="twitter:image" content="' + esc(image) + '">\n' : "") +
      (cfg.googleAdSenseAccount ? '<meta name="google-adsense-account" content="' + esc(cfg.googleAdSenseAccount) + '">\n' : "") +
      '<link rel="icon" href="' + o.root + 'assets/favicon.svg" type="image/svg+xml">\n' +
      '<link rel="manifest" href="' + o.root + 'manifest.webmanifest">\n' +
      '<script defer src="' + o.root + 'locales.js' + v("locales.js") + '"></script>\n' +
      '<script defer src="' + o.root + 'consent.js' + v("consent.js") + '"></script>\n' +
      '<script src="' + o.root + 'theme.js' + v("theme.js") + '"></script>\n' +
      '<link rel="stylesheet" href="' + o.root + 'style.css' + v("style.css") + '">\n' +
      '<link rel="stylesheet" href="' + o.root + 'assets/real-estate.css' + v("assets/real-estate.css") + '">\n' +
      ldBlocks + "\n" +
      "</head>\n";
  }

  function cardHtml(tool, hrefPrefix) {
    const cat = catById[tool.cat];
    const iconSvg = icons.tools[tool.id];
    return '<a class="re-card" data-re-card data-cat="' + esc(tool.cat) + '" data-name="' + esc(tool.name) + '" data-desc="' + esc(tool.cardDesc) + '" data-kw="' + esc(tool.kw) + '" href="' + hrefPrefix + tool.id + '/">' +
      '<div class="re-card-top">' +
        '<span class="re-card-icon" aria-hidden="true">' + iconSvg + "</span>" +
        '<span class="re-card-cat"><span class="re-card-cat-dot" aria-hidden="true"></span>' + esc(cat.short) + "</span>" +
      "</div>" +
      "<h3>" + esc(tool.name) + "</h3>" +
      "<p>" + esc(tool.cardDesc) + "</p>" +
      '<div class="re-card-foot"><span>Open calculator</span><span class="re-card-arrow" aria-hidden="true">' + ARROW_RIGHT_SVG + "</span></div>" +
      "</a>";
  }

  let written = 0;
  function write(rel, content) {
    const full = path.join(ROOT, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    const buf = Buffer.from(String(content), "utf8");
    if (fs.existsSync(full) && fs.readFileSync(full).equals(buf)) return false;
    fs.writeFileSync(full, buf);
    written += 1;
    return true;
  }

  /* ------------------------------------------------------------------ *
   * 1. Hub Landing Page: /real-estate-tools/
   * ------------------------------------------------------------------ */
  const hubTitle = "Free US Real Estate Calculators — 51 Property & Mortgage Tools | Quicktoolls";
  const hubDesc = "51 free US real estate calculators for mortgages, FHA/VA/USDA loans, property taxes, closing costs, rental ROI, Cap Rate, DSCR, BRRRR, renting, and lot area.";

  const hubTabs = '<button type="button" class="re-tab is-active" data-re-tab="all" aria-pressed="true"><span class="re-tab-icon" aria-hidden="true">' + ALL_GRID_SVG + '</span><span>All Calculators</span><span class="re-tab-count" dir="ltr" lang="en-US" translate="no">' + tools.length + "</span></button>" +
    categories.map((c) => {
      const cnt = tools.filter((t) => t.cat === c.id).length;
      return '<button type="button" class="re-tab" data-re-tab="' + c.id + '" aria-pressed="false"><span class="re-tab-icon" aria-hidden="true">' + icons.categories[c.id] + "</span><span>" + esc(c.short) + '</span><span class="re-tab-count" dir="ltr" lang="en-US" translate="no">' + cnt + "</span></button>";
    }).join("");

  const hubSections = categories.map((c) => {
    const list = tools.filter((t) => t.cat === c.id);
    return '<section class="re-cat-section" id="cat-' + c.id + '" data-re-section="' + c.id + '">' +
      '<div class="re-cat-header">' +
        '<div class="re-cat-title-group">' +
          '<span class="re-cat-heading-icon" aria-hidden="true">' + icons.categories[c.id] + "</span>" +
          "<div><h2>" + esc(c.name) + "</h2><p>" + esc(c.description) + "</p></div>" +
        "</div>" +
        '<span class="re-cat-pill" dir="ltr" lang="en-US" translate="no">' + list.length + " Calculators</span>" +
      "</div>" +
      '<div class="re-card-grid">' + list.map((t) => cardHtml(t, "")).join("") + "</div>" +
      "</section>";
  }).join("\n");

  const hubBody =
    '<section class="re-hero"><div class="w"><div class="re-hero-inner">' +
    crumbsHtml([{ label: "Home", href: "../" }, { label: "US Real Estate Tools" }]) +
    '<div class="re-hero-top">' +
      '<div class="re-hero-copy">' +
        '<span class="re-eyebrow"><span class="re-eyebrow-dot" aria-hidden="true"></span>US Real Estate Finance Suite · USD ($) · Sq Ft &amp; Acres</span>' +
        '<h1>US Real Estate <span class="re-hero-accent">Calculators</span></h1>' +
        '<p class="lede">Professional property and mortgage math for American homebuyers, homeowners, landlords, investors, renters, and sellers. Instant browser-based estimates with transparent formulas, charts, and zero sign-ups.</p>' +
      "</div>" +
      '<div class="re-stats-grid" aria-label="Real estate suite overview">' +
        '<div class="re-stat-card is-primary"><span class="re-stat-value" id="re-hero-stat-count" dir="ltr" lang="en-US" translate="no">' + tools.length + '</span><span class="re-stat-label">US Calculators</span><span class="re-stat-sub">Mortgage, tax, investing &amp; area</span></div>' +
        '<div class="re-stat-card is-emerald"><span class="re-stat-value" dir="ltr" lang="en-US" translate="no">' + categories.length + '</span><span class="re-stat-label">Specialized Sections</span><span class="re-stat-sub">End-to-end property analysis</span></div>' +
        '<div class="re-stat-card"><span class="re-stat-value" dir="ltr" lang="en-US" translate="no">$0.00</span><span class="re-stat-label">Free Access</span><span class="re-stat-sub">No account or usage caps</span></div>' +
        '<div class="re-stat-card"><span class="re-stat-value" dir="ltr" lang="en-US" translate="no">100%</span><span class="re-stat-label">Browser Private</span><span class="re-stat-sub">Calculations stay on device</span></div>' +
      "</div>" +
    "</div>" +
    '<div class="re-command-bar">' +
      '<div class="re-search-row">' +
        '<div class="re-search-wrap">' +
          SEARCH_SVG +
          '<input id="re-hub-search" type="search" dir="ltr" lang="en-US" placeholder="Search 51 US real estate calculators (e.g., Mortgage, FHA, Cap Rate, PMI, DSCR, Acres)..." aria-label="Search US real estate calculators" autocomplete="off">' +
          '<button type="button" class="re-search-clear" id="re-hub-clear" aria-label="Clear search" hidden>×</button>' +
          '<kbd class="re-search-kbd" aria-hidden="true">/</kbd>' +
        "</div>" +
        '<span class="re-result-summary">Showing <b id="re-hub-count" class="re-num" dir="ltr" lang="en-US" translate="no">' + tools.length + " calculators</b></span>" +
      "</div>" +
      '<div class="re-cat-tabs" role="group" aria-label="Filter by category">' + hubTabs + "</div>" +
    "</div>" +
    "</div></div></section>\n" +
    '<div class="w re-shell">' +
      hubSections +
      '<div class="re-empty" id="re-hub-empty" hidden><strong>No calculators match your search.</strong><p>Try a broader term such as "mortgage", "tax", "rental", "equity", or "acres", or reset your filters to view all 51 calculators.</p><button type="button" class="btn primary" id="re-hub-reset-empty">Show All 51 Calculators</button></div>' +
      '<div class="re-ad-wrap"><aside class="re-ad-banner" aria-label="Advertisement"><span class="ad-slot-label">Advertisement</span><div data-ad-slot="re-hub-banner" aria-hidden="true"></div></aside><p class="re-ad-note">Ads help keep all 51 US real estate calculators free.</p></div>' +
      '<div class="re-disclaimer" role="note"><strong>Important Notice:</strong> ' + esc(DISCLAIMER_TEXT) + "</div>" +
      '<article class="re-editorial">' +
        '<h2>Built for the United States Real Estate Market</h2>' +
        '<p>Real estate math in the United States follows distinct conventions—from 30-year fixed amortization, PITI escrow accounts, and federal RESPA rules to FHA Mortgage Insurance Premiums (MIP), VA Funding Fees, USDA Guarantee Fees, IRS Section 121 primary residence capital gains exclusions, and US customary area measures (square feet and acres). Every tool in this suite lets you enter your own local property tax rate, insurance premium, interest rate, and HOA dues so estimates reflect your real state and county rather than generic assumptions.</p>' +
        '<h2>Frequently Asked Questions</h2>' +
        faqHtml(HUB_FAQ) +
      "</article>" +
    "</div>";

  const hubLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Free US Real Estate Calculators",
      description: hubDesc,
      inLanguage: "en-US",
      ...(base ? { url: abs("real-estate-tools/") } : {}),
      mainEntity: {
        "@type": "ItemList",
        itemListElement: tools.map((t, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: t.name,
          ...(base ? { url: abs("real-estate-tools/" + t.id + "/") } : {})
        }))
      }
    },
    breadcrumbLd([
      { name: "Home", path: "" },
      { name: "US Real Estate Tools", path: "real-estate-tools/" }
    ]),
    faqLd(HUB_FAQ)
  ];

  const hubHtml =
    headHtml({ root: "../", title: hubTitle, desc: hubDesc, path: "real-estate-tools/", ld: hubLd }) +
    '<body data-page="real-estate-hub">\n' +
    headerHtml("../", "real-estate") +
    '<main id="main">' + hubBody + "</main>\n" +
    footerHtml("../") +
    '<script defer src="../ui.js' + v("ui.js") + '"></script>\n' +
    '<script defer src="../assets/real-estate-app.js' + v("assets/real-estate-app.js") + '"></script>\n' +
    "</body>\n</html>\n";

  write("real-estate-tools/index.html", hubHtml);

  /* ------------------------------------------------------------------ *
   * 2. Individual SEO Pages for All 51 Calculators
   * ------------------------------------------------------------------ */
  const generatedRoutes = ["/real-estate-tools/"];

  for (const tool of tools) {
    const cat = catById[tool.cat];
    const urlPath = "real-estate-tools/" + tool.id + "/";
    generatedRoutes.push("/" + urlPath);

    const relatedTools = (tool.related || []).map((id) => toolById[id]).filter(Boolean);
    const toolLd = [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: tool.name,
        description: tool.seoDesc,
        applicationCategory: "FinanceApplication",
        applicationSubCategory: cat.name,
        operatingSystem: "Any (modern web browser)",
        browserRequirements: "Requires JavaScript",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        dateModified: BUILD_DATE,
        inLanguage: "en-US",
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
      breadcrumbLd([
        { name: "Home", path: "" },
        { name: "US Real Estate Tools", path: "real-estate-tools/" },
        { name: tool.name, path: urlPath }
      ]),
      faqLd(tool.faq)
    ];

    const body =
      '<div class="w re-shell">' +
        crumbsHtml([
          { label: "Home", href: "../../" },
          { label: "US Real Estate Tools", href: "../" },
          { label: tool.name }
        ]) +
        '<header class="re-page-head">' +
          '<div class="re-page-head-card" data-cat="' + esc(tool.cat) + '">' +
            '<span class="re-page-head-icon" aria-hidden="true">' + icons.tools[tool.id] + "</span>" +
            '<div class="re-page-head-copy">' +
              '<span class="re-cat-badge"><span class="re-card-cat-dot" aria-hidden="true"></span>' + esc(cat.name) + ' · US Market</span>' +
              "<h1>" + esc(tool.name) + "</h1>" +
              '<p class="lede">' + esc(tool.cardDesc) + "</p>" +
              '<p class="meta-line">Updated <time class="re-num" dir="ltr" lang="en-US" translate="no" datetime="' + esc(BUILD_DATE) + '">' + esc(BUILD_DATE) + '</time> · USD ($) · Free · Private Browser Calculation · Estimates Only</p>' +
            "</div>" +
          "</div>" +
        "</header>" +
        '<div id="re-tool-mount" dir="ltr" lang="en-US"><p class="loading">Loading ' + esc(tool.name) + '…</p><noscript><p class="msg warn">JavaScript is required to run this interactive US real estate calculator in your browser.</p></noscript></div>' +
        '<div class="re-disclaimer" role="note"><strong>Estimate Notice — </strong>' + esc(DISCLAIMER_TEXT) + "</div>" +
        '<aside class="ad-slot ad-slot-tool" aria-label="Advertisement"><span class="ad-slot-label">Advertisement</span><div class="ad-slot-inner" data-ad-slot="re-tool-square" aria-hidden="true"></div></aside><p class="ad-support-note">Ads help keep this calculator free.</p>' +
        '<article class="re-editorial">' +
          "<h2>About the " + esc(tool.name) + "</h2>" +
          "<p>" + esc(tool.intro) + "</p>" +
          "<h2>How the Calculation Works</h2>" +
          "<p>" + esc(tool.how) + "</p>" +
          "<h2>Key Assumptions &amp; US Local Variations</h2>" +
          '<ul class="re-assumptions">' + tool.assumptions.map((a) => "<li>" + esc(a) + "</li>").join("") + "</ul>" +
          "<h2>Example Calculation</h2>" +
          '<div class="re-example-card" dir="ltr" lang="en-US"><p style="margin:0">' + esc(tool.example) + "</p></div>" +
          "<h2>Frequently Asked Questions</h2>" +
          faqHtml(tool.faq) +
        "</article>" +
        '<section class="re-related-section" aria-labelledby="re-related-heading">' +
          '<div class="section-head"><div><h2 id="re-related-heading">Related US Real Estate Calculators</h2><p>Continue your analysis with these connected tools, or <a href="../">browse all 51 US real estate calculators</a>.</p></div></div>' +
          '<div class="re-card-grid">' + relatedTools.map((rel) => cardHtml(rel, "../")).join("") + "</div>" +
        "</section>" +
      "</div>";

    const html =
      headHtml({ root: "../../", title: tool.seoTitle, desc: tool.seoDesc, path: urlPath, ld: toolLd }) +
      '<body data-page="real-estate-tool" data-re-tool="' + esc(tool.id) + '">\n' +
      headerHtml("../../", "real-estate") +
      '<main id="main">' + body + "</main>\n" +
      footerHtml("../../") +
      '<script defer src="../../ui.js' + v("ui.js") + '"></script>\n' +
      '<script defer src="../../assets/real-estate-app.js' + v("assets/real-estate-app.js") + '"></script>\n' +
      '<script defer src="../../assets/real-estate-calcs.js' + v("assets/real-estate-calcs.js") + '"></script>\n' +
      "</body>\n</html>\n";

    write("real-estate-tools/" + tool.id + "/index.html", html);
  }

  /* ------------------------------------------------------------------ *
   * 3. Update sitemap.xml idempotently
   * ------------------------------------------------------------------ */
  if (base) {
    const sitemapPath = path.join(ROOT, "sitemap.xml");
    if (fs.existsSync(sitemapPath)) {
      let xml = fs.readFileSync(sitemapPath, "utf8");
      const existingLocs = new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]));
      const toAdd = [];
      for (const route of generatedRoutes) {
        const locUrl = base + route;
        if (existingLocs.has(locUrl)) continue;
        existingLocs.add(locUrl);
        const isHub = route === "/real-estate-tools/";
        toAdd.push(
          "<url><loc>" + esc(locUrl) + "</loc><lastmod>" + BUILD_DATE + "</lastmod>" +
          "<changefreq>" + (isHub ? "weekly" : "monthly") + "</changefreq>" +
          "<priority>" + (isHub ? "0.9" : "0.8") + "</priority></url>"
        );
      }
      if (toAdd.length) {
        xml = xml.replace("</urlset>", toAdd.join("\n") + "\n</urlset>");
        fs.writeFileSync(sitemapPath, xml, "utf8");
      }
    }
  }

  /* ------------------------------------------------------------------ *
   * 4. Stage /real-estate-tools/ for GitHub Pages artifact in CI
   * ------------------------------------------------------------------ */
  if (process.env.GITHUB_ACTIONS === "true") {
    const srcDir = path.join(ROOT, "real-estate-tools");
    const destDir = path.join(ROOT, "_site", "real-estate-tools");
    fs.mkdirSync(path.dirname(destDir), { recursive: true });
    fs.cpSync(srcDir, destDir, { recursive: true });
  }

  console.log("US Real Estate Tools build complete: 1 hub + " + tools.length + " calculators (" + written + " files updated).");
  return { tools: tools.length, routes: generatedRoutes.length, written };
}

if (require.main === module) {
  build();
}

module.exports = { build, DISCLAIMER_TEXT };
