/*!
 * QuickTools — core tools (the original set, rebuilt and extended).
 * Every tool runs locally in the browser.
 */
(function () {
  "use strict";

  var QT = window.QT;
  var E = QT.E, F = QT.F, OUT = QT.OUT, M = QT.M, Mraw = QT.Mraw, raw = QT.raw, num = QT.num, dl = QT.dl;
  var row = QT.row, stats = QT.stats, kv = QT.kv, copy = QT.copy;
  var copyButton = QT.copyButton, nf = QT.nf, bytes = QT.bytes;

  /* ------------------------------------------------------------------ *
   * Compress an image to a 50 KB target. Quality is reduced first, then
   * dimensions are stepped down until the target is met or best effort ends.
   * ------------------------------------------------------------------ */
  function renderImageTarget50KB(el) {
    var out = OUT();
    var preview = E("div", { class: "preview-wrap" });
    var download = E("div", { class: "tool-actions" });
    var image = null;
    var fileName = "";
    var originalSize = 0;
    var originalFileRef = null;
    var busy = false;
    var runToken = 0;
    var compressBtn;

    function clearResult() {
      download.textContent = "";
      preview.textContent = "";
      if (preview._qtUrl) {
        try { URL.revokeObjectURL(preview._qtUrl); } catch (err) {}
        preview._qtUrl = "";
      }
    }

    var loader = QT.IMG({
      onload: function (img, file) {
        runToken += 1;
        image = img;
        fileName = file.name;
        originalSize = file.size;
        originalFileRef = file;
        clearResult();
        Mraw(out, QT.t("Loaded") + " " + nf(img.naturalWidth, 0) + " × " + nf(img.naturalHeight, 0) + " px · " + bytes(file.size), "ok");
      },
      onerror: function (message) {
        runToken += 1;
        image = null;
        originalFileRef = null;
        clearResult();
        M(out, message, "er");
      },
      onclear: function () {
        runToken += 1;
        image = null;
        originalFileRef = null;
        clearResult();
        Mraw(out, "");
      }
    });

    async function compress() {
      if (busy) return;
      if (!image) { M(out, QT.t("Choose an image first."), "er"); return; }
      var targetBytes = 50000;
      var myToken = ++runToken;
      clearResult();
      if (originalFileRef && originalFileRef.size <= targetBytes) {
        Mraw(out, QT.t("This image is already 50 KB or smaller. The original file is kept unchanged.") + " " + bytes(originalFileRef.size), "ok");
        download.appendChild(E("button", { type: "button", class: "btn primary", onclick: function () { dl(originalFileRef, originalFileRef.name); } }, QT.t("Download original image")));
        var origUrl = URL.createObjectURL(originalFileRef);
        preview._qtUrl = origUrl;
        preview.appendChild(E("img", { class: "preview", alt: QT.t("Processed image preview"), src: origUrl }));
        return;
      }
      busy = true;
      compressBtn.disabled = true;
      M(out, QT.t("Finding the best image quality under 50 KB…"));
      var best = null;
      var scale = Math.min(1, 2400 / Math.max(1, image.naturalWidth, image.naturalHeight));
      var canvas = document.createElement("canvas");
      var ctx = canvas.getContext("2d");
      if (!ctx) {
        busy = false;
        compressBtn.disabled = false;
        M(out, QT.t("JPEG export is not supported by this browser."), "er");
        return;
      }

      async function encode(currentScale, quality) {
        var w = Math.max(1, Math.round(image.naturalWidth * currentScale));
        var h = Math.max(1, Math.round(image.naturalHeight * currentScale));
        canvas.width = w;
        canvas.height = h;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(image, 0, 0, w, h);
        var blob = await QT.canvasToBlob(canvas, "image/jpeg", quality);
        return blob ? { blob: blob, width: w, height: h, quality: quality } : null;
      }

      try {
        for (var pass = 0; pass < 12; pass++) {
          if (myToken !== runToken) return;
          var low = 0.22, high = 0.92, passBest = null;
          var lowest = await encode(scale, low);
          if (!lowest) throw new Error(QT.t("JPEG export is not supported by this browser."));
          if (!best || lowest.blob.size < best.blob.size) best = lowest;
          if (lowest.blob.size <= targetBytes) {
            passBest = lowest;
            for (var step = 0; step < 7; step++) {
              if (myToken !== runToken) return;
              var mid = (low + high) / 2;
              var candidate = await encode(scale, mid);
              if (!candidate) break;
              if (candidate.blob.size <= targetBytes) {
                passBest = candidate;
                low = mid;
              } else {
                high = mid;
              }
            }
            best = passBest;
            break;
          }
          scale *= 0.8;
          if (scale < 0.08) break;
        }
        if (myToken !== runToken) return;
        canvas.width = 1;
        canvas.height = 1;
        if (!best) throw new Error(QT.t("The image could not be compressed."));
        var reached = best.blob.size <= targetBytes;
        var reduction = originalSize > 0 ? Math.round((1 - best.blob.size / originalSize) * 100) : 0;
        var sizeDetail = nf(best.width, 0) + " × " + nf(best.height, 0) + " px · " + nf(best.blob.size, 0) + " B (" + bytes(best.blob.size) + ")";
        var reductionDetail = reduction >= 0 ? " · " + nf(reduction, 0) + "% " + QT.t("smaller than the original") : "";
        Mraw(out, (reached ? QT.t("50 KB target reached.") : QT.t("The image could not reach 50 KB. The smallest result is shown; try a smaller crop.")) + " " + sizeDetail + reductionDetail, reached ? "ok" : "er");
        var name = QT.downloadName(fileName.replace(/\.[^.]+$/, "") + "-50kb", "jpg");
        download.appendChild(E("button", { type: "button", class: "btn primary", onclick: function () { dl(best.blob, name); } }, QT.t("Download JPG")));
        var url = URL.createObjectURL(best.blob);
        preview._qtUrl = url;
        preview.appendChild(E("img", { class: "preview", alt: QT.t("Processed image preview"), src: url }));
      } catch (err) {
        canvas.width = 1;
        canvas.height = 1;
        if (myToken === runToken) Mraw(out, err && err.message ? err.message : QT.t("Image compression failed."), "er");
      } finally {
        busy = false;
        compressBtn.disabled = false;
      }
    }

    compressBtn = E("button", { type: "button", class: "btn primary", onclick: compress }, QT.t("Compress image to 50 KB"));
    el.appendChild(F(QT.t("Image file"), loader.input, QT.t("JPG, PNG, WebP, GIF or BMP · processed on this device.")));
    el.appendChild(E("div", { class: "result-block" },
      E("strong", {}, raw(QT.t("Target size") + ": 50 KB")),
      E("p", { class: "hint" }, QT.t("The tool reduces JPG quality first, then resizes the image while keeping its proportions. Transparent areas become white in the JPG output. The target is 50,000 bytes."))
    ));
    el.appendChild(E("div", { class: "tool-actions" },
      compressBtn,
      E("button", { type: "button", class: "btn", onclick: function () { loader.reset(); } }, QT.t("Reset"))
    ));
    el.appendChild(out);
    el.appendChild(download);
    el.appendChild(preview);
  }

  function renderAvifToJpg(el) {
    var out = OUT();
    var preview = E("div", { class: "preview-wrap" });
    var download = E("div", { class: "tool-actions" });
    var image = null;
    var fileName = "";
    var busy = false;
    var convertBtn;

    function clearResult() {
      download.textContent = "";
      preview.textContent = "";
      if (preview._qtUrl) {
        try { URL.revokeObjectURL(preview._qtUrl); } catch (err) {}
        preview._qtUrl = "";
      }
    }

    var loader = QT.IMG({
      accept: "image/avif,.avif",
      maxMB: 50,
      onload: function (img, file) {
        image = img;
        fileName = file.name;
        clearResult();
        Mraw(out, QT.t("Loaded") + " " + img.naturalWidth + " × " + img.naturalHeight + " px · " + bytes(file.size), "ok");
      },
      onerror: function () {
        image = null;
        clearResult();
        M(out, QT.t("Your browser could not read this AVIF file. Try a modern browser with AVIF support."), "er");
      },
      onclear: function () {
        image = null;
        clearResult();
        Mraw(out, "");
      }
    });
    var quality = E("input", { type: "range", min: "10", max: "100", value: "88", class: "range", "aria-label": QT.t("Quality") });
    var qualityLabel = E("output", { class: "range-value" }, "88%");
    var background = E("input", { type: "color", value: "#ffffff", "aria-label": QT.t("Background for transparency") });

    function convert() {
      if (busy) return;
      if (!image) { M(out, QT.t("Choose an image first."), "er"); return; }
      busy = true;
      convertBtn.disabled = true;
      var canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      var ctx = canvas.getContext("2d");
      if (!ctx) {
        busy = false;
        convertBtn.disabled = false;
        M(out, QT.t("Your browser could not create an image canvas."), "er");
        return;
      }
      ctx.fillStyle = background.value;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(image, 0, 0);
      M(out, QT.t("Processing…"));
      QT.canvasToBlob(canvas, "image/jpeg", parseInt(quality.value, 10) / 100).then(function (blob) {
        canvas.width = 1;
        canvas.height = 1;
        if (!blob) { M(out, QT.t("JPEG export is not supported by this browser."), "er"); return; }
        var name = QT.downloadName(fileName.replace(/\.[^.]+$/, "") + "-jpg", "jpg");
        clearResult();
        download.appendChild(E("button", { type: "button", class: "btn primary", onclick: function () { dl(blob, name); } }, QT.t("Download JPG")));
        var url = URL.createObjectURL(blob);
        preview._qtUrl = url;
        preview.appendChild(E("img", { class: "preview", alt: QT.t("Processed image preview"), src: url }));
        Mraw(out, QT.t("Ready:") + " " + image.naturalWidth + " × " + image.naturalHeight + " px · " + bytes(blob.size), "ok");
      }).catch(function (err) {
        canvas.width = 1;
        canvas.height = 1;
        Mraw(out, QT.t("Processing failed:") + " " + (err && err.message ? err.message : ""), "er");
      }).finally(function () {
        busy = false;
        convertBtn.disabled = false;
      });
    }

    quality.addEventListener("input", function () { qualityLabel.textContent = nf(parseInt(quality.value, 10), 0) + "%"; });
    convertBtn = E("button", { type: "button", class: "btn primary", onclick: convert }, QT.t("Convert to JPG"));
    el.appendChild(F(QT.t("Image file"), loader.input));
    el.appendChild(E("div", { class: "row two" },
      F(QT.t("Quality"), quality, qualityLabel),
      F(QT.t("Background for transparency"), background)
    ));
    el.appendChild(E("div", { class: "tool-actions" },
      convertBtn,
      E("button", { type: "button", class: "btn", onclick: function () { loader.reset(); } }, QT.t("Reset"))
    ));
    el.appendChild(out);
    el.appendChild(download);
    el.appendChild(preview);
  }

  QT.add({
    id: "compress-image-to-50kb",
    name: "Compress Image to 50KB",
    cat: "image",
    icon: "🖼️",
    added: "2026-12-02",
    updated: "2026-12-02",
    kw: "compress image to 50kb, image under 50kb, reduce image size to 50kb, jpg 50kb, photo compressor 50kb",
    desc: "Compress an image to 50 KB online for forms and websites. Resize and adjust JPG quality in your browser. Free, private and no upload or sign-up required.",
    intro: "Choose a JPG, PNG or WebP image and compress it toward a 50 KB limit. The tool first adjusts JPEG quality, then reduces image dimensions only when needed. It works in your browser without uploading the original image. Transparent areas are converted to a white background in the JPG output, and very detailed images may need a smaller crop to fit.",
    related: ["image-tool", "image-resizer", "heic-to-jpg"],
    render: renderImageTarget50KB
  });

  /* ================================================================== *
   * 1. Word & character counter
   * ================================================================== */
  QT.add({
    id: "word-counter",
    name: "Word & Character Counter",
    cat: "text",
    icon: "🔤",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "word counter, character count, sentence counter, paragraph counter, reading time, letter count",
    desc: "Count words, characters, sentences and paragraphs, with reading time and keyword density.",
    intro: "Paste or type your text to see live word, character, sentence and paragraph counts. Reading time assumes about 200 words per minute and speaking time about 130 words per minute, the usual planning averages.",
    related: ["case-converter", "text-diff", "word-frequency"],
    render: function (el) {
      var input = E("textarea", {
        class: "area tall",
        placeholder: "Type or paste your text here…",
        "aria-label": "Text to analyse"
      });
      var grid = E("div", { class: "stats-grid" });
      var status = E("p", { class: "hint", "aria-live": "polite" });
      var density = E("div", { class: "density" });
      var exclude = E("input", { type: "checkbox", class: "checkbox" });
      exclude.checked = true;
      var excludeLabel = E("label", { class: "check" }, exclude, E("span", {}, "Hide common English words in the keyword list"));

      var STOP = Object.create(null);
      ("the a an and or but if in on at to of for with from by as is are was were be been being this that these those it its " +
        "i you he she we they my your our their not no so do does did have has had will would can could should than then there " +
        "here what which who whom when where why how all any both each few more most other some such only own same too very just")
        .split(" ").forEach(function (w) { STOP[w] = true; });

      function analyse(text) {
        var words = text.match(/[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}'’\-]*[\p{L}\p{M}\p{N}])?/gu) || [];
        var compact = text.replace(/\s+/g, " ").trim();
        var sentences = compact
          ? compact.split(/[.!?…؟。！？।॥۔]+(?:\s+|$)/).filter(function (s) { return /\S/.test(s); })
          : [];
        var paragraphs = text.split(/\n\s*\n/).filter(function (p) { return p.trim(); });
        var lower = words.map(function (w) { return w.replace(/’/g, "'").toLowerCase(); });
        var unique = Object.create(null);
        lower.forEach(function (w) { unique[w] = (unique[w] || 0) + 1; });
        var totalLength = words.reduce(function (sum, w) { return sum + Array.from(w).length; }, 0);
        return {
          words: words.length,
          chars: Array.from(text).length,
          charsNoSpace: Array.from(text.replace(/\s/g, "")).length,
          sentences: sentences.length,
          paragraphs: paragraphs.length,
          unique: Object.keys(unique).length,
          avg: words.length ? totalLength / words.length : 0,
          counts: unique,
          reading: words.length / 200,
          speaking: words.length / 130
        };
      }

      function minutes(value) {
        if (!value) return QT.quantity(0, "minute");
        if (value < 1) {
          var secs = Math.max(1, Math.round(value * 60));
          return secs >= 60 ? QT.quantity(1, "minute") : QT.quantity(secs, "second");
        }
        var amount = value < 10 ? Math.round(value * 10) / 10 : Math.round(value);
        return QT.quantity(amount, "minute");
      }

      function buildSummary(result) {
        return [
          QT.t("Words") + ": " + nf(result.words, 0),
          QT.t("Characters") + ": " + nf(result.chars, 0),
          QT.t("Without spaces") + ": " + nf(result.charsNoSpace, 0),
          QT.t("Sentences") + ": " + nf(result.sentences, 0),
          QT.t("Paragraphs") + ": " + nf(result.paragraphs, 0),
          QT.t("Unique words") + ": " + nf(result.unique, 0),
          QT.t("Reading time") + ": " + minutes(result.reading),
          QT.t("Speaking time") + ": " + minutes(result.speaking)
        ].join("\n");
      }

      function renderDensity(result) {
        var entries = Object.keys(result.counts)
          .filter(function (w) { return !exclude.checked || !STOP[w]; })
          .map(function (w) { return [w, result.counts[w]]; })
          .sort(function (a, b) { return b[1] - a[1] || a[0].localeCompare(b[0], QT.locale); })
          .slice(0, 10);
        density.className = "density";
        density.textContent = "";
        if (!entries.length) {
          density.appendChild(E("p", { class: "hint" }, "Keyword density appears here once you type something."));
          return;
        }
        var table = E("table", { class: "table" },
          E("thead", {}, E("tr", {}, E("th", { scope: "col" }, "Word"), E("th", { scope: "col" }, "Count"), E("th", { scope: "col" }, "Share"))),
          E("tbody", {}, entries.map(function (entry) {
            var share = result.words ? (entry[1] / result.words) * 100 : 0;
            return E("tr", {}, E("td", {}, raw(entry[0])), E("td", {}, nf(entry[1], 0)), E("td", {}, nf(share, 1) + "%"));
          }))
        );
        density.appendChild(E("div", { class: "table-wrap" }, table));
      }

      function update() {
        var result = analyse(input.value);
        status.textContent = "";
        status.className = "hint";
        grid.textContent = "";
        grid.appendChild(stats([
          ["Words", nf(result.words)],
          ["Characters", nf(result.chars)],
          ["Without spaces", nf(result.charsNoSpace)],
          ["Sentences", nf(result.sentences)],
          ["Paragraphs", nf(result.paragraphs)],
          ["Unique words", nf(result.unique)],
          ["Reading time", minutes(result.reading)],
          ["Speaking time", minutes(result.speaking)]
        ]));
        renderDensity(result);
      }

      input.addEventListener("input", QT.debounce(update, 80));
      exclude.addEventListener("change", update);

      el.appendChild(F("Your text", input));
      el.appendChild(grid);
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { return buildSummary(analyse(input.value)); }, "Copy statistics"),
        E("button", { type: "button", class: "btn", onclick: function () {
          var text = input.value;
          if (!text) { status.className = "msg er"; status.textContent = QT.t("Enter some text first."); return; }
          dl(new Blob([text], { type: "text/plain;charset=utf-8" }), "word-counter-text.txt");
        } }, QT.t("Download .txt")),
        E("button", { type: "button", class: "btn", onclick: function () { input.value = ""; update(); input.focus(); } }, "Clear")
      ));
      el.appendChild(status);
      el.appendChild(E("h3", {}, "Keyword density"));
      el.appendChild(excludeLabel);
      el.appendChild(density);
      update();
    }
  });

  /* ================================================================== *
   * 2. Case converter
   * ================================================================== */
  QT.add({
    id: "case-converter",
    name: "Text Case Converter",
    cat: "text",
    icon: "Aa",
    added: "2026-11-30",
    updated: "2026-12-07",
    kw: "text case converter, case converter online, make text capitals, uppercase text, lowercase text, camelCase, snake_case, kebab-case",
    desc: "Convert text to UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase and other built-in styles.",
    intro: "Paste text to convert it to UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case and other built-in styles. Copy the result or download it as a .txt file; conversion runs in your browser.",
    related: ["word-counter", "text-cleaner", "slug-generator"],
    render: function (el) {
      var input = E("textarea", { class: "area", placeholder: "Type or paste your text…", "aria-label": "Text to convert" });
      var output = E("textarea", { class: "area", readonly: "", "aria-label": "Converted text" });

      function words(text) {
        return text
          .replace(/(\p{Lu}+)(\p{Lu}\p{Ll})/gu, "$1 $2")
          .replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, "$1 $2")
          .split(/[^\p{L}\p{M}\p{N}]+/u)
          .filter(Boolean);
      }
      function capitalise(word) {
        var chars = Array.from(word);
        return chars.length ? chars[0].toUpperCase() + chars.slice(1).join("") : "";
      }
      var modes = {
        "UPPERCASE": function (s) { return s.toUpperCase(); },
        "lowercase": function (s) { return s.toLowerCase(); },
        "Title Case": function (s) {
          return s.toLowerCase().replace(/(^|[\s\-–—/(\["'“‘])(\p{L})/gu, function (all, before, letter) {
            return before + letter.toUpperCase();
          });
        },
        "Sentence case": function (s) {
          return s.toLowerCase().replace(/(^\s*|[.!?…؟。！？।۔]\s+|\n\s*)(["'“‘(\[]?)(\p{L})/gu, function (all, before, quote, letter) {
            return before + quote + letter.toUpperCase();
          });
        },
        "camelCase": function (s) {
          return words(s).map(function (w, i) {
            var lower = w.toLowerCase();
            return i === 0 ? lower : capitalise(lower);
          }).join("");
        },
        "PascalCase": function (s) {
          return words(s).map(function (w) { return capitalise(w.toLowerCase()); }).join("");
        },
        "snake_case": function (s) {
          return words(s).map(function (w) { return w.toLowerCase(); }).join("_");
        },
        "kebab-case": function (s) {
          return words(s).map(function (w) { return w.toLowerCase(); }).join("-");
        },
        "CONSTANT_CASE": function (s) {
          return words(s).map(function (w) { return w.toUpperCase(); }).join("_");
        },
        "aLtErNaTiNg": function (s) {
          var letter = 0;
          return s.replace(/\p{L}/gu, function (ch) {
            var out = letter % 2 ? ch.toUpperCase() : ch.toLowerCase();
            letter += 1;
            return out;
          });
        },
        "Invert case": function (s) {
          return s.replace(/\p{L}/gu, function (ch) {
            return ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase();
          });
        }
      };

      var buttons = E("div", { class: "chips", role: "group", "aria-label": "Case styles" });
      var active = null;
      function apply(name) {
        output.value = modes[name](input.value);
        if (active) {
          active.classList.remove("is-active");
          active.setAttribute("aria-pressed", "false");
        }
        active = buttons.querySelector('[data-mode="' + name.replace(/"/g, "") + '"]');
        if (active) {
          active.classList.add("is-active");
          active.setAttribute("aria-pressed", "true");
        }
      }
      Object.keys(modes).forEach(function (name) {
        var b = E("button", {
          type: "button",
          class: "chip",
          "data-mode": name,
          "aria-pressed": "false",
          onclick: function () { apply(name); }
        }, name);
        buttons.appendChild(b);
      });

      input.addEventListener("input", function () {
        if (active) apply(active.getAttribute("data-mode"));
      });

      el.appendChild(F("Input", input));
      el.appendChild(buttons);
      el.appendChild(F("Result", output));
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { return output.value; }, "Copy"),
        E("button", {
          type: "button", class: "btn", onclick: function () {
            if (!output.value) { QT.toast("Nothing to download yet."); return; }
            dl(new Blob([output.value], { type: "text/plain;charset=utf-8" }), "converted-text.txt");
          }
        }, "Download .txt"),
        E("button", {
          type: "button", class: "btn", onclick: function () {
            input.value = "";
            output.value = "";
            input.focus();
          }
        }, "Clear")
      ));
      apply("UPPERCASE");
    }
  });

  /* ================================================================== *
   * 3. Text comparison
   * ================================================================== */
  QT.add({
    id: "text-diff",
    name: "Text Diff Checker – Compare Text Online",
    cat: "text",
    icon: "⇄",
    added: "2026-11-30",
    updated: "2026-12-03",
    kw: "text difference, text differences, text compare, compare two texts, compare text online, text diff checker, diff checker, line by line text comparison, find text changes",
    desc: "Compare two texts online with a line-by-line diff checker. Find additions, deletions and unchanged lines privately in your browser.",
    intro: "Paste an original version and an edited version to compare them line by line. Green rows show added text, red rows show removed text, and unchanged rows help you keep the context. Ignore letter case or extra spaces when those details do not matter, or show only changed lines. The comparison runs locally in your browser, so your text stays on your device.",
    related: ["word-counter", "find-replace", "text-cleaner"],
    render: function (el) {
      var original = E("textarea", { class: "area", placeholder: "Original text…", "aria-label": "Original text" });
      var changed = E("textarea", { class: "area", placeholder: "Changed text…", "aria-label": "Changed text" });
      var out = E("div", { class: "diff" });
      var summary = E("p", { class: "hint", "aria-live": "polite" });
      var ignoreCase = E("input", { type: "checkbox", class: "checkbox" });
      var ignoreSpace = E("input", { type: "checkbox", class: "checkbox" });
      var onlyChanges = E("input", { type: "checkbox", class: "checkbox" });
      var limit = 4e6;
      var lastDiffText = "";

      function normalise(line) {
        var value = line;
        if (ignoreSpace.checked) value = value.replace(/\s+/g, " ").trim();
        if (ignoreCase.checked) value = value.toLowerCase();
        return value;
      }

      function compare() {
        out.className = "diff";
        out.textContent = "";
        lastDiffText = "";
        if (!original.value && !changed.value) {
          summary.textContent = "";
          return;
        }
        var a = original.value === "" ? [] : original.value.split(/\r?\n/);
        var b = changed.value === "" ? [] : changed.value.split(/\r?\n/);
        if (a.length * b.length > limit || Math.max(a.length, b.length) > 4000) {
          M(out, "These texts are too long to compare. Use fewer than about 2,000 lines on each side.", "er");
          summary.textContent = "";
          return;
        }
        var x = a.map(normalise);
        var y = b.map(normalise);
        var n = x.length;
        var m = y.length;
        var table = [];
        for (var i = 0; i <= n; i++) table.push(new Uint32Array(m + 1));
        for (i = n - 1; i >= 0; i--) {
          for (var j = m - 1; j >= 0; j--) {
            table[i][j] = x[i] === y[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
          }
        }
        var added = 0, removed = 0, same = 0;
        var diffLines = [];
        var fragment = document.createDocumentFragment();
        function line(kind, sign, text, number) {
          diffLines.push((kind === "add" ? "+ " : kind === "del" ? "- " : "  ") + text);
          if (onlyChanges.checked && kind === "same") return;
          var srLabel = kind === "add" ? QT.t("Added") + ": " : kind === "del" ? QT.t("Removed") + ": " : "";
          fragment.appendChild(E("div", { class: "diff-row diff-" + kind },
            E("span", { class: "diff-n", "aria-hidden": "true" }, number == null ? "" : String(number)),
            E("span", { class: "diff-sign", "aria-hidden": "true" }, sign),
            E("span", { class: "diff-text" },
              srLabel ? E("span", { class: "sr" }, raw(srLabel)) : null,
              raw(text === "" ? " " : text)
            )
          ));
        }
        i = 0;
        j = 0;
        while (i < n && j < m) {
          if (x[i] === y[j]) {
            line("same", " ", a[i], i + 1);
            same += 1; i += 1; j += 1;
          } else if (table[i + 1][j] >= table[i][j + 1]) {
            line("del", "−", a[i], i + 1);
            removed += 1; i += 1;
          } else {
            line("add", "+", b[j], j + 1);
            added += 1; j += 1;
          }
        }
        while (i < n) { line("del", "−", a[i], i + 1); removed += 1; i += 1; }
        while (j < m) { line("add", "+", b[j], j + 1); added += 1; j += 1; }
        lastDiffText = diffLines.join("\n");
        if (onlyChanges.checked && added === 0 && removed === 0) {
          out.appendChild(E("p", { class: "msg ok" }, "No differences found."));
        } else {
          out.appendChild(fragment);
        }
        summary.textContent = nf(added, 0) + QT.t(" added · ") + nf(removed, 0) + QT.t(" removed · ") + nf(same, 0) + QT.t(" unchanged");
      }

      var debouncedCompare = QT.debounce(compare, 200);
      original.addEventListener("input", debouncedCompare);
      changed.addEventListener("input", debouncedCompare);
      [ignoreCase, ignoreSpace, onlyChanges].forEach(function (node) {
        node.addEventListener("change", compare);
      });

      el.appendChild(E("div", { class: "grid-2" }, F("Original", original), F("Changed", changed)));
      el.appendChild(E("div", { class: "check-row" },
        E("label", { class: "check" }, ignoreCase, E("span", {}, "Ignore letter case")),
        E("label", { class: "check" }, ignoreSpace, E("span", {}, "Ignore extra spaces")),
        E("label", { class: "check" }, onlyChanges, E("span", {}, "Show only changed lines"))
      ));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: compare }, "Compare texts"),
        E("button", { type: "button", class: "btn", onclick: function () {
          var tmp = original.value; original.value = changed.value; changed.value = tmp; compare();
        } }, "Swap"),
        copyButton(function () { return lastDiffText; }, "Copy"),
        E("button", { type: "button", class: "btn", onclick: function () {
          original.value = ""; changed.value = ""; compare();
        } }, "Clear")
      ));
      el.appendChild(summary);
      el.appendChild(out);
    }
  });

  /* ================================================================== *
   * 4. JSON formatter
   * ================================================================== */
  QT.add({
    id: "json-formatter",
    name: "JSON Formatter & Validator",
    cat: "dev",
    icon: "{ }",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "json formatter, json formatter online, online json formatter, json validator, json beautifier, json pretty print, pretty print json, json minify, sort json keys, free json formatter",
    desc: "Format and pretty-print JSON online, validate syntax, minify data and sort keys with clear error locations.",
    intro: "Paste JSON to check that it is valid, then beautify it, minify it or sort its keys alphabetically. Errors come from the browser's own parser and are translated into a line and column you can jump to.",
    related: ["base64", "csv-json-converter", "url-codec"],
    render: function (el) {
      var input = E("textarea", { class: "area code ltr", placeholder: '{"name":"Quicktoolls","tools":82}', "aria-label": "JSON input", spellcheck: "false" });
      var out = E("div", { class: "out code ltr" });
      var info = E("p", { class: "hint", "aria-live": "polite" });
      var lastJson = "";
      var lastAction = "";
      var indent = E("select", { "aria-label": "Indentation" },
        E("option", { value: "2" }, "2 spaces"),
        E("option", { value: "4" }, "4 spaces"),
        E("option", { value: "\t" }, "Tab")
      );

      function positionOf(text, message) {
        if (/line\s+\d+/i.test(message)) return "";
        var match = message.match(/position\s+(\d+)/i);
        if (!match) return "";
        var pos = Math.min(parseInt(match[1], 10), text.length);
        var before = text.slice(0, pos).split("\n");
        return " (" + QT.t("line") + " " + nf(before.length, 0) + ", " + QT.t("column") + " " + nf(before[before.length - 1].length + 1, 0) + ")";
      }

      function parse() {
        try {
          return { value: JSON.parse(input.value), error: null };
        } catch (err) {
          return { value: null, error: err.message + positionOf(input.value, err.message) };
        }
      }

      function describe(value) {
        if (value === null) return "null";
        if (Array.isArray(value)) return QT.t("Array") + " (" + nf(value.length, 0) + ")";
        if (typeof value === "object") return QT.t("Object") + " (" + nf(Object.keys(value).length, 0) + ")";
        return typeof value;
      }

      function sortKeys(value) {
        if (Array.isArray(value)) return value.map(sortKeys);
        if (value && typeof value === "object") {
          var outObject = Object.create(null);
          Object.keys(value).sort().forEach(function (key) {
            Object.defineProperty(outObject, key, {
              value: sortKeys(value[key]),
              enumerable: true,
              configurable: true,
              writable: true
            });
          });
          return outObject;
        }
        return value;
      }

      function showStatus(text, kind) {
        info.className = kind ? "msg " + kind : "hint";
        info.textContent = text;
      }

      function run(action) {
        lastAction = action;
        if (!input.value.trim()) {
          lastJson = "";
          out.className = "out code ltr";
          out.textContent = "";
          showStatus(QT.t("Paste some JSON first."), "er");
          return;
        }
        var result = parse();
        if (result.error) {
          lastJson = "";
          out.className = "out code ltr";
          out.textContent = "";
          showStatus("✖ " + result.error, "er");
          return;
        }
        var value = action === "sort" ? sortKeys(result.value) : result.value;
        var text = action === "minify" ? JSON.stringify(value) : JSON.stringify(value, null, indent.value === "\t" ? "\t" : parseInt(indent.value, 10));
        lastJson = text;
        out.className = "out code ltr";
        out.textContent = text;
        showStatus("✔ " + QT.t("Valid JSON · ") + describe(result.value) + QT.t(" · ") + bytes(new Blob([text]).size), "ok");
      }

      function validate() {
        lastAction = "validate";
        if (!input.value.trim()) {
          lastJson = "";
          out.className = "out code ltr";
          out.textContent = "";
          showStatus(QT.t("Paste some JSON first."), "er");
          return;
        }
        var result = parse();
        if (result.error) {
          lastJson = "";
          out.className = "out code ltr";
          out.textContent = "";
          showStatus("✖ " + result.error, "er");
        } else {
          lastJson = input.value;
          out.className = "out code ltr";
          out.textContent = "";
          showStatus("✔ " + QT.t("Valid JSON · ") + describe(result.value), "ok");
        }
      }

      indent.addEventListener("change", function () {
        if (input.value.trim() && (lastAction === "format" || lastAction === "sort")) run(lastAction);
      });

      el.appendChild(F("JSON", input, "Nothing is uploaded — validation happens in this tab."));
      el.appendChild(row(F("Indentation", indent)));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: function () { run("format"); } }, "Format"),
        E("button", { type: "button", class: "btn", onclick: function () { run("minify"); } }, "Minify"),
        E("button", { type: "button", class: "btn", onclick: function () { run("sort"); } }, "Sort keys"),
        E("button", { type: "button", class: "btn", onclick: validate }, "Validate"),
        copyButton(function () { return lastJson; }, "Copy"),
        E("button", { type: "button", class: "btn", onclick: function () {
          if (!lastJson) { QT.toast("Nothing to download yet."); return; }
          dl(new Blob([lastJson], { type: "application/json;charset=utf-8" }), "formatted.json");
        } }, "Download"),
        E("button", { type: "button", class: "btn", onclick: function () {
          input.value = ""; lastJson = ""; out.textContent = "";
          showStatus(QT.t("Enter JSON to validate it."), "");
          input.focus();
        } }, "Clear")
      ));
      el.appendChild(info);
      el.appendChild(out);
      showStatus(QT.t("Enter JSON to validate it."), "");
    }
  });

  /* ================================================================== *
   * 5. Base64
   * ================================================================== */
  QT.add({
    id: "base64",
    name: "Base64 Encoder & Decoder",
    cat: "dev",
    icon: "64",
    added: "2026-11-30",
    updated: "2026-12-14",
    kw: "base64 encode, base64 decode, base64url, utf-8, unicode",
    desc: "Encode text to Base64 or decode it back, with full Unicode and URL-safe support.",
    intro: "Base64 turns text or binary data into plain ASCII. This encoder works on UTF-8, so emoji, Arabic, Chinese and other non-Latin scripts survive a round trip, and the URL-safe variant replaces + and / so the result can go in a query string.",
    related: ["url-codec", "json-formatter", "image-to-base64"],
    render: function (el) {
      var input = E("textarea", { class: "area", placeholder: "Type text or paste Base64…", "aria-label": "Input" });
      var output = E("textarea", { class: "area code ltr", readonly: "", "aria-label": "Result" });
      var mode = "encode";
      var urlSafe = E("input", { type: "checkbox", class: "checkbox" });
      var omitPadding = E("input", { type: "checkbox", class: "checkbox" });
      var message = E("p", { class: "hint", "aria-live": "polite" });
      var locale = (document.documentElement.lang || "en").toLowerCase().split("-")[0];
      var labels = {
        es: {
          urlSafe: "Alfabeto seguro para URL (− y _ en lugar de + y /)",
          omit: "Omitir relleno (=)",
          text: "Ejemplo: texto", json: "Ejemplo: JSON", unicode: "Ejemplo: Unicode/emoji",
          chars: "caracteres", bytes: "bytes"
        },
        ar: {
          urlSafe: "أبجدية آمنة للروابط (− و _ بدلًا من + و /)",
          omit: "حذف الحشو (=)",
          text: "مثال: نص", json: "مثال: JSON", unicode: "مثال: Unicode/إيموجي",
          chars: "حرف", bytes: "بايت"
        }
      };
      var words = labels[locale] || {
        urlSafe: "URL-safe alphabet (− and _ instead of + and /)",
        omit: "Omit padding (=)",
        text: "Sample: Text", json: "Sample: JSON", unicode: "Sample: Unicode/Emoji",
        chars: "chars", bytes: "bytes"
      };
      function countText(value) {
        var chars = Array.from(value).length;
        var byteCount = new TextEncoder().encode(value).length;
        return nf(chars, 0) + " " + words.chars + " · " + nf(byteCount, 0) + " " + words.bytes;
      }
      var inputCount = E("p", { class: "hint base64-counter", "aria-live": "polite" }, countText(""));
      var outputCount = E("p", { class: "hint base64-counter", "aria-live": "polite" }, countText(""));
      var samples = E("div", { class: "tool-actions base64-samples", "aria-label": "Quick samples" });

      var buttons = E("div", { class: "segmented", role: "group", "aria-label": "Mode" });
      function syncModeUI() {
        Array.prototype.forEach.call(buttons.children, function (child, i) {
          var active = (mode === "encode" && i === 0) || (mode === "decode" && i === 1);
          child.classList.toggle("is-active", active);
          child.setAttribute("aria-pressed", active ? "true" : "false");
        });
        urlSafe.disabled = mode !== "encode";
        omitPadding.disabled = mode !== "encode";
      }
      [["encode", "Text → Base64"], ["decode", "Base64 → Text"]].forEach(function (pair) {
        var b = E("button", { type: "button", class: "segment" + (pair[0] === mode ? " is-active" : ""), "aria-pressed": pair[0] === mode ? "true" : "false", onclick: function () {
          mode = pair[0];
          syncModeUI();
          run();
        } }, pair[1]);
        buttons.appendChild(b);
      });

      function run() {
        var value = input.value;
        message.className = "hint";
        message.textContent = "";
        inputCount.textContent = countText(value);
        if (!value) {
          output.value = "";
          outputCount.textContent = countText("");
          return;
        }
        try {
          if (mode === "encode") {
            var encoded = QT.bytesToBase64(new TextEncoder().encode(value));
            if (urlSafe.checked) encoded = encoded.replace(/\+/g, "-").replace(/\//g, "_");
            if (omitPadding.checked) encoded = encoded.replace(/=+$/, "");
            output.value = encoded;
            message.textContent = QT.t("Encoded ") + nf(Array.from(value).length, 0) + QT.t(" characters into ") + nf(encoded.length, 0) + QT.t(" Base64 characters.");
          } else {
            var normalized = value.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
            if (normalized.length % 4 === 1) throw new Error("Invalid Base64 length");
            normalized += "=".repeat((4 - normalized.length % 4) % 4);
            var bytesArray = QT.base64ToBytes(normalized);
            try {
              output.value = new TextDecoder("utf-8", { fatal: true }).decode(bytesArray);
            } catch (decodeErr) {
              output.value = "";
              outputCount.textContent = countText("");
              message.className = "msg er";
              message.textContent = QT.t("Decoded data is not valid UTF-8 text.");
              return;
            }
            message.textContent = QT.t("Decoded ") + nf(bytesArray.length, 0) + QT.t(" bytes.");
          }
          outputCount.textContent = countText(output.value);
        } catch (err) {
          output.value = "";
          outputCount.textContent = countText("");
          message.className = "msg er";
          message.textContent = QT.t("That is not valid Base64 for this mode. Check for missing characters or padding.");
        }
      }

      [
        ["Sample: Text", words.text, "Hello, Base64!"],
        ["Sample: JSON", words.json, '{"name":"QuickToolls","type":"Base64","enabled":true}'],
        ["Sample: Unicode/Emoji", words.unicode, "مرحبا 🌍 — Hello, 世界! 🚀"]
      ].forEach(function (sample) {
        samples.appendChild(E("button", { type: "button", class: "btn", onclick: function () {
          input.value = sample[2];
          mode = "encode";
          syncModeUI();
          run();
          input.focus();
        } }, sample[1]));
      });

      input.addEventListener("input", QT.debounce(run, 120));
      urlSafe.addEventListener("change", run);
      omitPadding.addEventListener("change", run);

      el.appendChild(samples);
      el.appendChild(F("Input", input));
      el.appendChild(inputCount);
      el.appendChild(buttons);
      el.appendChild(E("label", { class: "check" }, urlSafe, E("span", {}, words.urlSafe)));
      el.appendChild(E("label", { class: "check" }, omitPadding, E("span", {}, words.omit)));
      el.appendChild(F("Result", output));
      el.appendChild(outputCount);
      el.appendChild(message);
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { run(); return output.value; }, "Copy"),
        E("button", { type: "button", class: "btn", onclick: function () {
          run();
          if (!output.value) return;
          input.value = output.value;
          output.value = "";
          mode = mode === "encode" ? "decode" : "encode";
          syncModeUI();
          run();
        } }, "Swap"),
        E("button", { type: "button", class: "btn", onclick: function () {
          input.value = ""; output.value = ""; inputCount.textContent = countText(""); outputCount.textContent = countText("");
          message.textContent = ""; message.className = "hint"; input.focus();
        } }, "Clear")
      ));
      syncModeUI();
      run();
    }
  });
  /* ================================================================== *
   * 6. URL encoder / decoder
   * ================================================================== */
  QT.add({
    id: "url-codec",
    name: "URL Encoder & Decoder",
    cat: "dev",
    icon: "🔗",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "url encode, url decode, percent encoding, query string escape",
    desc: "Percent-encode or decode URLs, query strings and individual parameters.",
    intro: "Encodes special characters so text is safe inside a URL, or decodes it back. Use component mode for a single parameter and full URL mode when you want to keep :, /, ? and # meaningful.",
    related: ["base64", "url-parser", "json-formatter"],
    render: function (el) {
      var input = E("textarea", { class: "area ltr", placeholder: "https://example.com/search?q=hello world", "aria-label": "Input" });
      var output = E("textarea", { class: "area code ltr", readonly: "", "aria-label": "Result" });
      var full = E("input", { type: "checkbox", class: "checkbox" });
      var message = E("p", { class: "hint", "aria-live": "polite" });
      var last = "";

      function run(action) {
        last = action;
        message.className = "hint";
        message.textContent = "";
        if (!input.value) {
          output.value = "";
          return;
        }
        try {
          if (action === "encode") {
            output.value = full.checked ? encodeURI(input.value) : encodeURIComponent(input.value);
            message.textContent = full.checked ? QT.t("Full URL mode keeps : / ? # & = intact.") : QT.t("Component mode escapes every reserved character.");
          } else {
            output.value = full.checked ? decodeURI(input.value) : decodeURIComponent(input.value.replace(/\+/g, " "));
            message.textContent = full.checked ? QT.t("Full URL mode keeps : / ? # & = intact.") : QT.t("Decoded. A plus sign is treated as a space, as in form data.");
          }
        } catch (err) {
          output.value = "";
          message.className = "msg er";
          message.textContent = action === "encode"
            ? QT.t("That text could not be URL-encoded.")
            : QT.t("That text contains malformed percent-encoding (for example a lone % or an incomplete %XX).");
        }
      }

      input.addEventListener("input", QT.debounce(function () { if (last) run(last); }, 150));
      full.addEventListener("change", function () { if (last && input.value) run(last); });

      el.appendChild(F("Input", input));
      el.appendChild(E("label", { class: "check" }, full, E("span", {}, "Full URL mode (keep : / ? # & =)")));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: function () { run("encode"); } }, "Encode"),
        E("button", { type: "button", class: "btn", onclick: function () { run("decode"); } }, "Decode"),
        copyButton(function () { return output.value; }, "Copy"),
        E("button", { type: "button", class: "btn", onclick: function () {
          if (!output.value) return;
          input.value = output.value;
          output.value = "";
          run(last === "encode" ? "decode" : "encode");
        } }, "Swap"),
        E("button", { type: "button", class: "btn", onclick: function () {
          input.value = ""; output.value = ""; last = ""; message.textContent = ""; message.className = "hint"; input.focus();
        } }, "Clear")
      ));
      el.appendChild(F("Result", output));
      el.appendChild(message);
    }
  });

  /* ================================================================== *
   * 7. Password generator
   * ================================================================== */
  QT.add({
    id: "password-generator",
    name: "Password Generator",
    cat: "life",
    icon: "🔐",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "password generator, strong password, random password, secure password",
    desc: "Generate strong random passwords locally with the browser's cryptographic random source.",
    intro: "Passwords are created on your device with crypto.getRandomValues and never sent anywhere. Every selected character class is guaranteed to appear, and the strength meter shows the entropy of the result in bits.",
    related: ["password-strength", "hash-generator", "uuid-generator"],
    render: function (el) {
      var length = E("input", { id: "pw-length", type: "range", min: "8", max: "128", value: "20", class: "range", "aria-label": "Password length" });
      var lengthLabel = E("output", { class: "range-value", for: "pw-length" }, nf(20, 0));
      var count = E("input", { type: "number", min: "1", max: "20", value: "3", class: "input small", "aria-label": "How many passwords" });
      var sets = {
        "Lowercase (a–z)": "abcdefghijklmnopqrstuvwxyz",
        "Uppercase (A–Z)": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
        "Numbers (0–9)": "0123456789",
        "Symbols (!@#$…)": "!@#$%^&*()-_=+[]{};:,.?/~"
      };
      var boxes = {};
      var list = E("div", { class: "password-list" });
      var meter = E("div", { class: "meter", role: "meter", "aria-valuemin": "0", "aria-valuemax": "128", "aria-valuenow": "0", "aria-label": "Password strength" });
      var meterText = E("p", { class: "hint", "aria-live": "polite" });
      var ambiguous = E("input", { type: "checkbox", class: "checkbox" });

      Object.keys(sets).forEach(function (label) {
        var box = E("input", { type: "checkbox", class: "checkbox" });
        box.checked = true;
        boxes[label] = box;
      });

      function randomInt(max) {
        if (!window.crypto || !window.crypto.getRandomValues) {
          throw new Error(QT.t("Secure randomness is not available in this browser."));
        }
        var buffer = new Uint32Array(1);
        var limit = Math.floor(4294967296 / max) * max;
        var value;
        do {
          crypto.getRandomValues(buffer);
          value = buffer[0];
        } while (value >= limit);
        return value % max;
      }

      function generate() {
        var selected = Object.keys(sets).filter(function (label) { return boxes[label].checked; });
        list.textContent = "";
        meter.textContent = "";
        meterText.className = "hint";
        if (!selected.length) {
          meter.setAttribute("aria-valuenow", "0");
          meterText.className = "msg er";
          meterText.textContent = QT.t("Select at least one character type.");
          return;
        }
        var pools = selected.map(function (label) {
          var pool = sets[label];
          if (ambiguous.checked) pool = pool.replace(/[Il1O0o]/g, "");
          return pool;
        }).filter(Boolean);
        if (!pools.length) {
          meter.setAttribute("aria-valuenow", "0");
          meterText.className = "msg er";
          meterText.textContent = QT.t("Select at least one character type.");
          return;
        }
        var all = pools.join("");
        var size = Math.max(8, Math.min(128, parseInt(length.value, 10) || 20));
        var howMany = Math.max(1, Math.min(20, parseInt(count.value, 10) || 1));
        if (document.activeElement !== count) count.value = String(howMany);
        var bits = Math.round(size * Math.log2(all.length));

        try {
          for (var n = 0; n < howMany; n++) {
            var chars = pools.map(function (pool) { return pool[randomInt(pool.length)]; });
            while (chars.length < size) chars.push(all[randomInt(all.length)]);
            for (var i = chars.length - 1; i > 0; i--) {
              var j = randomInt(i + 1);
              var tmp = chars[i]; chars[i] = chars[j]; chars[j] = tmp;
            }
            (function (value, idx) {
              var item = E("div", { class: "password-item" },
                E("code", { class: "password ltr" }, raw(value)),
                E("button", { type: "button", class: "btn small", "aria-label": QT.t("Copy") + " #" + (idx + 1), onclick: function () { copy(value); } }, "Copy")
              );
              list.appendChild(item);
            })(chars.join(""), n);
          }
        } catch (err) {
          meterText.className = "msg er";
          meterText.textContent = err.message;
          return;
        }

        var label = bits < 50 ? "Weak" : bits < 80 ? "Fair" : bits < 112 ? "Strong" : "Very strong";
        var tone = bits < 50 ? "bad" : bits < 80 ? "warn" : "good";
        meter.setAttribute("aria-valuenow", String(Math.min(128, bits)));
        meter.setAttribute("aria-valuetext", QT.t(label));
        meter.appendChild(E("span", { class: "meter-bar " + tone, style: "width:" + Math.min(100, (bits / 128) * 100) + "%" }));
        meterText.textContent = QT.t("About ") + nf(bits, 0) + QT.t(" bits of entropy · ") + QT.t(label) + QT.t(" · ") + nf(all.length, 0) + QT.t(" possible characters per position.");
      }

      length.addEventListener("input", function () {
        lengthLabel.textContent = nf(parseInt(length.value, 10), 0);
        generate();
      });
      count.addEventListener("input", generate);
      count.addEventListener("change", function () {
        var howMany = Math.max(1, Math.min(20, parseInt(count.value, 10) || 1));
        count.value = String(howMany);
        generate();
      });
      ambiguous.addEventListener("change", generate);
      Object.keys(boxes).forEach(function (label) { boxes[label].addEventListener("change", generate); });

      el.appendChild(F("Length", length, lengthLabel));
      el.appendChild(E("div", { class: "check-grid" }, Object.keys(boxes).map(function (label) {
        return E("label", { class: "check" }, boxes[label], E("span", {}, label));
      })));
      el.appendChild(E("label", { class: "check" }, ambiguous, E("span", {}, "Exclude look-alike characters (I, l, 1, O, 0, o)")));
      el.appendChild(row(F("How many passwords", count)));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: generate }, "Generate new passwords"),
        copyButton(function () {
          return Array.prototype.map.call(list.querySelectorAll("code"), function (c) { return c.textContent; }).join("\n");
        }, "Copy all")
      ));
      el.appendChild(meter);
      el.appendChild(meterText);
      el.appendChild(list);
      generate();
    }
  });

  /* ================================================================== *
   * 8. Percentage calculator
   * ================================================================== */
  QT.add({
    id: "percentage-calculator",
    name: "Percentage Calculator",
    cat: "calc",
    icon: "%",
    added: "2026-11-30",
    updated: "2026-12-07",
    kw: "percentage calculator, online percentage calculator, percent of a number, percent change, increase decrease",
    desc: "Find a percentage of a number, what percent one number is of another, and percent change.",
    intro: "Solve four common percentage problems: find a percent of a number, compare two values, calculate percent change, or increase or decrease a value by a percentage. Results update as you type, with the formula shown for each calculation.",
    related: ["discount-calculator", "sales-tax-calculator", "statistics-calculator"],
    render: function (el) {
      var grid = E("div", { class: "calc-grid" });

      function cleanZero(val) {
        return Math.abs(val) < 1e-12 ? 0 : val;
      }

      function card(title, aLabel, bLabel, formula, compute) {
        var a = E("input", { type: "number", step: "any", inputmode: "decimal", placeholder: "0" });
        var b = E("input", { type: "number", step: "any", inputmode: "decimal", placeholder: "0" });
        var result = E("p", { class: "result", "aria-live": "polite" }, "—");
        var lastVal = "";
        function update() {
          var x = num(a.value), y = num(b.value);
          if (x === null || y === null) {
            lastVal = "";
            result.textContent = (!a.value && !b.value) ? "—" : QT.t("Enter both numbers");
            result.className = "result muted";
            return;
          }
          var output = compute(x, y);
          if (output && output.error) {
            lastVal = "";
            result.textContent = QT.t(output.error);
            result.className = "msg er";
          } else {
            lastVal = output;
            result.textContent = output;
            result.className = "result";
          }
        }
        a.addEventListener("input", update);
        b.addEventListener("input", update);
        var box = E("div", { class: "calc-card" },
          E("h3", {}, title),
          E("div", { class: "row" }, F(aLabel, a), F(bLabel, b)),
          result,
          E("div", { class: "field-head" },
            E("p", { class: "formula ltr" }, raw(formula)),
            copyButton(function () { return lastVal; }, "Copy")
          )
        );
        grid.appendChild(box);
      }

      card("What is A% of B?", "A — percent", "B — number", "A ÷ 100 × B", function (a, b) {
        var res = cleanZero((a / 100) * b);
        if (!isFinite(res)) return { error: "Result is out of range." };
        return QT.nf(res, 6);
      });
      card("A is what percent of B?", "A — part", "B — whole", "A ÷ B × 100", function (a, b) {
        if (b === 0) return { error: "B cannot be zero" };
        var res = cleanZero((a / b) * 100);
        if (!isFinite(res)) return { error: "Result is out of range." };
        return QT.nf(res, 4) + "%";
      });
      card("Percentage change from A to B", "A — old value", "B — new value", "(B − A) ÷ |A| × 100", function (a, b) {
        if (a === 0) return { error: "A cannot be zero" };
        var change = cleanZero(((b - a) / Math.abs(a)) * 100);
        if (!isFinite(change)) return { error: "Result is out of range." };
        return (change > 0 ? "+" : "") + QT.nf(change, 4) + "%";
      });
      card("Increase or decrease A by B%", "A — number", "B — percent (negative to decrease)", "A × (1 + B ÷ 100)", function (a, b) {
        var res = cleanZero(a * (1 + b / 100));
        if (!isFinite(res)) return { error: "Result is out of range." };
        return QT.nf(res, 6);
      });

      el.appendChild(grid);
    }
  });

  /* ================================================================== *
   * 9. Age calculator
   * ================================================================== */
  QT.add({
    id: "age-calculator",
    name: "Age Calculator",
    cat: "time",
    icon: "🎂",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "age calculator, birthday calculator, exact age, days old, next birthday",
    desc: "Calculate exact age in years, months and days, plus total days and the next birthday.",
    intro: "Enter a date of birth to see the exact age on any date, the total number of days lived, the weekday you were born on and how long until the next birthday. Dates are handled in UTC so daylight saving never shifts the result.",
    related: ["date-calculator", "days-until", "time-zone-converter"],
    render: function (el) {
      var birth = E("input", { type: "text", class: "ltr", dir: "ltr", inputmode: "numeric", placeholder: "MM/DD/YYYY", maxlength: "10", autocomplete: "off", "aria-label": "Date of birth (MM/DD/YYYY)" });
      var asOf = E("input", { type: "text", class: "ltr", dir: "ltr", inputmode: "numeric", placeholder: "MM/DD/YYYY", maxlength: "10", autocomplete: "off", "aria-label": "Calculate age on (MM/DD/YYYY)" });
      function formatUsDate(d) { return String(d.getMonth() + 1).padStart(2, "0") + "/" + String(d.getDate()).padStart(2, "0") + "/" + d.getFullYear(); }
      function localTodayUs() { return formatUsDate(new Date()); }
      asOf.value = localTodayUs();
      var out = E("div", { class: "age-result", "aria-live": "polite" });

      function utcDate(year, month, day) {
        var d = new Date(0);
        d.setUTCFullYear(year, month, day);
        return d;
      }
      function parseDate(value) {
        var text = String(value || "").trim();
        var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(text);
        var y, mo, day;
        if (m) { mo = +m[1] - 1; day = +m[2]; y = +m[3]; }
        else { m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text); if (!m) return null; y = +m[1]; mo = +m[2] - 1; day = +m[3]; }
        var d = utcDate(y, mo, day);
        if (d.getUTCFullYear() !== y || d.getUTCMonth() !== mo || d.getUTCDate() !== day) return null;
        return d;
      }
      function daysInMonth(year, month) {
        return utcDate(year, month + 1, 0).getUTCDate();
      }
      function addMonthsUtc(date, totalMonths) {
        var y = date.getUTCFullYear();
        var m = date.getUTCMonth() + totalMonths;
        var targetY = y + Math.floor(m / 12);
        var targetM = ((m % 12) + 12) % 12;
        var clampedD = Math.min(date.getUTCDate(), daysInMonth(targetY, targetM));
        return utcDate(targetY, targetM, clampedD);
      }
      function format(d) {
        return QT.formatDate(d, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
      }
      var lastSummary = "";

      function calculate() {
        out.textContent = "";
        lastSummary = "";
        var b = parseDate(birth.value);
        var n = parseDate(asOf.value);
        if (!b || !n) {
          out.appendChild(E("p", { class: "hint" }, "Choose a date of birth and the date to measure against."));
          return;
        }
        if (b > n) {
          out.appendChild(E("p", { class: "msg er" }, "The date of birth is after the measurement date."));
          return;
        }
        var totalMonths = (n.getUTCFullYear() - b.getUTCFullYear()) * 12 + (n.getUTCMonth() - b.getUTCMonth());
        var anchor = addMonthsUtc(b, totalMonths);
        if (anchor > n) {
          totalMonths -= 1;
          anchor = addMonthsUtc(b, totalMonths);
        }
        var years = Math.floor(totalMonths / 12);
        var months = totalMonths % 12;
        var days = Math.round((n.getTime() - anchor.getTime()) / 86400000);
        var totalDays = Math.round((n.getTime() - b.getTime()) / 86400000);
        var next = utcDate(n.getUTCFullYear(), b.getUTCMonth(), Math.min(b.getUTCDate(), daysInMonth(n.getUTCFullYear(), b.getUTCMonth()))).getTime();
        if (next < n.getTime()) {
          next = utcDate(n.getUTCFullYear() + 1, b.getUTCMonth(), Math.min(b.getUTCDate(), daysInMonth(n.getUTCFullYear() + 1, b.getUTCMonth()))).getTime();
        }
        var untilBirthday = Math.round((next - n.getTime()) / 86400000);
        var sep = QT.locale === "ar" ? "، " : ", ";
        var headline = QT.quantity(years, "year") + sep + QT.quantity(months, "month") + sep + QT.quantity(days, "day");
        lastSummary = headline + "\n" + QT.t("Total days") + ": " + nf(totalDays);

        out.appendChild(E("p", { class: "big-result" }, raw(headline)));
        out.appendChild(stats([
          ["Total days", nf(totalDays)],
          ["Total weeks", nf(Math.floor(totalDays / 7))],
          ["Total months", nf(years * 12 + months)],
          ["Total hours", nf(totalDays * 24)],
          ["Next birthday", untilBirthday === 0 ? QT.t("Today 🎉") : QT.futureQuantity(untilBirthday, "day")],
          ["Born on a", QT.formatDate(b, { weekday: "long", timeZone: "UTC" })]
        ]));
        out.appendChild(kv([
          ["Date of birth", raw(format(b))],
          ["Measured on", raw(format(n))],
          ["Next birthday", raw(format(new Date(next)))]
        ], "compact"));
      }

      birth.addEventListener("change", calculate);
      birth.addEventListener("input", calculate);
      asOf.addEventListener("change", calculate);
      asOf.addEventListener("input", calculate);

      el.appendChild(row(F("Date of birth", birth), F("Calculate age on", asOf)));
      el.appendChild(out);
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: calculate }, "Calculate"),
        E("button", { type: "button", class: "btn", onclick: function () { asOf.value = localTodayUs(); calculate(); } }, "Use today"),
        copyButton(function () { return lastSummary; }, "Copy result")
      ));
      calculate();
    }
  });

  /* ================================================================== *
   * 10. Date calculator
   * ================================================================== */
  QT.add({
    id: "date-calculator",
    name: "Date Calculator",
    cat: "time",
    icon: "📅",
    added: "2026-11-30",
    updated: "2026-12-14",
    kw: "date calculator, online date calculator, days between dates, add days to a date",
    desc: "Calculate the days between two dates, or add and subtract days, weeks, months and years. Free, instant and private in your browser.",
    intro: "Find the number of calendar days between two dates, choose whether to include both endpoints, or add and subtract years, months, weeks and days from a date. Results include the weekday and ISO date. For working-day counts that exclude weekends and your chosen holidays, use the Business Days Calculator.",
    related: ["age-calculator", "business-days", "days-until"],
    render: function (el) {
      var from = E("input", { type: "text", class: "ltr", dir: "ltr", inputmode: "numeric", placeholder: "MM/DD/YYYY", maxlength: "10", autocomplete: "off", "aria-label": "From date (MM/DD/YYYY)" });
      var to = E("input", { type: "text", class: "ltr", dir: "ltr", inputmode: "numeric", placeholder: "MM/DD/YYYY", maxlength: "10", autocomplete: "off", "aria-label": "To date (MM/DD/YYYY)" });
      var inclusive = E("input", { type: "checkbox", class: "checkbox" });
      var gap = E("div", { class: "result-block", "aria-live": "polite" });

      var start = E("input", { type: "text", class: "ltr", dir: "ltr", inputmode: "numeric", placeholder: "MM/DD/YYYY", maxlength: "10", autocomplete: "off", "aria-label": "Start date (MM/DD/YYYY)" });
      var years = E("input", { type: "number", value: "0", step: "1" });
      var months = E("input", { type: "number", value: "0", step: "1" });
      var weeks = E("input", { type: "number", value: "0", step: "1" });
      var days = E("input", { type: "number", value: "30", step: "1" });
      var moved = E("div", { class: "result-block", "aria-live": "polite" });
      var presets = E("div", { class: "tool-actions date-presets", "aria-label": "Quick day presets" });

      function formatUsDate(d) {
        return String(d.getMonth() + 1).padStart(2, "0") + "/" +
          String(d.getDate()).padStart(2, "0") + "/" + d.getFullYear();
      }
      function utcDate(year, month, day) {
        var d = new Date(0);
        d.setUTCFullYear(year, month, day);
        return d;
      }
      function parse(value) {
        var text = String(value || "").trim();
        var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(text);
        var y, mo, day;
        if (m) { mo = +m[1] - 1; day = +m[2]; y = +m[3]; }
        else { m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text); if (!m) return null; y = +m[1]; mo = +m[2] - 1; day = +m[3]; }
        var d = utcDate(y, mo, day);
        if (d.getUTCFullYear() !== y || d.getUTCMonth() !== mo || d.getUTCDate() !== day) return null;
        return d;
      }
      function long(d) {
        return QT.formatDate(d, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
      }
      function iso(d) {
        var y = d.getUTCFullYear();
        var sign = y < 0 ? "-" : "";
        var absY = String(Math.abs(y)).padStart(4, "0");
        var mo = String(d.getUTCMonth() + 1).padStart(2, "0");
        var day = String(d.getUTCDate()).padStart(2, "0");
        return sign + absY + "-" + mo + "-" + day;
      }
      function addMonths(date, amount) {
        var y = date.getUTCFullYear();
        var m = date.getUTCMonth() + amount;
        var targetY = y + Math.floor(m / 12);
        var targetM = ((m % 12) + 12) % 12;
        var max = utcDate(targetY, targetM + 1, 0).getUTCDate();
        return utcDate(targetY, targetM, Math.min(date.getUTCDate(), max));
      }

      function difference() {
        gap.textContent = "";
        var a = parse(from.value), b = parse(to.value);
        if (!a || !b) { gap.appendChild(E("p", { class: "hint" }, "Choose both dates.")); return; }
        var direction = b < a ? -1 : 1;
        var total = Math.round((b - a) / 86400000);
        var count = Math.abs(total) + (inclusive.checked ? 1 : 0);
        var early = direction > 0 ? a : b;
        var late = direction > 0 ? b : a;
        var spanEnd = inclusive.checked ? utcDate(late.getUTCFullYear(), late.getUTCMonth(), late.getUTCDate() + 1) : late;
        var totalMonths = (spanEnd.getUTCFullYear() - early.getUTCFullYear()) * 12 + (spanEnd.getUTCMonth() - early.getUTCMonth());
        var anchor = addMonths(early, totalMonths);
        if (anchor > spanEnd) {
          totalMonths -= 1;
          anchor = addMonths(early, totalMonths);
        }
        var y = Math.floor(totalMonths / 12);
        var m = totalMonths % 12;
        var d = Math.round((spanEnd.getTime() - anchor.getTime()) / 86400000);
        var sep = QT.locale === "ar" ? "، " : ", ";
        var headline = QT.quantity(count, "day") + (inclusive.checked ? " (" + QT.t("inclusive") + ")" : "");
        gap.appendChild(E("p", { class: "big-result" }, raw(headline)));
        gap.appendChild(stats([
          ["Weeks", QT.quantity(Math.floor(count / 7), "week") + sep + QT.quantity(count % 7, "day")],
          ["Months", QT.quantity(y, "year") + sep + QT.quantity(m, "month") + sep + QT.quantity(d, "day")],
          ["Hours", nf(count * 24)],
          ["Direction", total === 0 ? QT.t("Same day") : direction > 0 ? QT.t("Later") : QT.t("Earlier")]
        ]));
      }

      function move() {
        moved.textContent = "";
        var s = parse(start.value);
        if (!s) { moved.appendChild(E("p", { class: "hint" }, "Choose a start date.")); return; }
        var y = parseInt(years.value, 10) || 0;
        var m = parseInt(months.value, 10) || 0;
        var w = parseInt(weeks.value, 10) || 0;
        var d = parseInt(days.value, 10) || 0;
        if (Math.abs(y) > 50000 || Math.abs(m) > 600000 || Math.abs(w) > 2600000 || Math.abs(d) > 18000000) {
          moved.appendChild(E("p", { class: "msg er" }, "The resulting date is out of supported range."));
          return;
        }
        var result = addMonths(s, y * 12 + m);
        result.setUTCDate(result.getUTCDate() + w * 7 + d);
        if (isNaN(result.getTime()) || Math.abs(result.getUTCFullYear()) > 99999) {
          moved.appendChild(E("p", { class: "msg er" }, "The resulting date is out of supported range."));
          return;
        }
        moved.appendChild(E("p", { class: "big-result" }, raw(long(result))));
        moved.appendChild(kv([["ISO date", E("span", { class: "ltr" }, raw(iso(result)))], ["Week number", nf(weekNumber(result), 0)]], "compact"));
      }

      function weekNumber(date) {
        var d = utcDate(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
        var day = d.getUTCDay() || 7;
        d.setUTCDate(d.getUTCDate() + 4 - day);
        var yearStart = utcDate(d.getUTCFullYear(), 0, 1);
        return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
      }

      from.addEventListener("change", difference);
      to.addEventListener("change", difference);
      inclusive.addEventListener("change", difference);
      start.addEventListener("change", move);
      var debouncedMove = QT.debounce(move, 150);
      [years, months, weeks, days].forEach(function (node) {
        node.addEventListener("input", debouncedMove);
      });
      [7, 30, 60, 90, 180, 365].forEach(function (amount) {
        presets.appendChild(E("button", { type: "button", class: "btn small", onclick: function () {
          years.value = "0"; months.value = "0"; weeks.value = "0"; days.value = String(amount); move();
        } }, "+" + amount + "d"));
      });

      el.appendChild(E("section", { class: "subtool" },
        E("h3", {}, "Days between two dates"),
        row(F("From", from), F("To", to)),
        E("div", { class: "tool-actions" },
          E("label", { class: "check" }, inclusive, E("span", {}, "Include both the start and end day")),
          E("button", { type: "button", class: "btn small", onclick: function () {
            var tmp = from.value; from.value = to.value; to.value = tmp; difference();
          } }, "Swap")
        ),
        gap
      ));
      el.appendChild(E("section", { class: "subtool" },
        E("h3", {}, "Add or subtract time"),
        F("Start date", start, "Use negative numbers to subtract."),
        E("div", { class: "row four" },
          F("Years", years), F("Months", months), F("Weeks", weeks), F("Days", days)
        ),
        presets,
        moved
      ));
      var now = new Date();
      var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      var inThirtyDays = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30);
      var todayUs = formatUsDate(today);
      start.value = todayUs;
      from.value = todayUs;
      to.value = formatUsDate(inThirtyDays);
      difference();
      move();
    }
  });

  /* ================================================================== *
   * 11. Unit converter
   * ================================================================== */
  QT.add({
    id: "unit-converter",
    name: "Unit Converter",
    cat: "conv",
    icon: "📏",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "unit converter, length converter, weight converter, temperature converter, data storage, pressure, energy",
    desc: "Convert length, mass, temperature, area, volume, speed, data, pressure and more.",
    intro: "Pick a category, enter a value and choose units. Conversions use exact standard definitions (for example 1 inch = 25.4 mm and 1 lb = 0.45359237 kg), and the full table shows the same value in every unit of the category.",
    related: ["percentage-calculator", "time-zone-converter", "color-converter"],
    render: function (el) {
      var UNITS = {
        Length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, "µm": 1e-6, mile: 1609.344, yard: 0.9144, foot: 0.3048, inch: 0.0254, "nautical mile": 1852 },
        Mass: { kg: 1, g: 0.001, mg: 1e-6, tonne: 1000, lb: 0.45359237, oz: 0.028349523125, stone: 6.35029318 },
        Temperature: { "°C": 1, "°F": 1, K: 1, "°R": 1 },
        Area: { "m²": 1, "km²": 1e6, "cm²": 1e-4, "mm²": 1e-6, hectare: 1e4, acre: 4046.8564224, "ft²": 0.09290304, "in²": 0.00064516, "yd²": 0.83612736, "mile²": 2589988.110336 },
        Volume: { L: 1, mL: 0.001, "m³": 1000, "cm³": 0.001, "gal (US)": 3.785411784, "qt (US)": 0.946352946, "pt (US)": 0.473176473, "cup (US)": 0.2365882365, "fl oz (US)": 0.0295735295625, "tbsp (US)": 0.01478676478125, "tsp (US)": 0.00492892159375, "gal (UK)": 4.54609 },
        Speed: { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704, knot: 1852 / 3600, "ft/s": 0.3048 },
        Time: { second: 1, millisecond: 0.001, minute: 60, hour: 3600, day: 86400, week: 604800, month: 2629800, year: 31557600 },
        "Digital storage": { bit: 0.125, byte: 1, KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12, KiB: 1024, MiB: 1048576, GiB: 1073741824, TiB: 1099511627776 },
        Pressure: { Pa: 1, kPa: 1000, MPa: 1e6, bar: 1e5, mbar: 100, atm: 101325, psi: 6894.757293168, torr: 101325 / 760, mmHg: 133.322387415 },
        Energy: { J: 1, kJ: 1000, cal: 4.184, kcal: 4184, Wh: 3600, kWh: 3.6e6, BTU: 1055.05585262, eV: 1.602176634e-19, "ft·lb": 1.3558179483314 },
        Power: { W: 1, kW: 1000, MW: 1e6, hp: 745.6998715823, PS: 735.49875, "BTU/h": 0.2930710701722 },
        Angle: { degree: 1, radian: 57.29577951308232, gradian: 0.9, turn: 360, arcminute: 1 / 60, arcsecond: 1 / 3600 },
        Frequency: { Hz: 1, kHz: 1e3, MHz: 1e6, GHz: 1e9, rpm: 1 / 60 },
        "Fuel economy": { "L/100 km": 1, "km/L": 1, "mpg (US)": 1, "mpg (UK)": 1 }
      };

      var category = E("select", { "aria-label": "Conversion category" });
      Object.keys(UNITS).forEach(function (name) { category.appendChild(E("option", { value: name }, name)); });
      var value = E("input", { type: "number", step: "any", value: "1", inputmode: "decimal", "aria-label": "Value" });
      var from = E("select", { "aria-label": "From unit" });
      var to = E("select", { "aria-label": "To unit" });
      var result = E("p", { class: "big-result", "aria-live": "polite" }, "—");
      var table = E("div", { class: "unit-table" });
      var message = E("p", { class: "hint" });

      function toCelsius(unit, v) {
        if (unit === "°C") return v;
        if (unit === "°F") return (v - 32) * 5 / 9;
        if (unit === "K") return v - 273.15;
        return (v - 491.67) * 5 / 9;
      }
      function fromCelsius(unit, v) {
        if (unit === "°C") return v;
        if (unit === "°F") return v * 9 / 5 + 32;
        if (unit === "K") return v + 273.15;
        return (v + 273.15) * 9 / 5;
      }
      var MPG_US_PER_KML = 3.785411784 / 1.609344;
      var MPG_UK_PER_KML = 4.54609 / 1.609344;
      function toKmPerL(unit, v) {
        if (unit === "L/100 km") return v === 0 ? Infinity : 100 / v;
        if (unit === "km/L") return v;
        if (unit === "mpg (US)") return v / MPG_US_PER_KML;
        return v / MPG_UK_PER_KML;
      }
      function fromKmPerL(unit, v) {
        if (unit === "L/100 km") return v === 0 ? Infinity : 100 / v;
        if (unit === "km/L") return v;
        if (unit === "mpg (US)") return v * MPG_US_PER_KML;
        return v * MPG_UK_PER_KML;
      }
      function format(n) {
        if (!isFinite(n)) return "—";
        if (n === 0) return nf(0, 0);
        var abs = Math.abs(n);
        if (abs < 1e-6 || abs >= 1e12) return n.toExponential(6);
        return nf(Number(n.toPrecision(12)), 10);
      }
      function convert(cat, unitFrom, unitTo, v) {
        if (cat === "Temperature") return fromCelsius(unitTo, toCelsius(unitFrom, v));
        if (cat === "Fuel economy") return fromKmPerL(unitTo, toKmPerL(unitFrom, v));
        return v * (UNITS[cat][unitFrom] / UNITS[cat][unitTo]);
      }

      var lastCopy = "";
      function fillUnits() {
        var names = Object.keys(UNITS[category.value]);
        [from, to].forEach(function (select, index) {
          select.textContent = "";
          names.forEach(function (name) { select.appendChild(E("option", { value: name }, name)); });
          select.selectedIndex = index === 0 ? 0 : Math.min(1, names.length - 1);
        });
      }

      function update() {
        var v = num(value.value);
        var cat = category.value;
        message.textContent = "";
        message.className = "hint";
        lastCopy = "";
        if (v === null) {
          result.textContent = QT.t("Enter a number");
          table.textContent = "";
          return;
        }
        if (cat === "Fuel economy") {
          if (v < 0) {
            result.textContent = QT.t("Values cannot be negative.");
            table.textContent = "";
            return;
          }
          if (v === 0) {
            result.textContent = from.value === "L/100 km" ? QT.t("0 L/100 km means no fuel used") : QT.t("Enter a positive value.");
            table.textContent = "";
            return;
          }
        }
        if (cat === "Temperature" && toCelsius(from.value, v) < -273.15) {
          message.className = "msg warn";
          message.textContent = QT.t("Note: this temperature is below absolute zero (−273.15 °C / 0 K).");
        }
        var converted = convert(cat, from.value, to.value, v);
        if (!isFinite(converted)) {
          result.textContent = QT.t("Result is out of range.");
          table.textContent = "";
          return;
        }
        var display = format(v) + " " + QT.t(from.value) + " = " + format(converted) + " " + QT.t(to.value);
        result.textContent = display;
        lastCopy = display;
        table.textContent = "";
        var rows = Object.keys(UNITS[cat]).map(function (unit) {
          return E("tr", {}, E("td", {}, unit), E("td", {}, raw(format(convert(cat, from.value, unit, v)))));
        });
        table.appendChild(E("div", { class: "table-wrap" }, E("table", { class: "table" },
          E("thead", {}, E("tr", {}, E("th", { scope: "col" }, "Unit"), E("th", { scope: "col" }, "Value"))),
          E("tbody", {}, rows)
        )));
      }

      category.addEventListener("change", function () { fillUnits(); update(); });
      value.addEventListener("input", update);
      from.addEventListener("change", update);
      to.addEventListener("change", update);

      el.appendChild(row(F("Category", category)));
      el.appendChild(row(F("Value", value), F("From", from), F("To", to)));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn", onclick: function () {
          var tmp = from.value; from.value = to.value; to.value = tmp; update();
        } }, "Swap units"),
        copyButton(function () { return lastCopy; }, "Copy result")
      ));
      el.appendChild(result);
      el.appendChild(message);
      el.appendChild(E("h3", {}, "All units"));
      el.appendChild(table);
      fillUnits();
      update();
    }
  });

  /* ================================================================== *
   * 12. Colour converter
   * ================================================================== */
  QT.add({
    id: "color-converter",
    name: "Color Picker & Converter",
    cat: "design",
    icon: "🎨",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "color converter, hex to rgb, rgb to hsl, colour picker, cmyk, hsv",
    desc: "Pick a colour and get HEX, RGB, HSL, HSV and CMYK values, plus tints, shades and contrast.",
    intro: "Choose a colour or type a HEX value to see it in every format a stylesheet might need. Tints and shades give you a ready-made scale, and the contrast readout tells you whether white or black text is more readable on top.",
    related: ["contrast-checker", "palette-generator", "gradient-generator"],
    render: function (el) {
      var picker = E("input", { type: "color", value: "#4f46e5", class: "color-input", "aria-label": "Pick a colour" });
      var hex = E("input", { value: "#4f46e5", class: "input code ltr", "aria-label": "HEX value", spellcheck: "false" });
      var hexHint = E("p", { class: "hint", "aria-live": "polite" });
      var formats = E("div", { class: "format-list" });
      var scale = E("div", { class: "swatch-row" });
      var contrast = E("div", { class: "contrast-row" });
      var preview = E("div", { class: "color-preview", style: "background:#4f46e5" }, E("span", { class: "color-preview-text" }, "Sample text"));

      function rgbString(rgb) { return "rgb(" + rgb.r + ", " + rgb.g + ", " + rgb.b + ")"; }
      function hslString(hsl) { return "hsl(" + hsl[0] + ", " + hsl[1] + "%, " + hsl[2] + "%)"; }
      function parseColorInput(rawVal) {
        var str = String(rawVal || "").trim();
        var normal = QT.normalizeHex(str);
        if (normal) return normal;
        var rgbMatch = /^rgba?\(\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})/i.exec(str);
        if (rgbMatch) return QT.rgbToHex(+rgbMatch[1], +rgbMatch[2], +rgbMatch[3]);
        var hslMatch = /^hsla?\(\s*(-?\d+(?:\.\d+)?)\s*[,\s]\s*(\d+(?:\.\d+)?)%\s*[,\s]\s*(\d+(?:\.\d+)?)%/i.exec(str);
        if (hslMatch) return QT.hslToHex(+hslMatch[1], +hslMatch[2], +hslMatch[3]);
        return null;
      }
      function hsv(hexValue) {
        var rgb = QT.hexToRgb(hexValue);
        var r = rgb.r / 255, g = rgb.g / 255, b = rgb.b / 255;
        var max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
        var h = 0;
        if (d) {
          if (max === r) h = ((g - b) / d) % 6;
          else if (max === g) h = (b - r) / d + 2;
          else h = (r - g) / d + 4;
          h = (h * 60 + 360) % 360;
        }
        return [Math.round(h) % 360, Math.round((max ? d / max : 0) * 100), Math.round(max * 100)];
      }
      function cmyk(hexValue) {
        var rgb = QT.hexToRgb(hexValue);
        var r = rgb.r / 255, g = rgb.g / 255, b = rgb.b / 255;
        var k = 1 - Math.max(r, g, b);
        if (k === 1) return [0, 0, 0, 100];
        return [
          Math.round((1 - r - k) / (1 - k) * 100),
          Math.round((1 - g - k) / (1 - k) * 100),
          Math.round((1 - b - k) / (1 - k) * 100),
          Math.round(k * 100)
        ];
      }

      function render(value) {
        var normal = parseColorInput(value);
        if (!normal) {
          hex.classList.add("invalid");
          hex.setAttribute("aria-invalid", "true");
          hexHint.className = "msg er";
          hexHint.textContent = QT.t("Enter a valid HEX, RGB or HSL colour (for example #4f46e5).");
          return;
        }
        hex.classList.remove("invalid");
        hex.removeAttribute("aria-invalid");
        hexHint.className = "hint";
        hexHint.textContent = "";
        picker.value = normal;
        if (document.activeElement !== hex) hex.value = normal;
        var rgb = QT.hexToRgb(normal);
        var hsl = QT.rgbToHsl(rgb.r, rgb.g, rgb.b);
        var hsvValue = hsv(normal);
        var cmykValue = cmyk(normal);
        preview.style.background = normal;
        preview.style.color = QT.readableOn(normal);
        formats.textContent = "";
        [
          ["HEX", normal],
          ["RGB", rgbString(rgb)],
          ["HSL", hslString(hsl)],
          ["HSV", "hsv(" + hsvValue[0] + ", " + hsvValue[1] + "%, " + hsvValue[2] + "%)"],
          ["CMYK", "cmyk(" + cmykValue.join("%, ") + "%)"]
        ].forEach(function (pair) {
          var cb = copyButton(function () { return pair[1]; }, "Copy");
          cb.setAttribute("aria-label", QT.t("Copy") + " " + pair[0]);
          formats.appendChild(E("div", { class: "format-row" },
            E("span", { class: "format-key" }, pair[0]),
            E("code", { class: "ltr" }, raw(pair[1])),
            cb
          ));
        });

        scale.textContent = "";
        [95, 85, 70, 55, 40, 25, 15].forEach(function (lightness) {
          var tint = QT.hslToHex(hsl[0], hsl[1], lightness);
          scale.appendChild(E("button", {
            type: "button",
            class: "swatch ltr",
            style: "background:" + tint + ";color:" + QT.readableOn(tint),
            title: tint,
            "aria-label": tint,
            onclick: function () { render(tint); }
          }, raw(tint)));
        });

        contrast.textContent = "";
        [["White text", "#ffffff"], ["Black text", "#000000"]].forEach(function (pair) {
          var ratio = QT.contrastRatio(normal, pair[1]);
          var badge = ratio >= 4.5 ? QT.t("✓ AA") : ratio >= 3 ? QT.t("✓ AA large") : QT.t("✗ fails AA");
          contrast.appendChild(E("div", { class: "contrast-item" },
            E("span", { class: "dot", "aria-hidden": "true", style: "background:" + normal + ";border-color:" + pair[1] }),
            E("span", {}, raw(QT.t(pair[0]) + ": " + nf(Math.floor(ratio * 100) / 100, 2) + ":1 " + badge))
          ));
        });
      }

      picker.addEventListener("input", function () { render(picker.value); });
      hex.addEventListener("input", function () { render(hex.value); });

      var actions = E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn", onclick: function () {
          render("#" + Math.floor(Math.random() * 16777216).toString(16).padStart(6, "0"));
        } }, "Random colour")
      );
      if (window.EyeDropper) {
        actions.appendChild(E("button", { type: "button", class: "btn", onclick: function () {
          new window.EyeDropper().open().then(function (result) { render(result.sRGBHex); }).catch(function () {});
        } }, "Pick from screen"));
      }

      el.appendChild(row(F("Colour picker", picker), F("HEX value", hex)));
      el.appendChild(hexHint);
      el.appendChild(actions);
      el.appendChild(preview);
      el.appendChild(formats);
      el.appendChild(E("h3", {}, "Tints and shades"));
      el.appendChild(scale);
      el.appendChild(E("h3", {}, "Contrast"));
      el.appendChild(contrast);
      render(hex.value);
    }
  });

  /* ================================================================== *
   * 13. Image compressor, resizer and converter
   * ================================================================== */
  QT.add({
    id: "image-tool",
    name: "Image Compressor, Resizer & Converter",
    cat: "image",
    icon: "🖼️",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "image compressor, resize image, convert image, jpg to webp, png to jpg, compress photo",
    desc: "Open AVIF, JPG, PNG and WebP images in your browser, then compress, resize or convert them without uploading files.",
    intro: "Open JPG, PNG, WebP, GIF, BMP or AVIF images (AVIF requires browser support), then resize, set a target file size or convert to JPG, PNG, WebP or AVIF. Processing stays in your browser and the original image is never uploaded.",
    related: ["compress-image-to-50kb", "image-resizer", "heic-to-jpg", "png-to-webp", "avif-to-jpg"],
    render: function (el) {
      var out = OUT();
      var preview = E("div", { class: "preview-wrap" });
      var image = null;
      var fileName = "";
      var originalSize = 0;
      var busy = false;
      var runToken = 0;
      var processBtn;

      function clearResult() {
        download.textContent = "";
        preview.textContent = "";
        if (preview._qtUrl) {
          try { URL.revokeObjectURL(preview._qtUrl); } catch (err) {}
          preview._qtUrl = "";
        }
      }

      var loader = QT.IMG({
        accept: "image/png,image/jpeg,image/webp,image/gif,image/bmp,image/avif,.avif",
        onload: function (img, file) {
          runToken += 1;
          image = img;
          fileName = file.name;
          originalSize = file.size;
          clearResult();
          Mraw(out, QT.t("Loaded") + " " + nf(img.naturalWidth, 0) + " × " + nf(img.naturalHeight, 0) + " px · " + bytes(file.size), "ok");
          width.value = String(img.naturalWidth);
          height.value = String(img.naturalHeight);
        },
        onerror: function (message) {
          runToken += 1;
          image = null;
          clearResult();
          M(out, message, "er");
        },
        onclear: function () {
          runToken += 1;
          image = null;
          clearResult();
          Mraw(out, "");
        }
      });

      var width = E("input", { type: "number", min: "1", max: "16000", placeholder: QT.t("Auto"), "aria-label": QT.t("Maximum width") });
      var height = E("input", { type: "number", min: "1", max: "16000", placeholder: QT.t("Auto"), "aria-label": QT.t("Maximum height") });
      var format = E("select", { "aria-label": QT.t("Output format") },
        E("option", { value: "image/jpeg" }, QT.t("JPG — smallest photos")),
        E("option", { value: "image/webp" }, QT.t("WebP — small and sharp")),
        E("option", { value: "image/png" }, QT.t("PNG — lossless")),
        E("option", { value: "image/avif" }, QT.t("AVIF — smallest (if supported)"))
      );
      var quality = E("input", { id: "img-tool-quality", type: "range", min: "10", max: "100", value: "80", class: "range", "aria-label": QT.t("Quality") });
      var qualityLabel = E("output", { class: "range-value", for: "img-tool-quality" }, "80%");
      var target = E("input", { type: "number", min: "5", max: "20000", placeholder: QT.t("e.g. 200"), "aria-label": QT.t("Target size in kilobytes") });
      var background = E("input", { type: "color", value: "#ffffff", "aria-label": QT.t("Background colour for transparent images") });
      var download = E("div", { class: "tool-actions" });

      function process() {
        if (busy) return;
        if (!image) { M(out, QT.t("Choose an image first."), "er"); return; }
        var maxW = parseInt(width.value, 10) || image.naturalWidth;
        var maxH = parseInt(height.value, 10) || image.naturalHeight;
        if (maxW < 1 || maxH < 1) { M(out, QT.t("Enter positive dimensions."), "er"); return; }
        var scale = Math.min(1, maxW / image.naturalWidth, maxH / image.naturalHeight);
        var w = Math.max(1, Math.round(image.naturalWidth * scale));
        var h = Math.max(1, Math.round(image.naturalHeight * scale));
        if (w * h > 1e8) { M(out, QT.t("That output would be over 100 megapixels. Choose a smaller size."), "er"); return; }

        busy = true;
        processBtn.disabled = true;
        var myToken = ++runToken;
        var canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext("2d");
        if (!ctx) {
          busy = false;
          processBtn.disabled = false;
          M(out, QT.t("Your browser could not create an image canvas."), "er");
          return;
        }
        if (format.value === "image/jpeg") {
          ctx.fillStyle = background.value;
          ctx.fillRect(0, 0, w, h);
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(image, 0, 0, w, h);

        var lossy = format.value !== "image/png";
        var targetKB = lossy ? num(target.value) : null;
        if (targetKB !== null && targetKB <= 0) targetKB = null;
        var qualityValue = parseInt(quality.value, 10) / 100;
        var desiredMime = format.value;

        function encode(q) {
          return QT.canvasToBlob(canvas, desiredMime, q);
        }

        M(out, QT.t("Processing…"));
        encode(qualityValue).then(function (blob) {
          if (myToken !== runToken) return null;
          if (!blob || blob.type !== desiredMime) {
            Mraw(out, QT.t("Your browser cannot write") + " " + desiredMime.split("/")[1].toUpperCase() + ". " + QT.t("Try JPG, WebP or PNG."), "er");
            return null;
          }
          if (!targetKB || blob.size / 1024 <= targetKB) return blob;
          // Check lowest quality first, then binary search upward for the best quality fitting targetKB.
          return encode(0.05).then(function (smallest) {
            if (myToken !== runToken) return null;
            if (!smallest) return blob;
            if (smallest.size / 1024 > targetKB) return smallest;
            var low = 0.05, high = qualityValue, best = smallest;
            var steps = 0;
            function next() {
              if (myToken !== runToken) return Promise.resolve(null);
              if (steps++ >= 7 || high - low < 0.02) return Promise.resolve(best);
              var mid = (low + high) / 2;
              return encode(mid).then(function (candidate) {
                if (!candidate) return best;
                if (candidate.size / 1024 <= targetKB) { best = candidate; low = mid; }
                else high = mid;
                return next();
              });
            }
            return next();
          });
        }).then(function (blob) {
          canvas.width = 1;
          canvas.height = 1;
          if (!blob || myToken !== runToken) return;
          if (targetKB && blob.size / 1024 > targetKB * 1.02) {
            Mraw(out, QT.t("The image is larger than the target size even at the lowest quality.") + " " + bytes(blob.size) + " > " + nf(targetKB, 0) + " KB. " + QT.t("Try resizing it first."), "er");
          } else {
            var pct = originalSize > 0 ? Math.round((1 - blob.size / originalSize) * 100) : 0;
            var pctNote = originalSize && pct >= 0 ? " · " + nf(pct, 0) + QT.t("% smaller than the original") : "";
            Mraw(out, QT.t("Ready:") + " " + nf(w, 0) + " × " + nf(h, 0) + " px · " + bytes(blob.size) + pctNote, "ok");
          }
          var ext = desiredMime.split("/")[1].replace("jpeg", "jpg");
          var name = QT.downloadName(fileName.replace(/\.[^.]+$/, "") + "-quicktools", ext);
          clearResult();
          download.appendChild(E("button", { type: "button", class: "btn primary", onclick: function () { dl(blob, name); } }, raw(QT.t("Download") + " " + ext.toUpperCase())));
          var url = URL.createObjectURL(blob);
          preview._qtUrl = url;
          preview.appendChild(E("img", { class: "preview", alt: QT.t("Processed image preview"), src: url }));
        }).catch(function (err) {
          canvas.width = 1;
          canvas.height = 1;
          if (myToken === runToken) Mraw(out, QT.t("Processing failed:") + " " + (err && err.message ? err.message : ""), "er");
        }).finally(function () {
          busy = false;
          processBtn.disabled = false;
        });
      }

      quality.addEventListener("input", function () { qualityLabel.textContent = nf(parseInt(quality.value, 10), 0) + QT.t("%"); });
      format.addEventListener("change", function () {
        var lossy = format.value !== "image/png";
        quality.disabled = !lossy;
        target.disabled = !lossy;
        background.disabled = format.value !== "image/jpeg";
      });

      processBtn = E("button", { type: "button", class: "btn primary", onclick: process }, QT.t("Compress & convert"));
      el.appendChild(F(QT.t("Image file"), loader.input, QT.t("PNG, JPG, WebP, GIF, BMP or AVIF · up to 50 MB · stays on your device")));
      el.appendChild(E("div", { class: "row four" },
        F(QT.t("Max width (px)"), width), F(QT.t("Max height (px)"), height), F(QT.t("Format"), format),
        F(QT.t("Quality"), quality, qualityLabel)
      ));
      el.appendChild(row(F(QT.t("Target size (KB, optional)"), target, QT.t("Leave empty to use the quality slider.")), F(QT.t("Background for transparency"), background)));
      el.appendChild(E("div", { class: "tool-actions" },
        processBtn,
        E("button", { type: "button", class: "btn", onclick: function () {
          loader.reset();
        } }, QT.t("Reset"))
      ));
      el.appendChild(out);
      el.appendChild(download);
      el.appendChild(preview);
      format.dispatchEvent(new Event("change"));
    }
  });

  QT.add({
    id: "avif-to-jpg",
    name: "AVIF to JPG Converter",
    cat: "image",
    icon: "🖼️",
    added: "2026-12-03",
    updated: "2026-12-03",
    kw: "avif to jpg, convert avif to jpg, avif to jpeg, avif image converter, avif to jpg online",
    desc: "Convert AVIF to JPG online. Adjust quality and download privately in your browser.",
    intro: "Choose an AVIF image, preview its dimensions, adjust JPG quality and download a JPEG copy. Conversion happens locally in your browser. AVIF decoding requires a browser with AVIF support; transparent areas are filled with the selected background color (white by default).",
    related: ["image-tool", "heic-to-jpg", "compress-image-to-50kb"],
    render: renderAvifToJpg
  });
})();
