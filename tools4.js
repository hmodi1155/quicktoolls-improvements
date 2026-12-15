/*!
 * Quicktoolls — PDF organization, signing, HEIC conversion and OCR.
 * All document and image processing stays in the browser.
 */
(function () {
  "use strict";

  var QT = window.QT;
  var E = QT.E, F = QT.F, OUT = QT.OUT, M = QT.M, dl = QT.dl, raw = QT.raw;
  var row = QT.row, bytes = QT.bytes, copyButton = QT.copyButton;

  /* Minimal uncompressed (Store) ZIP builder for client-side batch downloads */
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
    var localParts = [];
    var centralParts = [];
    var offset = 0;
    entries.forEach(function (entry) {
      var nameBytes = enc.encode(entry.name);
      var data = entry.bytes;
      var crc = crc32(data);
      var local = new Uint8Array(30 + nameBytes.length);
      var lv = new DataView(local.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true);
      local.set(nameBytes, 30);
      localParts.push(local, data);

      var central = new Uint8Array(46 + nameBytes.length);
      var cv = new DataView(central.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint32(42, offset, true);
      central.set(nameBytes, 46);
      centralParts.push(central);
      offset += local.length + data.length;
    });
    var centralSize = centralParts.reduce(function (s, p) { return s + p.length; }, 0);
    var eocd = new Uint8Array(22);
    var ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    return new Blob(localParts.concat(centralParts, [eocd]), { type: "application/zip" });
  }

  /* ------------------------------------------------------------------ *
   * Organize PDF pages: reorder, duplicate, delete and rotate.
   * ------------------------------------------------------------------ */
  function renderPdfOrganizer(el) {
    var input = E("input", { type: "file", class: "file", accept: "application/pdf,.pdf" });
    var out = OUT();
    var list = E("div", { class: "page-grid" });
    var actions = E("div", { class: "tool-actions" });
    var items = [];
    var originalItems = [];
    var sourceFile = null;
    var busy = false;
    var loadToken = 0;
    var saveBtn = null;

    function draw(focusIndex) {
      list.textContent = "";
      if (!items.length) {
        list.appendChild(E("p", { class: "hint" }, QT.t("No pages selected. Choose a PDF to preview its pages.")));
        return;
      }
      items.forEach(function (item, index) {
        var canvasImage = E("img", {
          src: item.preview,
          alt: QT.t("PDF page") + " " + item.number,
          loading: "lazy",
          style: "transform:rotate(" + item.rotation + "deg)"
        });
        var tile = E("div", { class: "page-tile" },
          E("strong", {}, QT.t("Page") + " " + item.number),
          E("div", { class: "page-thumb-box" }, canvasImage),
          E("p", { class: "hint" }, item.rotation ? QT.t("Rotation") + ": " + item.rotation + "°" : QT.t("Original orientation")),
          E("div", { class: "tool-actions", style: "justify-content:center;flex-wrap:wrap" },
            E("button", { type: "button", class: "btn small", disabled: index === 0, "aria-label": QT.t("Move earlier"), onclick: function () {
              var previous = items[index - 1]; items[index - 1] = items[index]; items[index] = previous; draw(index - 1);
            } }, "↑"),
            E("button", { type: "button", class: "btn small", disabled: index === items.length - 1, "aria-label": QT.t("Move later"), onclick: function () {
              var next = items[index + 1]; items[index + 1] = items[index]; items[index] = next; draw(index + 1);
            } }, "↓"),
            E("button", { type: "button", class: "btn small", onclick: function () {
              item.rotation = (item.rotation + 90) % 360; draw(index);
            } }, QT.t("Rotate")),
            E("button", { type: "button", class: "btn small", onclick: function () {
              items.splice(index + 1, 0, { number: item.number, sourceIndex: item.sourceIndex, rotation: item.rotation, preview: item.preview });
              draw(index + 1);
            } }, QT.t("Duplicate")),
            E("button", { type: "button", class: "btn small ghost", onclick: function () {
              items.splice(index, 1); draw(Math.min(index, items.length - 1));
            } }, QT.t("Delete"))
          )
        );
        list.appendChild(tile);
      });
      if (typeof focusIndex === "number" && focusIndex >= 0 && list.children[focusIndex]) {
        var btn = list.children[focusIndex].querySelector("button:not(:disabled)");
        if (btn) btn.focus();
      }
    }

    async function preview() {
      var token = ++loadToken;
      var file = input.files && input.files[0];
      sourceFile = file || null;
      items = [];
      originalItems = [];
      list.textContent = "";
      actions.textContent = "";
      saveBtn = null;
      if (!file) { M(out, ""); return; }
      if (file.size > 40 * 1024 * 1024) { M(out, QT.t("This browser tool supports PDF files up to 40 MB."), "er"); return; }

      var task = null;
      var pdf = null;
      try {
        M(out, QT.t("Loading PDF pages for preview…"));
        var pdfjs = await QT.PDFJS();
        if (token !== loadToken) return;
        task = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false });
        pdf = await task.promise;
        if (token !== loadToken) return;
        if (pdf.numPages > 50) throw new Error(QT.t("This browser tool supports PDFs with up to 50 pages."));
        var loaded = [];
        for (var i = 1; i <= pdf.numPages; i++) {
          if (token !== loadToken) return;
          M(out, QT.t("Preparing page") + " " + i + " " + QT.t("of") + " " + pdf.numPages + "…");
          var page = await pdf.getPage(i);
          var base = page.getViewport({ scale: 1 });
          var scale = Math.min(0.32, 190 / Math.max(base.width, base.height));
          var viewport = page.getViewport({ scale: scale });
          var canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.ceil(viewport.width));
          canvas.height = Math.max(1, Math.ceil(viewport.height));
          var context = canvas.getContext("2d", { alpha: false });
          if (!context) throw new Error(QT.t("Your browser could not create an image canvas."));
          context.fillStyle = "#ffffff";
          context.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvas: canvas, viewport: viewport, background: "#ffffff" }).promise;
          loaded.push({ number: i, sourceIndex: i - 1, rotation: 0, preview: canvas.toDataURL("image/jpeg", 0.72) });
          canvas.width = 1; canvas.height = 1;
          page.cleanup();
        }
        if (token !== loadToken) return;
        items = loaded;
        originalItems = loaded.map(function (it) { return { number: it.number, sourceIndex: it.sourceIndex, rotation: 0, preview: it.preview }; });
        M(out, QT.t("Preview ready.") + " " + QT.quantity(items.length, "page"), "ok");
        draw();
        saveBtn = E("button", { type: "button", class: "btn primary", onclick: save }, QT.t("Save organized PDF"));
        actions.appendChild(saveBtn);
        actions.appendChild(E("button", { type: "button", class: "btn", onclick: function () {
          items = originalItems.map(function (it) { return { number: it.number, sourceIndex: it.sourceIndex, rotation: 0, preview: it.preview }; });
          draw();
        } }, QT.t("Restore all pages")));
      } catch (err) {
        if (token !== loadToken) return;
        var msg = (err && err.name === "PasswordException")
          ? QT.t("This PDF could not be read. It may be damaged or password-protected.")
          : (err && err.message ? err.message : QT.t("The PDF pages could not be previewed."));
        M(out, msg, "er");
      } finally {
        if (pdf && pdf.destroy) { try { await pdf.destroy(); } catch (_) {} }
        else if (task && task.destroy) { try { await task.destroy(); } catch (_) {} }
      }
    }

    async function save() {
      if (busy) return;
      if (!sourceFile) { M(out, QT.t("Choose a PDF file first."), "er"); return; }
      if (!items.length) { M(out, QT.t("Keep at least one page in the document."), "er"); return; }
      busy = true;
      if (saveBtn) saveBtn.disabled = true;
      try {
        M(out, QT.t("Saving the organized PDF…"));
        var PDFLib = await QT.PDFL();
        var source = await PDFLib.PDFDocument.load(await sourceFile.arrayBuffer());
        var result = await PDFLib.PDFDocument.create();
        var copied = await result.copyPages(source, items.map(function (item) { return item.sourceIndex; }));
        copied.forEach(function (page, index) {
          var extra = items[index].rotation || 0;
          if (extra) {
            var originalAngle = page.getRotation().angle || 0;
            page.setRotation(PDFLib.degrees(((originalAngle + extra) % 360 + 360) % 360));
          }
          result.addPage(page);
        });
        var saved = await result.save();
        dl(new Blob([saved], { type: "application/pdf" }), sourceFile.name.replace(/\.pdf$/i, "") + "-organized.pdf");
        M(out, QT.t("Organized PDF saved.") + " " + QT.quantity(items.length, "page") + " · " + bytes(saved.byteLength), "ok");
      } catch (err) {
        M(out, err && err.message ? err.message : QT.t("The PDF could not be saved."), "er");
      } finally {
        busy = false;
        if (saveBtn) saveBtn.disabled = false;
      }
    }

    input.addEventListener("change", preview);
    el.appendChild(F(QT.t("PDF file"), input, QT.t("One PDF · up to 40 MB and 50 pages · processed on this device.")));
    el.appendChild(E("p", { class: "hint" }, QT.t("Move pages with the arrows, rotate them, duplicate a page or delete pages you do not need. The original file is not changed.")));
    el.appendChild(list);
    el.appendChild(actions);
    el.appendChild(out);
  }

  QT.add({
    id: "pdf-organize-pages",
    name: "Organize PDF Pages",
    cat: "pdf",
    icon: "🗂️",
    added: "2026-12-02",
    updated: "2026-12-02",
    kw: "organize pdf pages, rearrange pdf pages, reorder pdf pages, delete pdf pages, rotate pdf pages, duplicate pdf page, pdf page organizer",
    desc: "Reorder, rotate, duplicate, or delete PDF pages online. Download a new PDF with no installation. Free, private, and processed in your browser.",
    intro: "Arrange a PDF exactly how you need it. Preview page thumbnails, move pages up or down, rotate a page, duplicate it or remove pages you do not need. Save a new PDF without uploading the original document.",
    related: ["pdf-rotate", "pdf-extract-pages", "pdf-merge"],
    render: renderPdfOrganizer
  });

  /* ------------------------------------------------------------------ *
   * Sign PDF using a drawn or typed signature.
   * ------------------------------------------------------------------ */
  function renderSignPdf(el) {
    var input = E("input", { type: "file", class: "file", accept: "application/pdf,.pdf" });
    var pageNumber = E("input", { type: "number", class: "input", min: "1", value: "1" });
    var size = E("select", {},
      E("option", { value: "130" }, QT.t("Small")),
      E("option", { value: "180", selected: "selected" }, QT.t("Medium")),
      E("option", { value: "240" }, QT.t("Large"))
    );
    var position = E("select", {},
      E("option", { value: "right", selected: "selected" }, QT.t("Bottom right")),
      E("option", { value: "left" }, QT.t("Bottom left")),
      E("option", { value: "center" }, QT.t("Bottom center"))
    );
    var ink = E("select", {},
      E("option", { value: "#111827" }, QT.t("Black ink")),
      E("option", { value: "#1d4ed8" }, QT.t("Blue ink"))
    );
    var typed = E("input", { type: "text", class: "input", maxLength: "60", placeholder: QT.t("Or type your name to generate a signature") });
    var canvas = E("canvas", { width: "1200", height: "360", class: "signature-pad", "aria-label": QT.t("Signature pad") });
    var context = canvas.getContext("2d");
    var out = OUT();
    var strokes = [];
    var currentStroke = null;
    var drawing = false;
    var busy = false;
    var signBtn;

    function redraw() {
      if (!context) return;
      context.clearRect(0, 0, canvas.width, canvas.height);
      strokes.forEach(function (stroke) {
        if (!stroke.points.length) return;
        context.beginPath();
        context.lineCap = "round";
        context.lineJoin = "round";
        context.strokeStyle = stroke.color;
        context.lineWidth = 11;
        context.moveTo(stroke.points[0].x, stroke.points[0].y);
        if (stroke.points.length === 1) {
          context.lineTo(stroke.points[0].x + 0.1, stroke.points[0].y + 0.1);
        } else {
          for (var i = 1; i < stroke.points.length; i++) context.lineTo(stroke.points[i].x, stroke.points[i].y);
        }
        context.stroke();
      });
    }

    function point(event) {
      var rect = canvas.getBoundingClientRect();
      return {
        x: (event.clientX - rect.left) * canvas.width / rect.width,
        y: (event.clientY - rect.top) * canvas.height / rect.height
      };
    }
    function start(event) {
      if (!context) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      drawing = true;
      typed.value = "";
      var pt = point(event);
      currentStroke = { color: ink.value, points: [pt] };
      strokes.push(currentStroke);
      if (canvas.setPointerCapture) { try { canvas.setPointerCapture(event.pointerId); } catch (_) {} }
      redraw();
    }
    function move(event) {
      if (!drawing || !currentStroke) return;
      currentStroke.points.push(point(event));
      redraw();
    }
    function finish() { drawing = false; currentStroke = null; }
    canvas.addEventListener("pointerdown", start);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", finish);
    canvas.addEventListener("pointercancel", finish);
    canvas.addEventListener("pointerleave", finish);

    typed.addEventListener("input", function () {
      if (!context) return;
      strokes = [];
      context.clearRect(0, 0, canvas.width, canvas.height);
      var text = typed.value.trim();
      if (!text) return;
      context.fillStyle = ink.value;
      context.font = "italic 120px Georgia, 'Times New Roman', serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(text, canvas.width / 2, canvas.height / 2, canvas.width - 80);
    });
    ink.addEventListener("change", function () {
      if (typed.value.trim()) typed.dispatchEvent(new Event("input"));
    });

    input.addEventListener("change", async function () {
      var file = input.files && input.files[0];
      if (!file) return;
      if (file.size > 50 * 1024 * 1024) { M(out, QT.t("This browser tool supports PDF files up to 50 MB."), "er"); return; }
      try {
        var PDFLib = await QT.PDFL();
        var doc = await PDFLib.PDFDocument.load(await file.arrayBuffer());
        var count = doc.getPageCount();
        pageNumber.max = String(count);
        if (parseInt(pageNumber.value, 10) > count) pageNumber.value = String(count);
        M(out, QT.t("Loaded") + " · " + QT.quantity(count, "page"), "ok");
      } catch (err) {
        M(out, QT.t("This PDF could not be read. It may be damaged or password-protected."), "er");
      }
    });

    function clear() {
      strokes = [];
      typed.value = "";
      if (context) context.clearRect(0, 0, canvas.width, canvas.height);
      M(out, "");
    }
    function undo() {
      if (!strokes.length) return;
      strokes.pop();
      redraw();
    }

    function exportTrimmedSignature() {
      var data = context.getImageData(0, 0, canvas.width, canvas.height).data;
      var minX = canvas.width, minY = canvas.height, maxX = -1, maxY = -1;
      for (var y = 0; y < canvas.height; y++) {
        for (var x = 0; x < canvas.width; x++) {
          if (data[(y * canvas.width + x) * 4 + 3] > 10) {
            if (x < minX) minX = x;
            if (y < minY) minY = y;
            if (x > maxX) maxX = x;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX < minX || maxY < minY) return Promise.resolve(null);
      var pad = 16;
      var sx = Math.max(0, minX - pad), sy = Math.max(0, minY - pad);
      var sw = Math.min(canvas.width - sx, maxX - minX + 1 + pad * 2);
      var sh = Math.min(canvas.height - sy, maxY - minY + 1 + pad * 2);
      var trimmed = document.createElement("canvas");
      trimmed.width = sw;
      trimmed.height = sh;
      trimmed.getContext("2d").drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh);
      return new Promise(function (resolve) { trimmed.toBlob(resolve, "image/png"); });
    }

    async function sign() {
      if (busy) return;
      var file = input.files && input.files[0];
      if (!file) { M(out, QT.t("Choose a PDF file first."), "er"); return; }
      if (file.size > 50 * 1024 * 1024) { M(out, QT.t("This browser tool supports PDF files up to 50 MB."), "er"); return; }
      var hasSignature = strokes.length > 0 || typed.value.trim().length > 0;
      if (!hasSignature) { M(out, QT.t("Draw your signature in the box first."), "er"); return; }
      busy = true;
      signBtn.disabled = true;
      try {
        M(out, QT.t("Adding the signature…"));
        var PDFLib = await QT.PDFL();
        var doc = await PDFLib.PDFDocument.load(await file.arrayBuffer());
        var total = doc.getPageCount();
        var selectedPage = parseInt(pageNumber.value, 10);
        if (!Number.isInteger(selectedPage) || selectedPage < 1 || selectedPage > total) {
          throw new Error(QT.t("Enter a page number between 1 and") + " " + total + ".");
        }
        var imageBlob = await exportTrimmedSignature();
        if (!imageBlob) throw new Error(QT.t("The signature image could not be created."));
        var signature = await doc.embedPng(await imageBlob.arrayBuffer());
        var page = doc.getPage(selectedPage - 1);
        var box = page.getCropBox ? page.getCropBox() : page.getMediaBox();
        var rot = ((page.getRotation().angle || 0) % 360 + 360) % 360;
        var visW = (rot === 90 || rot === 270) ? box.height : box.width;
        var width = Math.min(parseFloat(size.value) || 180, visW * 0.55);
        var height = width * signature.height / signature.width;
        var margin = 36;
        var vx = position.value === "left" ? margin :
          position.value === "center" ? Math.max(margin, (visW - width) / 2) :
          Math.max(margin, visW - width - margin);
        var vy = Math.max(margin, 42);
        var drawOpts;
        if (rot === 90) {
          drawOpts = { x: box.x + box.width - vy, y: box.y + vx, width: width, height: height, rotate: PDFLib.degrees(90) };
        } else if (rot === 180) {
          drawOpts = { x: box.x + box.width - vx, y: box.y + box.height - vy, width: width, height: height, rotate: PDFLib.degrees(180) };
        } else if (rot === 270) {
          drawOpts = { x: box.x + vy, y: box.y + box.height - vx, width: width, height: height, rotate: PDFLib.degrees(270) };
        } else {
          drawOpts = { x: box.x + vx, y: box.y + vy, width: width, height: height };
        }
        page.drawImage(signature, drawOpts);
        var saved = await doc.save();
        dl(new Blob([saved], { type: "application/pdf" }), file.name.replace(/\.pdf$/i, "") + "-signed.pdf");
        M(out, QT.t("Signed PDF downloaded.") + " · " + QT.t("Page") + " " + selectedPage + " · " + bytes(saved.byteLength), "ok");
      } catch (err) {
        M(out, err && err.message ? err.message : QT.t("The PDF could not be signed."), "er");
      } finally {
        busy = false;
        signBtn.disabled = false;
      }
    }

    signBtn = E("button", { type: "button", class: "btn primary", onclick: sign }, QT.t("Sign PDF & download"));
    el.appendChild(F(QT.t("PDF file"), input, QT.t("The signature is added to one page. Your original PDF remains unchanged.")));
    el.appendChild(row(F(QT.t("Page number"), pageNumber), F(QT.t("Signature size"), size), F(QT.t("Position"), position), F(QT.t("Ink colour"), ink)));
    el.appendChild(F(QT.t("Typed signature (optional)"), typed));
    el.appendChild(E("p", { class: "hint" }, QT.t("Draw your signature with a mouse, finger or stylus. The signature is embedded in the downloaded PDF as an image.")));
    el.appendChild(E("div", { class: "preview-wrap", style: "padding:12px" }, canvas));
    el.appendChild(E("div", { class: "tool-actions" },
      E("button", { type: "button", class: "btn", onclick: undo }, QT.t("Undo")),
      E("button", { type: "button", class: "btn", onclick: clear }, QT.t("Clear signature")),
      signBtn
    ));
    el.appendChild(out);
  }

  QT.add({
    id: "sign-pdf",
    name: "Sign PDF Online",
    cat: "pdf",
    icon: "✍️",
    added: "2026-12-02",
    updated: "2026-12-02",
    kw: "sign pdf, sign pdf online, draw signature on pdf, add signature to pdf, electronic signature pdf, free pdf signature",
    desc: "Draw a signature and add it to a PDF online. Place it on a selected page and download the signed copy privately in your browser.",
    intro: "Add a handwritten-style signature to a PDF without printing or scanning. Draw with a mouse, finger or stylus, choose the page and signature size, then save a signed copy. The document is processed locally in your browser.",
    related: ["pdf-organize-pages", "pdf-merge", "pdf-extract-pages"],
    render: renderSignPdf
  });

  /* ------------------------------------------------------------------ *
   * HEIC / HEIF to JPG conversion.
   * ------------------------------------------------------------------ */
  function renderHeicToJpg(el) {
    var input = E("input", { type: "file", class: "file", accept: ".heic,.heif,.hif,image/heic,image/heif", multiple: true });
    var quality = E("select", {},
      E("option", { value: "0.78" }, QT.t("Smaller file")),
      E("option", { value: "0.88", selected: "selected" }, QT.t("Balanced")),
      E("option", { value: "0.94" }, QT.t("High quality"))
    );
    var out = OUT();
    var results = E("div", { class: "file-list" });
    var runButton;
    var busy = false;

    input.addEventListener("change", function () {
      results.textContent = "";
      M(out, "");
    });

    async function convert() {
      if (busy) return;
      var files = Array.prototype.slice.call(input.files || []);
      results.textContent = "";
      if (!files.length) { M(out, QT.t("Choose at least one HEIC image."), "er"); return; }
      if (files.length > 20) { M(out, QT.t("Choose 20 images or fewer at a time."), "er"); return; }
      if (files.some(function (file) { return file.size > 30 * 1024 * 1024; })) {
        M(out, QT.t("Each HEIC image must be 30 MB or smaller."), "er"); return;
      }
      busy = true;
      runButton.disabled = true;
      try {
        M(out, QT.t("Loading the local HEIC converter…"));
        var heicTo = await QT.HEIC();
        var converted = [];
        var failedCount = 0;
        for (var i = 0; i < files.length; i++) {
          var file = files[i];
          M(out, QT.t("Converting image") + " " + (i + 1) + " " + QT.t("of") + " " + files.length + "…");
          try {
            var blob = await heicTo({ blob: file, type: "image/jpeg", quality: parseFloat(quality.value) || 0.88 });
            if (!(blob instanceof Blob) || !blob.size) throw new Error(QT.t("The HEIC image could not be converted."));
            var name = file.name.replace(/\.(heic|heif|hif)$/i, "") + ".jpg";
            converted.push({ name: name, blob: blob });
            (function (imageBlob, fileName) {
              results.appendChild(E("div", { class: "result-block" },
                E("div", { class: "file-row" },
                  E("div", {}, E("strong", {}, raw(fileName)), E("p", { class: "hint" }, bytes(imageBlob.size))),
                  E("button", { type: "button", class: "btn", onclick: function () { dl(imageBlob, fileName); } }, QT.t("Download JPG"))
                )
              ));
            })(blob, name);
          } catch (fileErr) {
            failedCount += 1;
            var errText = typeof fileErr === "string" ? fileErr : (fileErr && fileErr.message ? fileErr.message : QT.t("The HEIC image could not be converted."));
            results.appendChild(E("p", { class: "msg er" }, raw(file.name + ": " + errText)));
          }
        }
        if (converted.length > 1) {
          var zipBtn = E("button", { type: "button", class: "btn primary", onclick: async function () {
            zipBtn.disabled = true;
            try {
              var entries = [];
              for (var j = 0; j < converted.length; j++) {
                entries.push({ name: converted[j].name, bytes: new Uint8Array(await converted[j].blob.arrayBuffer()) });
              }
              dl(buildZip(entries), "heic-converted.zip");
            } finally {
              zipBtn.disabled = false;
            }
          } }, QT.t("Download all JPGs (ZIP)"));
          results.insertBefore(E("div", { class: "tool-actions" }, zipBtn), results.firstChild);
        }
        if (converted.length) {
          M(out, QT.t("HEIC conversion complete.") + " " + converted.length + " " + QT.t("image(s) converted.") + (failedCount ? " (" + failedCount + " " + QT.t("failed") + ")" : ""), failedCount ? "warn" : "ok");
        } else {
          M(out, QT.t("The HEIC images could not be converted."), "er");
        }
      } catch (err) {
        var msg = typeof err === "string" ? err : (err && err.message ? err.message : QT.t("The HEIC images could not be converted."));
        M(out, msg, "er");
      } finally {
        busy = false;
        runButton.disabled = false;
      }
    }

    runButton = E("button", { type: "button", class: "btn primary", onclick: convert }, QT.t("Convert HEIC to JPG"));
    el.appendChild(F(QT.t("HEIC images"), input, QT.t("Up to 20 images · 30 MB each · processed on this device.")));
    el.appendChild(F(QT.t("JPG quality"), quality));
    el.appendChild(E("p", { class: "hint" }, QT.t("Convert iPhone HEIC or HEIF photos into standard JPG files for websites, forms and sharing. Each image can be downloaded separately.")));
    el.appendChild(E("div", { class: "tool-actions" }, runButton));
    el.appendChild(out);
    el.appendChild(results);
  }

  QT.add({
    id: "heic-to-jpg",
    name: "HEIC to JPG Converter",
    cat: "image",
    icon: "📷",
    added: "2026-12-02",
    updated: "2026-12-02",
    kw: "heic to jpg, heic to jpeg, heif to jpg, iphone photo converter, convert heic online, heic converter",
    desc: "Convert HEIC and HEIF iPhone photos to JPG online. Choose image quality and download standard JPEG files privately in your browser.",
    intro: "Convert photos from an iPhone or other HEIC-capable device into JPG images that are easier to upload, share and open across apps. Select multiple HEIC or HEIF photos, choose the JPG quality and download each converted image. Processing stays on your device.",
    related: ["image-tool", "image-resizer", "compress-image-to-50kb", "png-to-webp"],
    render: renderHeicToJpg
  });

  /* ------------------------------------------------------------------ *
   * OCR PDF: render each page (or image), recognize text and export TXT.
   * ------------------------------------------------------------------ */
  function renderOcrPdf(el) {
    var input = E("input", { type: "file", class: "file", accept: "application/pdf,.pdf,image/png,image/jpeg,image/webp" });
    var language = E("select", {},
      E("option", { value: "eng", selected: QT.locale !== "ar" && QT.locale !== "es" && QT.locale !== "hi" }, QT.t("English")),
      E("option", { value: "ara", selected: QT.locale === "ar" }, QT.t("Arabic")),
      E("option", { value: "spa", selected: QT.locale === "es" }, QT.t("Spanish")),
      E("option", { value: "hin", selected: QT.locale === "hi" }, QT.t("Hindi"))
    );
    var result = E("textarea", { class: "area tall", readonly: "", rows: "12" });
    var out = OUT();
    var convertButton;
    var cancelButton;
    var busy = false;
    var cancelled = false;
    var activeWorker = null;
    var lastFileName = "document";

    function syncDir() {
      result.dir = language.value === "ara" ? "rtl" : "ltr";
    }
    language.addEventListener("change", syncDir);
    syncDir();

    async function run() {
      if (busy) return;
      var file = input.files && input.files[0];
      result.value = "";
      if (!file) { M(out, QT.t("Choose a PDF file first."), "er"); return; }
      if (file.size > 20 * 1024 * 1024) { M(out, QT.t("This OCR tool supports PDF files up to 20 MB."), "er"); return; }
      lastFileName = (file.name || "document").replace(/\.[^.]+$/, "");
      busy = true;
      cancelled = false;
      convertButton.disabled = true;
      cancelButton.hidden = false;
      var pdf = null;
      var loadingTask = null;
      var worker = null;
      var pagesText = [];
      var currentPageLabel = "";
      try {
        var isImage = /^image\//i.test(file.type) || /\.(png|jpe?g|webp)$/i.test(file.name);
        M(out, QT.t("Loading the PDF and OCR engines…"));
        var Tesseract = await QT.OCR();
        if (cancelled) throw new Error(QT.t("Stopped."));
        M(out, QT.t("Preparing the OCR language data…"));
        worker = await Tesseract.createWorker(language.value, 1, {
          workerPath: new URL(QT.asset("vendor/worker.min.js"), document.baseURI).href,
          corePath: new URL(QT.asset("vendor/tesseract-core-lstm.wasm.js"), document.baseURI).href,
          langPath: new URL(QT.asset("vendor/tessdata"), document.baseURI).href.replace(/\/$/, ""),
          gzip: false,
          workerBlobURL: false,
          cacheMethod: "write",
          logger: function (message) {
            if (cancelled) return;
            if (message && message.status) {
              var percent = typeof message.progress === "number" ? " " + Math.round(message.progress * 100) + "%" : "";
              var prefix = currentPageLabel ? currentPageLabel + " · " : QT.t("OCR engine") + ": ";
              M(out, prefix + message.status + percent);
            }
          }
        });
        activeWorker = worker;
        if (cancelled) throw new Error(QT.t("Stopped."));

        if (isImage) {
          currentPageLabel = QT.t("Recognizing page") + " 1 " + QT.t("of") + " 1";
          M(out, currentPageLabel + "…");
          var recognizedImg = await worker.recognize(file, { rotateAuto: true });
          if (cancelled) throw new Error(QT.t("Stopped."));
          result.value = String(recognizedImg.data.text || "").trim();
          M(out, QT.t("Text extraction complete.") + " " + QT.quantity(1, "page"), "ok");
        } else {
          var pdfjs = await QT.PDFJS();
          loadingTask = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false });
          pdf = await loadingTask.promise;
          if (pdf.numPages > 10) throw new Error(QT.t("This OCR tool supports PDFs with up to 10 pages."));
          for (var pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
            if (cancelled) throw new Error(QT.t("Stopped."));
            currentPageLabel = QT.t("Recognizing page") + " " + pageNumber + " " + QT.t("of") + " " + pdf.numPages;
            M(out, currentPageLabel + "…");
            var page = await pdf.getPage(pageNumber);
            var base = page.getViewport({ scale: 1 });
            var scale = Math.min(2.2, 2400 / Math.max(base.width, base.height), Math.sqrt(5000000 / Math.max(1, base.width * base.height)));
            var viewport = page.getViewport({ scale: Math.max(0.5, scale) });
            var canvas = document.createElement("canvas");
            canvas.width = Math.max(1, Math.ceil(viewport.width));
            canvas.height = Math.max(1, Math.ceil(viewport.height));
            var context = canvas.getContext("2d", { alpha: false });
            if (!context) throw new Error(QT.t("Your browser could not create an image canvas."));
            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, canvas.width, canvas.height);
            await page.render({ canvas: canvas, viewport: viewport, background: "#ffffff" }).promise;
            var recognized = await worker.recognize(canvas, { rotateAuto: true });
            pagesText.push("----- " + QT.t("Page") + " " + pageNumber + " -----\n" + String(recognized.data.text || "").trim());
            canvas.width = 1; canvas.height = 1;
            page.cleanup();
            result.value = pagesText.join("\n\n");
          }
          M(out, QT.t("Text extraction complete.") + " " + QT.quantity(pdf.numPages, "page"), "ok");
        }
      } catch (err) {
        if (cancelled) {
          M(out, QT.t("Stopped."), "warn");
        } else {
          M(out, err && err.message ? err.message : QT.t("OCR could not read this PDF."), "er");
        }
      } finally {
        activeWorker = null;
        if (worker) { try { await worker.terminate(); } catch (_) {} }
        if (pdf && pdf.destroy) { try { await pdf.destroy(); } catch (_) {} }
        else if (loadingTask && loadingTask.destroy) { try { await loadingTask.destroy(); } catch (_) {} }
        busy = false;
        convertButton.disabled = false;
        cancelButton.hidden = true;
      }
    }

    convertButton = E("button", { type: "button", class: "btn primary", onclick: run }, QT.t("Extract text from PDF"));
    cancelButton = E("button", { type: "button", class: "btn ghost", hidden: true, onclick: function () {
      cancelled = true;
      if (activeWorker) { try { activeWorker.terminate(); } catch (_) {} }
    } }, QT.t("Cancel"));
    el.appendChild(F(QT.t("PDF file"), input, QT.t("One PDF · up to 20 MB and 10 pages · processed on this device.")));
    el.appendChild(F(QT.t("OCR language"), language));
    el.appendChild(E("p", { class: "hint" }, QT.t("OCR reads text from scanned PDF pages and images. The first run downloads the selected language model from this site and may take a little longer. Results are editable text, not a searchable replacement PDF.")));
    el.appendChild(E("div", { class: "tool-actions" },
      convertButton,
      cancelButton,
      copyButton(function () { return result.value; }, "Copy"),
      E("button", { type: "button", class: "btn", onclick: function () {
        if (!result.value.trim()) { M(out, QT.t("Nothing to download yet."), "er"); return; }
        dl(new Blob([result.value], { type: "text/plain;charset=utf-8" }), lastFileName + "-ocr.txt");
      } }, QT.t("Download TXT"))
    ));
    el.appendChild(out);
    el.appendChild(F(QT.t("Recognized text"), result));
  }

  QT.add({
    id: "ocr-pdf",
    name: "OCR PDF – Extract Text",
    cat: "pdf",
    icon: "🔎",
    added: "2026-12-02",
    updated: "2026-12-03",
    kw: "pdf to text, pdf text extractor, extract text from pdf, extract text from scanned pdf, ocr pdf, pdf ocr, searchable pdf text, scan to text, arabic pdf ocr, hindi pdf ocr, devanagari ocr, image to text",
    desc: "Convert scanned PDF pages to text with browser-based OCR. Recognize English, Arabic, Hindi or Spanish and download the extracted text.",
    intro: "Turn scanned PDF pages into editable text with optical character recognition (OCR). Choose English, Arabic, Hindi or Spanish, process up to ten pages and copy or download the recognized text. The PDF, OCR engine and selected language model are processed locally in your browser.",
    related: ["pdf-to-jpg", "pdf-organize-pages", "images-to-pdf"],
    render: renderOcrPdf
  });

})();
