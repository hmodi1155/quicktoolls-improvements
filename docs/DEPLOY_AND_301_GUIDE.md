# Quicktoolls — Global SEO Upgrade, GitHub Pages Deploy & Cloudflare 301 Guide

## 1. Summary of Changes Applied (All 82 Tools + 52 Real Estate Tools Preserved)
- **Active Indexable Sitemap (`sitemap.xml`):** Streamlined from 2,345 bloated URLs to **703 clean canonical URLs**:
  - English (`/`): 217 URLs (Home + 82 tools + 12 categories + 9 pages incl. Studio + 113 guides)
  - Spanish (`/es/`): 217 URLs
  - Arabic (`/ar/`): 217 URLs
  - US Real Estate Tools (`/real-estate-tools/`): 52 URLs (Hub + 51 calculators)
- **12 Legacy Locales Retired Cleanly:** All 1,642+ pages under `/bn/`, `/de/`, `/fr/`, `/hi/`, `/id/`, `/ja/`, `/ko/`, `/pt/`, `/ru/`, `/tr/`, `/ur/`, `/zh/` (plus `/en/`) are set to `noindex,follow` with canonical + instant redirect to their exact English equivalents, and removed from `sitemap.xml` and `hreflang` tags.
- **CTR & Title-Length Fixes:** Fixed all 16 tool pages that exceeded the 60-character limit tested by `tests/run.js`, removed duplicate `pdf-organize-pages` entry in `build.js`, removed AdSense-conflicting "zero ads" wording, and optimized titles/descriptions for high-impression Google Search Console queries (`business-days`, `date-calculator`, `checklist`, `box-shadow-generator`, `pdf-organize-pages`, `unit-converter`, etc.).
- **AdSense-Ready CSP:** Updated `Content-Security-Policy` in `build.js`, `scripts/build-real-estate.js`, and all generated pages to allow Google AdSense domains while keeping zero third-party script tags in static HTML.
- **Deployment Workflow Fixed:** Added `studio.js` and `real-estate-tools` explicitly to `.github/workflows/build.yml`, removed duplicate `github/` directory and 15.7 MB dead `QuickTools_Global_AdSense.zip` archive.
- **Test Consistency Fixed:** Updated `scripts/build-magazine.js` to build only `["en", "ar", "es"]` and aligned the legacy retired Hindi guide check in `tests/run.js` with `scripts/retire-locales.js`.

## 2. How to Deploy to GitHub Pages
1. Extract this ZIP over your local `quicktools` repository folder (replace updated files and delete `QuickTools_Global_AdSense.zip` and `github/` if they still exist locally).
2. Verify locally in VS Code terminal:
   ```bash
   npm run build
   npm test
   npm run test:seo
   npm run test:deploy
   ```
3. Commit and push to GitHub:
   ```bash
   git add -A
   git commit -m "Global SEO upgrade: 703 clean sitemap URLs, 301 retirement, CTR titles, AdSense CSP"
   git push origin main
   ```

## 3. Enable True Server-Side HTTP 301 Redirects in Cloudflare
GitHub Pages only serves HTML redirects. To send true `HTTP 301 Moved Permanently` headers for `/en/*` and all 12 retired language folders:
1. Open **Cloudflare Dashboard** -> select `quicktoolls.com` -> **Rules** -> **Redirect Rules** -> **Create rule**.
2. Rule name: `Retire 12 Locales and /en/ to English Canonical (301)`.
3. **When incoming requests match** -> **Custom filter expression** -> **Edit expression**:
   ```text
   (http.host eq "quicktoolls.com" and http.request.uri.path matches "^/(en|bn|de|fr|hi|id|ja|ko|pt|ru|tr|ur|zh)(/.*)?$")
   ```
4. **Then... URL redirect**:
   - **Type:** `Dynamic`
   - **Expression:**
     ```text
     concat("https://quicktoolls.com", regex_replace(http.request.uri.path, "^/(en|bn|de|fr|hi|id|ja|ko|pt|ru|tr|ur|zh)(/.*)?$", "${2}"))
     ```
   - **Status code:** `301`
   - Check **Preserve query string**.
5. Click **Deploy**, then verify:
   ```bash
   curl -I https://quicktoolls.com/hi/tools/compress-pdf-to-200kb/
   ```
   Expected header: `HTTP/2 301` -> `location: https://quicktoolls.com/tools/compress-pdf-to-200kb/`.
6. In **Google Search Console** -> **Sitemaps**, resubmit `https://quicktoolls.com/sitemap.xml`.
