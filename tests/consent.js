/*
 * Behavioural tests for consent.js. This runs it inside a small isolated DOM,
 * so CI can verify the real accept/reject/reset flow without a browser binary.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

function makeNode(tag) {
  const node = {
    tagName: String(tag || "div").toUpperCase(),
    children: [],
    attributes: {},
    style: {},
    listeners: {},
    parentNode: null,
    textContent: "",
    type: "",
    id: "",
    src: "",
    async: false,
    setAttribute(name, value) { this.attributes[name] = String(value); if (name === "id") this.id = String(value); },
    getAttribute(name) { return this.attributes[name] || null; },
    appendChild(child) { child.parentNode = this; this.children.push(child); return child; },
    removeChild(child) { const i = this.children.indexOf(child); if (i >= 0) this.children.splice(i, 1); child.parentNode = null; return child; },
    addEventListener(name, fn) { (this.listeners[name] ||= []).push(fn); },
    click() { (this.listeners.click || []).forEach(fn => fn({ target: this })); },
    querySelectorAll(tagName) {
      const wanted = String(tagName || "").toUpperCase();
      const output = [];
      const visit = node => {
        for (const child of node.children) {
          if (child.tagName === wanted) output.push(child);
          visit(child);
        }
      };
      visit(this);
      return output;
    }
  };
  return node;
}

function buildRuntime(locale, storedChoice, initialCookies) {
  const storage = Object.create(null);
  if (storedChoice) storage["qt-analytics-consent-v1"] = storedChoice;
  const cookieJar = Object.assign({}, initialCookies || {});
  const cookieWrites = [];
  const document = {
    readyState: "complete",
    documentElement: { lang: locale || "en" },
    head: makeNode("head"),
    body: makeNode("body"),
    createElement: makeNode,
    addEventListener() {},
    getElementById(id) {
      const find = node => {
        if (node.id === id) return node;
        for (const child of node.children) {
          const result = find(child);
          if (result) return result;
        }
        return null;
      };
      return find(this.body) || find(this.head);
    }
  };
  Object.defineProperty(document, "cookie", {
    get() { return Object.entries(cookieJar).map(([key, value]) => key + "=" + value).join("; "); },
    set(value) {
      cookieWrites.push(String(value));
      const parts = String(value).split(";");
      const first = parts[0] || "";
      const equals = first.indexOf("=");
      if (equals < 1) return;
      const name = first.slice(0, equals).trim();
      const content = first.slice(equals + 1);
      const remove = /(?:^|;)\s*Max-Age=0(?:;|$)/i.test(String(value));
      if (remove) delete cookieJar[name];
      else cookieJar[name] = content;
    }
  });

  const sandbox = {
    document,
    localStorage: {
      getItem(key) { return Object.prototype.hasOwnProperty.call(storage, key) ? storage[key] : null; },
      setItem(key, value) { storage[key] = String(value); },
      removeItem(key) { delete storage[key]; }
    },
    location: { hostname: "quicktoolls.com", protocol: "https:" },
    setTimeout() { return 1; },
    clearTimeout() {},
    console
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  const source = fs.readFileSync(path.join(__dirname, "..", "consent.js"), "utf8");
  vm.runInContext(source, sandbox, { filename: "consent.js", timeout: 2000 });
  return { window: sandbox, document, storage, cookieJar, cookieWrites };
}

function findButton(root, text) {
  const pending = [root];
  while (pending.length) {
    const node = pending.pop();
    if (node.tagName === "BUTTON" && node.textContent === text) return node;
    pending.push(...node.children);
  }
  return null;
}

function calls(runtime, command, phase) {
  const layer = runtime.window.dataLayer || [];
  return layer.map(item => Array.from(item)).filter(args =>
    args[0] === command && (!phase || args[1] === phase)
  );
}

function run() {
  const failures = [];
  const rows = [];
  function check(name, fn) {
    try { fn(); rows.push({ name, ok: true }); }
    catch (error) { failures.push(name + ": " + error.message); rows.push({ name, ok: false }); }
  }

  check("pending choice does not load Analytics", () => {
    const r = buildRuntime("en", "", {});
    if (r.window.QT_CONSENT.status() !== "pending") throw new Error("status is not pending");
    if (r.document.head.children.some(node => /googletagmanager/.test(node.src))) throw new Error("Analytics loaded before consent");
    if (!r.document.getElementById("qt-privacy-settings")) throw new Error("privacy settings control is missing");
    if (!r.document.body.children.some(node => node.attributes.role === "dialog")) throw new Error("consent dialog is missing");
  });

  check("Accept loads one Analytics script with denied default then granted analytics", () => {
    const r = buildRuntime("en", "", {});
    const banner = r.document.body.children.find(node => node.attributes.role === "dialog");
    const button = findButton(banner, "Accept analytics");
    if (!button) throw new Error("accept button is missing");
    button.click();
    const scripts = r.document.head.children.filter(node => /googletagmanager\.com\/gtag\/js/.test(node.src));
    if (scripts.length !== 1) throw new Error("expected one Analytics script, got " + scripts.length);
    const defaults = calls(r, "consent", "default");
    const updates = calls(r, "consent", "update");
    if (defaults.length !== 1 || defaults[0][2].analytics_storage !== "denied") throw new Error("default consent was not denied");
    if (updates.length !== 1 || updates[0][2].analytics_storage !== "granted") throw new Error("analytics was not granted after accept");
    if (updates[0][2].ad_storage !== "denied") throw new Error("ad storage was not denied");
    if (r.window.QT_CONSENT.status() !== "accepted") throw new Error("accepted state was not stored");
    r.window.QT_CONSENT.openSettings();
    const secondBanner = r.document.body.children.find(node => node.attributes.role === "dialog");
    findButton(secondBanner, "Accept analytics").click();
    if (r.document.head.children.filter(node => /googletagmanager\.com\/gtag\/js/.test(node.src)).length !== 1) throw new Error("re-accept inserted a duplicate script");
  });

  check("Reject stores the choice and does not load Analytics", () => {
    const r = buildRuntime("es", "", { _ga: "old", _gid: "old-id", _ga_ABC: "old-session" });
    const banner = r.document.body.children.find(node => node.attributes.role === "dialog");
    const button = findButton(banner, "Rechazar");
    if (!button) throw new Error("Spanish reject button is missing");
    button.click();
    if (r.window.QT_CONSENT.status() !== "rejected") throw new Error("rejected state was not stored");
    if (r.document.head.children.some(node => /googletagmanager/.test(node.src))) throw new Error("Analytics loaded after rejection");
    if (Object.keys(r.cookieJar).length) throw new Error("known Analytics cookies were not cleared");
    if (!r.cookieWrites.some(value => value.includes("_ga=;") && value.includes("Max-Age=0"))) throw new Error("Analytics cookie expiry was not written");
  });

  check("Withdrawing consent updates Google and removes Analytics cookies", () => {
    const r = buildRuntime("en", "", {});
    findButton(r.document.body.children.find(node => node.attributes.role === "dialog"), "Accept analytics").click();
    r.document.cookie = "_ga=one; path=/";
    r.document.cookie = "_gid=two; path=/";
    r.window.QT_CONSENT.openSettings();
    const banner = r.document.body.children.find(node => node.attributes.role === "dialog");
    findButton(banner, "Reject").click();
    const updates = calls(r, "consent", "update");
    if (updates.length !== 2 || updates[1][2].analytics_storage !== "denied") throw new Error("withdrawal was not sent to Google consent mode");
    if (Object.keys(r.cookieJar).length) throw new Error("Analytics cookies remain after withdrawal");
    if (r.window.QT_CONSENT.status() !== "rejected") throw new Error("rejected state was not kept");
  });

  check("A stored rejection on reload never loads Analytics and clears cookies", () => {
    const r = buildRuntime("hi", "rejected", { _ga: "old" });
    if (r.document.head.children.some(node => /googletagmanager/.test(node.src))) throw new Error("Analytics loaded on rejected reload");
    if (Object.keys(r.cookieJar).length) throw new Error("Analytics cookie was not cleared on reload");
    if (r.window.QT_CONSENT.status() !== "rejected") throw new Error("rejected state was not restored");
    if (r.document.body.children.some(node => node.attributes.role === "dialog")) throw new Error("banner should stay closed after a saved rejection");
  });

  check("Reset revokes permission and opens the choice dialog", () => {
    const r = buildRuntime("en", "", {});
    findButton(r.document.body.children.find(node => node.attributes.role === "dialog"), "Accept analytics").click();
    r.window.QT_CONSENT.reset();
    if (r.window.QT_CONSENT.status() !== "pending") throw new Error("reset did not clear saved choice");
    const updates = calls(r, "consent", "update");
    if (updates.length !== 2 || updates[1][2].analytics_storage !== "denied") throw new Error("reset did not revoke analytics");
    if (!r.document.body.children.some(node => node.attributes.role === "dialog")) throw new Error("reset did not show the banner");
  });

  check("Hindi and Arabic consent controls use localized wording and direction", () => {
    const hi = buildRuntime("hi", "", {});
    const hiBanner = hi.document.body.children.find(node => node.attributes.role === "dialog");
    if (!hiBanner || !findButton(hiBanner, "Analytics की अनुमति दें")) throw new Error("Hindi accept label is missing");
    if (!findButton(hiBanner, "अस्वीकार करें")) throw new Error("Hindi reject label is missing");
    if (!String(hiBanner.style.cssText || hiBanner.style).includes("direction:ltr")) throw new Error("Hindi dialog direction should be LTR");

    const ar = buildRuntime("ar", "", {});
    const arBanner = ar.document.body.children.find(node => node.attributes.role === "dialog");
    if (!arBanner || !findButton(arBanner, "موافقة على التحليلات")) throw new Error("Arabic accept label is missing");
    if (!String(arBanner.style.cssText || arBanner.style).includes("direction:rtl")) throw new Error("Arabic dialog direction should be RTL");
  });

  return {
    ok: failures.length === 0,
    failures,
    rows,
    summary: rows.filter(row => row.ok).length + "/" + rows.length + " consent behaviour checks passed"
  };
}

module.exports = { run };
