/*!
 * Quicktoolls — focused PDF, image and developer utilities.
 * All processing is performed locally in the browser.
 */
(function () {
  "use strict";
  var QT = window.QT, E = QT.E, F = QT.F, OUT = QT.OUT, M = QT.M, dl = QT.dl, bytes = QT.bytes, row = QT.row, copyButton = QT.copyButton, raw = QT.raw;
  var PDF = function () { return QT.PDFL(); };
  function fileInput(accept) { return E("input", { type: "file", class: "file", accept: accept }); }
  function button(label, fn) { return E("button", { type: "button", class: "btn primary", onclick: fn }, QT.t(label)); }
  function addTool(meta, render) { meta.render = render; QT.add(meta); }
  function pdfError(out, err, fallback) { M(out, err && err.message ? err.message : QT.t(fallback), "er"); }

  /* Minimal uncompressed (Store) ZIP builder for multi-part PDF downloads */
  function buildZip(entries) {
    var crcTable = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      crcTable[n] = c >>> 0;
    }
    function crc32(data) {
      var c = 0xFFFFFFFF;
      for (var i = 0; i < data.length; i++) c = crcTable[(c ^ data[i]) & 0xFF] ^ (c >>> 8);
      return (c ^ 0xFFFFFFFF) >>> 0;
    }
    var enc = new TextEncoder();
    var localParts = [], centralParts = [], offset = 0;
    entries.forEach(function (entry) {
      var nameBytes = enc.encode(entry.name), data = entry.bytes, crc = crc32(data);
      var local = new Uint8Array(30 + nameBytes.length), lv = new DataView(local.buffer);
      lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true); lv.setUint16(6, 0x0800, true);
      lv.setUint32(14, crc, true); lv.setUint32(18, data.length, true); lv.setUint32(22, data.length, true); lv.setUint16(26, nameBytes.length, true);
      local.set(nameBytes, 30); localParts.push(local, data);
      var central = new Uint8Array(46 + nameBytes.length), cv = new DataView(central.buffer);
      cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true); cv.setUint16(8, 0x0800, true);
      cv.setUint32(16, crc, true); cv.setUint32(20, data.length, true); cv.setUint32(24, data.length, true); cv.setUint16(28, nameBytes.length, true); cv.setUint32(42, offset, true);
      central.set(nameBytes, 46); centralParts.push(central);
      offset += local.length + data.length;
    });
    var centralSize = centralParts.reduce(function (s, p) { return s + p.length; }, 0);
    var eocd = new Uint8Array(22), ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, entries.length, true); ev.setUint16(10, entries.length, true);
    ev.setUint32(12, centralSize, true); ev.setUint32(16, offset, true);
    return new Blob(localParts.concat(centralParts, [eocd]), { type: "application/zip" });
  }

  /* Helper: decode image file once */
  function loadImageFile(file) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      var url = URL.createObjectURL(file);
      img.onload = function () {
        URL.revokeObjectURL(url);
        if (!img.naturalWidth || !img.naturalHeight) { reject(new Error(QT.t("The image could not be opened."))); return; }
        resolve(img);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error(QT.t("The image could not be opened.")));
      };
      img.src = url;
    });
  }

  function renderToBlob(img, width, height, type, quality, fillWhite) {
    return new Promise(function (resolve, reject) {
      var canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(width));
      canvas.height = Math.max(1, Math.round(height));
      var ctx = canvas.getContext("2d");
      if (!ctx) { reject(new Error(QT.t("Your browser could not create an image canvas."))); return; }
      if (fillWhite) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(function (blob) {
        if (blob) resolve({ blob: blob, width: canvas.width, height: canvas.height });
        else reject(new Error(QT.t("Image export failed.")));
      }, type, type === "image/png" ? undefined : quality);
    });
  }

  /* ------------------------------------------------------------------ *
   * 1. Add Page Numbers to PDF
   * ------------------------------------------------------------------ */
  function renderPdfPageNumbers(el) {
    var input = fileInput("application/pdf,.pdf");
    var start = E("input", { type: "number", class: "input", value: "1", min: "1", step: "1" });
    var position = E("select", {},
      E("option", { value: "bottom-center", selected: "selected" }, QT.t("Bottom center")),
      E("option", { value: "bottom-right" }, QT.t("Bottom right")),
      E("option", { value: "top-center" }, QT.t("Top center")),
      E("option", { value: "top-right" }, QT.t("Top right"))
    );
    var skipFirst = E("input", { type: "checkbox", class: "checkbox" });
    var out = OUT();
    var busy = false, runBtn;

    async function run() {
      if (busy) return;
      var f = input.files && input.files[0];
      if (!f) { M(out, QT.t("Choose a PDF file first."), "er"); return; }
      if (f.size > 150 * 1024 * 1024) { M(out, QT.t("Files over 150 MB are not supported in the browser."), "er"); return; }
      var startNum = parseInt(start.value, 10);
      if (!Number.isInteger(startNum) || startNum < 1) { M(out, QT.t("Enter a whole number of at least 1."), "er"); return; }
      busy = true; runBtn.disabled = true;
      try {
        M(out, QT.t("Adding page numbers…"));
        var L = await PDF();
        var d;
        try { d = await L.PDFDocument.load(await f.arrayBuffer()); }
        catch (_) { throw new Error(QT.t("This PDF could not be read. It may be damaged or password-protected.")); }
        var font = await d.embedFont(L.StandardFonts.Helvetica);
        var pages = d.getPages();
        var fontSize = 11;
        var margin = 24;
        var numbered = 0;
        pages.forEach(function (p, i) {
          if (skipFirst.checked && i === 0) return;
          var labelText = String(startNum + numbered);
          numbered += 1;
          var box = p.getCropBox ? p.getCropBox() : p.getMediaBox();
          var rot = ((p.getRotation().angle || 0) % 360 + 360) % 360;
          var visW = (rot === 90 || rot === 270) ? box.height : box.width;
          var visH = (rot === 90 || rot === 270) ? box.width : box.height;
          var tw = font.widthOfTextAtSize(labelText, fontSize);
          var isTop = position.value.indexOf("top") === 0;
          var isRight = position.value.indexOf("right") !== -1;
          var vx = isRight ? Math.max(margin, visW - tw - margin) : Math.max(margin, (visW - tw) / 2);
          var vy = isTop ? Math.max(margin, visH - margin - fontSize) : margin;
          var drawOpts = { size: fontSize, font: font, color: L.rgb(0.25, 0.25, 0.25) };
          if (rot === 90) { drawOpts.x = box.x + box.width - vy; drawOpts.y = box.y + vx; drawOpts.rotate = L.degrees(90); }
          else if (rot === 180) { drawOpts.x = box.x + box.width - vx; drawOpts.y = box.y + box.height - vy; drawOpts.rotate = L.degrees(180); }
          else if (rot === 270) { drawOpts.x = box.x + vy; drawOpts.y = box.y + box.height - vx; drawOpts.rotate = L.degrees(270); }
          else { drawOpts.x = box.x + vx; drawOpts.y = box.y + vy; }
          p.drawText(labelText, drawOpts);
        });
        var b = await d.save();
        dl(new Blob([b], { type: "application/pdf" }), f.name.replace(/\.pdf$/i, "") + "-numbered.pdf");
        M(out, QT.t("PDF saved.") + " " + QT.quantity(numbered, "page") + " · " + bytes(b.byteLength), "ok");
      } catch (e) { pdfError(out, e, "The PDF could not be saved."); }
      finally { busy = false; runBtn.disabled = false; }
    }
    runBtn = button("Add page numbers", run);
    el.appendChild(F(QT.t("PDF file"), input));
    el.appendChild(row(F(QT.t("Starting number"), start), F(QT.t("Position"), position)));
    el.appendChild(E("label", { class: "check" }, skipFirst, E("span", {}, QT.t("Skip first page (cover page)"))));
    el.appendChild(E("div", { class: "tool-actions" }, runBtn));
    el.appendChild(out);
  }

  /* ------------------------------------------------------------------ *
   * 2. Add Watermark to PDF (supports full Unicode via canvas PNG fallback)
   * ------------------------------------------------------------------ */
  function renderPdfWatermark(el) {
    var input = fileInput("application/pdf,.pdf");
    var label = E("input", { type: "text", class: "input", value: "CONFIDENTIAL", maxLength: "80" });
    var opacity = E("input", { type: "range", class: "range", min: "0.05", max: "0.8", step: "0.05", value: "0.18" });
    var opOut = E("output", { class: "range-value" }, "18%");
    opacity.addEventListener("input", function () { opOut.textContent = Math.round(Number(opacity.value) * 100) + "%"; });
    var out = OUT();
    var busy = false, runBtn;

    function isWinAnsi(text) {
      return /^[\x20-\x7E\xA0-\xFF]*$/.test(text);
    }

    function renderWatermarkPng(text) {
      var canvas = document.createElement("canvas");
      var ctx = canvas.getContext("2d");
      var font = "bold 96px system-ui, -apple-system, 'Segoe UI', Tahoma, Arial, sans-serif";
      ctx.font = font;
      var metrics = ctx.measureText(text);
      var pad = 40;
      canvas.width = Math.max(200, Math.ceil(metrics.width) + pad * 2);
      canvas.height = 160;
      ctx = canvas.getContext("2d");
      ctx.font = font;
      ctx.fillStyle = "#52525b";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, canvas.width / 2, canvas.height / 2);
      return new Promise(function (resolve, reject) {
        canvas.toBlob(function (blob) {
          if (blob) resolve(blob);
          else reject(new Error(QT.t("Image export failed.")));
        }, "image/png");
      });
    }

    async function run() {
      if (busy) return;
      var f = input.files && input.files[0], t = label.value.trim();
      if (!f || !t) { M(out, QT.t("Choose a PDF file and enter watermark text."), "er"); return; }
      if (f.size > 150 * 1024 * 1024) { M(out, QT.t("Files over 150 MB are not supported in the browser."), "er"); return; }
      busy = true; runBtn.disabled = true;
      try {
        M(out, QT.t("Applying watermark…"));
        var L = await PDF();
        var d;
        try { d = await L.PDFDocument.load(await f.arrayBuffer()); }
        catch (_) { throw new Error(QT.t("This PDF could not be read. It may be damaged or password-protected.")); }
        var op = Math.max(0.05, Math.min(0.8, Number(opacity.value) || 0.18));
        var useText = isWinAnsi(t);
        var font = useText ? await d.embedFont(L.StandardFonts.HelveticaBold) : null;
        var pngImg = useText ? null : await d.embedPng(await (await renderWatermarkPng(t)).arrayBuffer());
        var angleDeg = 35;
        var rad = angleDeg * Math.PI / 180;
        d.getPages().forEach(function (p) {
          var box = p.getCropBox ? p.getCropBox() : p.getMediaBox();
          var cx = box.x + box.width / 2;
          var cy = box.y + box.height / 2;
          var maxDiag = Math.min(box.width, box.height) * 0.78;
          if (useText) {
            var size = Math.max(16, Math.min(64, box.width / 9));
            var tw = font.widthOfTextAtSize(t, size);
            if (tw > maxDiag) { size = Math.max(12, size * (maxDiag / tw)); tw = font.widthOfTextAtSize(t, size); }
            var th = size * 0.7;
            var dx = (tw / 2) * Math.cos(rad) - (th / 2) * Math.sin(rad);
            var dy = (tw / 2) * Math.sin(rad) + (th / 2) * Math.cos(rad);
            p.drawText(t, { x: cx - dx, y: cy - dy, size: size, font: font, color: L.rgb(0.4, 0.4, 0.45), opacity: op, rotate: L.degrees(angleDeg) });
          } else {
            var w = Math.min(maxDiag, box.width * 0.75);
            var h = w * pngImg.height / pngImg.width;
            var dx2 = (w / 2) * Math.cos(rad) - (h / 2) * Math.sin(rad);
            var dy2 = (w / 2) * Math.sin(rad) + (h / 2) * Math.cos(rad);
            p.drawImage(pngImg, { x: cx - dx2, y: cy - dy2, width: w, height: h, opacity: op, rotate: L.degrees(angleDeg) });
          }
        });
        var b = await d.save();
        dl(new Blob([b], { type: "application/pdf" }), f.name.replace(/\.pdf$/i, "") + "-watermarked.pdf");
        M(out, QT.t("PDF saved.") + " · " + QT.quantity(d.getPageCount(), "page") + " · " + bytes(b.byteLength), "ok");
      } catch (e) { pdfError(out, e, "The PDF could not be saved."); }
      finally { busy = false; runBtn.disabled = false; }
    }
    runBtn = button("Add watermark", run);
    el.appendChild(F(QT.t("PDF file"), input));
    el.appendChild(F(QT.t("Watermark text"), label));
    el.appendChild(F(QT.t("Opacity"), opacity, opOut));
    el.appendChild(E("div", { class: "tool-actions" }, runBtn));
    el.appendChild(out);
  }

  /* ------------------------------------------------------------------ *
   * 3. PDF Metadata Remover (clears Info dict, custom keys & XMP streams)
   * ------------------------------------------------------------------ */
  function renderPdfMetadata(el) {
    var input = fileInput("application/pdf,.pdf");
    var summary = E("div", { class: "result-block", "aria-live": "polite" });
    var out = OUT();
    var busy = false, runBtn;

    async function run() {
      if (busy) return;
      var f = input.files && input.files[0];
      if (!f) { M(out, QT.t("Choose a PDF file first."), "er"); return; }
      if (f.size > 150 * 1024 * 1024) { M(out, QT.t("Files over 150 MB are not supported in the browser."), "er"); return; }
      busy = true; runBtn.disabled = true; summary.textContent = "";
      try {
        M(out, QT.t("Removing PDF metadata…"));
        var L = await PDF();
        var d;
        try { d = await L.PDFDocument.load(await f.arrayBuffer(), { updateMetadata: false }); }
        catch (_) { throw new Error(QT.t("This PDF could not be read. It may be damaged or password-protected.")); }

        var found = [];
        if (d.getTitle()) found.push("Title");
        if (d.getAuthor()) found.push("Author");
        if (d.getSubject()) found.push("Subject");
        if (d.getKeywords()) found.push("Keywords");
        if (d.getCreator()) found.push("Creator");
        if (d.getProducer()) found.push("Producer");

        // Clear all standard and custom Info dictionary entries
        if (d.context && d.context.trailerInfo && d.context.trailerInfo.Info) {
          var infoDict = d.context.lookup(d.context.trailerInfo.Info);
          if (infoDict && typeof infoDict.keys === "function") {
            infoDict.keys().forEach(function (k) { infoDict.delete(k); });
          }
          delete d.context.trailerInfo.Info;
        }
        // Delete XMP /Metadata stream from catalog and pages
        var removedXmp = false;
        if (d.catalog && L.PDFName) {
          var metaKey = L.PDFName.of("Metadata");
          if (d.catalog.has(metaKey)) { d.catalog.delete(metaKey); removedXmp = true; }
          d.getPages().forEach(function (p) {
            if (p.node && p.node.has && p.node.has(metaKey)) { p.node.delete(metaKey); removedXmp = true; }
          });
        }
        if (removedXmp) found.push("XMP Metadata");

        var b = await d.save({ updateFieldAppearances: false });
        dl(new Blob([b], { type: "application/pdf" }), f.name.replace(/\.pdf$/i, "") + "-metadata-clean.pdf");
        M(out, QT.t("PDF metadata cleaned and saved.") + " · " + bytes(b.byteLength), "ok");
        summary.appendChild(E("p", { class: "hint" }, found.length
          ? QT.t("Cleared fields:") + " " + found.join(", ")
          : QT.t("No document metadata fields were found; saved a clean copy.")));
      } catch (e) { pdfError(out, e, "The PDF could not be saved."); }
      finally { busy = false; runBtn.disabled = false; }
    }
    runBtn = button("Remove PDF metadata", run);
    el.appendChild(F(QT.t("PDF file"), input));
    el.appendChild(E("p", { class: "hint" }, QT.t("Remove common document information fields. This does not remove visible text, annotations or hidden content.")));
    el.appendChild(E("div", { class: "tool-actions" }, runBtn));
    el.appendChild(out);
    el.appendChild(summary);
  }

  /* ------------------------------------------------------------------ *
   * 4. Flatten PDF
   * ------------------------------------------------------------------ */
  function renderFlattenPdf(el) {
    var input = fileInput("application/pdf,.pdf");
    var out = OUT();
    var busy = false, runBtn;

    async function run() {
      if (busy) return;
      var f = input.files && input.files[0];
      if (!f) { M(out, QT.t("Choose a PDF file first."), "er"); return; }
      if (f.size > 150 * 1024 * 1024) { M(out, QT.t("Files over 150 MB are not supported in the browser."), "er"); return; }
      busy = true; runBtn.disabled = true;
      try {
        M(out, QT.t("Flattening PDF form fields…"));
        var L = await PDF();
        var d;
        try { d = await L.PDFDocument.load(await f.arrayBuffer()); }
        catch (_) { throw new Error(QT.t("This PDF could not be read. It may be damaged or password-protected.")); }
        var acroKey = L.PDFName && L.PDFName.of("AcroForm");
        var hasForm = acroKey ? d.catalog.has(acroKey) : true;
        if (!hasForm) {
          M(out, QT.t("This PDF has no interactive form fields to flatten."), "warn");
          return;
        }
        var form = d.getForm();
        var fields = form.getFields();
        if (!fields.length) {
          M(out, QT.t("This PDF has no interactive form fields to flatten."), "warn");
          return;
        }
        var flattenedCount = fields.length;
        try {
          form.flatten();
        } catch (flatErr) {
          // Fallback: flatten without updating missing font appearances
          form.flatten({ updateFieldAppearances: false });
        }
        var b = await d.save();
        dl(new Blob([b], { type: "application/pdf" }), f.name.replace(/\.pdf$/i, "") + "-flattened.pdf");
        M(out, QT.t("Flattened PDF saved.") + " (" + flattenedCount + " " + QT.t("fields") + " · " + bytes(b.byteLength) + ")", "ok");
      } catch (e) { pdfError(out, e, "The PDF could not be flattened."); }
      finally { busy = false; runBtn.disabled = false; }
    }
    runBtn = button("Flatten PDF", run);
    el.appendChild(F(QT.t("PDF file"), input));
    el.appendChild(E("p", { class: "hint" }, QT.t("Flatten interactive form fields into page content. Existing non-form annotations may remain interactive.")));
    el.appendChild(E("div", { class: "tool-actions" }, runBtn));
    el.appendChild(out);
  }

  /* ------------------------------------------------------------------ *
   * 5. Split PDF by File Size (cached bytes + individual/ZIP downloads)
   * ------------------------------------------------------------------ */
  function renderPdfSplitSize(el) {
    var input = fileInput("application/pdf,.pdf");
    var limit = E("input", { type: "number", class: "input", value: "5", min: "0.5", max: "100", step: "0.5" });
    var out = OUT();
    var partsList = E("div", { class: "file-list" });
    var busy = false, runBtn;

    async function run() {
      if (busy) return;
      var f = input.files && input.files[0], mb = Number(limit.value);
      partsList.textContent = "";
      if (!f || !isFinite(mb) || mb < 0.5 || mb > 100) {
        M(out, QT.t("Choose a PDF and enter a size from 1 to 100 MB."), "er");
        return;
      }
      if (f.size > 150 * 1024 * 1024) { M(out, QT.t("Files over 150 MB are not supported in the browser."), "er"); return; }
      busy = true; runBtn.disabled = true;
      try {
        M(out, QT.t("Splitting PDF by estimated file size…"));
        var L = await PDF();
        var src;
        try { src = await L.PDFDocument.load(await f.arrayBuffer()); }
        catch (_) { throw new Error(QT.t("This PDF could not be read. It may be damaged or password-protected.")); }
        var count = src.getPageCount();
        var targetBytes = mb * 1048576;
        var baseName = f.name.replace(/\.pdf$/i, "");
        var results = [];
        var group = [];
        var lastValidBytes = null;
        var oversizedPages = 0;

        async function serializeGroup(indices) {
          var doc = await L.PDFDocument.create();
          var copied = await doc.copyPages(src, indices);
          copied.forEach(function (p) { doc.addPage(p); });
          return await doc.save();
        }

        for (var i = 0; i < count; i++) {
          M(out, QT.t("Splitting PDF by estimated file size…") + " (" + (i + 1) + "/" + count + ")");
          group.push(i);
          var candidate = await serializeGroup(group);
          if (candidate.byteLength > targetBytes && group.length > 1) {
            group.pop();
            results.push({ pages: group.slice(), bytes: lastValidBytes });
            group = [i];
            lastValidBytes = await serializeGroup(group);
            if (lastValidBytes.byteLength > targetBytes) oversizedPages += 1;
          } else {
            lastValidBytes = candidate;
            if (group.length === 1 && candidate.byteLength > targetBytes) oversizedPages += 1;
          }
        }
        if (group.length && lastValidBytes) results.push({ pages: group.slice(), bytes: lastValidBytes });

        var zipEntries = [];
        results.forEach(function (part, idx) {
          var partName = baseName + "-part-" + (idx + 1) + ".pdf";
          var partBlob = new Blob([part.bytes], { type: "application/pdf" });
          zipEntries.push({ name: partName, bytes: part.bytes });
          var pageRange = part.pages.length === 1
            ? QT.t("Page") + " " + (part.pages[0] + 1)
            : QT.t("Pages") + " " + (part.pages[0] + 1) + "–" + (part.pages[part.pages.length - 1] + 1);
          partsList.appendChild(E("div", { class: "result-block" },
            E("div", { class: "file-row" },
              E("div", {}, E("strong", {}, raw(partName)), E("p", { class: "hint" }, pageRange + " · " + bytes(part.bytes.byteLength))),
              E("button", { type: "button", class: "btn", onclick: function () { dl(partBlob, partName); } }, QT.t("Download"))
            )
          ));
        });

        if (results.length === 1) {
          dl(new Blob([results[0].bytes], { type: "application/pdf" }), baseName + "-part-1.pdf");
        } else if (results.length > 1) {
          partsList.insertBefore(E("div", { class: "tool-actions" },
            E("button", { type: "button", class: "btn primary", onclick: function () { dl(buildZip(zipEntries), baseName + "-parts.zip"); } }, QT.t("Download all (ZIP)"))
          ), partsList.firstChild);
        }

        var msg = QT.t("Created PDF parts.") + " " + results.length;
        if (oversizedPages) msg += " · " + QT.t("Note: one or more individual pages exceeded the target size on their own.");
        M(out, msg, oversizedPages ? "warn" : "ok");
      } catch (e) { pdfError(out, e, "The PDF could not be split."); }
      finally { busy = false; runBtn.disabled = false; }
    }
    runBtn = button("Split PDF by size", run);
    el.appendChild(F(QT.t("PDF file"), input));
    el.appendChild(F(QT.t("Target size per part (MB)"), limit));
    el.appendChild(E("p", { class: "hint" }, QT.t("The tool estimates each part size; fonts and shared resources can make the final files differ from the target.")));
    el.appendChild(E("div", { class: "tool-actions" }, runBtn));
    el.appendChild(out);
    el.appendChild(partsList);
  }

  /* ------------------------------------------------------------------ *
   * 6. Image Resizer by Pixels
   * ------------------------------------------------------------------ */
  function renderImageResize(el) {
    var input = fileInput("image/*");
    var w = E("input", { type: "number", class: "input", value: "1200", min: "1", max: "12000" });
    var h = E("input", { type: "number", class: "input", value: "1200", min: "1", max: "12000" });
    var format = E("select", {},
      E("option", { value: "image/png" }, "PNG"),
      E("option", { value: "image/jpeg" }, "JPG"),
      E("option", { value: "image/webp" }, "WebP")
    );
    var quality = E("input", { type: "range", class: "range", min: "0.4", max: "1", step: "0.05", value: "0.9" });
    var qOut = E("output", { class: "range-value" }, "90%");
    quality.addEventListener("input", function () { qOut.textContent = Math.round(Number(quality.value) * 100) + "%"; });
    var out = OUT();
    var preview = E("div", { class: "preview-wrap" });
    var busy = false, runBtn;

    async function run() {
      if (busy) return;
      var f = input.files && input.files[0];
      if (!f) { M(out, QT.t("Choose an image first."), "er"); return; }
      var maxW = w.value.trim() ? Number(w.value) : Infinity;
      var maxH = h.value.trim() ? Number(h.value) : Infinity;
      if ((!isFinite(maxW) && !isFinite(maxH)) || (isFinite(maxW) && maxW <= 0) || (isFinite(maxH) && maxH <= 0)) {
        M(out, QT.t("Enter positive dimensions."), "er");
        return;
      }
      busy = true; runBtn.disabled = true;
      try {
        var img = await loadImageFile(f);
        var scale = Math.min(1, maxW / img.naturalWidth, maxH / img.naturalHeight);
        var mime = format.value;
        var ext = mime === "image/jpeg" ? ".jpg" : mime === "image/webp" ? ".webp" : ".png";
        var r = await renderToBlob(img, img.naturalWidth * scale, img.naturalHeight * scale, mime, Number(quality.value), mime === "image/jpeg");
        var outName = f.name.replace(/\.[^.]+$/, "") + "-" + r.width + "x" + r.height + ext;
        QT.showImage(r.blob, null, preview, null, r.width + " × " + r.height + " px");
        dl(r.blob, outName);
        M(out, QT.t("Image resized and saved.") + " " + r.width + " × " + r.height + " (" + bytes(r.blob.size) + ")", "ok");
      } catch (e) { pdfError(out, e, "The image could not be processed."); }
      finally { busy = false; runBtn.disabled = false; }
    }
    runBtn = button("Resize image", run);
    el.appendChild(F(QT.t("Image file"), input));
    el.appendChild(row(F(QT.t("Maximum width (pixels)"), w), F(QT.t("Maximum height (pixels)"), h)));
    el.appendChild(row(F(QT.t("Output format"), format), F(QT.t("Quality"), quality, qOut)));
    el.appendChild(E("p", { class: "hint" }, QT.t("Keeps the original aspect ratio and never enlarges the image.")));
    el.appendChild(E("div", { class: "tool-actions" }, runBtn));
    el.appendChild(out);
    el.appendChild(preview);
  }

  /* ------------------------------------------------------------------ *
   * 7. PNG to WebP Converter
   * ------------------------------------------------------------------ */
  function renderPngWebp(el) {
    var input = fileInput("image/png,.png");
    var quality = E("input", { type: "range", class: "range", min: "0.4", max: "1", step: "0.05", value: "0.85" });
    var qOut = E("output", { class: "range-value" }, "85%");
    quality.addEventListener("input", function () { qOut.textContent = Math.round(Number(quality.value) * 100) + "%"; });
    var out = OUT();
    var preview = E("div", { class: "preview-wrap" });
    var busy = false, runBtn;

    async function run() {
      if (busy) return;
      var f = input.files && input.files[0];
      if (!f) { M(out, QT.t("Choose a PNG image first."), "er"); return; }
      busy = true; runBtn.disabled = true;
      try {
        var img = await loadImageFile(f);
        var r = await renderToBlob(img, img.naturalWidth, img.naturalHeight, "image/webp", Number(quality.value), false);
        if (r.blob.type !== "image/webp") throw new Error(QT.t("WebP export is not supported by this browser."));
        var outName = f.name.replace(/\.[^.]+$/, "") + ".webp";
        var deltaPct = Math.round((1 - r.blob.size / Math.max(1, f.size)) * 100);
        QT.showImage(r.blob, null, preview, null, r.width + " × " + r.height + " px");
        dl(r.blob, outName);
        M(out, QT.t("WebP image saved.") + " " + bytes(f.size) + " → " + bytes(r.blob.size) + " (" + deltaPct + "% " + QT.t("size change") + ")", "ok");
      } catch (e) { pdfError(out, e, "The image could not be converted."); }
      finally { busy = false; runBtn.disabled = false; }
    }
    runBtn = button("Convert PNG to WebP", run);
    el.appendChild(F(QT.t("PNG image"), input));
    el.appendChild(F(QT.t("WebP quality"), quality, qOut));
    el.appendChild(E("div", { class: "tool-actions" }, runBtn));
    el.appendChild(out);
    el.appendChild(preview);
  }

  /* ------------------------------------------------------------------ *
   * 8. Compress Image to 100 KB (decode once, white bg, binary quality search)
   * ------------------------------------------------------------------ */
  function renderImage100kb(el) {
    var input = fileInput("image/*");
    var out = OUT();
    var preview = E("div", { class: "preview-wrap" });
    var busy = false, runBtn;

    async function run() {
      if (busy) return;
      var f = input.files && input.files[0];
      if (!f) { M(out, QT.t("Choose an image first."), "er"); return; }
      busy = true; runBtn.disabled = true;
      try {
        M(out, QT.t("Compressing image…"));
        var target = 100 * 1024;
        var img = await loadImageFile(f);
        var outName = f.name.replace(/\.[^.]+$/, "") + ".jpg";

        if (f.size <= target && /^image\/jpe?g$/i.test(f.type)) {
          QT.showImage(f, null, preview, null, img.naturalWidth + " × " + img.naturalHeight + " px");
          dl(f, outName);
          M(out, QT.t("Image compressed below 100 KB.") + " " + bytes(f.size), "ok");
          return;
        }

        var scales = [1, 0.85, 0.72, 0.6, 0.48, 0.36, 0.25];
        var best = null;
        var hit = null;

        for (var sIdx = 0; sIdx < scales.length; sIdx++) {
          var scale = scales[sIdx];
          var tw = Math.max(1, Math.round(img.naturalWidth * scale));
          var th = Math.max(1, Math.round(img.naturalHeight * scale));
          // Binary search quality in [0.15, 0.92]
          var low = 0.15, high = 0.92, localHit = null;
          var minTry = await renderToBlob(img, tw, th, "image/jpeg", low, true);
          if (!best || minTry.blob.size < best.blob.size) best = minTry;
          if (minTry.blob.size <= target) {
            localHit = minTry;
            for (var step = 0; step < 6; step++) {
              var mid = (low + high) / 2;
              var cand = await renderToBlob(img, tw, th, "image/jpeg", mid, true);
              if (cand.blob.size <= target) { localHit = cand; low = mid; }
              else { high = mid; }
            }
            hit = localHit;
            break;
          }
        }

        var chosen = hit || best;
        QT.showImage(chosen.blob, null, preview, null, chosen.width + " × " + chosen.height + " px");
        dl(chosen.blob, outName);
        if (chosen.blob.size <= target) {
          M(out, QT.t("Image compressed below 100 KB.") + " " + bytes(chosen.blob.size) + " (" + chosen.width + " × " + chosen.height + " px)", "ok");
        } else {
          M(out, QT.t("Could not reach 100 KB; downloaded the smallest result found.") + " " + bytes(chosen.blob.size), "warn");
        }
      } catch (e) { pdfError(out, e, "The image could not be processed."); }
      finally { busy = false; runBtn.disabled = false; }
    }
    runBtn = button("Compress image to 100 KB", run);
    el.appendChild(F(QT.t("Image file"), input));
    el.appendChild(E("p", { class: "hint" }, QT.t("Exports as JPEG. Transparent areas become a solid background. The tool tries several sizes and quality levels.")));
    el.appendChild(E("div", { class: "tool-actions" }, runBtn));
    el.appendChild(out);
    el.appendChild(preview);
  }

  /* ------------------------------------------------------------------ *
   * 9-12. SQL Formatter, XML Formatter, HTML Minifier, CSS Minifier
   * ------------------------------------------------------------------ */
  function formatSql(source) {
    var tokens = [];
    var i = 0, len = source.length;
    while (i < len) {
      var ch = source[i], next = source[i + 1] || "";
      if (/\s/.test(ch)) { while (i < len && /\s/.test(source[i])) i++; tokens.push({ t: "ws", v: " " }); continue; }
      if (ch === "-" && next === "-") {
        var s1 = i; while (i < len && source[i] !== "\n") i++;
        tokens.push({ t: "comment", v: source.slice(s1, i) }); continue;
      }
      if (ch === "/" && next === "*") {
        var s2 = i; i += 2; while (i < len && !(source[i] === "*" && source[i + 1] === "/")) i++;
        i = Math.min(len, i + 2); tokens.push({ t: "comment", v: source.slice(s2, i) }); continue;
      }
      if (ch === "'" || ch === '"' || ch === "`") {
        var q = ch, s3 = i++;
        while (i < len) {
          if (source[i] === q && source[i + 1] === q) { i += 2; continue; }
          if (source[i] === "\\" && q !== "`") { i += 2; continue; }
          if (source[i] === q) { i++; break; }
          i++;
        }
        tokens.push({ t: "str", v: source.slice(s3, i) }); continue;
      }
      if (ch === "[") {
        var s4 = i++; while (i < len && source[i] !== "]") i++;
        if (i < len) i++; tokens.push({ t: "str", v: source.slice(s4, i) }); continue;
      }
      if (/^(?:<>|!=|<=|>=|:=|=>|::|\|\|)/.test(source.slice(i, i + 2))) {
        tokens.push({ t: "op", v: source.slice(i, i + 2) }); i += 2; continue;
      }
      if (/[(),;=<>+\-*/]/.test(ch)) { tokens.push({ t: "punc", v: ch }); i++; continue; }
      var s5 = i;
      while (i < len && !/[\s(),;=<>+\-*/'"`[\]]/.test(source[i]) && !(source[i] === "-" && source[i + 1] === "-") && !(source[i] === "/" && source[i + 1] === "*")) i++;
      tokens.push({ t: "word", v: source.slice(s5, i) });
    }

    var MAJOR = /^(SELECT|FROM|WHERE|HAVING|LIMIT|OFFSET|VALUES|SET|UNION|EXCEPT|INTERSECT|RETURNING)$/i;
    var SUB = /^(AND|OR|ON)$/i;
    var TWO_WORD = /^(GROUP|ORDER|PARTITION|INSERT|DELETE|LEFT|RIGHT|INNER|OUTER|FULL|CROSS|CREATE|ALTER|DROP|UNION)$/i;
    var out = [], depth = 0, idx = 0;

    function indent() { return "  ".repeat(Math.max(0, depth)); }
    function pushNewline(extra) {
      while (out.length && out[out.length - 1] === " ") out.pop();
      if (out.length && out[out.length - 1] !== "\n") out.push("\n");
      out.push("  ".repeat(Math.max(0, depth + (extra || 0))));
    }

    while (idx < tokens.length) {
      var tok = tokens[idx];
      if (tok.t === "ws") {
        if (out.length && out[out.length - 1] !== " " && out[out.length - 1] !== "\n" && out[out.length - 1] !== "(") out.push(" ");
        idx++; continue;
      }
      if (tok.t === "comment") {
        out.push(tok.v);
        if (tok.v.indexOf("--") === 0) pushNewline(0);
        idx++; continue;
      }
      if (tok.t === "word") {
        // Check two-word clause (e.g. GROUP BY, LEFT JOIN, INSERT INTO, DELETE FROM)
        var nextNonWs = idx + 1;
        while (nextNonWs < tokens.length && tokens[nextNonWs].t === "ws") nextNonWs++;
        var pair = (nextNonWs < tokens.length && tokens[nextNonWs].t === "word")
          ? (tok.v + " " + tokens[nextNonWs].v).toUpperCase() : "";
        if (TWO_WORD.test(tok.v) && /^(GROUP BY|ORDER BY|PARTITION BY|INSERT INTO|DELETE FROM|LEFT JOIN|RIGHT JOIN|INNER JOIN|OUTER JOIN|FULL JOIN|CROSS JOIN|UNION ALL)$/.test(pair)) {
          if (out.length) pushNewline(0);
          out.push(pair);
          idx = nextNonWs + 1; continue;
        }
        if (MAJOR.test(tok.v) || /^JOIN$|^UPDATE$/i.test(tok.v)) {
          if (out.length) pushNewline(0);
          out.push(tok.v.toUpperCase());
          idx++; continue;
        }
        if (SUB.test(tok.v)) {
          pushNewline(1);
          out.push(tok.v.toUpperCase());
          idx++; continue;
        }
        out.push(tok.v); idx++; continue;
      }
      if (tok.t === "punc" && tok.v === "(") {
        out.push("("); depth++; idx++; continue;
      }
      if (tok.t === "punc" && tok.v === ")") {
        while (out.length && out[out.length - 1] === " ") out.pop();
        depth = Math.max(0, depth - 1); out.push(")"); idx++; continue;
      }
      if (tok.t === "punc" && tok.v === ",") {
        while (out.length && out[out.length - 1] === " ") out.pop();
        out.push(", "); idx++; continue;
      }
      if (tok.t === "punc" && tok.v === ";") {
        while (out.length && out[out.length - 1] === " ") out.pop();
        out.push(";\n"); idx++; continue;
      }
      if (tok.t === "op" || (tok.t === "punc" && /[=<>]/.test(tok.v))) {
        if (out.length && out[out.length - 1] !== " " && out[out.length - 1] !== "\n") out.push(" ");
        out.push(tok.v); out.push(" "); idx++; continue;
      }
      out.push(tok.v); idx++;
    }
    return out.join("").replace(/[ \t]+\n/g, "\n").trim();
  }

  function formatXml(source) {
    var parser = new DOMParser();
    var doc = parser.parseFromString(source, "application/xml");
    var errNode = doc.querySelector("parsererror");
    if (errNode) {
      var detail = (errNode.textContent || "").replace(/\s+/g, " ").trim().slice(0, 180);
      throw new Error(QT.t("Invalid XML. Check the tags and nesting.") + (detail ? " (" + detail + ")" : ""));
    }
    var escAttr = function (v) { return String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); };
    var escText = function (v) { return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };

    function serialize(node, depth) {
      var pad = "  ".repeat(depth);
      if (node.nodeType === 9) { // Document
        var parts = [];
        var declMatch = /^\s*(<\?xml[^?]*\?>)/i.exec(source);
        if (declMatch) parts.push(declMatch[1]);
        for (var i = 0; i < node.childNodes.length; i++) {
          var s = serialize(node.childNodes[i], 0);
          if (s) parts.push(s);
        }
        return parts.join("\n");
      }
      if (node.nodeType === 7) return pad + "<?" + node.target + (node.data ? " " + node.data : "") + "?>";
      if (node.nodeType === 8) return pad + "<!--" + node.data + "-->";
      if (node.nodeType === 4) return pad + "<![CDATA[" + node.data + "]]>";
      if (node.nodeType === 10) return pad + "<!DOCTYPE " + node.name + ">";
      if (node.nodeType === 3) {
        var t = node.nodeValue.trim();
        return t ? pad + escText(t) : "";
      }
      if (node.nodeType === 1) {
        var attrs = "";
        for (var a = 0; a < node.attributes.length; a++) {
          var attr = node.attributes[a];
          attrs += " " + attr.name + '="' + escAttr(attr.value) + '"';
        }
        var children = [];
        var hasElementChild = false;
        for (var c = 0; c < node.childNodes.length; c++) {
          var ch = node.childNodes[c];
          if (ch.nodeType === 3 && !ch.nodeValue.trim()) continue;
          if (ch.nodeType === 1 || ch.nodeType === 8 || ch.nodeType === 7) hasElementChild = true;
          children.push(ch);
        }
        if (!children.length) return pad + "<" + node.tagName + attrs + "/>";
        if (!hasElementChild && children.length === 1 && children[0].nodeType === 3) {
          return pad + "<" + node.tagName + attrs + ">" + escText(children[0].nodeValue.trim()) + "</" + node.tagName + ">";
        }
        var inner = children.map(function (ch) { return serialize(ch, depth + 1); }).filter(Boolean).join("\n");
        return pad + "<" + node.tagName + attrs + ">\n" + inner + "\n" + pad + "</" + node.tagName + ">";
      }
      return "";
    }
    return serialize(doc, 0);
  }

  function minifyHtml(source) {
    var out = [];
    var i = 0, len = source.length;
    var RAW_TAGS = /^<(script|style|pre|code|textarea)\b/i;
    while (i < len) {
      var rawMatch = RAW_TAGS.exec(source.slice(i));
      if (rawMatch) {
        var tagName = rawMatch[1].toLowerCase();
        var closeRe = new RegExp("</" + tagName + "\\s*>", "i");
        var rest = source.slice(i);
        var closeMatch = closeRe.exec(rest);
        var endPos = closeMatch ? i + closeMatch.index + closeMatch[0].length : len;
        out.push(source.slice(i, endPos));
        i = endPos; continue;
      }
      if (source.slice(i, i + 4) === "<!--") {
        var endComment = source.indexOf("-->", i + 4);
        var commentEnd = endComment === -1 ? len : endComment + 3;
        var comment = source.slice(i, commentEnd);
        if (/^<!--\[if\b|^<!--<!\[endif\]/i.test(comment)) out.push(comment);
        i = commentEnd; continue;
      }
      if (source[i] === "<") {
        var j = i + 1, inQ = "";
        while (j < len) {
          var c = source[j];
          if (inQ) { if (c === inQ) inQ = ""; }
          else if (c === '"' || c === "'") inQ = c;
          else if (c === ">") { j++; break; }
          j++;
        }
        var tag = source.slice(i, j).replace(/\s+(?=(?:[^"']*"[^"]*"|[^"']*'[^']*')*[^"']*$)/g, " ").replace(/\s+>/g, ">");
        out.push(tag);
        i = j; continue;
      }
      var nextTag = source.indexOf("<", i);
      var textEnd = nextTag === -1 ? len : nextTag;
      var chunk = source.slice(i, textEnd);
      if (/^\s+$/.test(chunk)) {
        // Preserve a single space between inline elements, drop pure indentation around block tags
        var prevTag = out.length ? out[out.length - 1] : "";
        var nextTagStr = nextTag === -1 ? "" : source.slice(nextTag, nextTag + 16);
        var isBlockBoundary = /^<\/?(?:html|head|body|div|section|article|main|header|footer|nav|aside|ul|ol|li|table|thead|tbody|tr|td|th|p|h[1-6]|form|fieldset|meta|link|title|br|hr|!DOCTYPE)\b/i;
        if (prevTag && nextTagStr && !isBlockBoundary.test(prevTag) && !isBlockBoundary.test(nextTagStr)) {
          out.push(" ");
        }
      } else {
        out.push(chunk.replace(/\s+/g, " "));
      }
      i = textEnd;
    }
    return out.join("").trim();
  }

  function minifyCss(source) {
    var out = [];
    var i = 0, len = source.length;
    var inRule = 0;
    while (i < len) {
      var ch = source[i], next = source[i + 1] || "";
      // Strip /* ... */ comments
      if (ch === "/" && next === "*") {
        var endC = source.indexOf("*/", i + 2);
        i = endC === -1 ? len : endC + 2; continue;
      }
      // Preserve quoted strings
      if (ch === '"' || ch === "'") {
        var q = ch, s = i++;
        while (i < len) {
          if (source[i] === "\\") { i += 2; continue; }
          if (source[i] === q) { i++; break; }
          i++;
        }
        out.push(source.slice(s, i)); continue;
      }
      // Preserve url(...)
      if (source.slice(i, i + 4).toLowerCase() === "url(") {
        var uStart = i; i += 4;
        var uQ = "";
        while (i < len) {
          if (uQ) { if (source[i] === "\\") { i += 2; continue; } if (source[i] === uQ) uQ = ""; }
          else if (source[i] === '"' || source[i] === "'") uQ = source[i];
          else if (source[i] === ")") { i++; break; }
          i++;
        }
        out.push(source.slice(uStart, i)); continue;
      }
      // Preserve calc(...) spacing around + and -
      if (source.slice(i, i + 5).toLowerCase() === "calc(") {
        var cStart = i, depth = 0;
        while (i < len) {
          if (source[i] === "(") depth++;
          else if (source[i] === ")") { depth--; if (depth === 0) { i++; break; } }
          i++;
        }
        out.push(source.slice(cStart, i).replace(/\s+/g, " ").replace(/\(\s+/g, "(").replace(/\s+\)/g, ")"));
        continue;
      }
      if (/\s/.test(ch)) {
        while (i < len && /\s/.test(source[i])) i++;
        var prev = out.length ? out[out.length - 1] : "";
        var upcoming = source[i] || "";
        // Never drop space before ':' in selectors (e.g. ".card :hover"!)
        if (upcoming === ":" && inRule === 0) { out.push(" "); continue; }
        // Preserve custom property space toggle "--x: ;"
        if (prev === ":" && upcoming === ";") { out.push(" "); continue; }
        if (/[{}:;,>+~]/.test(prev) || /[{};,>+~]/.test(upcoming)) continue;
        if (upcoming === ":" && inRule > 0) continue;
        out.push(" "); continue;
      }
      if (ch === "{") { inRule++; out.push("{"); i++; continue; }
      if (ch === "}") {
        inRule = Math.max(0, inRule - 1);
        if (out.length && out[out.length - 1] === ";") out.pop();
        out.push("}"); i++; continue;
      }
      out.push(ch); i++;
    }
    return out.join("").trim();
  }

  function renderTextTool(el, kind) {
    var input = E("textarea", { class: "area tall code ltr", dir: "ltr", rows: "12", spellcheck: "false", placeholder: QT.t("Paste your code here…") });
    var output = E("textarea", { class: "area tall code ltr", dir: "ltr", rows: "12", readonly: "", spellcheck: "false" });
    var out = OUT();
    var ext = kind === "sql" ? "sql" : kind === "xml" ? "xml" : kind === "html" ? "html" : "css";

    function run() {
      if (!input.value.trim()) {
        output.value = "";
        M(out, QT.t("Paste some data first."), "er");
        return;
      }
      try {
        var s = input.value, result = s;
        if (kind === "sql") result = formatSql(s);
        else if (kind === "xml") result = formatXml(s);
        else if (kind === "html") result = minifyHtml(s);
        else if (kind === "css") result = minifyCss(s);
        output.value = result;
        if (kind === "html" || kind === "css") {
          var before = new TextEncoder().encode(s).length;
          var after = new TextEncoder().encode(result).length;
          var saved = before ? Math.round((1 - after / before) * 100) : 0;
          M(out, QT.t("Done. Output is ready to copy.") + " · " + bytes(before) + " → " + bytes(after) + " (" + saved + "%)", "ok");
        } else {
          M(out, QT.t("Done. Output is ready to copy."), "ok");
        }
      } catch (e) {
        output.value = "";
        M(out, e.message || QT.t("Could not process the input."), "er");
      }
    }

    var actions = E("div", { class: "tool-actions" },
      button(kind === "sql" ? "Format SQL" : kind === "xml" ? "Format XML" : kind === "html" ? "Minify HTML" : "Minify CSS", run),
      copyButton(function () { return output.value; }, "Copy result"),
      E("button", { type: "button", class: "btn", onclick: function () {
        if (!output.value) { M(out, QT.t("Nothing to download yet."), "er"); return; }
        QT.downloadText(output.value, "output." + ext);
      } }, QT.t("Download")),
      E("button", { type: "button", class: "btn ghost", onclick: function () { input.value = ""; output.value = ""; M(out, ""); } }, QT.t("Clear"))
    );
    el.appendChild(F(QT.t("Input"), input));
    el.appendChild(actions);
    el.appendChild(F(QT.t("Result"), output));
    el.appendChild(out);
  }

  addTool({ id: "pdf-page-numbers", name: "Add Page Numbers to PDF", cat: "pdf", icon: "🔢", added: "2026-12-02", updated: "2026-12-02", kw: "add page numbers to pdf, number pdf pages, pdf page numbering online", desc: "Add page numbers to every PDF page in your browser. Choose a starting number and download the numbered document privately.", intro: "Add simple centered page numbers to a PDF and save a new copy without uploading the document.", related: ["pdf-organize-pages", "pdf-rotate", "pdf-merge"] }, renderPdfPageNumbers);
  addTool({ id: "pdf-watermark", name: "Add Watermark to PDF", cat: "pdf", icon: "💧", added: "2026-12-02", updated: "2026-12-02", kw: "pdf watermark, add text watermark to pdf, stamp pdf online", desc: "Add a diagonal text watermark to PDF pages. Set the watermark text and opacity, then save the processed PDF locally.", intro: "Stamp a short text watermark across every page of a PDF. Processing happens in your browser.", related: ["sign-pdf", "pdf-page-numbers", "pdf-organize-pages"] }, renderPdfWatermark);
  addTool({ id: "pdf-metadata-remover", name: "PDF Metadata Remover", cat: "pdf", icon: "🧹", added: "2026-12-02", updated: "2026-12-07", kw: "pdf metadata remover, remove metadata from PDF, clear PDF author, PDF title, PDF subject and PDF keywords", desc: "Remove supported PDF metadata fields in your browser. Download a cleaned copy; page text, annotations and attachments stay unchanged.", intro: "Remove a PDF's title, author, subject, keyword, creator, producer and XMP metadata streams in your browser without adding replacement metadata; page text, annotations and attachments stay unchanged.", related: ["pdf-watermark", "sign-pdf", "pdf-organize-pages"] }, renderPdfMetadata);
  addTool({ id: "pdf-flattener", name: "Flatten PDF", cat: "pdf", icon: "📄", added: "2026-12-02", updated: "2026-12-02", kw: "flatten pdf, flatten pdf form fields, make pdf form non editable", desc: "Flatten interactive PDF form fields into page content and download a new PDF processed on your device.", intro: "Make supported interactive form fields part of the page content using browser-based PDF processing.", related: ["sign-pdf", "pdf-organize-pages", "pdf-merge"] }, renderFlattenPdf);
  addTool({ id: "pdf-split-by-size", name: "Split PDF by File Size", cat: "pdf", icon: "✂️", added: "2026-12-02", updated: "2026-12-02", kw: "split pdf by size, split pdf into 5mb parts, pdf file size splitter", desc: "Split a PDF into smaller page-based files using a target size in MB. Files are created locally in your browser.", intro: "Divide a long PDF into page-based parts with an approximate maximum file size. Final sizes can vary because PDF resources are shared.", related: ["pdf-extract-pages", "pdf-merge", "compress-pdf-to-100kb"] }, renderPdfSplitSize);
  addTool({ id: "image-resizer", name: "Image Resizer by Pixels", cat: "image", icon: "📐", added: "2026-12-02", updated: "2026-12-02", kw: "image resizer, resize image to pixels, resize photo online, image dimensions", desc: "Resize an image to fit maximum pixel dimensions while preserving its aspect ratio. Export the resized image locally as PNG.", intro: "Set maximum width and height in pixels and resize an image without stretching it.", related: ["image-tool", "heic-to-jpg", "png-to-webp", "compress-image-to-50kb"] }, renderImageResize);
  addTool({ id: "png-to-webp", name: "PNG to WebP Converter", cat: "image", icon: "🖼️", added: "2026-12-02", updated: "2026-12-02", kw: "png to webp, convert png to webp online, webp converter", desc: "Convert PNG images to smaller WebP files with adjustable quality. Conversion runs locally in your browser.", intro: "Convert a PNG image to WebP and adjust quality before downloading.", related: ["image-tool", "image-resizer", "heic-to-jpg"] }, renderPngWebp);
  addTool({ id: "compress-image-to-100kb", name: "Compress Image to 100KB", cat: "image", icon: "🗜️", added: "2026-12-02", updated: "2026-12-02", kw: "compress image to 100kb, reduce photo to 100kb, image compressor 100kb", desc: "Compress an image toward a 100 KB target by trying smaller dimensions and JPEG quality settings in your browser.", intro: "Create a JPEG image close to or below 100 KB by automatically testing several dimensions and quality levels.", related: ["compress-image-to-50kb", "image-resizer", "image-tool"] }, renderImage100kb);
  addTool({ id: "sql-formatter", name: "SQL Formatter", cat: "dev", icon: "🗃️", added: "2026-12-02", updated: "2026-12-02", kw: "sql formatter, format sql online, sql beautifier", desc: "Format SQL queries with readable clause breaks in your browser. Your query stays on your device.", intro: "Add line breaks around common SQL clauses to make queries easier to inspect. This lightweight formatter does not fully parse every SQL dialect.", related: ["json-formatter", "xml-formatter", "regex-tester"] }, function (el) { renderTextTool(el, "sql"); });
  addTool({ id: "xml-formatter", name: "XML Formatter", cat: "dev", icon: "🧩", added: "2026-12-02", updated: "2026-12-02", kw: "xml formatter, format xml online, xml beautifier", desc: "Validate and format XML into readable markup in your browser. Your XML is processed locally.", intro: "Check XML syntax with the browser parser and format the document with line breaks between tags.", related: ["json-formatter", "sql-formatter", "html-minifier"] }, function (el) { renderTextTool(el, "xml"); });
  addTool({ id: "html-minifier", name: "HTML Minifier", cat: "dev", icon: "📦", added: "2026-12-02", updated: "2026-12-02", kw: "html minifier, minify html online, compress html code", desc: "Minify HTML by removing comments and unnecessary whitespace. Process source code privately in your browser.", intro: "Remove HTML comments and redundant whitespace between tags to create a more compact source string.", related: ["css-minifier", "xml-formatter", "json-formatter"] }, function (el) { renderTextTool(el, "html"); });
  addTool({ id: "css-minifier", name: "CSS Minifier", cat: "dev", icon: "🎨", added: "2026-12-02", updated: "2026-12-02", kw: "css minifier, minify css online, compress css code", desc: "Minify CSS by removing comments and unnecessary whitespace. Your stylesheet stays in your browser.", intro: "Remove CSS comments and redundant spaces around common punctuation for a compact stylesheet.", related: ["html-minifier", "sql-formatter", "json-formatter"] }, function (el) { renderTextTool(el, "css"); });

  addTool({ id: "whatsapp-chat-analyzer", name: "WhatsApp Chat Analyzer & Wrapped", cat: "life", icon: "💬", added: "2026-12-13", updated: "2026-12-13", kw: "whatsapp chat analyzer, whatsapp wrapped, chat statistics, whatsapp group analyzer, whatsapp export analyzer", desc: "Analyze WhatsApp chat exports locally. Discover message statistics, active members, peak hours, chat awards and shareable Wrapped cards. Your chat file stays on your device.", intro: "Turn a WhatsApp chat export into a fun Wrapped-style report. Analysis runs locally in your browser; open the dedicated analyzer to upload a TXT or ZIP export.", related: ["word-counter", "csv-viewer", "qr-code-generator"] }, function (el) {
    var panel = E("div", { class: "panel" });
    panel.appendChild(E("p", {}, "Analyze a WhatsApp TXT or ZIP export on your device. Explore group activity, top members, peak hours, funny awards and shareable story cards."));
    panel.appendChild(E("a", { class: "btn primary", href: "/whatsapp-chat-analyzer/" }, "Open WhatsApp Chat Analyzer"));
    el.appendChild(panel);
  });

})();
