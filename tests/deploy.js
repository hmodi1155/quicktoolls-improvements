#!/usr/bin/env node
/*!
 * Deployment simulation.
 *
 * Copies the project to a temporary folder, builds it with the same environment
 * variables GitHub Actions provides, and checks canonical URLs, the sitemap,
 * robots.txt and the 404 home link. It also proves that a site.json saved with
 * a UTF-8 BOM is accepted.
 *
 *   node tests/deploy.js
 */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const NODE = process.execPath;
const load = require("../scripts/load.js");
const deploymentRegistry = load(ROOT);
const publicTools = deploymentRegistry.tools.filter((tool) => tool.status !== "draft" && tool.status !== "hidden");
const usedCategories = Object.keys(deploymentRegistry.catInfo).filter((key) =>
  publicTools.some((tool) => tool.cat === key)
);
const staticPages = deploymentRegistry.pagesEn && Object.keys(deploymentRegistry.pagesEn).length
  ? deploymentRegistry.pagesEn
  : deploymentRegistry.pages;
const EXPECTED_SITEMAP_COUNT = 1 + (publicTools.length - 1) + usedCategories.length + 2 + Object.keys(staticPages).length + 14 + 3; // articles index + ten guides + three WhatsApp Analyzer locale routes

function copyProject(dest) {
  fs.cpSync(ROOT, dest, {
    recursive: true,
    filter(source) {
      const rel = path.relative(ROOT, source).split(path.sep).join("/");
      if (rel === ".qt-node" || rel.startsWith(".qt-node/")) return false;
      if (rel === ".git" || rel.startsWith(".git/")) return false;
      if (rel === "node_modules" || rel.startsWith("node_modules/")) return false;
      if (rel === "tests/artifacts" || rel.startsWith("tests/artifacts/")) return false;
      if (rel === "_site" || rel.startsWith("_site/")) return false;
      if (rel.endsWith(".zip")) return false;
      return true;
    }
  });
}

function writeConfig(dest, baseUrl, bom) {
  const config = {
    baseUrl,
    operatorName: "",
    contactEmail: "",
    googleSiteVerification: "",
    address: ""
  };
  fs.writeFileSync(path.join(dest, "site.json"), (bom ? "\uFEFF" : "") + JSON.stringify(config, null, 2) + "\n", "utf8");
}

function environment(extra) {
  const env = Object.assign({}, process.env);
  delete env.GITHUB_REPOSITORY;
  delete env.SITE_BASE_URL;
  for (const key of Object.keys(extra || {})) env[key] = extra[key];
  return env;
}

function build(dest, env) {
  const result = spawnSync(NODE, ["build.js"], { cwd: dest, env, encoding: "utf8", timeout: 120000 });
  if (result.status !== 0) {
    throw new Error("build failed (" + result.status + ")\n" + (result.stdout || "") + (result.stderr || ""));
  }
  return result.stdout || "";
}

function read(dest, file) {
  return fs.readFileSync(path.join(dest, file), "utf8");
}

function canonical(dest) {
  const html = read(dest, "tools/word-counter/index.html");
  const match = /<link rel="canonical" href="([^"]+)">/.exec(html);
  return match ? match[1] : "";
}

function sitemapCount(dest) {
  const xml = read(dest, "sitemap.xml");
  return (xml.match(/<loc>/g) || []).length;
}

function homeLink(dest) {
  const html = read(dest, "404.html");
  const match = /<a href="([^"]+)">Back to all tools<\/a>/.exec(html);
  return match ? match[1] : "";
}

const scenarios = [
  {
    name: "site.json baseUrl with UTF-8 BOM",
    baseUrl: "https://bom.example.org/qt",
    bom: true,
    env: {},
    canonical: "https://bom.example.org/qt/tools/word-counter/",
    home: "https://bom.example.org/qt/"
  },
  {
    name: "GitHub project site",
    baseUrl: "",
    env: { GITHUB_REPOSITORY: "octocat/quicktools" },
    canonical: "https://octocat.github.io/quicktools/tools/word-counter/",
    home: "https://octocat.github.io/quicktools/"
  },
  {
    name: "GitHub user site",
    baseUrl: "",
    env: { GITHUB_REPOSITORY: "octocat/octocat.github.io" },
    canonical: "https://octocat.github.io/tools/word-counter/",
    home: "https://octocat.github.io/"
  },
  {
    name: "SITE_BASE_URL override",
    baseUrl: "",
    env: { GITHUB_REPOSITORY: "octocat/quicktools", SITE_BASE_URL: "https://custom.example.org/qt" },
    canonical: "https://custom.example.org/qt/tools/word-counter/",
    home: "https://custom.example.org/qt/"
  }
];

let failures = 0;
for (const scenario of scenarios) {
  const dest = fs.mkdtempSync(path.join(os.tmpdir(), "qt-deploy-"));
  try {
    copyProject(dest);
    writeConfig(dest, scenario.baseUrl, scenario.bom);
    build(dest, environment(scenario.env));
    const problems = [];
    if (canonical(dest) !== scenario.canonical) problems.push("canonical is " + canonical(dest));
    if (sitemapCount(dest) !== EXPECTED_SITEMAP_COUNT) {
      problems.push("sitemap has " + sitemapCount(dest) + " URLs; expected " + EXPECTED_SITEMAP_COUNT);
    }
    if (homeLink(dest) !== scenario.home) problems.push("404 home link is " + homeLink(dest));
    const robots = read(dest, "robots.txt");
    if (robots.indexOf("Sitemap: " + scenario.canonical.replace(/tools\/word-counter\/$/, "sitemap.xml")) === -1) {
      problems.push("robots.txt has no matching Sitemap line");
    }
    if (problems.length) {
      failures += 1;
      console.log("  FAIL " + scenario.name + " — " + problems.join("; "));
    } else {
      console.log("  ok   " + scenario.name + " — " + scenario.canonical);
    }
  } catch (err) {
    failures += 1;
    console.log("  FAIL " + scenario.name + " — " + err.message);
  } finally {
    fs.rmSync(dest, { recursive: true, force: true });
  }
}

if (failures) {
  console.log("\nFAIL — " + failures + " deployment scenario(s) failed");
  process.exitCode = 1;
} else {
  console.log("\nPASS — " + scenarios.length + " deployment scenarios, sitemap " + EXPECTED_SITEMAP_COUNT + " URLs, 404 link absolute");
}
