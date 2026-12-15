# Bundled browser engines

These files are served from Quicktoolls itself. Interactive tools load the
required engine only when a visitor opens the relevant tool. User files are
processed in the browser and are not sent to a document conversion service.

| File | Project | Version | Licence |
| --- | --- | --- | --- |
| `pdf-lib.min.js` | [pdf-lib](https://github.com/Hopding/pdf-lib) | 1.17.1 | MIT — see `pdf-lib.LICENSE.md` |
| `qrcode.js` | [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) | 1.4.4 | MIT — see `qrcode.LICENSE.txt` |
| `pdf.mjs` + `pdf.worker.mjs` | [PDF.js](https://github.com/mozilla/pdf.js) | 6.5.438 | Apache-2.0 — see `pdfjs.LICENSE` |
| `heic-to.mjs` | [heic-to](https://github.com/hoppergee/heic-to) | 1.6.7 | LGPL-3.0 — see `heic-to.LICENSE` |
| `tesseract.min.js` + `worker.min.js` | [Tesseract.js](https://github.com/naptha/tesseract.js) | 7.0.0 | Apache-2.0 — see `tesseract.LICENSE` |
| `tesseract-core-lstm.wasm.js` + `.wasm` | [Tesseract.js Core](https://github.com/naptha/tesseract.js-core) | 7.0.0 | Apache-2.0 — see `tesseract-core.LICENSE` |
| `tessdata/eng.traineddata`, `ara.traineddata`, `spa.traineddata` | [tessdata_fast](https://github.com/tesseract-ocr/tessdata_fast) | Current main snapshot at build time | Apache-2.0 — see `tessdata_fast.LICENSE` |

The PDF library exposes `window.PDFLib`; the QR library exposes
`window.qrcode`. PDF.js is dynamically imported for page rendering. The HEIC
converter is imported only when HEIC conversion is requested. Tesseract.js,
its worker, the LSTM WebAssembly core and the selected language model are
loaded locally for OCR.

The build workflow installs pinned package versions and downloads only the
three OCR language models used by the current OCR interface. Runtime tool
code uses same-origin asset paths; it does not fetch engines from third-party
CDNs.

When updating any engine, review its licence and API, update the pinned version
in `.github/workflows/build.yml` and `scripts/vendor-extra-engines.js`, and
run the full build and test suite before deployment.
