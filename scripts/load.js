/*!
 * Load the browser modules in a Node VM so build.js and the tests can inspect
 * the tool registry without a browser. Tool modules only *define* render
 * functions at load time, so no real DOM is needed.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const MODULES = ["tool-translations.js", "registry.js", "tools.js", "tools2.js", "tools3.js", "tools4.js", "tools5.js", "content.js", "content-seo.js", "pages.js", "pages-en.js", "pages-es.js", "pages-hi.js", "pages-translations.js"];

function elementStub() {
  return {
    nodeType: 1,
    children: [],
    style: {},
    dataset: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    appendChild(child) { this.children.push(child); return child; },
    append() {},
    setAttribute() {},
    getAttribute() { return null; },
    addEventListener() {},
    removeEventListener() {},
    querySelector() { return null; },
    querySelectorAll() { return []; },
    remove() {},
    focus() {},
    click() {},
    select() {},
    textContent: ""
  };
}

function createSandbox() {
  const sandbox = {
    console,
    document: {
      documentElement: elementStub(),
      head: elementStub(),
      body: elementStub(),
      createElement: elementStub,
      createElementNS: elementStub,
      createTextNode: elementStub,
      createDocumentFragment: elementStub,
      querySelector: () => null,
      querySelectorAll: () => [],
      addEventListener() {},
      getElementById: () => null,
      activeElement: null
    },
    navigator: { clipboard: null, userAgent: "node" },
    location: { protocol: "https:", href: "https://quicktools.test/", search: "", hash: "", hostname: "quicktools.test" },
    localStorage: {
      _data: {},
      getItem(key) { return Object.prototype.hasOwnProperty.call(this._data, key) ? this._data[key] : null; },
      setItem(key, value) { this._data[key] = String(value); },
      removeItem(key) { delete this._data[key]; }
    },
    crypto: crypto.webcrypto,
    URL,
    URLSearchParams,
    Blob,
    TextEncoder,
    TextDecoder,
    Intl,
    performance,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    isSecureContext: true,
    Image: function ImageStub() {},
    FileReader: function FileReaderStub() {},
    SpeechSynthesisUtterance: function UtteranceStub() {},
    AudioContext: function AudioContextStub() {},
    requestAnimationFrame: (fn) => setTimeout(fn, 0),
    addEventListener() {},
    scrollTo() {},
    innerWidth: 1280,
    innerHeight: 900
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  return sandbox;
}

module.exports = function load(root) {
  const sandbox = createSandbox();
  const origin = {};
  const sizes = {};
  const missing = [];

  for (const file of MODULES) {
    const full = path.join(root, file);
    if (!fs.existsSync(full)) {
      missing.push(file);
      continue;
    }
    const code = fs.readFileSync(full, "utf8");
    sizes[file] = Buffer.byteLength(code);
    const before = sandbox.QT && Array.isArray(sandbox.QT.tools) ? sandbox.QT.tools.length : 0;
    try {
      vm.runInContext(code, sandbox, { filename: file, displayErrors: true });
    } catch (err) {
      throw new Error(file + ": " + err.message);
    }
    if (file.indexOf("tools") === 0 && sandbox.QT && Array.isArray(sandbox.QT.tools)) {
      for (let i = before; i < sandbox.QT.tools.length; i += 1) {
        origin[sandbox.QT.tools[i].id] = file;
      }
    }
  }

  return {
    sandbox,
    tools: sandbox.QT_TOOLS || [],
    content: sandbox.QT_CONTENT || {},
    contentSeo: sandbox.QT_CONTENT_SEO || {},
    pages: sandbox.QT_PAGES || {},
    pagesEn: sandbox.QT_PAGES_EN || {},
    pagesEs: sandbox.QT_PAGES_ES || {},
    pagesHi: sandbox.QT_PAGES_HI || {},
    pagesI18n: sandbox.QT_PAGES_I18N || {},
    cats: sandbox.QT_CATS || {},
    catInfo: (sandbox.QT && sandbox.QT.cats) || {},
    translations: sandbox.QT_TOOL_TRANSLATIONS || {},
    origin,
    sizes,
    missing
  };
};
