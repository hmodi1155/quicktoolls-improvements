/*!
 * QuickTools — second wave of tools (money, data, design, timers, images, PDF).
 * Every tool runs locally in the browser.
 */
(function () {
  "use strict";

  var QT = window.QT;
  var E = QT.E, F = QT.F, OUT = QT.OUT, M = QT.M, Mraw = QT.Mraw, raw = QT.raw, num = QT.num, dl = QT.dl;
  var row = QT.row, stats = QT.stats, kv = QT.kv, nf = QT.nf, mny = QT.mny, bytes = QT.bytes;
  var copyButton = QT.copyButton, ck = QT.ck;


  /* ------------------------------------------------------------------ *
   * PDF to JPG conversion. Each page is rendered locally and exported
   * as an individual JPEG, with an optional ZIP containing every page.
   * ------------------------------------------------------------------ */
  function renderPdfToJpg(el) {
    var fileInput = E("input", { type: "file", class: "file", accept: "application/pdf,.pdf", "aria-label": "PDF file" });
    var resolution = E("select", { "aria-label": "Output resolution" },
      E("option", { value: "1" }, QT.t("Standard (1×)")),
      E("option", { value: "1.5", selected: "selected" }, QT.t("Clear (1.5×)")),
      E("option", { value: "2" }, QT.t("High detail (2×)"))
    );
    var quality = E("select", { "aria-label": "JPG quality" },
      E("option", { value: "0.78" }, QT.t("Smaller file")),
      E("option", { value: "0.88", selected: "selected" }, QT.t("Balanced")),
      E("option", { value: "0.94" }, QT.t("High quality"))
    );
    var out = OUT();
    var downloads = E("div", { class: "tool-actions" });
    var pagesList = E("ol", { class: "file-list" });
    var busy = false;
    var convertButton;

    function crc32(data, table) {
      var crc = 0xffffffff;
      for (var i = 0; i < data.length; i++) crc = table[(crc ^ data[i]) & 255] ^ (crc >>> 8);
      return (crc ^ 0xffffffff) >>> 0;
    }

    function createZip(entries) {
      var table = new Uint32Array(256);
      for (var n = 0; n < 256; n++) {
        var c = n;
        for (var bit = 0; bit < 8; bit++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
        table[n] = c >>> 0;
      }
      var localParts = [];
      var centralParts = [];
      var offset = 0;

      entries.forEach(function (entry) {
        var name = new TextEncoder().encode(entry.name);
        var data = entry.data;
        var checksum = crc32(data, table);
        var local = new Uint8Array(30 + name.length);
        var lv = new DataView(local.buffer);
        lv.setUint32(0, 0x04034b50, true);
        lv.setUint16(4, 20, true);
        lv.setUint16(6, 0x0800, true);
        lv.setUint16(8, 0, true);
        lv.setUint16(10, 0, true);
        lv.setUint16(12, 0x0021, true);
        lv.setUint32(14, checksum, true);
        lv.setUint32(18, data.length, true);
        lv.setUint32(22, data.length, true);
        lv.setUint16(26, name.length, true);
        lv.setUint16(28, 0, true);
        local.set(name, 30);
        localParts.push(local, data);

        var central = new Uint8Array(46 + name.length);
        var cv = new DataView(central.buffer);
        cv.setUint32(0, 0x02014b50, true);
        cv.setUint16(4, 20, true);
        cv.setUint16(6, 20, true);
        cv.setUint16(8, 0x0800, true);
        cv.setUint16(10, 0, true);
        cv.setUint16(12, 0, true);
        cv.setUint16(14, 0x0021, true);
        cv.setUint32(16, checksum, true);
        cv.setUint32(20, data.length, true);
        cv.setUint32(24, data.length, true);
        cv.setUint16(28, name.length, true);
        cv.setUint16(30, 0, true);
        cv.setUint16(32, 0, true);
        cv.setUint16(34, 0, true);
        cv.setUint16(36, 0, true);
        cv.setUint32(38, 0, true);
        cv.setUint32(42, offset, true);
        central.set(name, 46);
        centralParts.push(central);
        offset += local.length + data.length;
      });

      var centralSize = centralParts.reduce(function (sum, part) { return sum + part.length; }, 0);
      var end = new Uint8Array(22);
      var ev = new DataView(end.buffer);
      ev.setUint32(0, 0x06054b50, true);
      ev.setUint16(4, 0, true);
      ev.setUint16(6, 0, true);
      ev.setUint16(8, entries.length, true);
      ev.setUint16(10, entries.length, true);
      ev.setUint32(12, centralSize, true);
      ev.setUint32(16, offset, true);
      ev.setUint16(20, 0, true);
      return new Blob(localParts.concat(centralParts, [end]), { type: "application/zip" });
    }

    async function convert() {
      if (busy) return;
      var file = fileInput.files && fileInput.files[0];
      downloads.textContent = "";
      pagesList.textContent = "";
      if (!file) { M(out, QT.t("Choose a PDF file first."), "er"); return; }
      if (file.size > 25 * 1024 * 1024) { M(out, QT.t("This browser tool supports PDF files up to 25 MB."), "er"); return; }

      busy = true;
      convertButton.disabled = true;
      var loadingTask = null;
      var pdf = null;
      var pageFiles = [];
      var totalImageBytes = 0;
      try {
        M(out, QT.t("Loading the PDF engine…"));
        var pdfjs = await QT.PDFJS();
        loadingTask = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false });
        pdf = await loadingTask.promise;
        if (pdf.numPages > 30) throw new Error(QT.t("This browser tool supports PDFs with up to 30 pages."));

        var requestedScale = parseFloat(resolution.value) || 1.5;
        var jpegQuality = parseFloat(quality.value) || 0.88;
        var stem = file.name.replace(/\.pdf$/i, "").replace(/[\\/:*?"<>|]+/g, "-").trim() || "pdf-pages";

        for (var pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
          Mraw(out, QT.t("Converting page") + " " + nf(pageNumber, 0) + " " + QT.t("of") + " " + nf(pdf.numPages, 0) + "…");
          var page = await pdf.getPage(pageNumber);
          var initialViewport = page.getViewport({ scale: requestedScale });
          var safeScale = Math.min(
            1,
            5200 / Math.max(initialViewport.width, initialViewport.height),
            Math.sqrt(18000000 / Math.max(1, initialViewport.width * initialViewport.height))
          );
          var viewport = page.getViewport({ scale: requestedScale * safeScale });
          var canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.ceil(viewport.width));
          canvas.height = Math.max(1, Math.ceil(viewport.height));
          var context = canvas.getContext("2d", { alpha: false });
          if (!context) throw new Error(QT.t("Your browser could not create an image canvas."));
          context.fillStyle = "#ffffff";
          context.fillRect(0, 0, canvas.width, canvas.height);

          var renderTask = page.render({ canvas: canvas, viewport: viewport, background: "#ffffff" });
          await renderTask.promise;
          var blob = await new Promise(function (resolve) {
            canvas.toBlob(resolve, "image/jpeg", jpegQuality);
          });
          canvas.width = 1;
          canvas.height = 1;
          page.cleanup();
          if (!blob) throw new Error(QT.t("The browser could not encode this page as JPG."));
          var data = new Uint8Array(await blob.arrayBuffer());
          totalImageBytes += data.byteLength;
          if (totalImageBytes > 100 * 1024 * 1024) {
            throw new Error(QT.t("The converted images exceed the 100 MB browser limit. Try fewer pages or a lower resolution."));
          }
          pageFiles.push({
            name: stem + "-page-" + String(pageNumber).padStart(3, "0") + ".jpg",
            data: data
          });
        }

        if (!pageFiles.length) throw new Error(QT.t("No pages were converted."));
        M(out, QT.t("Preparing the ZIP file…"));
        var zipBlob = createZip(pageFiles);
        Mraw(out, QT.t("Converted") + " " + QT.quantity(pageFiles.length, "page") + " " + QT.t("to JPG images.") + " " + bytes(zipBlob.size), "ok");
        downloads.appendChild(E("button", {
          type: "button", class: "btn primary",
          onclick: function () { dl(zipBlob, stem + "-jpg-images.zip"); }
        }, QT.t("Download all JPGs (ZIP)")));

        pageFiles.forEach(function (item) {
          pagesList.appendChild(E("li", {},
            E("span", { class: "file-name" }, raw(item.name)),
            E("span", { class: "file-size" }, bytes(item.data.byteLength)),
            E("button", { type: "button", class: "btn small", onclick: function () {
              dl(new Blob([item.data], { type: "image/jpeg" }), item.name);
            } }, QT.t("Download page"))
          ));
        });
      } catch (err) {
        var message = err && err.name === "PasswordException"
          ? QT.t("Password-protected PDFs are not supported.")
          : (err && err.message ? err.message : QT.t("PDF to JPG conversion failed."));
        Mraw(out, message, "er");
      } finally {
        if (pdf && pdf.destroy) {
          try { await pdf.destroy(); } catch (_) {}
        } else if (loadingTask && loadingTask.destroy) {
          try { await loadingTask.destroy(); } catch (_) {}
        }
        busy = false;
        convertButton.disabled = false;
      }
    }

    fileInput.addEventListener("change", function () {
      downloads.textContent = "";
      pagesList.textContent = "";
      Mraw(out, "");
    });
    convertButton = E("button", { type: "button", class: "btn primary", onclick: convert }, QT.t("Convert PDF to JPG"));
    el.appendChild(F(QT.t("PDF file"), fileInput, QT.t("One PDF · up to 25 MB and 30 pages · processed on this device.")));
    el.appendChild(row(
      F(QT.t("Output resolution"), resolution),
      F(QT.t("JPG quality"), quality)
    ));
    el.appendChild(E("p", { class: "hint" }, QT.t("Each PDF page becomes a separate JPG image. The tool can also package every page into one ZIP download. Text inside the images will not be selectable or searchable.")));
    el.appendChild(E("div", { class: "tool-actions" }, convertButton));
    el.appendChild(out);
    el.appendChild(downloads);
    el.appendChild(pagesList);
  }

  /* ------------------------------------------------------------------ *
   * Target-size PDF compression. Pages are rasterized locally so that
   * image-heavy scans can be reduced to a strict byte budget.
   * ------------------------------------------------------------------ */
  function renderTargetPdfCompressor(el, targetKB) {
    var fileInput = E("input", { type: "file", class: "file", accept: "application/pdf,.pdf", "aria-label": "PDF file" });
    var grayscale = E("input", { type: "checkbox", class: "checkbox" });
    var consent = E("input", { type: "checkbox", class: "checkbox" });
    var out = OUT();
    var actions = E("div", { class: "tool-actions" });
    var busy = false;
    var compressBtn;

    function toGrayscale(ctx, w, h) {
      var imgData = ctx.getImageData(0, 0, w, h);
      var d = imgData.data;
      for (var i = 0; i < d.length; i += 4) {
        var luma = Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]);
        d[i] = d[i + 1] = d[i + 2] = luma;
      }
      ctx.putImageData(imgData, 0, 0);
    }

    async function compress() {
      if (busy) return;
      var file = fileInput.files && fileInput.files[0];
      if (!file) { M(out, QT.t("Choose a PDF file first."), "er"); return; }
      if (file.size > 25 * 1024 * 1024) { M(out, QT.t("This browser tool supports PDF files up to 25 MB."), "er"); return; }
      var targetBytes = targetKB * 1024;
      if (file.size <= targetBytes) {
        Mraw(out, QT.t("This PDF already meets the target size. The original file is kept unchanged.") + " " + bytes(file.size), "ok");
        actions.textContent = "";
        actions.appendChild(E("button", { type: "button", class: "btn primary", onclick: function () { dl(file, file.name); } }, QT.t("Download original PDF")));
        return;
      }
      if (!consent.checked) { M(out, QT.t("Please confirm that the compressed PDF will contain page images, not selectable text."), "er"); return; }

      busy = true;
      if (compressBtn) compressBtn.disabled = true;
      actions.textContent = "";
      var sourcePdf = null;
      var loadingTask = null;
      try {
        M(out, QT.t("Loading the local PDF engines…"));
        var pdfjs = await QT.PDFJS();
        var PDFLib = await QT.PDFL();
        loadingTask = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false });
        sourcePdf = await loadingTask.promise;
        if (sourcePdf.numPages > 20) {
          throw new Error(QT.t("This browser tool supports PDFs with up to 20 pages."));
        }
        var best = null;
        var scale = 1.25;
        var quality = 0.78;
        var attempts = 8;

        for (var attempt = 0; attempt < attempts; attempt++) {
          var outputPdf = await PDFLib.PDFDocument.create();
          for (var pageNumber = 1; pageNumber <= sourcePdf.numPages; pageNumber++) {
            Mraw(out, QT.t("Compressing page") + " " + nf(pageNumber, 0) + " " + QT.t("of") + " " + nf(sourcePdf.numPages, 0) +
              " · " + QT.t("quality pass") + " " + nf(attempt + 1, 0) + "/" + nf(attempts, 0));
            var page = await sourcePdf.getPage(pageNumber);
            var baseViewport = page.getViewport({ scale: 1 });
            var safeScale = Math.min(
              scale,
              2200 / Math.max(baseViewport.width, baseViewport.height),
              Math.sqrt(5500000 / Math.max(1, baseViewport.width * baseViewport.height))
            );
            safeScale = Math.max(0.2, safeScale);
            var viewport = page.getViewport({ scale: safeScale });
            var canvas = document.createElement("canvas");
            canvas.width = Math.max(1, Math.ceil(viewport.width));
            canvas.height = Math.max(1, Math.ceil(viewport.height));
            var context = canvas.getContext("2d", { alpha: false });
            if (!context) throw new Error(QT.t("Your browser could not create an image canvas."));
            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, canvas.width, canvas.height);
            var renderTask = page.render({ canvas: canvas, viewport: viewport, background: "#ffffff" });
            await renderTask.promise;
            if (grayscale.checked) toGrayscale(context, canvas.width, canvas.height);
            var imageBlob = await QT.canvasToBlob(canvas, "image/jpeg", quality);
            canvas.width = 1;
            canvas.height = 1;
            if (!imageBlob) throw new Error(QT.t("The browser could not encode a compressed page image."));
            var jpg = await outputPdf.embedJpg(await imageBlob.arrayBuffer());
            var outputPage = outputPdf.addPage([baseViewport.width, baseViewport.height]);
            outputPage.drawImage(jpg, { x: 0, y: 0, width: baseViewport.width, height: baseViewport.height });
            page.cleanup();
          }

          var saved = await outputPdf.save({ useObjectStreams: true });
          if (!best || saved.byteLength < best.bytes.byteLength) {
            best = { bytes: saved, scale: scale, quality: quality };
          }
          if (saved.byteLength <= targetBytes) break;
          scale = Math.max(0.25, scale * 0.82);
          quality = Math.max(0.2, quality * 0.86);
        }

        if (!best) throw new Error(QT.t("The PDF could not be compressed."));
        var blob = new Blob([best.bytes], { type: "application/pdf" });
        var reached = blob.size <= targetBytes;
        var savedPercent = Math.max(0, Math.round((1 - blob.size / file.size) * 100));
        var summary = QT.t("Original") + ": " + bytes(file.size) + " · " +
          QT.t("Result") + ": " + bytes(blob.size) + " · " +
          QT.t("Target") + ": " + nf(targetKB, 0) + " KB · " +
          nf(savedPercent, 0) + "% " + QT.t("smaller");
        if (reached) {
          Mraw(out, QT.t("Target size reached.") + " " + summary, "ok");
        } else {
          Mraw(out, QT.t("The target could not be reached while preserving the current image quality. Download the smallest version produced or try a larger target.") + " " + summary, "er");
        }
        var name = file.name.replace(/\.pdf$/i, "") + "-under-" + targetKB + "kb.pdf";
        actions.appendChild(E("button", { type: "button", class: "btn primary", onclick: function () { dl(blob, name); } }, QT.t("Download compressed PDF")));
      } catch (err) {
        var errMsg = err && err.name === "PasswordException"
          ? QT.t("Password-protected PDFs are not supported.")
          : (err && err.message ? err.message : QT.t("PDF compression failed."));
        Mraw(out, errMsg, "er");
      } finally {
        if (sourcePdf && sourcePdf.destroy) {
          try { await sourcePdf.destroy(); } catch (_) {}
        } else if (loadingTask && loadingTask.destroy) {
          try { await loadingTask.destroy(); } catch (_) {}
        }
        busy = false;
        if (compressBtn) compressBtn.disabled = false;
      }
    }

    fileInput.addEventListener("change", function () { actions.textContent = ""; Mraw(out, ""); });
    compressBtn = E("button", { type: "button", class: "btn primary", onclick: compress }, raw(QT.t("Compress PDF to") + " " + targetKB + " KB"));
    el.appendChild(F(QT.t("PDF file"), fileInput, QT.t("One PDF · up to 25 MB and 20 pages · processed on this device.")));
    el.appendChild(E("div", { class: "result-block" },
      E("strong", {}, raw(QT.t("Target size") + ": " + targetKB + " KB")),
      E("p", { class: "hint" }, QT.t("The tool reduces page resolution and JPEG quality in steps, then stops when the file fits or reaches its best result."))
    ));
    el.appendChild(E("div", { class: "check-row" },
      E("label", { class: "check" }, grayscale, E("span", {}, QT.t("Convert pages to grayscale for a smaller file"))),
      E("label", { class: "check" }, consent, E("span", {}, QT.t("I understand that text in the output will not be selectable or searchable.")))
    ));
    el.appendChild(E("div", { class: "tool-actions" }, compressBtn));
    el.appendChild(out);
    el.appendChild(actions);
  }

  /* ================================================================== *
   * Discount calculator
   * ================================================================== */
  QT.add({
    id: "discount-calculator",
    name: "Discount Calculator",
    cat: "calc",
    icon: "🏷️",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "discount calculator, sale price, percent off, savings, original price",
    desc: "Work out the sale price and the amount saved, or find the original price from a sale price.",
    intro: "Enter a price and a percentage off to see how much you save and what you will actually pay. The reverse panel does the opposite: give it the reduced price and the discount, and it recovers the original price before the reduction.",
    related: ["sales-tax-calculator", "percentage-calculator", "tip-calculator"],
    render: function (el) {
      var price = E("input", { type: "number", min: "0", step: "any", value: "100", inputmode: "decimal" });
      var percent = E("input", { type: "number", min: "0", max: "100", step: "any", value: "20", inputmode: "decimal" });
      var first = E("div", { class: "result-block", "aria-live": "polite" });

      var sale = E("input", { type: "number", min: "0", step: "any", value: "80", inputmode: "decimal" });
      var percent2 = E("input", { type: "number", min: "0", max: "99.99", step: "any", value: "20", inputmode: "decimal" });
      var second = E("div", { class: "result-block", "aria-live": "polite" });

      function calculate() {
        var p = num(price.value), d = num(percent.value);
        first.textContent = "";
        if (p === null || d === null) { first.appendChild(E("p", { class: "hint" }, "Enter a price and a discount.")); return; }
        if (p < 0 || d < 0 || d > 100) { first.appendChild(E("p", { class: "msg er" }, "Price must be 0 or more and the discount between 0 and 100%.")); return; }
        var saving = p * (d / 100);
        if (!isFinite(saving)) { first.appendChild(E("p", { class: "msg er" }, "Result is out of range.")); return; }
        first.appendChild(E("p", { class: "big-result" }, mny(p - saving)));
        first.appendChild(kv([["You save", mny(saving)], ["Original price", mny(p)], ["Effective discount", nf(d, 2) + "%"]], "compact"));
      }

      function reverse() {
        var s = num(sale.value), d = num(percent2.value);
        second.textContent = "";
        if (s === null || d === null) { second.appendChild(E("p", { class: "hint" }, "Enter the sale price and the discount.")); return; }
        if (s < 0 || d < 0) { second.appendChild(E("p", { class: "msg er" }, "Values cannot be negative.")); return; }
        if (d >= 100) { second.appendChild(E("p", { class: "msg er" }, "The discount must be below 100%.")); return; }
        var original = s / (1 - d / 100);
        if (!isFinite(original)) { second.appendChild(E("p", { class: "msg er" }, "Result is out of range.")); return; }
        second.appendChild(E("p", { class: "big-result" }, mny(original)));
        second.appendChild(kv([["Sale price", mny(s)], ["Discount", nf(d, 2) + "%"], ["Amount saved", mny(original - s)]], "compact"));
      }

      [price, percent].forEach(function (node) { node.addEventListener("input", calculate); node.addEventListener("change", calculate); });
      [sale, percent2].forEach(function (node) { node.addEventListener("input", reverse); node.addEventListener("change", reverse); });

      el.appendChild(E("section", { class: "subtool" },
        E("h3", {}, "Apply a discount"),
        row(F("Original price", price), F("Discount %", percent)),
        first
      ));
      el.appendChild(E("section", { class: "subtool" },
        E("h3", {}, "Find the original price"),
        row(F("Sale price", sale), F("Discount %", percent2)),
        second
      ));
      calculate();
      reverse();
    }
  });

  /* ================================================================== *
   * Sales tax
   * ================================================================== */
  QT.add({
    id: "sales-tax-calculator",
    name: "Sales Tax & VAT Calculator",
    cat: "calc",
    icon: "🧾",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "sales tax calculator, vat calculator, gst, add tax, remove tax",
    desc: "Add a tax rate to a price, or extract the tax already included in a total.",
    intro: "Add a tax rate to a price to get the tax amount and the total, or work backwards from a total that already includes tax to find the price before tax. Works for sales tax, VAT, GST and similar percentage taxes.",
    related: ["discount-calculator", "tip-calculator", "percentage-calculator"],
    render: function (el) {
      var price = E("input", { type: "number", min: "0", step: "any", value: "100", inputmode: "decimal" });
      var rate = E("input", { type: "number", min: "0", step: "any", value: "8", inputmode: "decimal" });
      var mode = E("select", {},
        E("option", { value: "add" }, "Price excludes tax — add it"),
        E("option", { value: "extract" }, "Total includes tax — extract it")
      );
      var out = E("div", { class: "result-block", "aria-live": "polite" });

      function calculate() {
        var p = num(price.value), r = num(rate.value);
        out.textContent = "";
        if (p === null || r === null) { out.appendChild(E("p", { class: "hint" }, "Enter a price and a tax rate.")); return; }
        if (p < 0 || r < 0) { out.appendChild(E("p", { class: "msg er" }, "Values cannot be negative.")); return; }
        if (mode.value === "add") {
          var tax = p * (r / 100);
          var gross = p + tax;
          if (!isFinite(gross)) { out.appendChild(E("p", { class: "msg er" }, "Result is out of range.")); return; }
          out.appendChild(E("p", { class: "big-result" }, mny(gross)));
          out.appendChild(kv([["Net price", mny(p)], [raw(QT.t("Tax") + " (" + nf(r, 3) + "%)"), mny(tax)], ["Gross total", mny(gross)]], "compact"));
        } else {
          var net = p / (1 + r / 100);
          if (!isFinite(net)) { out.appendChild(E("p", { class: "msg er" }, "Result is out of range.")); return; }
          out.appendChild(E("p", { class: "big-result" }, mny(net)));
          out.appendChild(kv([["Gross total", mny(p)], [raw(QT.t("Tax included") + " (" + nf(r, 3) + "%)"), mny(p - net)], ["Net price", mny(net)]], "compact"));
        }
      }

      price.addEventListener("input", calculate);
      rate.addEventListener("input", calculate);
      mode.addEventListener("change", calculate);

      el.appendChild(row(F("Amount", price), F("Tax rate %", rate), F("Mode", mode)));
      el.appendChild(out);
      calculate();
    }
  });

  /* ================================================================== *
   * Tip and bill splitter
   * ================================================================== */
  QT.add({
    id: "tip-calculator",
    name: "Tip & Bill Splitter",
    cat: "calc",
    icon: "🍽️",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "tip calculator, bill splitter, restaurant tip, gratuity, split bill",
    desc: "Calculate a tip, split the bill between any number of people and round up if you like.",
    intro: "Enter the bill, a tip percentage and the number of diners to see the tip, the total and what each person pays. Rounding up shows the nearest whole amount per person so nobody has to hunt for coins.",
    related: ["sales-tax-calculator", "discount-calculator", "percentage-calculator"],
    render: function (el) {
      var bill = E("input", { type: "number", min: "0", step: "any", value: "60", inputmode: "decimal" });
      var tip = E("input", { type: "number", min: "0", step: "any", value: "18", inputmode: "decimal" });
      var people = E("input", { type: "number", min: "1", step: "1", value: "2", inputmode: "numeric" });
      var roundUp = E("input", { type: "checkbox", class: "checkbox" });
      var out = E("div", { class: "result-block", "aria-live": "polite" });
      var summaryText = "";

      function calculate() {
        var b = num(bill.value), t = num(tip.value), n = num(people.value);
        out.textContent = "";
        summaryText = "";
        if (b === null || t === null || n === null) { out.appendChild(E("p", { class: "hint" }, "Fill in all three fields.")); return; }
        if (b < 0 || t < 0 || n < 1 || !Number.isInteger(n)) { out.appendChild(E("p", { class: "msg er" }, "The bill and tip must be 0 or more, and the number of people a whole number of at least 1.")); return; }
        var tipAmount = b * (t / 100);
        var total = b + tipAmount;
        var each = total / n;
        var rounded = Math.ceil(each - 1e-9);
        var headlineShare = roundUp.checked ? rounded : each;
        out.appendChild(E("p", { class: "big-result" }, raw(mny(headlineShare) + " " + QT.t("per person"))));
        var rows = [
          ["Tip", mny(tipAmount)],
          ["Total", mny(total)],
          ["Per person", mny(each)]
        ];
        if (roundUp.checked) {
          rows.push(["Rounded up per person", raw(mny(rounded) + " (" + QT.t("Total") + ": " + mny(rounded * n) + ")")]);
        }
        out.appendChild(kv(rows, "compact"));
        summaryText = [
          QT.t("Tip") + ": " + mny(tipAmount),
          QT.t("Total") + ": " + mny(total),
          QT.t("Per person") + ": " + mny(each)
        ].concat(roundUp.checked ? [QT.t("Rounded up per person") + ": " + mny(rounded) + " (" + QT.t("Total") + ": " + mny(rounded * n) + ")"] : []).join("\n");
      }

      [bill, tip, people].forEach(function (node) { node.addEventListener("input", calculate); });
      roundUp.addEventListener("change", calculate);
      el.appendChild(row(F("Bill amount", bill), F("Tip %", tip), F("People", people)));
      el.appendChild(E("div", { class: "chips" }, [10, 15, 18, 20, 25].map(function (pct) {
        return E("button", { type: "button", class: "chip", onclick: function () { tip.value = String(pct); calculate(); } }, raw(nf(pct, 0) + "%"));
      })));
      el.appendChild(E("div", { class: "check-row" }, E("label", { class: "check" }, roundUp, E("span", {}, "Round up each person's share to the next whole unit"))));
      el.appendChild(out);
      el.appendChild(E("div", { class: "tool-actions" }, copyButton(function () { return summaryText; }, "Copy summary")));
      calculate();
    }
  });

  /* ================================================================== *
   * Loan payment
   * ================================================================== */
  QT.add({
    id: "loan-calculator",
    name: "Loan Payment Calculator",
    cat: "calc",
    icon: "🏦",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "loan calculator, mortgage payment, monthly payment, amortization, interest",
    desc: "Estimate the monthly payment, total interest and payoff time of a fixed-rate loan.",
    intro: "Enter the amount, the annual interest rate and the term to see the monthly payment and the total cost of borrowing. Add an optional extra monthly payment to see how much interest early repayment saves. This is an estimate for planning, not a loan offer.",
    related: ["compound-interest-calculator", "percentage-calculator", "discount-calculator"],
    render: function (el) {
      var amount = E("input", { type: "number", min: "0", step: "any", value: "10000", inputmode: "decimal" });
      var rate = E("input", { type: "number", min: "0", step: "any", value: "6", inputmode: "decimal" });
      var years = E("input", { type: "number", min: "1", max: "100", step: "1", value: "5", inputmode: "numeric" });
      var extra = E("input", { type: "number", min: "0", step: "any", value: "0", inputmode: "decimal" });
      var out = E("div", { class: "result-block", "aria-live": "polite" });

      function calculate() {
        var P = num(amount.value), a = num(rate.value), y = num(years.value);
        var xRaw = extra.value.trim() === "" ? 0 : num(extra.value);
        out.textContent = "";
        if (P === null || a === null || y === null || xRaw === null) { out.appendChild(E("p", { class: "hint" }, "Fill in the loan amount, rate and term.")); return; }
        var x = xRaw;
        if (P <= 0 || a < 0 || y < 1 || y > 100 || !Number.isInteger(y) || x < 0) {
          out.appendChild(E("p", { class: "msg er" }, "Please enter a positive amount, a non-negative rate and extra payment, and a whole number of years between 1 and 100."));
          return;
        }
        var months = y * 12;
        var monthlyRate = a / 1200;
        var denom = monthlyRate > 0 ? -Math.expm1(-months * Math.log1p(monthlyRate)) : 0;
        var payment = (monthlyRate > 0 && denom > 0) ? (P * monthlyRate) / denom : P / months;
        var totalPaid = payment * months;
        if (!isFinite(totalPaid)) { out.appendChild(E("p", { class: "msg er" }, "Result is out of range.")); return; }
        out.appendChild(E("p", { class: "big-result" }, raw(mny(payment) + " / " + QT.t("month"))));
        out.appendChild(kv([
          ["Loan amount", mny(P)],
          ["Term", raw(QT.quantity(months, "month") + " (" + QT.quantity(y, "year") + ")")],
          ["Total paid", mny(totalPaid)],
          ["Total interest", mny(Math.max(0, totalPaid - P))],
          ["Interest as % of loan", nf(Math.max(0, totalPaid - P) / P * 100, 1) + "%"]
        ], "compact"));

        if (x > 0) {
          var balance = P, count = 0, interestTotal = 0;
          var eps = Math.min(0.005, P * 1e-6);
          while (balance > eps && count < months + 1) {
            var interest = balance * monthlyRate;
            var principal = payment + x - interest;
            if (principal <= 0) { out.appendChild(E("p", { class: "msg er" }, "The extra payment is not enough to cover the interest, so the loan would never be repaid.")); return; }
            if (principal > balance) principal = balance;
            balance -= principal;
            interestTotal += interest;
            count += 1;
          }
          var savedInterest = Math.max(0, (totalPaid - P) - interestTotal);
          out.appendChild(E("h3", {}, raw(QT.t("Extra monthly payment") + ": " + mny(x))));
          out.appendChild(kv([
            ["Paid off in", raw(QT.quantity(count, "month") + " (" + QT.quantity(count / 12, "year") + ")")],
            ["Time saved", raw(QT.quantity(Math.max(0, months - count), "month"))],
            ["Total interest", mny(interestTotal)],
            ["Interest saved", mny(savedInterest)]
          ], "compact"));
        }
      }

      var debouncedLoan = QT.debounce(calculate, 150);
      [amount, rate, years, extra].forEach(function (node) { node.addEventListener("input", debouncedLoan); node.addEventListener("change", calculate); });
      el.appendChild(E("div", { class: "row four" },
        F("Loan amount", amount), F("Annual rate %", rate), F("Term in years", years), F("Extra monthly payment", extra)
      ));
      el.appendChild(out);
      el.appendChild(E("p", { class: "hint" }, "Estimates assume a fixed rate, equal monthly payments and no fees. Check the exact figures with your lender."));
      calculate();
    }
  });

  /* ================================================================== *
   * Compound interest
   * ================================================================== */
  QT.add({
    id: "compound-interest-calculator",
    name: "Compound Interest & Savings Calculator",
    cat: "calc",
    icon: "📈",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "compound interest, savings calculator, investment growth, monthly deposit",
    desc: "Project savings growth with compound interest and regular monthly deposits.",
    intro: "See how a starting balance grows when interest compounds and you add money every month. The table shows the balance at the end of each year, how much of it you contributed and how much is interest. It is a projection, not a promise of returns.",
    related: ["loan-calculator", "percentage-calculator", "discount-calculator"],
    render: function (el) {
      var start = E("input", { type: "number", min: "0", step: "100", value: "1000", inputmode: "decimal" });
      var monthly = E("input", { type: "number", min: "0", step: "10", value: "100", inputmode: "decimal" });
      var rate = E("input", { type: "number", min: "0", step: "0.1", value: "5", inputmode: "decimal" });
      var years = E("input", { type: "number", min: "1", max: "80", step: "1", value: "10", inputmode: "numeric" });
      var freq = E("select", { "aria-label": "Compounding frequency" },
        E("option", { value: "12" }, "Monthly"),
        E("option", { value: "4" }, "Quarterly"),
        E("option", { value: "1" }, "Annually")
      );
      var out = E("div", { class: "result-block", "aria-live": "polite" });

      function calculate() {
        var wasOpen = !!out.querySelector("details[open]");
        var s = num(start.value), c = num(monthly.value), a = num(rate.value), y = num(years.value);
        out.textContent = "";
        if (s === null || c === null || a === null || y === null) { out.appendChild(E("p", { class: "hint" }, "Fill in every field.")); return; }
        if (s < 0 || c < 0 || a < 0 || y < 1 || y > 80 || !Number.isInteger(y)) { out.appendChild(E("p", { class: "msg er" }, "Use non-negative amounts and a whole-number term between 1 and 80 years.")); return; }
        if (a > 200) { out.appendChild(E("p", { class: "msg er" }, "Annual rate must be 200% or below.")); return; }
        var periods = parseInt(freq.value, 10);
        var monthlyRate = Math.pow(1 + a / 100 / periods, periods / 12) - 1;
        var balance = s;
        var contributed = s;
        var rows = [];
        var months = y * 12;
        for (var m = 1; m <= months; m++) {
          balance = balance * (1 + monthlyRate) + c;
          contributed += c;
          if (m % 12 === 0) {
            rows.push([m / 12, balance, contributed, balance - contributed]);
          }
        }
        if (!isFinite(balance)) { out.appendChild(E("p", { class: "msg er" }, "Result is out of range.")); return; }
        out.appendChild(E("p", { class: "big-result" }, mny(balance)));
        out.appendChild(kv([
          ["Starting balance", mny(s)],
          ["Your contributions", mny(contributed)],
          ["Interest earned", mny(balance - contributed)],
          ["Growth", contributed > 0 ? nf((balance - contributed) / contributed * 100, 1) + "%" : "—"]
        ], "compact"));
        var details = E("details", { class: "details" },
          E("summary", {}, "Year-by-year projection"),
          E("div", { class: "table-wrap" },
            E("table", { class: "table" },
              E("thead", {}, E("tr", {}, E("th", { scope: "col" }, "Year"), E("th", { scope: "col" }, "Balance"), E("th", { scope: "col" }, "Contributed"), E("th", { scope: "col" }, "Interest"))),
              E("tbody", {}, rows.map(function (r) {
                return E("tr", {}, E("td", {}, nf(r[0], 0)), E("td", {}, mny(r[1])), E("td", {}, mny(r[2])), E("td", {}, mny(r[3])));
              }))
            )
          )
        );
        if (wasOpen) details.open = true;
        out.appendChild(details);
      }

      var debouncedCompound = QT.debounce(calculate, 180);
      [start, monthly, rate, years].forEach(function (node) { node.addEventListener("input", debouncedCompound); });
      freq.addEventListener("change", calculate);
      el.appendChild(E("div", { class: "row four" },
        F("Starting amount", start), F("Monthly deposit", monthly), F("Annual rate %", rate), F("Years", years)
      ));
      el.appendChild(row(F("Compounding", freq)));
      el.appendChild(out);
      el.appendChild(E("p", { class: "hint" }, "Deposits are added at the end of each month. Real returns vary and may be negative; this is a mathematical projection, not financial advice."));
      calculate();
    }
  });

  /* ================================================================== *
   * Line tools
   * ================================================================== */
  QT.add({
    id: "line-tools",
    name: "Sort & Remove Duplicate Lines",
    cat: "text",
    icon: "≡",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "remove duplicate lines, sort lines, alphabetical sort, reverse lines, shuffle lines, number lines",
    desc: "Remove duplicate lines, sort A–Z or Z–A, reverse, shuffle, trim and number a list.",
    intro: "Paste a list with one item per line, then apply any combination of clean-up operations. Duplicates can be matched exactly or ignoring case, and sorting can be alphabetical, numeric or by line length.",
    related: ["text-cleaner", "word-counter", "find-replace"],
    render: function (el) {
      var input = E("textarea", { class: "area tall", placeholder: "One item per line…", "aria-label": "List input" });
      var output = E("textarea", { class: "area tall", readonly: "", "aria-label": "Result" });
      var info = E("p", { class: "hint", "aria-live": "polite" });
      var ignoreCase = E("input", { type: "checkbox", class: "checkbox" });

      function lines() { return input.value === "" ? [] : input.value.split(/\r?\n/); }
      function key(line) { return ignoreCase.checked ? line.toLowerCase() : line; }
      function write(result) {
        output.value = result.join("\n");
        info.textContent = nf(lines().length, 0) + QT.t(" lines in → ") + nf(result.length, 0) + QT.t(" lines out");
      }
      var actions = [
        ["Remove duplicates", function (list) {
          var seen = new Set();
          return list.filter(function (line) {
            var k = key(line);
            if (seen.has(k)) return false;
            seen.add(k);
            return true;
          });
        }],
        ["Sort A–Z", function (list) {
          return list.slice().sort(function (a, b) { return a.localeCompare(b, QT.locale, { sensitivity: "base", numeric: true }); });
        }],
        ["Sort Z–A", function (list) {
          return list.slice().sort(function (a, b) { return b.localeCompare(a, QT.locale, { sensitivity: "base", numeric: true }); });
        }],
        ["Sort by length", function (list) { return list.slice().sort(function (a, b) { return a.length - b.length || a.localeCompare(b, QT.locale, { sensitivity: "base", numeric: true }); }); }],
        ["Reverse", function (list) { return list.slice().reverse(); }],
        ["Shuffle", function (list) {
          var copy = list.slice();
          for (var i = copy.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = copy[i]; copy[i] = copy[j]; copy[j] = tmp;
          }
          return copy;
        }],
        ["Trim spaces", function (list) { return list.map(function (line) { return line.trim(); }); }],
        ["Remove empty", function (list) { return list.filter(function (line) { return line.trim(); }); }],
        ["Number lines", function (list) { return list.map(function (line, i) { return (i + 1) + ". " + line; }); }]
      ];

      var buttons = E("div", { class: "chips" });
      actions.forEach(function (pair) {
        buttons.appendChild(E("button", { type: "button", class: "chip", onclick: function () { write(pair[1](lines())); } }, pair[0]));
      });

      var prefix = E("input", { placeholder: "Prefix, e.g. - " });
      var suffix = E("input", { placeholder: "Suffix, e.g. ;" });
      var wrap = E("div", { class: "row" },
        F("Prefix each line", prefix), F("Suffix each line", suffix),
        E("div", { class: "field" }, E("span", { class: "field-label", "aria-hidden": "true" }, "\u00A0"), E("button", {
          type: "button", class: "btn", onclick: function () {
            write(lines().map(function (line) { return prefix.value + line + suffix.value; }));
          }
        }, "Apply prefix & suffix"))
      );

      el.appendChild(F("Your list", input));
      el.appendChild(E("label", { class: "check" }, ignoreCase, E("span", {}, "Treat lines as duplicates ignoring letter case")));
      el.appendChild(buttons);
      el.appendChild(wrap);
      el.appendChild(F("Result", output));
      el.appendChild(info);
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { return output.value; }, "Copy"),
        E("button", { type: "button", class: "btn", onclick: function () {
          if (!output.value) return;
          input.value = output.value;
          QT.toast("Applied to input");
        } }, "Apply to source"),
        E("button", { type: "button", class: "btn", onclick: function () {
          if (!output.value) { QT.toast("Nothing to download yet."); return; }
          QT.downloadText(output.value, "lines.txt");
        } }, "Download .txt"),
        E("button", { type: "button", class: "btn", onclick: function () { input.value = ""; output.value = ""; info.textContent = ""; input.focus(); } }, "Clear")
      ));
    }
  });

  /* ================================================================== *
   * Text cleaner
   * ================================================================== */
  QT.add({
    id: "text-cleaner",
    name: "Text Cleaner",
    cat: "text",
    icon: "🧹",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "clean text, remove extra spaces, strip html tags, remove line breaks, smart quotes",
    desc: "Tidy pasted text: trim lines, collapse spaces, strip HTML, straighten quotes and remove line breaks.",
    intro: "Text copied from PDFs, emails and web pages often carries stray spaces, hard line breaks, HTML tags and curly quotes. Tick the clean-up steps you need and the result updates as you type.",
    related: ["line-tools", "case-converter", "find-replace"],
    render: function (el) {
      var input = E("textarea", { class: "area tall", placeholder: "Paste messy text here…", "aria-label": "Text to clean" });
      var output = E("textarea", { class: "area tall", readonly: "", "aria-label": "Cleaned text" });
      var options = [
        ["Trim each line", true],
        ["Collapse repeated spaces", true],
        ["Remove empty lines", false],
        ["Strip HTML tags", false],
        ["Straighten curly quotes", false],
        ["Join wrapped lines", false],
        ["Remove URLs", false],
        ["Normalise dashes", false]
      ];
      var boxes = options.map(function (pair) { return ck(pair[0], pair[1]); });

      function clean() {
        var text = input.value.replace(/\r\n?/g, "\n");
        if (boxes[3][0].checked) {
          text = text
            .replace(/<script\b[\s\S]*?<\/script\s*>/gi, "")
            .replace(/<style\b[\s\S]*?<\/style\s*>/gi, "")
            .replace(/<\/(?:p|div|li|br|tr|h[1-6]|blockquote|section|article)\b[^>]*>/gi, "\n")
            .replace(/<br\s*\/?>/gi, "\n")
            .replace(/<\/?[a-zA-Z][^>]*>/g, "");
        }
        if (boxes[4][0].checked) text = text.replace(/[“”„«»]/g, '"').replace(/[‘’‚]/g, "'");
        if (boxes[7][0].checked) text = text.replace(/[\u2010-\u2015]/g, "-");
        if (boxes[6][0].checked) text = text.replace(/https?:\/\/\S+/gi, "").replace(/\bwww\.\S+/gi, "");
        if (boxes[5][0].checked) text = text.replace(/([^\n.!?:;؟。！？])\n(?=[\p{L}\p{N}(])/gu, "$1 ");
        if (boxes[0][0].checked) text = text.split("\n").map(function (line) { return line.trim(); }).join("\n");
        if (boxes[1][0].checked) text = text.replace(/[ \t\u00A0]{2,}/g, " ");
        if (boxes[2][0].checked) text = text.split("\n").filter(function (line) { return line.trim(); }).join("\n");
        output.value = text;
      }

      input.addEventListener("input", QT.debounce(clean, 120));
      boxes.forEach(function (b) { b[0].addEventListener("change", clean); });

      el.appendChild(F("Input", input));
      el.appendChild(E("div", { class: "check-grid" }, boxes.map(function (b) { return b[1]; })));
      el.appendChild(F("Cleaned text", output));
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { return output.value; }, "Copy"),
        E("button", { type: "button", class: "btn", onclick: function () {
          if (!output.value) { QT.toast("Nothing to download yet."); return; }
          QT.downloadText(output.value, "cleaned-text.txt");
        } }, "Download .txt"),
        E("button", { type: "button", class: "btn", onclick: function () { input.value = ""; clean(); input.focus(); } }, "Clear")
      ));
      clean();
    }
  });

  /* ================================================================== *
   * UUID
   * ================================================================== */
  QT.add({
    id: "uuid-generator",
    name: "UUID Generator",
    cat: "dev",
    icon: "#",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "uuid generator, guid generator, uuid v4, unique id",
    desc: "Generate random version 4 UUIDs, one or many at a time, with optional formatting.",
    intro: "A UUID v4 is a 128-bit random identifier. This generator uses crypto.getRandomValues, so the values are suitable for database keys and test fixtures. Generate up to 200 at once and copy them as a list.",
    related: ["password-generator", "hash-generator", "base64"],
    render: function (el) {
      var count = E("input", { type: "number", min: "1", max: "200", value: "5", inputmode: "numeric" });
      var upper = E("input", { type: "checkbox", class: "checkbox" });
      var noHyphens = E("input", { type: "checkbox", class: "checkbox" });
      var braces = E("input", { type: "checkbox", class: "checkbox" });
      var out = E("textarea", { class: "area tall code ltr", readonly: "", "aria-label": "Generated UUIDs" });
      var currentRaw = [];

      function uuid() {
        if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
        if (!window.crypto || !crypto.getRandomValues) throw new Error(QT.t("Secure randomness is not available in this browser."));
        var bytesArray = new Uint8Array(16);
        crypto.getRandomValues(bytesArray);
        bytesArray[6] = (bytesArray[6] & 0x0f) | 0x40;
        bytesArray[8] = (bytesArray[8] & 0x3f) | 0x80;
        var hex = Array.prototype.map.call(bytesArray, function (b) { return b.toString(16).padStart(2, "0"); }).join("");
        return hex.slice(0, 8) + "-" + hex.slice(8, 12) + "-" + hex.slice(12, 16) + "-" + hex.slice(16, 20) + "-" + hex.slice(20);
      }

      function renderFormatted() {
        out.value = currentRaw.map(function (value) {
          var v = value;
          if (noHyphens.checked) v = v.replace(/-/g, "");
          if (upper.checked) v = v.toUpperCase();
          if (braces.checked) v = "{" + v + "}";
          return v;
        }).join("\n");
      }

      function generate() {
        var n = Math.max(1, Math.min(200, parseInt(count.value, 10) || 1));
        if (document.activeElement !== count) count.value = String(n);
        currentRaw = [];
        try {
          for (var i = 0; i < n; i++) currentRaw.push(uuid());
        } catch (err) {
          out.value = err.message;
          return;
        }
        renderFormatted();
      }

      count.addEventListener("input", generate);
      count.addEventListener("change", function () {
        count.value = String(Math.max(1, Math.min(200, parseInt(count.value, 10) || 1)));
        generate();
      });
      [upper, noHyphens, braces].forEach(function (node) {
        node.addEventListener("change", renderFormatted);
      });

      el.appendChild(row(F("How many (1–200)", count)));
      el.appendChild(E("div", { class: "check-grid" },
        E("label", { class: "check" }, upper, E("span", {}, "UPPERCASE")),
        E("label", { class: "check" }, noHyphens, E("span", {}, "Remove hyphens")),
        E("label", { class: "check" }, braces, E("span", {}, "Wrap in braces"))
      ));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: generate }, "Generate"),
        copyButton(function () { return out.value; }, "Copy all"),
        E("button", { type: "button", class: "btn", onclick: function () {
          if (!out.value) { QT.toast("Nothing to download yet."); return; }
          QT.downloadText(out.value, "uuids.txt");
        } }, "Download .txt")
      ));
      el.appendChild(F("Generated UUIDs", out));
      generate();
    }
  });

  /* ================================================================== *
   * Hash generator
   * ================================================================== */
  QT.add({
    id: "hash-generator",
    name: "Hash Generator (SHA-256, SHA-1…)",
    cat: "dev",
    icon: "🔒",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "hash generator, sha256, sha1, sha512, checksum, file hash, verify hash",
    desc: "Compute SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text or files, and verify a checksum.",
    intro: "Hashes are fingerprints: change one character and the result changes completely. Text and files are hashed with the browser's built-in Web Crypto API and never leave your device. Use the verify box to check a downloaded file against a published checksum.",
    related: ["uuid-generator", "base64", "password-strength"],
    render: function (el) {
      var text = E("textarea", { class: "area", placeholder: "Text to hash…", "aria-label": "Text to hash" });
      var file = E("input", { type: "file", class: "file", "aria-label": "File to hash" });
      var out = E("div", { class: "hash-results", "aria-live": "polite" });
      var status = E("p", { class: "hint", "aria-live": "polite" });
      var verify = E("input", { class: "ltr", placeholder: "Paste an expected hash to compare…", "aria-label": "Expected hash" });
      var verdict = E("p", { class: "hint", "aria-live": "polite" });
      var algorithms = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"];
      var currentMap = {};
      var jobId = 0;

      function hex(buffer) {
        return Array.prototype.map.call(new Uint8Array(buffer), function (b) { return b.toString(16).padStart(2, "0"); }).join("");
      }

      function showStatus(msg, kind) {
        status.className = kind ? "msg " + kind : "hint";
        status.textContent = msg;
      }

      function renderResults(map, sourceLabel) {
        out.className = "hash-results";
        out.textContent = "";
        currentMap = map;
        showStatus(sourceLabel || "", "");
        algorithms.forEach(function (name) {
          var value = map[name];
          var cb = copyButton(function () { return value; }, "Copy");
          cb.setAttribute("aria-label", QT.t("Copy") + " " + name);
          out.appendChild(E("div", { class: "hash-row" },
            E("span", { class: "hash-name" }, name),
            E("code", { class: "hash-value ltr" }, raw(value)),
            cb
          ));
        });
        checkVerify();
      }

      function checkVerify() {
        var rawInput = verify.value.trim().toLowerCase().replace(/^sha-?(?:1|256|384|512)[:=]\s*/i, "");
        var expected = rawInput.split(/\s+/)[0] || "";
        if (!expected) { verdict.textContent = ""; verdict.className = "hint"; return; }
        var matchedAlgo = algorithms.filter(function (name) {
          return currentMap[name] && expected === currentMap[name].toLowerCase();
        })[0];
        if (matchedAlgo) {
          verdict.textContent = matchedAlgo === "SHA-256"
            ? QT.t("✓ The SHA-256 hash matches.")
            : "✓ " + matchedAlgo + " " + QT.t("matches.");
          verdict.className = "msg ok";
        } else {
          verdict.textContent = QT.t("✗ The SHA-256 hash does not match.");
          verdict.className = "msg er";
        }
      }

      function hashBuffer(buffer, myJob, sourceLabel) {
        if (!window.crypto || !window.crypto.subtle) {
          showStatus(QT.t("Hashing needs a secure (https) page in a modern browser."), "er");
          return;
        }
        Promise.all(algorithms.map(function (name) {
          return crypto.subtle.digest(name, buffer).then(function (digest) { return [name, hex(digest)]; });
        })).then(function (pairs) {
          if (myJob !== jobId) return;
          var map = {};
          pairs.forEach(function (pair) { map[pair[0]] = pair[1]; });
          renderResults(map, sourceLabel);
        }).catch(function () {
          if (myJob !== jobId) return;
          showStatus(QT.t("Hashing failed in this browser."), "er");
        });
      }

      function hashText() {
        var myJob = ++jobId;
        if (!text.value) {
          out.textContent = "";
          currentMap = {};
          showStatus("", "");
          checkVerify();
          return;
        }
        var data = new TextEncoder().encode(text.value);
        hashBuffer(data, myJob, "");
      }

      function hashFile() {
        var myJob = ++jobId;
        var selected = file.files && file.files[0];
        if (!selected) return;
        if (!window.crypto || !window.crypto.subtle) {
          out.textContent = "";
          currentMap = {};
          showStatus(QT.t("Hashing needs a secure (https) page in a modern browser."), "er");
          checkVerify();
          return;
        }
        if (selected.size > 200 * 1024 * 1024) {
          out.textContent = "";
          currentMap = {};
          showStatus(QT.t("Files over 200 MB are not supported in the browser."), "er");
          checkVerify();
          return;
        }
        showStatus(QT.t("Processing…"), "");
        var reader = new FileReader();
        reader.onload = function () {
          if (myJob !== jobId) return;
          hashBuffer(reader.result, myJob, selected.name + " · " + bytes(selected.size));
        };
        reader.onerror = function () {
          if (myJob !== jobId) return;
          showStatus(QT.t("The file could not be read."), "er");
        };
        reader.readAsArrayBuffer(selected);
      }

      text.addEventListener("input", QT.debounce(hashText, 250));
      file.addEventListener("change", hashFile);
      verify.addEventListener("input", checkVerify);

      el.appendChild(F("Text to hash", text));
      el.appendChild(F("…or hash a file", file, "Up to 200 MB. The file is read locally and never uploaded."));
      el.appendChild(status);
      el.appendChild(out);
      el.appendChild(F("Verify a SHA-256 checksum", verify));
      el.appendChild(verdict);
    }
  });

  /* ================================================================== *
   * CSV viewer
   * ================================================================== */
  QT.add({
    id: "csv-viewer",
    name: "CSV Viewer",
    cat: "data",
    icon: "▦",
    added: "2026-12-01",
    updated: "2026-12-07",
    kw: "CSV viewer, view CSV online, open CSV file, CSV table, search CSV",
    desc: "Open a CSV file or paste CSV text and read it as a searchable table.",
    intro: "Open a CSV file or paste its text to preview rows in a table. The viewer detects common delimiters or lets you choose one, handles quoted fields, and filters rows as you type. Your data is processed in this browser tab.",
    related: ["csv-json-converter", "line-tools", "json-formatter"],
    render: function (el) {
      var file = E("input", { type: "file", class: "file", accept: ".csv,.tsv,.txt,text/csv,text/plain", "aria-label": "CSV file" });
      var text = E("textarea", { class: "area", placeholder: "…or paste CSV text here", "aria-label": "CSV text" });
      var delimiter = E("select", { "aria-label": "Delimiter" },
        E("option", { value: "auto" }, "Detect automatically"),
        E("option", { value: "," }, "Comma"),
        E("option", { value: ";" }, "Semicolon"),
        E("option", { value: "\t" }, "Tab"),
        E("option", { value: "|" }, "Pipe")
      );
      var header = E("input", { type: "checkbox", class: "checkbox" });
      header.checked = true;
      var search = E("input", { type: "search", placeholder: "Filter rows…", "aria-label": "Filter rows" });
      var info = E("p", { class: "hint", "aria-live": "polite" });
      var wrap = E("div", { class: "table-wrap tall" });
      var rows = [];
      var columns = 0;

      function draw() {
        wrap.textContent = "";
        info.className = "hint";
        var needle = search.value.trim().toLowerCase();
        if (!rows.length) {
          info.textContent = QT.t("No rows yet.");
          return;
        }
        var headerRow = header.checked ? rows[0] : null;
        var bodyRows = rows.slice(header.checked ? 1 : 0);
        var filtered = needle ? bodyRows.filter(function (row) {
          return row.some(function (cell) { return String(cell).toLowerCase().indexOf(needle) !== -1; });
        }) : bodyRows;
        var table = E("table", { class: "table" });
        if (headerRow) {
          table.appendChild(E("thead", {}, E("tr", {}, headerRow.map(function (cell) { return E("th", { scope: "col" }, raw(cell)); }))));
        }
        var body = E("tbody");
        filtered.slice(0, 500).forEach(function (row) {
          body.appendChild(E("tr", {}, row.map(function (cell) { return E("td", {}, raw(cell)); })));
        });
        table.appendChild(body);
        wrap.appendChild(table);
        info.textContent = nf(bodyRows.length, 0) + " " + QT.t("rows") + " × " + nf(columns, 0) + " " + QT.t("columns") +
          (filtered.length !== bodyRows.length ? " · " + nf(filtered.length, 0) + " " + QT.t("matching") : "") +
          (filtered.length > 500 ? " · " + QT.t("showing the first 500") : "");
      }

      function load(value) {
        rows = QT.csvParse(value, delimiter.value === "auto" ? undefined : delimiter.value);
        columns = rows.reduce(function (max, row) { return Math.max(max, row.length); }, 0);
        rows.forEach(function (row) { while (row.length < columns) row.push(""); });
        draw();
      }

      file.addEventListener("change", function () {
        var selected = file.files && file.files[0];
        if (!selected) return;
        if (selected.size > 20 * 1024 * 1024) {
          rows = [];
          wrap.textContent = "";
          info.className = "msg er";
          info.textContent = QT.t("Files over 20 MB are not supported here.");
          return;
        }
        QT.readFile(selected).then(function (content) {
          if (selected.size <= 2 * 1024 * 1024) text.value = content;
          load(content);
        }).catch(function () {
          rows = [];
          wrap.textContent = "";
          info.className = "msg er";
          info.textContent = QT.t("The file could not be read.");
        });
      });
      delimiter.addEventListener("change", function () { if (text.value) load(text.value); });
      header.addEventListener("change", draw);
      search.addEventListener("input", QT.debounce(draw, 120));
      text.addEventListener("input", QT.debounce(function () { load(text.value); }, 250));

      el.appendChild(F("CSV file", file));
      el.appendChild(F("Or paste CSV", text));
      el.appendChild(row(F("Delimiter", delimiter), E("div", { class: "field" }, E("span", { class: "field-label" }, "Options"), E("label", { class: "check" }, header, E("span", {}, "First row is a header")))));
      el.appendChild(F("Search", search));
      el.appendChild(info);
      el.appendChild(wrap);
    }
  });

  /* ================================================================== *
   * CSV ⇄ JSON
   * ================================================================== */
  QT.add({
    id: "csv-json-converter",
    name: "CSV ⇄ JSON Converter",
    cat: "data",
    icon: "⇆",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "csv to json, json to csv, converter, data export",
    desc: "Convert CSV to a JSON array of objects and back, with download and formula protection.",
    intro: "CSV → JSON treats the first row as column names and turns every following row into an object. JSON → CSV takes an array of flat objects and writes a header from the union of their keys. Exported CSV cells that start with =, +, - or @ are prefixed with an apostrophe to stop spreadsheet formula injection.",
    related: ["csv-viewer", "json-formatter", "line-tools"],
    render: function (el) {
      var file = E("input", { type: "file", class: "file", accept: ".csv,.tsv,.json,.txt,text/csv,application/json,text/plain", "aria-label": "CSV or JSON file" });
      var text = E("textarea", { class: "area code ltr", placeholder: "Paste CSV or a JSON array…", "aria-label": "Input data" });
      var output = E("textarea", { class: "area code ltr", readonly: "", "aria-label": "Result" });
      var message = E("p", { class: "hint", "aria-live": "polite" });
      var format = "json";

      file.addEventListener("change", function () {
        var selected = file.files && file.files[0];
        if (!selected) return;
        if (selected.size > 20 * 1024 * 1024) {
          message.className = "msg er";
          message.textContent = QT.t("Files over 20 MB are not supported here.");
          return;
        }
        QT.readFile(selected).then(function (content) {
          text.value = content;
          message.className = "hint";
          message.textContent = QT.t("Loaded") + " " + selected.name + " · " + bytes(selected.size);
        }).catch(function () {
          message.className = "msg er";
          message.textContent = QT.t("The file could not be read.");
        });
      });

      function toJson(source) {
        var rows = QT.csvParse(source);
        if (rows.length < 2) throw new Error(QT.t("Need a header row and at least one data row."));
        var used = Object.create(null);
        var headers = rows[0].map(function (name, index) {
          var base = name.trim() || "column_" + (index + 1);
          var candidate = base;
          var n = 2;
          while (used[candidate]) {
            candidate = base + "_" + n;
            n += 1;
          }
          used[candidate] = true;
          return candidate;
        });
        return JSON.stringify(rows.slice(1).map(function (row) {
          var item = Object.create(null);
          headers.forEach(function (name, index) {
            Object.defineProperty(item, name, {
              value: row[index] === undefined ? "" : row[index],
              enumerable: true,
              configurable: true,
              writable: true
            });
          });
          return item;
        }), null, 2);
      }

      function toCsv(source) {
        var data;
        try { data = JSON.parse(source); } catch (err) { throw new Error(QT.t("Input is not valid JSON:") + " " + err.message); }
        if (!Array.isArray(data) || !data.length) throw new Error(QT.t("Expected a non-empty JSON array of objects."));
        if (data.some(function (item) { return item === null || typeof item !== "object" || Array.isArray(item); })) {
          throw new Error(QT.t("Every item in the array must be an object."));
        }
        var headers = [];
        data.forEach(function (item) {
          Object.keys(item).forEach(function (key) { if (headers.indexOf(key) === -1) headers.push(key); });
        });
        return QT.csvOut([headers].concat(data.map(function (item) {
          return headers.map(function (key) {
            var value = item[key];
            return value === undefined || value === null ? "" : typeof value === "object" ? JSON.stringify(value) : value;
          });
        })));
      }

      function run(direction) {
        try {
          if (!text.value.trim()) throw new Error(QT.t("Paste some data first."));
          output.value = direction === "json" ? toJson(text.value) : toCsv(text.value);
          format = direction === "json" ? "json" : "csv";
          var lineCount = output.value ? output.value.split("\n").length : 0;
          message.textContent = QT.t("Converted ") + (direction === "json" ? QT.t("CSV to JSON") : QT.t("JSON to CSV")) + QT.t(" · ") + nf(lineCount, 0) + QT.t(" lines.");
          message.className = "msg ok";
        } catch (err) {
          output.value = "";
          message.textContent = err.message;
          message.className = "msg er";
        }
      }

      el.appendChild(F("Or open a file", file));
      el.appendChild(F("Input", text));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: function () { run("json"); } }, "CSV → JSON"),
        E("button", { type: "button", class: "btn", onclick: function () { run("csv"); } }, "JSON → CSV"),
        copyButton(function () { return output.value; }, "Copy"),
        E("button", { type: "button", class: "btn", onclick: function () {
          if (!output.value) { message.textContent = QT.t("Nothing to download yet."); message.className = "msg er"; return; }
          dl(new Blob([output.value], { type: (format === "json" ? "application/json" : "text/csv") + ";charset=utf-8" }), "converted." + format);
        } }, "Download"),
        E("button", { type: "button", class: "btn", onclick: function () { text.value = ""; output.value = ""; message.textContent = ""; message.className = "hint"; text.focus(); } }, "Clear")
      ));
      el.appendChild(F("Result", output));
      el.appendChild(message);
    }
  });

  /* ================================================================== *
   * Contrast checker
   * ================================================================== */
  QT.add({
    id: "contrast-checker",
    name: "Color Contrast Checker (WCAG)",
    cat: "design",
    icon: "◑",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "contrast checker, wcag, accessibility, color contrast ratio, aa aaa",
    desc: "Check text and background contrast against WCAG AA and AAA, and fix colours that fail.",
    intro: "WCAG asks for a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text. This checker shows the ratio, which levels pass, and can nudge the text colour lighter or darker until it passes AA.",
    related: ["color-converter", "palette-generator", "gradient-generator"],
    render: function (el) {
      var fg = E("input", { type: "color", value: "#1a1a2e" });
      var bg = E("input", { type: "color", value: "#ffffff" });
      var fgHex = E("input", { class: "code ltr", value: "#1a1a2e", spellcheck: "false", "aria-label": "Text HEX" });
      var bgHex = E("input", { class: "code ltr", value: "#ffffff", spellcheck: "false", "aria-label": "Background HEX" });
      var out = E("div", { class: "contrast-results", "aria-live": "polite" });
      var sample = E("div", { class: "contrast-sample" }, "The quick brown fox jumps over the lazy dog. 0123456789");
      var fix = E("button", { type: "button", class: "btn" }, "Fix text colour for AA");
      var swapBtn = E("button", { type: "button", class: "btn" }, "Swap");

      function render() {
        var ratio = QT.contrastRatio(fg.value, bg.value);
        var displayRatio = Math.floor(ratio * 100) / 100;
        if (document.activeElement !== fgHex) fgHex.value = fg.value;
        if (document.activeElement !== bgHex) bgHex.value = bg.value;
        sample.style.color = fg.value;
        sample.style.background = bg.value;
        out.textContent = "";
        out.appendChild(E("p", { class: "big-result ltr" }, raw(nf(displayRatio, 2) + " : 1")));
        var checks = [
          ["Normal text — AA", 4.5],
          ["Normal text — AAA", 7],
          ["Large text — AA", 3],
          ["Large text — AAA", 4.5],
          ["UI components — AA", 3]
        ];
        checks.forEach(function (pair) {
          var pass = ratio >= pair[1];
          out.appendChild(E("div", { class: "check-line " + (pass ? "pass" : "fail") },
            E("span", { class: "check-icon", "aria-hidden": "true" }, pass ? "✓" : "✗"),
            E("span", { class: "sr" }, pass ? "Pass: " : "Fail: "),
            E("span", {}, pair[0]),
            E("span", { class: "check-threshold ltr" }, raw(nf(pair[1], 1) + ":1"))
          ));
        });
        out.appendChild(E("p", { class: "hint" }, "Thresholds from WCAG 2.2 success criteria 1.4.3 and 1.4.11."));
      }

      fix.addEventListener("click", function () {
        if (QT.contrastRatio(fg.value, bg.value) >= 4.5) return;
        var rgb = QT.hexToRgb(fg.value);
        var hsl = QT.rgbToHsl(rgb.r, rgb.g, rgb.b);
        var bgLum = QT.relativeLuminance(bg.value);
        // True crossover luminance between black (#000) and white (#fff) is sqrt(0.0525) - 0.05 ≈ 0.1791.
        var direction = bgLum > 0.1791 ? -1 : 1;
        var lightness = hsl[2];
        for (var i = 0; i <= 100; i++) {
          var candidate = QT.hslToHex(hsl[0], hsl[1], lightness);
          if (QT.contrastRatio(candidate, bg.value) >= 4.5) { fg.value = candidate; render(); return; }
          lightness += direction;
          if (lightness < 0 || lightness > 100) break;
        }
        fg.value = QT.contrastRatio("#000000", bg.value) >= QT.contrastRatio("#ffffff", bg.value) ? "#000000" : "#ffffff";
        render();
      });

      swapBtn.addEventListener("click", function () {
        var tmp = fg.value; fg.value = bg.value; bg.value = tmp; render();
      });

      fg.addEventListener("input", render);
      bg.addEventListener("input", render);
      fgHex.addEventListener("input", function () {
        var n = QT.normalizeHex(fgHex.value);
        fgHex.classList.toggle("invalid", !n);
        if (n) { fg.value = n; render(); }
      });
      bgHex.addEventListener("input", function () {
        var n = QT.normalizeHex(bgHex.value);
        bgHex.classList.toggle("invalid", !n);
        if (n) { bg.value = n; render(); }
      });

      el.appendChild(E("div", { class: "row four" }, F("Text colour", fg), F("Text HEX", fgHex), F("Background colour", bg), F("Background HEX", bgHex)));
      el.appendChild(E("div", { class: "tool-actions" },
        fix,
        swapBtn,
        copyButton(function () { return fg.value + " / " + bg.value + " (" + nf(Math.floor(QT.contrastRatio(fg.value, bg.value) * 100) / 100, 2) + ":1)"; }, "Copy result")
      ));
      el.appendChild(sample);
      el.appendChild(out);
      render();
    }
  });

  /* ================================================================== *
   * Palette generator
   * ================================================================== */
  QT.add({
    id: "palette-generator",
    name: "Color Palette Generator",
    cat: "design",
    icon: "🌈",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "color palette, color scheme generator, complementary, analogous, triadic, css variables",
    desc: "Build complementary, analogous, triadic and split-complementary palettes from one colour.",
    intro: "Pick a base colour and get four classic harmonies, plus a tint-and-shade scale. Click any swatch to copy its HEX code, or copy the whole palette as CSS custom properties ready to paste into a stylesheet.",
    related: ["contrast-checker", "color-converter", "gradient-generator"],
    render: function (el) {
      var base = E("input", { type: "color", value: "#4f46e5" });
      var hexInput = E("input", { class: "code ltr", value: "#4f46e5", spellcheck: "false", "aria-label": "HEX value" });
      var out = E("div", { class: "palettes" });
      var all = [];

      function swatch(hex) {
        return E("button", {
          type: "button",
          class: "swatch large ltr",
          style: "background:" + hex + ";color:" + QT.readableOn(hex),
          "aria-label": QT.t("Copy") + " " + hex,
          title: QT.t("Copy") + " " + hex,
          onclick: function () { QT.copy(hex); }
        }, raw(hex));
      }

      function render() {
        var hex = base.value;
        if (document.activeElement !== hexInput) hexInput.value = hex;
        var rgb = QT.hexToRgb(hex);
        var hsl = QT.rgbToHsl(rgb.r, rgb.g, rgb.b);
        out.textContent = "";
        all = [];
        [["Complementary", [0, 180]], ["Analogous", [-30, 0, 30]], ["Triadic", [0, 120, 240]], ["Split complementary", [0, 150, 210]]].forEach(function (pair) {
          var colors = pair[1].map(function (offset) {
            return offset === 0 ? hex : QT.hslToHex(hsl[0] + offset, hsl[1], hsl[2]);
          });
          all = all.concat(colors);
          out.appendChild(E("section", { class: "palette" },
            E("h3", {}, pair[0]),
            E("div", { class: "swatch-row" }, colors.map(swatch))
          ));
        });
        var scale = [92, 80, 68, 56, 44, 32, 20].map(function (lightness) { return QT.hslToHex(hsl[0], hsl[1], lightness); });
        all = all.concat(scale);
        out.appendChild(E("section", { class: "palette" },
          E("h3", {}, "Tints and shades"),
          E("div", { class: "swatch-row" }, scale.map(swatch))
        ));
      }

      base.addEventListener("input", render);
      hexInput.addEventListener("input", function () {
        var n = QT.normalizeHex(hexInput.value);
        hexInput.classList.toggle("invalid", !n);
        if (n) { base.value = n; render(); }
      });
      el.appendChild(row(F("Base colour", base), F("HEX value", hexInput)));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn", onclick: function () {
          base.value = "#" + Math.floor(Math.random() * 16777216).toString(16).padStart(6, "0");
          hexInput.classList.remove("invalid");
          render();
        } }, "Random colour"),
        copyButton(function () { return Array.from(new Set(all)).join(", "); }, "Copy HEX list"),
        copyButton(function () {
          return ":root {\n" + Array.from(new Set(all)).map(function (hex, i) {
            return "  --color-" + (i + 1) + ": " + hex + ";";
          }).join("\n") + "\n}";
        }, "Copy as CSS variables")
      ));
      el.appendChild(out);
      render();
    }
  });

  /* ================================================================== *
   * Stopwatch and countdown
   * ================================================================== */
  QT.add({
    id: "stopwatch-timer",
    name: "Stopwatch & Countdown Timer",
    cat: "productivity",
    icon: "⏱️",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "stopwatch, countdown timer, online timer, lap timer, alarm",
    desc: "A precise stopwatch with laps and a countdown timer with presets and a beep.",
    intro: "Time a task with the stopwatch, record laps, or set a countdown in minutes and seconds. The timer keeps running while the tab is in the background and plays a short beep when it reaches zero.",
    related: ["date-calculator", "time-zone-converter", "days-until"],
    render: function (el) {
      function format(ms) {
        var total = Math.max(0, ms);
        var hours = Math.floor(total / 3600000);
        var minutes = Math.floor(total / 60000) % 60;
        var seconds = Math.floor(total / 1000) % 60;
        var tenths = Math.floor(total / 100) % 10;
        return (hours ? String(hours).padStart(2, "0") + ":" : "") +
          String(minutes).padStart(2, "0") + ":" +
          String(seconds).padStart(2, "0") + "." + tenths;
      }

      /* Stopwatch */
      var display = E("div", { class: "timer-display", "aria-live": "off" }, "00:00.0");
      var laps = E("ol", { class: "laps" });
      var accumulated = 0;
      var startedAt = 0;
      var ticker = 0;
      var lastLap = 0;

      function tick() { display.textContent = format(accumulated + (startedAt ? performance.now() - startedAt : 0)); }
      function start() {
        if (startedAt) return;
        startedAt = performance.now();
        ticker = setInterval(tick, 50);
      }
      function stop() {
        if (!startedAt) return;
        accumulated += performance.now() - startedAt;
        startedAt = 0;
        clearInterval(ticker);
        tick();
      }
      function reset() {
        clearInterval(ticker);
        accumulated = 0; startedAt = 0; lastLap = 0;
        laps.textContent = "";
        tick();
      }
      function lap() {
        var now = accumulated + (startedAt ? performance.now() - startedAt : 0);
        if (now <= 0) return;
        var split = now - lastLap;
        lastLap = now;
        var li = E("li", {}, E("span", {}, raw(QT.t("Lap") + " " + nf(laps.children.length + 1, 0))), E("span", { class: "mono ltr" }, raw(format(split))), E("span", { class: "mono muted ltr" }, raw(format(now))));
        laps.appendChild(li);
        laps.scrollTop = laps.scrollHeight;
      }

      /* Countdown */
      var minutes = E("input", { type: "number", min: "0", max: "999", step: "1", value: "5", "aria-label": "Countdown minutes" });
      var seconds = E("input", { type: "number", min: "0", max: "59", step: "1", value: "0", "aria-label": "Countdown seconds" });
      var countdown = E("div", { class: "timer-display ltr", role: "timer" }, "05:00.0");
      var alertRegion = E("div", { class: "sr", role: "alert", "aria-live": "assertive" });
      var endsAt = 0;
      var pausedRemaining = 0;
      var countTicker = 0;
      var audio = null;

      function unlockAudio() {
        try {
          var Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return;
          if (!audio) audio = new Ctx();
          if (audio.state === "suspended") audio.resume();
        } catch (err) {}
      }

      function beep() {
        try {
          var Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return;
          if (!audio) audio = new Ctx();
          var play = function () {
            [0, 0.28].forEach(function (delay) {
              var osc = audio.createOscillator();
              var gain = audio.createGain();
              osc.type = "sine";
              osc.frequency.value = 880;
              gain.gain.setValueAtTime(0.0001, audio.currentTime + delay);
              gain.gain.exponentialRampToValueAtTime(0.25, audio.currentTime + delay + 0.02);
              gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + delay + 0.22);
              osc.connect(gain);
              gain.connect(audio.destination);
              osc.start(audio.currentTime + delay);
              osc.stop(audio.currentTime + delay + 0.25);
            });
          };
          if (audio.state === "suspended" && audio.resume) audio.resume().then(play).catch(function () {});
          else play();
        } catch (err) { /* audio is a bonus, never block the timer */ }
      }

      function countTick() {
        var remaining = endsAt - Date.now();
        if (remaining <= 0) {
          clearInterval(countTicker);
          countTicker = 0;
          pausedRemaining = 0;
          countdown.textContent = QT.t("Time is up");
          countdown.classList.add("done");
          alertRegion.textContent = QT.t("Time is up");
          beep();
          return;
        }
        countdown.textContent = format(remaining);
      }
      function startCountdown() {
        unlockAudio();
        clearInterval(countTicker);
        alertRegion.textContent = "";
        if (pausedRemaining > 0) {
          countdown.classList.remove("done");
          endsAt = Date.now() + pausedRemaining;
          pausedRemaining = 0;
          countTicker = setInterval(countTick, 100);
          countTick();
          return;
        }
        var mVal = num(minutes.value);
        var sVal = num(seconds.value);
        if (mVal === null) mVal = 0;
        if (sVal === null) sVal = 0;
        if (mVal < 0 || sVal < 0 || mVal > 999 || sVal > 59) {
          countdown.textContent = QT.t("Set a time above 0");
          return;
        }
        var total = Math.round(mVal * 60 + sVal);
        if (total <= 0) { countdown.textContent = QT.t("Set a time above 0"); return; }
        countdown.classList.remove("done");
        endsAt = Date.now() + total * 1000;
        countTicker = setInterval(countTick, 100);
        countTick();
      }
      function pauseCountdown() {
        if (!countTicker) return;
        clearInterval(countTicker);
        countTicker = 0;
        pausedRemaining = Math.max(0, endsAt - Date.now());
        countdown.textContent = format(pausedRemaining);
      }
      function stopCountdown() {
        clearInterval(countTicker);
        countTicker = 0;
        endsAt = 0;
        pausedRemaining = 0;
        alertRegion.textContent = "";
        countdown.classList.remove("done");
        countdown.textContent = "00:00.0";
      }

      el.appendChild(E("section", { class: "subtool" },
        E("h3", {}, "Stopwatch"),
        display,
        E("div", { class: "tool-actions" },
          E("button", { type: "button", class: "btn primary", onclick: start }, "Start"),
          E("button", { type: "button", class: "btn", onclick: stop }, "Stop"),
          E("button", { type: "button", class: "btn", onclick: lap }, "Lap"),
          E("button", { type: "button", class: "btn", onclick: reset }, "Reset")
        ),
        laps
      ));
      el.appendChild(E("section", { class: "subtool" },
        E("h3", {}, "Countdown"),
        countdown,
        alertRegion,
        row(F("Minutes", minutes), F("Seconds", seconds)),
        E("div", { class: "chips" }, [1, 3, 5, 10, 25, 45].map(function (preset) {
          return E("button", { type: "button", class: "chip", onclick: function () {
            pausedRemaining = 0; minutes.value = String(preset); seconds.value = "0"; startCountdown();
          } }, raw(QT.quantity(preset, "minute")));
        })),
        E("div", { class: "tool-actions" },
          E("button", { type: "button", class: "btn primary", onclick: startCountdown }, "Start countdown"),
          E("button", { type: "button", class: "btn", onclick: pauseCountdown }, "Pause"),
          E("button", { type: "button", class: "btn", onclick: stopCountdown }, "Cancel")
        )
      ));
      tick();
    }
  });

  /* ================================================================== *
   * Checklist
   * ================================================================== */
  QT.add({
    id: "checklist",
    name: "Checklist Maker",
    cat: "productivity",
    icon: "✅",
    added: "2026-12-01",
    updated: "2026-12-07",
    kw: "free checklist maker, checklist creator, online checklist, to do list, shopping checklist",
    desc: "Create a free online checklist, add tasks, mark completed items, track progress and export your list as a text file. Your checklist stays in this browser.",
    intro: "Use this free online checklist maker to organize errands, shopping, travel packing, projects or daily to-dos. Add tasks, tick off completed items, track progress and export a text copy. Your list is stored in this browser and does not sync across devices.",
    related: ["stopwatch-timer", "line-tools", "word-counter"],
    render: function (el) {
      var KEY = "qt-checklist";
      function loadItems() {
        try {
          var parsed = JSON.parse(localStorage.getItem(KEY));
          if (!Array.isArray(parsed)) return [];
          return parsed.filter(function (item) { return item && typeof item === "object" && typeof item.t === "string" && item.t.trim(); })
            .map(function (item) { return { t: item.t, d: !!item.d }; });
        } catch (err) { return []; }
      }
      var items = loadItems();

      var list = E("ul", { class: "checklist" });
      var input = E("input", { placeholder: "Add a task and press Enter…", maxlength: "300", "aria-label": "New task" });
      var progress = E("div", { class: "progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": "0", "aria-label": "Checklist progress" }, E("span", { class: "progress-bar" }));
      var summary = E("p", { class: "hint", "aria-live": "polite" });

      function save() {
        try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (err) { QT.toast("This browser would not save the list"); }
      }
      function draw(focusIndex, focusKind) {
        list.textContent = "";
        items.forEach(function (item, index) {
          var box = E("input", { type: "checkbox", class: "checkbox" });
          box.setAttribute("aria-label", QT.t("Done") + ": " + item.t);
          box.checked = !!item.d;
          box.addEventListener("change", function () { item.d = box.checked; save(); draw(index, "box"); });
          var delBtn = E("button", { type: "button", class: "btn small ghost", onclick: function () {
            items.splice(index, 1); save(); draw(Math.min(index, items.length - 1), "del");
          } }, "✕");
          delBtn.setAttribute("aria-label", QT.t("Delete") + ": " + item.t);
          list.appendChild(E("li", { class: item.d ? "done" : "" },
            E("label", { class: "check grow" }, box, E("span", {}, raw(item.t))),
            delBtn
          ));
        });
        var done = items.filter(function (item) { return item.d; }).length;
        var percent = items.length ? Math.round(done / items.length * 100) : 0;
        progress.firstChild.style.width = percent + "%";
        progress.setAttribute("aria-valuenow", String(percent));
        summary.textContent = items.length ? nf(done, 0) + QT.t(" of ") + nf(items.length, 0) + QT.t(" done (") + nf(percent, 0) + "%)" : QT.t("No tasks yet — add the first one above.");
        if (typeof focusIndex === "number" && focusIndex >= 0 && list.children[focusIndex]) {
          var target = list.children[focusIndex].querySelector(focusKind === "del" ? "button" : "input");
          if (target) target.focus();
        }
      }
      function add() {
        var value = input.value.trim();
        if (!value) return;
        items.push({ t: value, d: false });
        input.value = "";
        save();
        draw();
        input.focus();
      }

      input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") { event.preventDefault(); add(); }
      });
      window.addEventListener("storage", function (ev) {
        if (ev.key === KEY) { items = loadItems(); draw(); }
      });

      el.appendChild(E("div", { class: "add-row" },
        input,
        E("button", { type: "button", class: "btn primary", onclick: add }, "Add")
      ));
      el.appendChild(progress);
      el.appendChild(summary);
      el.appendChild(list);
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn", onclick: function () {
          var before = items.length;
          items = items.filter(function (item) { return !item.d; });
          if (items.length === before) { QT.toast("No completed tasks to clear."); return; }
          save(); draw();
        } }, "Clear completed"),
        E("button", { type: "button", class: "btn", onclick: function () {
          if (!items.length) { QT.toast("Nothing to export yet"); return; }
          QT.downloadText(items.map(function (item) { return (item.d ? "[x] " : "[ ] ") + item.t; }).join("\n"), "checklist.txt");
        } }, "Export .txt"),
        E("button", { type: "button", class: "btn ghost", onclick: function () {
          if (!items.length) return;
          if (!confirm(QT.t("Delete every task? This cannot be undone."))) return;
          items = []; save(); draw();
        } }, "Delete all")
      ));
      draw();
    }
  });

  /* ================================================================== *
   * Time zone converter
   * ================================================================== */
  QT.add({
    id: "time-zone-converter",
    name: "Time Zone Converter",
    cat: "time",
    icon: "🌍",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "time zone converter, world clock, utc converter, meeting planner, daylight saving",
    desc: "Convert a date and time between any two time zones, with daylight saving handled.",
    intro: "Choose a date, a time and two time zones. The converter applies the daylight-saving rules that are in force on that date, so a summer meeting and a winter meeting give different offsets. It uses the IANA time-zone database built into your browser.",
    related: ["date-calculator", "age-calculator", "days-until"],
    render: function (el) {
      var zones = [];
      try {
        zones = Intl.supportedValuesOf ? Intl.supportedValuesOf("timeZone") : [];
      } catch (err) { zones = []; }
      if (!zones.length) {
        zones = ["UTC", "Europe/London", "Europe/Paris", "Europe/Berlin", "Europe/Moscow", "America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles", "America/Sao_Paulo", "Africa/Cairo", "Africa/Lagos", "Asia/Dubai", "Asia/Riyadh", "Asia/Karachi", "Asia/Kolkata", "Asia/Shanghai", "Asia/Tokyo", "Asia/Seoul", "Australia/Sydney", "Pacific/Auckland"];
      }
      if (zones.indexOf("UTC") === -1) zones.unshift("UTC");
      var local = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

      function zoneSelect(value) {
        var select = E("select", {});
        zones.forEach(function (zone) { select.appendChild(E("option", { value: zone }, raw(zone.replace(/_/g, " ")))); });
        select.value = zones.indexOf(value) !== -1 ? value : "UTC";
        return select;
      }

      function nowInZone(zone) {
        var parts = new Intl.DateTimeFormat("en-US", {
          timeZone: zone, hourCycle: "h23",
          year: "numeric", month: "2-digit", day: "2-digit",
          hour: "2-digit", minute: "2-digit"
        }).formatToParts(new Date());
        var map = {};
        parts.forEach(function (part) { if (part.type !== "literal") map[part.type] = part.value; });
        var hh = map.hour === "24" ? "00" : map.hour;
        return map.year + "-" + map.month + "-" + map.day + "T" + hh + ":" + map.minute;
      }

      var from = zoneSelect(local);
      var to = zoneSelect("UTC");
      var date = E("input", { type: "datetime-local" });
      date.value = nowInZone(from.value);
      var out = E("div", { class: "result-block", "aria-live": "polite" });
      var copyText = "";

      function utcMsFromParts(y, m, d, h, mi, s) {
        var dt = new Date(0);
        dt.setUTCFullYear(y, m - 1, d);
        dt.setUTCHours(h, mi, s || 0, 0);
        return dt.getTime();
      }

      function offsetAt(utcMs, zone) {
        var parts = new Intl.DateTimeFormat("en-US", {
          timeZone: zone, hourCycle: "h23",
          year: "numeric", month: "2-digit", day: "2-digit",
          hour: "2-digit", minute: "2-digit", second: "2-digit"
        }).formatToParts(utcMs);
        var map = {};
        parts.forEach(function (part) { if (part.type !== "literal") map[part.type] = parseInt(part.value, 10); });
        var asUtc = utcMsFromParts(map.year, map.month, map.day, map.hour === 24 ? 0 : map.hour, map.minute, map.second);
        return asUtc - Math.floor(utcMs / 1000) * 1000;
      }

      function zonedToUtc(parts, zone) {
        var wallClock = utcMsFromParts(parts.year, parts.month, parts.day, parts.hour, parts.minute, 0);
        var guess = wallClock;
        for (var i = 0; i < 4; i++) {
          var offset = offsetAt(guess, zone);
          guess = wallClock - offset;
        }
        var check = new Intl.DateTimeFormat("en-US", {
          timeZone: zone, hourCycle: "h23",
          year: "numeric", month: "2-digit", day: "2-digit",
          hour: "2-digit", minute: "2-digit"
        }).formatToParts(guess);
        var values = {};
        check.forEach(function (part) { if (part.type !== "literal") values[part.type] = parseInt(part.value, 10); });
        var checkedHour = values.hour === 24 ? 0 : values.hour;
        if (values.year !== parts.year || values.month !== parts.month || values.day !== parts.day ||
            checkedHour !== parts.hour || values.minute !== parts.minute) return null;
        return guess;
      }

      function format(utcMs, zone) {
        return QT.formatDateTime(utcMs, {
          timeZone: zone, weekday: "short", day: "2-digit", month: "short", year: "numeric",
          hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZoneName: "short"
        });
      }

      function convert() {
        out.textContent = "";
        copyText = "";
        var match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(date.value);
        if (!match) { out.appendChild(E("p", { class: "hint" }, "Choose a date and time.")); return; }
        var utc = zonedToUtc({
          year: +match[1], month: +match[2], day: +match[3], hour: +match[4], minute: +match[5]
        }, from.value);
        if (utc === null) {
          out.appendChild(E("p", { class: "msg er" }, "This local time does not exist in the selected zone because clocks move forward. Choose another time."));
          return;
        }
        var fromLabel = from.value.replace(/_/g, " ");
        var toLabel = to.value.replace(/_/g, " ");
        var fromFormatted = format(utc, from.value);
        var toFormatted = format(utc, to.value);
        out.appendChild(E("div", { class: "zone-row" },
          E("span", { class: "zone-name" }, raw(fromLabel)),
          E("span", { class: "zone-time" }, raw(fromFormatted))
        ));
        out.appendChild(E("div", { class: "zone-row highlight" },
          E("span", { class: "zone-name" }, raw(toLabel)),
          E("span", { class: "zone-time" }, raw(toFormatted))
        ));
        var diff = (offsetAt(utc, to.value) - offsetAt(utc, from.value)) / 3600000;
        var sign = diff > 0 ? "+" : diff < 0 ? "−" : "";
        var diffText = QT.t("Difference:") + " " + sign + QT.quantity(Math.abs(diff), "hour") + " · UTC " + new Date(utc).toISOString().slice(0, 16).replace("T", " ");
        out.appendChild(E("p", { class: "hint" }, raw(diffText)));
        copyText = fromLabel + ": " + fromFormatted + "\n" + toLabel + ": " + toFormatted + "\n" + diffText;
      }

      [from, to, date].forEach(function (node) {
        node.addEventListener("change", convert);
        node.addEventListener("input", convert);
      });

      el.appendChild(F("Date and time", date, "Interpreted in the “from” time zone."));
      el.appendChild(row(F("From time zone", from), F("To time zone", to)));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn", onclick: function () {
          date.value = nowInZone(from.value);
          convert();
        } }, "Use current time"),
        E("button", { type: "button", class: "btn", onclick: function () {
          var tmp = from.value; from.value = to.value; to.value = tmp; convert();
        } }, "Swap zones"),
        copyButton(function () { return copyText; }, "Copy result")
      ));
      el.appendChild(out);
      convert();
    }
  });

  /* ================================================================== *
   * Image crop, rotate and flip
   * ================================================================== */
  QT.add({
    id: "image-crop-rotate",
    name: "Image Crop, Rotate & Flip",
    cat: "image",
    icon: "✂️",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "crop image, rotate image, flip image, mirror photo, crop photo online",
    desc: "Crop to exact pixels, rotate in 90° steps and flip an image on your device.",
    intro: "Set the crop rectangle in pixels, rotate by 90°, 180° or 270°, and flip horizontally or vertically. The preview updates as you change the numbers, and the processed file is created locally without uploading the original.",
    related: ["image-tool", "image-watermark", "image-filters"],
    render: function (el) {
      var out = OUT();
      var preview = E("div", { class: "preview-wrap" });
      var cropWrap = E("div", { class: "crop-preview hide" });
      var image = null;
      var fileName = "";
      var busy = false;
      var processBtn;

      var loader = QT.IMG({
        onload: function (img, file) {
          image = img;
          fileName = file.name;
          preview.textContent = "";
          x.value = "0"; y.value = "0";
          width.value = String(img.naturalWidth);
          height.value = String(img.naturalHeight);
          cropWrap.classList.remove("hide");
          Mraw(out, QT.t("Loaded") + " " + nf(img.naturalWidth, 0) + " × " + nf(img.naturalHeight, 0) + " px (" + bytes(file.size) + ")", "ok");
          draw();
        },
        onerror: function (message) {
          image = null;
          preview.textContent = "";
          cropWrap.classList.add("hide");
          M(out, message, "er");
        },
        onclear: function () {
          image = null;
          preview.textContent = "";
          cropWrap.classList.add("hide");
          Mraw(out, "");
        }
      });
      var x = E("input", { type: "number", min: "0", value: "0" });
      var y = E("input", { type: "number", min: "0", value: "0" });
      var width = E("input", { type: "number", min: "1" });
      var height = E("input", { type: "number", min: "1" });
      var rotation = E("select", {}, [0, 90, 180, 270].map(function (angle) {
        return E("option", { value: String(angle) }, raw(nf(angle, 0) + "°"));
      }));
      var flipH = E("input", { type: "checkbox", class: "checkbox" });
      var flipV = E("input", { type: "checkbox", class: "checkbox" });
      var format = E("select", {},
        E("option", { value: "image/png" }, "PNG"),
        E("option", { value: "image/jpeg" }, "JPG"),
        E("option", { value: "image/webp" }, "WebP")
      );
      var canvas = E("canvas", { class: "crop-canvas", "aria-label": "Crop preview" });
      cropWrap.appendChild(canvas);

      function geometry() {
        if (!image) return null;
        var cx = parseInt(x.value, 10);
        var cy = parseInt(y.value, 10);
        if (isNaN(cx)) cx = 0;
        if (isNaN(cy)) cy = 0;
        if (cx < 0 || cy < 0 || cx >= image.naturalWidth || cy >= image.naturalHeight) return null;
        var cwRaw = width.value.trim() === "" ? image.naturalWidth - cx : parseInt(width.value, 10);
        var chRaw = height.value.trim() === "" ? image.naturalHeight - cy : parseInt(height.value, 10);
        if (isNaN(cwRaw) || isNaN(chRaw) || cwRaw < 1 || chRaw < 1) return null;
        var cw = Math.min(image.naturalWidth - cx, cwRaw);
        var ch = Math.min(image.naturalHeight - cy, chRaw);
        if (cw < 1 || ch < 1) return null;
        return { x: cx, y: cy, w: cw, h: ch };
      }

      function renderTo(target, g, maxSide, fillWhite) {
        var rotated = parseInt(rotation.value, 10) % 180 !== 0;
        var outW = rotated ? g.h : g.w;
        var outH = rotated ? g.w : g.h;
        var scale = maxSide ? Math.min(1, maxSide / Math.max(outW, outH)) : 1;
        target.width = Math.max(1, Math.round(outW * scale));
        target.height = Math.max(1, Math.round(outH * scale));
        var ctx = target.getContext("2d");
        if (fillWhite) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, target.width, target.height);
        }
        ctx.save();
        ctx.translate(target.width / 2, target.height / 2);
        // Apply screen-space flip BEFORE rotation so "Flip horizontally" always mirrors left-right visually.
        ctx.scale(flipH.checked ? -1 : 1, flipV.checked ? -1 : 1);
        ctx.rotate(parseInt(rotation.value, 10) * Math.PI / 180);
        var dw = g.w * scale;
        var dh = g.h * scale;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(image, g.x, g.y, g.w, g.h, -dw / 2, -dh / 2, dw, dh);
        ctx.restore();
      }

      function draw() {
        if (!image) return;
        var g = geometry();
        if (!g) {
          M(out, "Choose an image and a crop area that fits inside it.", "er");
          return;
        }
        renderTo(canvas, g, 900, format.value === "image/jpeg");
      }

      function process() {
        if (busy) return;
        var g = geometry();
        if (!image || !g) { M(out, "Choose an image and a crop area that fits inside it.", "er"); return; }
        busy = true;
        processBtn.disabled = true;
        var type = format.value;
        var result = document.createElement("canvas");
        renderTo(result, g, 0, type === "image/jpeg");
        var outW = result.width, outH = result.height;
        var ext = type === "image/jpeg" ? "jpg" : type === "image/webp" ? "webp" : "png";
        var baseName = (fileName ? fileName.replace(/\.[^.]+$/, "") : "image") + "-cropped";
        result.toBlob(function (blob) {
          result.width = 1; result.height = 1;
          busy = false;
          processBtn.disabled = false;
          if (!blob) { M(out, "Your browser could not create this image.", "er"); return; }
          QT.showImage(blob, out, preview, QT.downloadName(baseName, ext), nf(outW, 0) + " × " + nf(outH, 0) + " px");
        }, type, 0.92);
      }

      var debouncedDraw = QT.debounce(draw, 100);
      [x, y, width, height].forEach(function (node) { node.addEventListener("input", debouncedDraw); });
      [rotation, flipH, flipV, format].forEach(function (node) { node.addEventListener("change", draw); });

      processBtn = E("button", { type: "button", class: "btn primary", onclick: process }, "Crop, rotate & download");
      el.appendChild(F("Image file", loader.input, "PNG, JPG, WebP, GIF or BMP · up to 50 MB"));
      el.appendChild(E("div", { class: "row four" }, F("Crop left (px)", x), F("Crop top (px)", y), F("Crop width (px)", width), F("Crop height (px)", height)));
      el.appendChild(E("div", { class: "row" }, F("Rotate", rotation), F("Output format", format)));
      el.appendChild(E("div", { class: "check-row" },
        E("label", { class: "check" }, flipH, E("span", {}, "Flip horizontally")),
        E("label", { class: "check" }, flipV, E("span", {}, "Flip vertically"))
      ));
      el.appendChild(E("div", { class: "tool-actions" }, processBtn));
      el.appendChild(out);
      el.appendChild(cropWrap);
      el.appendChild(preview);
    }
  });

  /* ================================================================== *
   * Image watermark
   * ================================================================== */
  QT.add({
    id: "image-watermark",
    name: "Add Text Watermark to Image",
    cat: "image",
    icon: "💧",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "watermark image, add text to photo, copyright watermark, photo overlay",
    desc: "Stamp a semi-transparent text watermark on a photo, locally in your browser.",
    intro: "Add a name, a copyright line or a website address to a photo. Choose one of nine positions, adjust the size, opacity, colour and angle, or tile the text across the whole image. The photo never leaves your device.",
    related: ["image-crop-rotate", "image-tool", "image-filters"],
    render: function (el) {
      var out = OUT();
      var preview = E("div", { class: "preview-wrap" });
      var liveWrap = E("div", { class: "crop-preview hide" });
      var liveCanvas = E("canvas", { class: "crop-canvas", "aria-label": "Watermark preview" });
      liveWrap.appendChild(liveCanvas);
      var image = null;
      var fileName = "";
      var busy = false;
      var applyBtn;

      var loader = QT.IMG({
        onload: function (img, file) {
          image = img;
          fileName = file.name;
          preview.textContent = "";
          liveWrap.classList.remove("hide");
          Mraw(out, QT.t("Loaded") + " " + nf(img.naturalWidth, 0) + " × " + nf(img.naturalHeight, 0) + " px (" + bytes(file.size) + ")", "ok");
          drawPreview();
        },
        onerror: function (message) {
          image = null;
          preview.textContent = "";
          liveWrap.classList.add("hide");
          M(out, message, "er");
        },
        onclear: function () {
          image = null;
          preview.textContent = "";
          liveWrap.classList.add("hide");
          Mraw(out, "");
        }
      });
      var text = E("input", { value: "© Your name", maxlength: "120" });
      var size = E("input", { type: "range", min: "2", max: "20", value: "6", class: "range" });
      var sizeLabel = E("output", { class: "range-value" }, "6%");
      var opacity = E("input", { type: "range", min: "10", max: "100", value: "60", class: "range" });
      var opacityLabel = E("output", { class: "range-value" }, "60%");
      var angle = E("input", { type: "range", min: "-90", max: "90", value: "0", class: "range" });
      var angleLabel = E("output", { class: "range-value" }, "0°");
      var color = E("input", { type: "color", value: "#ffffff" });
      var position = E("select", {},
        E("option", { value: "top-left" }, "Top left"),
        E("option", { value: "top-center" }, "Top centre"),
        E("option", { value: "top-right" }, "Top right"),
        E("option", { value: "middle-left" }, "Middle left"),
        E("option", { value: "center", selected: true }, "Centre"),
        E("option", { value: "middle-right" }, "Middle right"),
        E("option", { value: "bottom-left" }, "Bottom left"),
        E("option", { value: "bottom-center" }, "Bottom centre"),
        E("option", { value: "bottom-right" }, "Bottom right")
      );
      var format = E("select", {},
        E("option", { value: "image/jpeg" }, "JPG"),
        E("option", { value: "image/png" }, "PNG"),
        E("option", { value: "image/webp" }, "WebP")
      );
      var tiled = E("input", { type: "checkbox", class: "checkbox" });
      var shadow = E("input", { type: "checkbox", class: "checkbox" });
      shadow.checked = true;

      function renderWatermark(canvas, maxSide, fillWhite) {
        var scale = maxSide ? Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight)) : 1;
        var W = Math.max(1, Math.round(image.naturalWidth * scale));
        var H = Math.max(1, Math.round(image.naturalHeight * scale));
        canvas.width = W;
        canvas.height = H;
        var ctx = canvas.getContext("2d");
        if (fillWhite) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, W, H);
        }
        ctx.drawImage(image, 0, 0, W, H);
        var label = text.value.trim();
        if (!label) return { w: W, h: H };
        var baseDim = Math.min(W, H * 2);
        var fontSize = Math.max(10, Math.round(baseDim * parseInt(size.value, 10) / 100));
        var alpha = Math.min(100, Math.max(10, parseInt(opacity.value, 10))) / 100;
        ctx.font = "600 " + fontSize + "px system-ui, -apple-system, 'Segoe UI', sans-serif";
        ctx.fillStyle = color.value;
        ctx.globalAlpha = alpha;
        ctx.textBaseline = "middle";
        if ("direction" in ctx) ctx.direction = /[\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC]/.test(label) ? "rtl" : "ltr";
        if (shadow.checked) {
          ctx.shadowColor = "rgba(0,0,0,.55)";
          ctx.shadowBlur = Math.max(2, fontSize / 8);
          ctx.shadowOffsetY = Math.max(1, fontSize / 20);
        }
        if (tiled.checked) {
          ctx.save();
          ctx.translate(W / 2, H / 2);
          ctx.rotate(parseInt(angle.value, 10) * Math.PI / 180);
          ctx.textAlign = "center";
          var diag = Math.ceil(Math.hypot(W, H) / 2) + fontSize * 2;
          var stepX = Math.max(fontSize * 3, ctx.measureText(label).width + fontSize * 2.5);
          var stepY = Math.max(fontSize * 3, fontSize * 4.5);
          for (var yy = -diag; yy <= diag; yy += stepY) {
            for (var xx = -diag; xx <= diag; xx += stepX) ctx.fillText(label, xx, yy);
          }
          ctx.restore();
        } else {
          ctx.save();
          var horizontal = position.value.split("-")[1] || "center";
          var vertical = position.value.split("-")[0] || "center";
          var padX = Math.min(fontSize, W * 0.12);
          var padY = Math.min(fontSize, H * 0.25);
          var px = horizontal === "left" ? padX : horizontal === "right" ? W - padX : W / 2;
          var py = vertical === "top" ? padY : vertical === "bottom" ? H - padY : H / 2;
          ctx.translate(px, py);
          ctx.rotate(parseInt(angle.value, 10) * Math.PI / 180);
          ctx.textAlign = horizontal === "left" ? "left" : horizontal === "right" ? "right" : "center";
          ctx.fillText(label, 0, 0);
          ctx.restore();
        }
        return { w: W, h: H };
      }

      function drawPreview() {
        if (!image) return;
        renderWatermark(liveCanvas, 900, format.value === "image/jpeg");
      }

      function process() {
        if (busy) return;
        if (!image) { M(out, "Choose an image first.", "er"); return; }
        if (!text.value.trim()) { M(out, "Enter watermark text.", "er"); return; }
        busy = true;
        applyBtn.disabled = true;
        var type = format.value;
        var canvas = document.createElement("canvas");
        var dims = renderWatermark(canvas, 0, type === "image/jpeg");
        var ext = type === "image/jpeg" ? "jpg" : type === "image/webp" ? "webp" : "png";
        var baseName = (fileName ? fileName.replace(/\.[^.]+$/, "") : "image") + "-watermarked";
        canvas.toBlob(function (blob) {
          canvas.width = 1; canvas.height = 1;
          busy = false;
          applyBtn.disabled = false;
          if (!blob) { M(out, "Your browser could not create the image.", "er"); return; }
          QT.showImage(blob, out, preview, QT.downloadName(baseName, ext), nf(dims.w, 0) + " × " + nf(dims.h, 0) + " px");
        }, type, 0.92);
      }

      var debouncedPreview = QT.debounce(drawPreview, 80);
      [size, opacity, angle].forEach(function (node, index) {
        node.addEventListener("input", function () {
          [sizeLabel, opacityLabel, angleLabel][index].textContent = nf(parseInt(node.value, 10), 0) + (index === 2 ? "°" : "%");
          debouncedPreview();
        });
      });
      text.addEventListener("input", debouncedPreview);
      color.addEventListener("input", debouncedPreview);
      position.addEventListener("change", drawPreview);
      format.addEventListener("change", drawPreview);
      shadow.addEventListener("change", drawPreview);
      tiled.addEventListener("change", function () {
        position.disabled = tiled.checked;
        drawPreview();
      });

      applyBtn = E("button", { type: "button", class: "btn primary", onclick: process }, "Apply watermark & download");
      el.appendChild(F("Image file", loader.input));
      el.appendChild(F("Watermark text", text));
      el.appendChild(E("div", { class: "row" },
        F("Size", size, sizeLabel),
        F("Opacity", opacity, opacityLabel),
        F("Angle", angle, angleLabel)
      ));
      el.appendChild(row(F("Colour", color), F("Position", position), F("Output format", format)));
      el.appendChild(E("div", { class: "check-row" },
        E("label", { class: "check" }, tiled, E("span", {}, "Tile across the image")),
        E("label", { class: "check" }, shadow, E("span", {}, "Add a shadow for readability"))
      ));
      el.appendChild(E("div", { class: "tool-actions" }, applyBtn));
      el.appendChild(out);
      el.appendChild(liveWrap);
      el.appendChild(preview);
    }
  });

  /* ================================================================== *
   * PDF merge
   * ================================================================== */
  QT.add({
    id: "pdf-merge",
    name: "Merge PDF Files",
    cat: "pdf",
    icon: "📎",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "merge pdf, combine pdf, join pdf files, pdf merger",
    desc: "Combine several PDF files into one, in the order you choose.",
    intro: "Select two or more PDF files, arrange them with the arrow buttons, and merge them into a single document. The PDF engine is bundled with the site, so the files are processed on your device and are not uploaded.",
    related: ["pdf-extract-pages", "pdf-to-jpg", "compress-pdf-to-100kb", "images-to-pdf"],
    render: function (el) {
      var input = QT.pdfFile(true);
      var list = E("ol", { class: "file-list" });
      var out = OUT();
      var files = [];
      var busy = false;
      var mergeBtn;

      function draw(focusIdx) {
        list.textContent = "";
        files.forEach(function (file, index) {
          var removeBtn = E("button", { type: "button", class: "btn small ghost", onclick: function () {
            if (busy) return;
            files.splice(index, 1); draw(Math.min(index, files.length - 1));
          } }, "✕");
          removeBtn.setAttribute("aria-label", QT.t("Remove") + " " + file.name);
          list.appendChild(E("li", {},
            E("span", { class: "file-name" }, raw(file.name)),
            E("span", { class: "file-size" }, bytes(file.size)),
            E("button", { type: "button", class: "btn small ghost", "aria-label": "Move up", disabled: index === 0 || busy, onclick: function () {
              if (busy) return;
              var tmp = files[index - 1]; files[index - 1] = files[index]; files[index] = tmp; draw(index - 1);
            } }, "↑"),
            E("button", { type: "button", class: "btn small ghost", "aria-label": "Move down", disabled: index === files.length - 1 || busy, onclick: function () {
              if (busy) return;
              var tmp = files[index + 1]; files[index + 1] = files[index]; files[index] = tmp; draw(index + 1);
            } }, "↓"),
            removeBtn
          ));
        });
        if (!files.length) list.appendChild(E("li", { class: "hint" }, "No files selected yet."));
        if (typeof focusIdx === "number" && focusIdx >= 0 && list.children[focusIdx]) {
          var btnFocus = list.children[focusIdx].querySelector("button:not(:disabled)");
          if (btnFocus) btnFocus.focus();
        }
      }

      input.addEventListener("change", function () {
        var added = Array.prototype.slice.call(input.files || []);
        if (added.length) files = files.concat(added);
        draw();
      });

      async function merge() {
        if (busy) return;
        var batch = files.slice();
        if (batch.length < 2) { M(out, "Choose at least two PDF files.", "er"); return; }
        var total = batch.reduce(function (sum, file) { return sum + file.size; }, 0);
        if (total > 150 * 1024 * 1024) { M(out, "The combined size is over 150 MB. Merge fewer files at a time.", "er"); return; }
        busy = true;
        mergeBtn.disabled = true;
        try {
          M(out, "Loading the PDF engine…");
          var PDFLib = await QT.PDFL();
          var merged = await PDFLib.PDFDocument.create();
          for (var i = 0; i < batch.length; i++) {
            var file = batch[i];
            Mraw(out, QT.t("Merging…") + " " + nf(i + 1, 0) + "/" + nf(batch.length, 0));
            var doc;
            try {
              doc = await PDFLib.PDFDocument.load(await file.arrayBuffer());
            } catch (err) {
              throw new Error(QT.t("This PDF could not be read. It may be damaged or password-protected.") + " (" + file.name + ")");
            }
            var pages = await merged.copyPages(doc, doc.getPageIndices());
            pages.forEach(function (page) { merged.addPage(page); });
          }
          var result = await merged.save();
          dl(new Blob([result], { type: "application/pdf" }), "merged.pdf");
          Mraw(out, QT.t("Merged") + " " + nf(batch.length, 0) + " · " + QT.quantity(merged.getPageCount(), "page") + " (" + bytes(result.byteLength) + ").", "ok");
        } catch (err) {
          Mraw(out, err && err.message ? err.message : QT.t("The PDFs could not be merged."), "er");
        } finally {
          busy = false;
          mergeBtn.disabled = false;
        }
      }

      mergeBtn = E("button", { type: "button", class: "btn primary", onclick: merge }, "Merge & download");
      el.appendChild(F("PDF files", input, "Select two or more files — the order can be changed below."));
      el.appendChild(list);
      el.appendChild(E("div", { class: "tool-actions" },
        mergeBtn,
        E("button", { type: "button", class: "btn", onclick: function () {
          if (busy) return;
          files = []; input.value = ""; input.dispatchEvent(new Event("change")); draw(); Mraw(out, "");
        } }, "Clear")
      ));
      el.appendChild(out);
      draw();
    }
  });

  /* ================================================================== *
   * PDF extract / split
   * ================================================================== */
  QT.add({
    id: "pdf-extract-pages",
    name: "Split PDF & Extract Pages",
    cat: "pdf",
    icon: "🗂️",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "split pdf, extract pdf pages, pdf page range, separate pdf",
    desc: "Pull selected pages out of a PDF, or split it into equal parts, without uploading it.",
    intro: "Enter page numbers or ranges such as 1-3,7 to keep just those pages, or split the document every N pages and download the parts. Everything happens in your browser with the bundled PDF engine.",
    related: ["pdf-merge", "pdf-to-jpg", "pdf-rotate", "images-to-pdf"],
    render: function (el) {
      var input = QT.pdfFile(false);
      var mode = E("select", { "aria-label": "Mode" },
        E("option", { value: "extract" }, "Extract selected pages"),
        E("option", { value: "split" }, "Split every N pages")
      );
      var ranges = E("input", { placeholder: "e.g. 1-3,7", "aria-label": "Pages to keep" });
      var every = E("input", { type: "number", min: "1", max: "500", value: "1", "aria-label": "Pages per file" });
      var out = OUT();
      var downloads = E("div", { class: "tool-actions" });
      var rangeField = F("Pages to keep", ranges, "Use commas and dashes, for example 1-3,7,10-12.");
      var busy = false;
      var runBtn;

      mode.addEventListener("change", function () {
        var extract = mode.value === "extract";
        rangeField.style.display = extract ? "" : "none";
        every.parentNode.style.display = extract ? "none" : "";
        downloads.textContent = "";
      });
      input.addEventListener("change", function () { downloads.textContent = ""; Mraw(out, ""); });

      async function run() {
        if (busy) return;
        var file = input.files && input.files[0];
        downloads.textContent = "";
        if (!file) { M(out, "Choose a PDF file first.", "er"); return; }
        if (file.size > 150 * 1024 * 1024) { M(out, "Files over 150 MB are not supported in the browser.", "er"); return; }
        busy = true;
        runBtn.disabled = true;
        try {
          M(out, "Loading the PDF engine…");
          var PDFLib = await QT.PDFL();
          var doc;
          try {
            doc = await PDFLib.PDFDocument.load(await file.arrayBuffer());
          } catch (err) {
            throw new Error(QT.t("This PDF could not be read. It may be damaged or password-protected."));
          }
          var total = doc.getPageCount();
          if (mode.value === "extract") {
            var indices = QT.parseRanges(ranges.value, total);
            if (!indices) throw new Error(QT.t("Enter pages such as 1-3,7.") + " (" + QT.quantity(total, "page") + ")");
            var output = await PDFLib.PDFDocument.create();
            var pages = await output.copyPages(doc, indices);
            pages.forEach(function (page) { output.addPage(page); });
            var blob = new Blob([await output.save()], { type: "application/pdf" });
            dl(blob, "extracted-pages.pdf");
            Mraw(out, QT.t("Ready:") + " " + QT.quantity(indices.length, "page") + " (" + bytes(blob.size) + ").", "ok");
          } else {
            var sizeVal = num(every.value);
            if (sizeVal === null || !Number.isInteger(sizeVal) || sizeVal < 1) {
              throw new Error(QT.t("Enter a whole number of at least 1."));
            }
            var size = sizeVal;
            var parts = Math.ceil(total / size);
            if (parts > 50) throw new Error(QT.t("Too many output files (maximum 50). Increase the pages per file."));
            for (var start = 0; start < total; start += size) {
              var part = await PDFLib.PDFDocument.create();
              var pageIndices = [];
              for (var i = start; i < Math.min(total, start + size); i++) pageIndices.push(i);
              var copied = await part.copyPages(doc, pageIndices);
              copied.forEach(function (page) { part.addPage(page); });
              var partBlob = new Blob([await part.save()], { type: "application/pdf" });
              var name = "part-" + (Math.floor(start / size) + 1) + ".pdf";
              (function (blob, fileName) {
                downloads.appendChild(E("button", { type: "button", class: "btn", onclick: function () { dl(blob, fileName); } }, raw(fileName)));
              })(partBlob, name);
            }
            Mraw(out, QT.t("Created PDF parts.") + " " + nf(parts, 0) + " (" + QT.quantity(total, "page") + ")", "ok");
          }
        } catch (err) {
          Mraw(out, err && err.message ? err.message : QT.t("The PDF could not be processed."), "er");
        } finally {
          busy = false;
          runBtn.disabled = false;
        }
      }

      runBtn = E("button", { type: "button", class: "btn primary", onclick: run }, "Process PDF");
      el.appendChild(F("PDF file", input));
      el.appendChild(row(F("Mode", mode)));
      el.appendChild(rangeField);
      el.appendChild(row(F("Pages per file", every)));
      el.appendChild(E("div", { class: "tool-actions" }, runBtn));
      el.appendChild(out);
      el.appendChild(downloads);
      mode.dispatchEvent(new Event("change"));
    }
  });


  /* ================================================================== *
   * PDF to JPG
   * ================================================================== */
  QT.add({
    id: "pdf-to-jpg",
    name: "PDF to JPG Converter",
    cat: "pdf",
    icon: "🖼️",
    added: "2026-12-02",
    updated: "2026-12-02",
    kw: "pdf to jpg, pdf to jpg converter, convert pdf to jpg, pdf pages to jpg, pdf to image, save pdf as jpg, pdf jpg online, free pdf to jpg converter",
    desc: "Convert PDF pages to JPG images online. Download each page separately or save all pages in one ZIP. Free, private and processed in your browser with no file uploads.",
    intro: "Turn a PDF into separate JPG images without installing software. Choose the output resolution and image quality, convert every page, and download the images individually or together in one ZIP file. The PDF is processed locally in your browser and is never uploaded to Quicktoolls.",
    related: ["images-to-pdf", "pdf-extract-pages", "pdf-merge", "compress-pdf-to-100kb"],
    render: renderPdfToJpg
  });

  /* ================================================================== *
   * PDF target-size pages
   * ================================================================== */
  QT.add({
    id: "compress-pdf-to-100kb",
    name: "Compress PDF to 100KB",
    cat: "pdf",
    icon: "🗜️",
    added: "2026-12-02",
    updated: "2026-12-02",
    kw: "compress pdf to 100kb, pdf under 100kb, reduce pdf to 100 kb, pdf compressor 100kb, shrink pdf file size",
    desc: "Compress a PDF to 100 KB online for strict upload limits. Free, private and browser-based. No sign-up or file uploads; download a smaller PDF in seconds.",
    intro: "Choose a PDF and aim for a maximum size of 100 KB. This target is useful for forms and portals with small file limits. The tool renders and rebuilds pages as optimized images in your browser, without uploading the original file. Text in the result is not selectable or searchable, and some long documents may not fit below 100 KB at readable quality.",
    related: ["compress-pdf-to-200kb", "pdf-merge", "pdf-to-jpg"],
    render: function (el) { renderTargetPdfCompressor(el, 100); }
  });

  QT.add({
    id: "compress-pdf-to-200kb",
    name: "Compress PDF to 200KB",
    cat: "pdf",
    icon: "🗜️",
    added: "2026-12-02",
    updated: "2026-12-02",
    kw: "compress pdf to 200kb, pdf under 200kb, reduce pdf to 200 kb, pdf compressor 200kb, shrink pdf for upload",
    desc: "Compress a PDF to 200 KB online for application forms and uploads. Free, private and browser-based. No sign-up or file uploads; download your PDF quickly.",
    intro: "Choose a PDF and aim for a maximum size of 200 KB. This target gives documents more room than a 100 KB limit while helping meet common application upload rules. The tool rebuilds pages as optimized images locally in your browser. Text in the result is not selectable or searchable, and image-heavy or long PDFs may still remain above the target.",
    related: ["compress-pdf-to-100kb", "pdf-merge", "pdf-to-jpg"],
    render: function (el) { renderTargetPdfCompressor(el, 200); }
  });

  /* ================================================================== *
   * Images to PDF
   * ================================================================== */
  QT.add({
    id: "images-to-pdf",
    name: "Images to PDF",
    cat: "pdf",
    icon: "🖼️",
    added: "2026-12-01",
    updated: "2026-12-01",
    kw: "jpg to pdf, jpg to pdf converter, convert jpg to pdf, image to pdf, image to pdf converter, images to pdf, png to pdf, convert png to pdf, photo to pdf, combine images",
    desc: "Convert JPG, PNG and WebP images to PDF online. Combine photos into one document, with one image per page.",
    intro: "Use this JPG to PDF converter to turn JPG, PNG and WebP photos, scans or screenshots into one PDF. Add multiple images, choose a page size, orientation and margin, and create a document with one image per page. Images are scaled without stretching, and conversion happens locally with the bundled PDF engine.",
    related: ["pdf-merge", "pdf-extract-pages", "image-tool"],
    render: function (el) {
      var input = E("input", { type: "file", class: "file", accept: "image/png,image/jpeg,image/webp,image/gif,image/bmp", multiple: true, "aria-label": "Images" });
      var pageSize = E("select", { "aria-label": "Page size" },
        E("option", { value: "fit" }, "Fit the image exactly"),
        E("option", { value: "a4" }, "A4"),
        E("option", { value: "letter" }, "US Letter")
      );
      var orientation = E("select", { "aria-label": "Orientation" },
        E("option", { value: "auto" }, "Automatic"),
        E("option", { value: "portrait" }, "Portrait"),
        E("option", { value: "landscape" }, "Landscape")
      );
      var margin = E("input", { type: "number", min: "0", max: "100", value: "24", "aria-label": "Margin in points" });
      var quality = E("select", { "aria-label": "Image quality" },
        E("option", { value: "0.92" }, "High"),
        E("option", { value: "0.8" }, "Balanced"),
        E("option", { value: "0.65" }, "Small file")
      );
      var out = OUT();
      var list = E("p", { class: "hint" });
      var selectedFiles = [];
      var fileList = E("div", { class: "file-list", "aria-live": "polite" });
      var busy = false;
      var buildBtn;

      function renderFileList() {
        fileList.textContent = "";
        list.textContent = selectedFiles.length ? nf(selectedFiles.length, 0) + QT.t(" image(s) selected: ") : "";
        selectedFiles.forEach(function (file, index) {
          var label = E("span", { class: "file-name" }, raw((index + 1) + ". " + file.name));
          var up = E("button", { type: "button", class: "btn small", disabled: index === 0 || busy, "aria-label": QT.t("Move up"), title: QT.t("Move up"), onclick: function () {
            if (busy) return;
            var previous = selectedFiles[index - 1]; selectedFiles[index - 1] = selectedFiles[index]; selectedFiles[index] = previous; renderFileList();
          } }, "↑");
          var down = E("button", { type: "button", class: "btn small", disabled: index === selectedFiles.length - 1 || busy, "aria-label": QT.t("Move down"), title: QT.t("Move down"), onclick: function () {
            if (busy) return;
            var next = selectedFiles[index + 1]; selectedFiles[index + 1] = selectedFiles[index]; selectedFiles[index] = next; renderFileList();
          } }, "↓");
          var remove = E("button", { type: "button", class: "btn small", disabled: busy, "aria-label": QT.t("Remove"), title: QT.t("Remove"), onclick: function () {
            if (busy) return;
            selectedFiles.splice(index, 1); renderFileList();
          } }, "×");
          fileList.appendChild(E("div", { class: "file-row" }, label, E("span", { class: "tool-actions" }, up, down, remove)));
        });
      }
      input.addEventListener("change", function () {
        var added = Array.prototype.slice.call(input.files || []);
        if (added.length) selectedFiles = selectedFiles.concat(added);
        renderFileList();
      });

      function loadImage(file) {
        return new Promise(function (resolve, reject) {
          var url = URL.createObjectURL(file);
          var img = new Image();
          img.onload = function () { URL.revokeObjectURL(url); resolve(img); };
          img.onerror = function () { URL.revokeObjectURL(url); reject(new Error(QT.t("Could not read the image. Try a PNG, JPG or WebP file.") + " (" + file.name + ")")); };
          img.src = url;
        });
      }
      function toJpeg(file) {
        return loadImage(file).then(function (img) {
          var canvas = document.createElement("canvas");
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          var ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);
          return new Promise(function (resolve, reject) {
            canvas.toBlob(function (blob) {
              canvas.width = 1; canvas.height = 1;
              if (blob) resolve(blob);
              else reject(new Error(QT.t("JPEG export is not supported by this browser.")));
            }, "image/jpeg", parseFloat(quality.value));
          });
        });
      }

      async function build() {
        if (busy) return;
        var files = selectedFiles.slice();
        if (!files.length) { M(out, "Choose at least one image.", "er"); return; }
        if (files.length > 100) { M(out, "Please use 100 images or fewer per PDF.", "er"); return; }
        busy = true;
        buildBtn.disabled = true;
        try {
          M(out, "Loading the PDF engine…");
          var PDFLib = await QT.PDFL();
          var doc = await PDFLib.PDFDocument.create();
          var A4 = [595.28, 841.89];
          var LETTER = [612, 792];
          var marginPoints = Math.max(0, num(margin.value) || 0);
          var jpegQuality = parseFloat(quality.value) || 0.92;

          for (var i = 0; i < files.length; i++) {
            var file = files[i];
            if (file.size > 50 * 1024 * 1024) throw new Error(QT.t("File size exceeds") + " 50 MB (" + file.name + ").");
            Mraw(out, QT.t("Processing…") + " " + nf(i + 1, 0) + "/" + nf(files.length, 0));
            var bytesArray;
            var embedded;
            if (file.type === "image/png" && jpegQuality >= 0.9) {
              try {
                bytesArray = await file.arrayBuffer();
                embedded = await doc.embedPng(bytesArray);
              } catch (pngErr) {
                var pngConv = await toJpeg(file);
                embedded = await doc.embedJpg(await pngConv.arrayBuffer());
              }
            } else {
              // Re-encode via canvas so EXIF orientation and chosen quality are always applied cleanly.
              var converted = await toJpeg(file);
              bytesArray = await converted.arrayBuffer();
              embedded = await doc.embedJpg(bytesArray);
            }
            var pageWidth, pageHeight;
            if (pageSize.value === "fit") {
              pageWidth = embedded.width + marginPoints * 2;
              pageHeight = embedded.height + marginPoints * 2;
            } else {
              var base = pageSize.value === "a4" ? A4 : LETTER;
              var portrait = orientation.value === "portrait" || (orientation.value === "auto" && embedded.height >= embedded.width);
              pageWidth = portrait ? base[0] : base[1];
              pageHeight = portrait ? base[1] : base[0];
            }
            var page = doc.addPage([pageWidth, pageHeight]);
            var maxWidth = Math.max(1, pageWidth - marginPoints * 2);
            var maxHeight = Math.max(1, pageHeight - marginPoints * 2);
            var scale = Math.min(maxWidth / embedded.width, maxHeight / embedded.height, pageSize.value === "fit" ? 1 : Infinity);
            var drawWidth = embedded.width * scale;
            var drawHeight = embedded.height * scale;
            page.drawImage(embedded, {
              x: (pageWidth - drawWidth) / 2,
              y: (pageHeight - drawHeight) / 2,
              width: drawWidth,
              height: drawHeight
            });
          }
          var result = await doc.save();
          dl(new Blob([result], { type: "application/pdf" }), "images.pdf");
          Mraw(out, QT.t("Created a PDF with") + " " + QT.quantity(files.length, "page") + " (" + bytes(result.byteLength) + ").", "ok");
        } catch (err) {
          Mraw(out, err && err.message ? err.message : QT.t("The PDF could not be created."), "er");
        } finally {
          busy = false;
          buildBtn.disabled = false;
        }
      }

      buildBtn = E("button", { type: "button", class: "btn primary", onclick: build }, "Create PDF");
      el.appendChild(F("Images", input, "Up to 100 images, 50 MB each. They are not uploaded."));
      el.appendChild(list);
      el.appendChild(fileList);
      el.appendChild(E("div", { class: "row four" }, F("Page size", pageSize), F("Orientation", orientation), F("Margin (points)", margin), F("Image quality", quality)));
      el.appendChild(E("div", { class: "tool-actions" },
        buildBtn,
        E("button", { type: "button", class: "btn", onclick: function () {
          if (busy) return;
          selectedFiles = []; input.value = ""; input.dispatchEvent(new Event("change")); renderFileList(); Mraw(out, "");
        } }, "Clear")
      ));
      el.appendChild(out);
    }
  });
})();
