/*!
 * Real-browser smoke tests.
 *
 * Each generated page is opened in headless Edge/Chrome with --dump-dom, which
 * runs the page's scripts exactly as a visitor's browser would. A tool passes
 * when page.js managed to render it (data-ready="true") and no error box is
 * present. No network access and no third-party service is involved.
 */
"use strict";

const { spawnSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { pathToFileURL } = require("url");

const ROOT = path.resolve(__dirname, "..");
const EXPECTED_H1 = {
  "percentage-calculator": "Free Online Percentage Calculator",
  "date-calculator": "Date Calculator for Days Between Dates",
  "csv-viewer": "Free Online CSV Viewer",
  "slug-generator": "Free URL Slug Generator",
  "find-replace": "Find and Replace Text Online",
  "qr-code-generator": "Free QR Code Generator",
  "random-picker": "Free Random Name Picker",
  "xml-formatter": "XML Formatter Online",
  "url-parser": "URL Parser Online",
  "business-days": "Calculate Business Days Between Dates",
  "checklist": "Free Online Checklist Maker",
  "case-converter": "Free Text Case Converter",
  "pdf-metadata-remover": "Remove Metadata From a PDF Online",
  "compress-image-to-50kb": "Compress Image to 50KB Online",
  "compress-image-to-100kb": "Compress Image to 100KB Online",
  "image-tool": "Compress Image Online Free",
  "avif-to-jpg": "AVIF to JPG Converter Online",
  "pdf-merge": "Merge PDF Files Online Free",
  "pdf-extract-pages": "Split PDF Online Free",
  "pdf-to-jpg": "PDF to JPG Converter Online",
  "compress-pdf-to-100kb": "Compress PDF to 100KB Online",
  "compress-pdf-to-200kb": "Compress PDF to 200KB Online",
  "images-to-pdf": "JPG to PDF Converter Online",
  "heic-to-jpg": "HEIC to JPG Converter Online",
  "image-resizer": "Free Image Resizer by Pixels",
  "png-to-webp": "PNG to WebP Converter Online"
};

function findBrowser() {
  const candidates = [
    process.env.QT_BROWSER,
    process.env.EDGE_PATH,
    process.env.CHROME_PATH,
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser"
  ];
  return candidates.find((item) => item && fs.existsSync(item)) || "";
}

function createDumper(browser) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "qt-browser-"));
  return {
    dump(file) {
      const result = spawnSync(browser, [
        "--headless",
        "--disable-gpu",
        "--no-first-run",
        "--no-default-browser-check",
        "--disable-extensions",
        "--disable-background-networking",
        "--disable-component-update",
        "--virtual-time-budget=2500",
        "--user-data-dir=" + profile,
        "--dump-dom",
        pathToFileURL(file).href
      ], { encoding: "utf8", timeout: 45000, maxBuffer: 32 * 1024 * 1024 });
      return result.stdout || "";
    },
    cleanup() {
      try { fs.rmSync(profile, { recursive: true, force: true }); } catch (err) { /* Windows may keep locks */ }
    }
  };
}

function text(value) {
  return String(value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function checkTool(dump, tool) {
  const file = path.join(ROOT, "tools", tool.id, "index.html");
  if (!fs.existsSync(file)) return { id: tool.id, ok: false, reason: "page file is missing" };
  const dom = dump(file);
  if (!dom) return { id: tool.id, ok: false, reason: "browser returned an empty document" };
  const error = /<div class="msg er">([\s\S]*?)<\/div>/.exec(dom);
  if (error) return { id: tool.id, ok: false, reason: "tool error: " + text(error[1]).slice(0, 140) };
  if (!/data-ready="true"/.test(dom)) return { id: tool.id, ok: false, reason: "tool did not reach data-ready" };
  const h1 = /<h1>([\s\S]*?)<\/h1>/.exec(dom);
  if (!h1) return { id: tool.id, ok: false, reason: "page has no h1" };
  const expectedH1 = EXPECTED_H1[tool.id] || tool.name;
  if (text(h1[1]) !== expectedH1) return { id: tool.id, ok: false, reason: "h1 is \"" + text(h1[1]) + "\" instead of \"" + expectedH1 + "\"" };
  const controls = (dom.match(/<(input|textarea|select|button|canvas)\b/g) || []).length;
  if (controls < 1) return { id: tool.id, ok: false, reason: "rendered tool has no controls" };
  return { id: tool.id, ok: true, reason: controls + " controls" };
}

function run(options) {
  const tools = options.tools || [];
  const browser = options.browser || findBrowser();
  const report = { browser: browser || "", available: !!browser, passed: 0, failed: [], checked: 0 };
  if (!browser) return report;

  const dumper = createDumper(browser);
  try {
    // Home page: the static grid, the search box and the counts.
    const homeFile = path.join(ROOT, "index.html");
    if (fs.existsSync(homeFile)) {
      const dom = dumper.dump(homeFile);
      report.checked += 1;
      const popularStart = dom.indexOf("popular-tool-grid");
      const popularEnd = popularStart >= 0 ? dom.indexOf("</nav>", popularStart) : -1;
      const popularHtml = popularStart >= 0 && popularEnd > popularStart ? dom.slice(popularStart, popularEnd) : "";
      const totalCards = (dom.match(/data-tool-card/g) || []).length;
      const popularCards = (popularHtml.match(/data-tool-card/g) || []).length;
      const cards = totalCards - popularCards;
      if (!dom) report.failed.push({ id: "home", reason: "empty document" });
      else if (cards !== tools.length) report.failed.push({ id: "home", reason: cards + " tool-grid cards instead of " + tools.length });
      else if (!/id="tool-search"/.test(dom)) report.failed.push({ id: "home", reason: "search box is missing" });
      else report.passed += 1;
    }

    // One category page and one static page.
    const extra = [
      { id: "categories-index", file: path.join(ROOT, "categories", "index.html"), needle: "Free online tools by category" },
      { id: "about", file: path.join(ROOT, "pages", "about", "index.html"), needle: "About Quicktoolls" }
    ];
    for (const page of extra) {
      if (!fs.existsSync(page.file)) {
        report.failed.push({ id: page.id, reason: "file is missing" });
        continue;
      }
      report.checked += 1;
      const dom = dumper.dump(page.file);
      if (dom && dom.indexOf(page.needle) !== -1) report.passed += 1;
      else report.failed.push({ id: page.id, reason: dom ? "expected text not found" : "empty document" });
    }

    // Every tool page.
    for (const tool of tools) {
      report.checked += 1;
      const result = checkTool(dumper.dump, tool);
      if (result.ok) report.passed += 1;
      else report.failed.push(result);
      if (options.progress && report.checked % 10 === 0) options.progress(report.checked, tools.length + extra.length + 1);
    }
  } finally {
    dumper.cleanup();
  }
  return report;
}

module.exports = { run, findBrowser };
