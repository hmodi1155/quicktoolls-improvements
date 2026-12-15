#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const source = path.join(root, "node_modules", "pdfjs-dist");
const destination = path.join(root, "assets", "vendor");
const files = ["build/pdf.mjs", "build/pdf.worker.mjs", "LICENSE"];

if (!fs.existsSync(source)) {
  throw new Error("pdfjs-dist is missing. Run npm install --no-save --package-lock=false pdfjs-dist@6.5.438 first.");
}
fs.mkdirSync(destination, { recursive: true });

for (const file of files) {
  const from = path.join(source, file);
  if (!fs.existsSync(from)) throw new Error("Missing PDF.js distribution file: " + file);
  const to = path.join(destination, file === "LICENSE" ? "pdfjs.LICENSE" : path.basename(file));
  fs.copyFileSync(from, to);
  console.log("Vendored " + path.relative(root, to));
}
