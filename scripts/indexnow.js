#!/usr/bin/env node
"use strict";

const SITE = "https://quicktoolls.com";
const KEY = "cffb7407a11120ca4aaec2a2ac13135e";
const KEY_LOCATION = SITE + "/" + KEY + ".txt";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const RETRIES = 5;
const RETRY_DELAY_MS = 30000;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  const sitemapResponse = await fetch(SITE + "/sitemap.xml", { cache: "no-store" });
  if (!sitemapResponse.ok) {
    throw new Error("Could not read sitemap.xml: HTTP " + sitemapResponse.status);
  }

  const xml = await sitemapResponse.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((match) => match[1].trim())
    .filter(Boolean);

  if (!urls.length) {
    throw new Error("No URLs found in sitemap.xml");
  }

  const keyResponse = await fetch(KEY_LOCATION, { cache: "no-store" });
  if (!keyResponse.ok) {
    throw new Error("IndexNow key file is not publicly reachable: HTTP " + keyResponse.status);
  }

  const publishedKey = (await keyResponse.text()).trim();
  if (publishedKey !== KEY) {
    throw new Error("The public IndexNow key file content does not match the configured key.");
  }

  console.log("Verified public IndexNow key file. Found " + urls.length + " sitemap URLs.");

  for (let attempt = 1; attempt <= RETRIES; attempt++) {
    const result = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: "quicktoolls.com",
        key: KEY,
        keyLocation: KEY_LOCATION,
        urlList: urls
      })
    });

    if (result.ok || result.status === 202) {
      console.log("IndexNow accepted " + urls.length + " sitemap URLs (HTTP " + result.status + ").");
      return;
    }

    const responseText = await result.text();
    if (result.status === 403 && responseText.includes("SiteVerificationNotCompleted")) {
      if (attempt < RETRIES) {
        console.warn("IndexNow verification is still pending. Retry " + attempt + "/" + RETRIES + " in 30 seconds.");
        await sleep(RETRY_DELAY_MS);
        continue;
      }

      console.warn("IndexNow verification is still pending after " + RETRIES + " attempts.");
      console.warn("The website deployment succeeded; URLs were NOT confirmed as submitted. The workflow will remain successful and can retry on the next deployment.");
      return;
    }

    throw new Error("IndexNow returned HTTP " + result.status + ": " + responseText);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
