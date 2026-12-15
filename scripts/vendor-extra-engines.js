#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const modules = path.join(root, "node_modules");
const vendor = path.join(root, "assets", "vendor");
const tessdata = path.join(vendor, "tessdata");

function copy(source, destination, minimumBytes) {
  const from = path.join(modules, source);
  if (!fs.existsSync(from)) throw new Error("Missing package file: " + from);
  const stat = fs.statSync(from);
  if (minimumBytes && stat.size < minimumBytes) throw new Error("Package file looks incomplete: " + from + " (" + stat.size + " bytes)");
  fs.copyFileSync(from, destination);
  console.log("Vendored " + path.relative(root, destination) + " (" + stat.size + " bytes)");
}

async function download(url, destination, minimumBytes) {
  const response = await fetch(url, { signal: AbortSignal.timeout(120000) });
  if (!response.ok) throw new Error("Could not download " + url + ": HTTP " + response.status);
  const data = Buffer.from(await response.arrayBuffer());
  if (minimumBytes && data.length < minimumBytes) throw new Error("Downloaded file looks incomplete: " + url + " (" + data.length + " bytes)");
  fs.writeFileSync(destination, data);
  console.log("Downloaded " + path.relative(root, destination) + " (" + data.length + " bytes)");
}

async function main() {
  fs.mkdirSync(vendor, { recursive: true });
  fs.mkdirSync(tessdata, { recursive: true });

  copy("tesseract.js/dist/tesseract.min.js", path.join(vendor, "tesseract.min.js"), 10000);
  copy("tesseract.js/dist/worker.min.js", path.join(vendor, "worker.min.js"), 10000);
  copy("tesseract.js/LICENSE.md", path.join(vendor, "tesseract.LICENSE"), 1000);

  copy("tesseract.js-core/tesseract-core-lstm.wasm.js", path.join(vendor, "tesseract-core-lstm.wasm.js"), 10000);
  copy("tesseract.js-core/tesseract-core-lstm.wasm", path.join(vendor, "tesseract-core-lstm.wasm"), 100000);
  copy("tesseract.js-core/LICENSE", path.join(vendor, "tesseract-core.LICENSE"), 1000);

  copy("heic-to/dist/csp/heic-to.js", path.join(vendor, "heic-to.mjs"), 1000000);
  copy("heic-to/LICENSE", path.join(vendor, "heic-to.LICENSE"), 1000);

  const base = "https://raw.githubusercontent.com/tesseract-ocr/tessdata_fast/main/";
  for (const language of ["eng", "ara", "spa", "hin"]) {
    await download(base + language + ".traineddata", path.join(tessdata, language + ".traineddata"), 500000);
  }
  await download(base + "LICENSE", path.join(vendor, "tessdata_fast.LICENSE"), 1000);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
