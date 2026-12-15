
/*!
 * QuickTools - محرك التشغيل الأساسي
 * أدوات مساعدة مشتركة لجميع الأدوات.
 * بدون مكتبات خارجية أو طلبات شبكة.
 * يتم تحميله قبل وحدات الأدوات في صفحات الأدوات فقط.
 */
(function () {
  "use strict";

  var QT = (window.QT = window.QT || {});
  QT.version = "3.0.0";

  /* Shared translation lookup for the selected tool-page locale. */
  var locale = String(
    document.documentElement.getAttribute("data-locale") ||
    document.documentElement.getAttribute("lang") || "en"
  ).toLowerCase().split("-")[0];
  var localeCatalog = (window.QT_TOOL_TRANSLATIONS || {})[locale] || {};
  var uiTranslations = localeCatalog.ui || {};
  var unitTranslations = localeCatalog.units || {};
  var numberLocale = locale === "ar" ? "ar-u-nu-arab" : locale === "es" ? "es-ES" : locale;
  var dateLocale = locale === "ar" ? "ar-u-ca-gregory-nu-arab" : locale === "es" ? "es-ES" : locale;
  QT.locale = locale;
  QT.numberLocale = numberLocale;
  QT.dateLocale = dateLocale;
  QT.formatDate = function (value, options) {
    return new Intl.DateTimeFormat(dateLocale, options || {}).format(value);
  };
  QT.formatDateTime = function (value, options) {
    return new Intl.DateTimeFormat(dateLocale, options || { dateStyle: "medium", timeStyle: "medium" }).format(value);
  };
  /* Fragments are used when a status message is assembled from several values. */
  var translationFragments = Object.keys(uiTranslations)
    .filter(function (key) {
      return key.length > 1 && (key.charAt(0) === " " || key.charAt(key.length - 1) === " ");
    })
    .sort(function (a, b) { return b.length - a.length; });

  QT.t = function (value) {
    var source = String(value == null ? "" : value);
    if (Object.prototype.hasOwnProperty.call(uiTranslations, source)) {
      return uiTranslations[source];
    }
    var leading = (source.match(/^\s*/) || [""])[0];
    var trailing = (source.match(/\s*$/) || [""])[0];
    var trimmed = source.slice(leading.length, source.length - trailing.length);
    if (trimmed && Object.prototype.hasOwnProperty.call(uiTranslations, trimmed)) {
      return leading + uiTranslations[trimmed] + trailing;
    }

    var result = source;
    translationFragments.forEach(function (fragment) {
      if (result.indexOf(fragment) !== -1) {
        result = result.split(fragment).join(uiTranslations[fragment]);
      }
    });
    return result;
  };

  /* ------------------------------------------------------------------ *
   * الأقسام
   * ------------------------------------------------------------------ */
  var CATS = {
    text: {
      name: "أدوات النصوص",
      short: "النصوص",
      blurb: "عدّ النصوص ونظّفها وحوّلها وقارن بينها وحلّلها بسهولة."
    },
    dev: {
      name: "أدوات المطورين",
      short: "المطورون",
      blurb: "أدوات JSON وBase64 والتجزئة والتعبيرات النمطية والروابط والطوابع الزمنية."
    },
    calc: {
      name: "الحاسبات",
      short: "الحسابات",
      blurb: "حاسبات النسب المئوية والمال والصحة والإحصائيات مع توضيح خطوات الحساب."
    },
    conv: {
      name: "محولات الوحدات",
      short: "التحويل",
      blurb: "حوّل وحدات الطول والكتلة والحرارة والبيانات والطاقة وغيرها بدقة."
    },
    time: {
      name: "أدوات التاريخ والوقت",
      short: "التاريخ والوقت",
      blurb: "احسب الأعمار وفروق التواريخ والمناطق الزمنية وأيام العمل والعد التنازلي."
    },
    design: {
      name: "أدوات الألوان والتصميم",
      short: "التصميم",
      blurb: "حوّل الألوان وأنشئ لوحات لونية وتدرجات وظلال CSS."
    },
    image: {
      name: "أدوات الصور",
      short: "الصور",
      blurb: "اضغط الصور وغيّر أحجامها واقصصها، وحوّل صور HEIC وHEIF إلى JPG مباشرة على جهازك."
    },
    pdf: {
      name: "أدوات PDF",
      short: "PDF",
      blurb: "نظّم صفحات PDF ووقّعها وادمجها واضغطها واستخرج النص منها باستخدام OCR وحوّل صفحاتها إلى JPG من المتصفح."
    },
    data: {
      name: "أدوات البيانات وCSV",
      short: "البيانات",
      blurb: "استعرض ملفات CSV وحوّل البيانات بين CSV وJSON."
    },
    life: {
      name: "أدوات يومية",
      short: "يوميّات",
      blurb: "أنشئ كلمات مرور ورموز QR واختيارات عشوائية واستخدم النطق في المتصفح."
    },
    productivity: {
      name: "أدوات الإنتاجية",
      short: "الإنتاجية",
      blurb: "مؤقتات وقوائم مهام تساعدك على التركيز وإنجاز أعمالك."
    }
  };

  /* Category labels are authored in Arabic in the shared registry; localize them for each tool page. */
  Object.keys(CATS).forEach(function (key) {
    CATS[key].name = QT.t(CATS[key].name);
    CATS[key].short = QT.t(CATS[key].short);
    CATS[key].blurb = QT.t(CATS[key].blurb);
  });

  QT.cats = CATS;
  window.QT_CATS = Object.keys(CATS).reduce(function (out, key) {
    out[key] = CATS[key].name;
    return out;
  }, {});

  /* ------------------------------------------------------------------ *
   * سجل الأدوات
   * ------------------------------------------------------------------ */
  QT.tools = QT.tools || [];
  QT.add = function (tool) {
    QT.tools.push(tool);
    return tool;
  };
  window.QT_TOOLS = QT.tools;

  /* ------------------------------------------------------------------ *
   * أدوات مساعدة
   * ------------------------------------------------------------------ */
  var uid = 0;
  function nextId(prefix) {
    uid += 1;
    return (prefix || "qt") + "-" + uid;
  }

  function isNode(value) {
    return !!value && typeof value === "object" && typeof value.appendChild === "function";
  }

  function appendChildren(parent, children) {
    for (var i = 0; i < children.length; i++) {
      var child = children[i];
      if (child === null || child === undefined || child === false || child === true) continue;
      if (Array.isArray(child)) {
        appendChildren(parent, child);
      } else if (isNode(child)) {
        parent.appendChild(child);
      } else {
        parent.appendChild(document.createTextNode(QT.t(String(child))));
      }
    }
  }

  /**
   * إنشاء عنصر.
   * E("div", { class: "card", onclick: fn }, "نص", childNode)
   */
  function E(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var value = attrs[key];
        if (value === null || value === undefined || value === false) return;
        if (key === "class") {
          el.className = value;
        } else if (key === "text") {
          el.textContent = QT.t(value);
        } else if (key === "dataset") {
          Object.keys(value).forEach(function (dataKey) {
            el.dataset[dataKey] = value[dataKey];
          });
        } else if (key === "style" && typeof value === "object") {
          Object.keys(value).forEach(function (prop) {
            el.style[prop] = value[prop];
          });
        } else if (key.slice(0, 2) === "on" && typeof value === "function") {
          el.addEventListener(key.slice(2).toLowerCase(), value);
        } else if (value === true) {
          el.setAttribute(key, "");
        } else {
          var translatedValue = /^(placeholder|aria-label|aria-description|title|alt)$/.test(key)
            ? QT.t(value) : value;
          el.setAttribute(key, translatedValue);
        }
      });
    }
    appendChildren(el, Array.prototype.slice.call(arguments, 2));
    return el;
  }

  function $q(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function clear(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
    return el;
  }

  function on(el, event, handler, options) {
    el.addEventListener(event, handler, options);
    return el;
  }

  function debounce(fn, wait) {
    var timer = 0;
    return function () {
      var args = arguments;
      var self = this;
      clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(self, args);
      }, wait || 120);
    };
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function raw(value) {
    return document.createTextNode(String(value == null ? "" : value));
  }

  function slugify(value) {
    var text = String(value);
    if (text.normalize) text = text.normalize("NFC");
    // Strip Arabic harakat/tashkeel diacritics and zero-width marks without shattering hamzas or Indic matras.
    text = text.replace(/[\u064B-\u0652\u0670\u200B-\u200D\uFEFF]/g, "");
    // Decompose Latin accented characters only so Latin diacritics strip cleanly while non-Latin combining marks stay intact.
    text = text.replace(/[\u00C0-\u024F\u1E00-\u1EFF]/g, function (ch) {
      return ch.normalize ? ch.normalize("NFKD").replace(/[\u0300-\u036f]/g, "") : ch;
    });
    return text
      .replace(/['’"]/g, "")
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "")
      .toLowerCase();
  }

  function safeFileName(name, fallback) {
    var cleaned = String(name || "")
      .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, "-")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^[-.]+|[-.]+$/g, "")
      .slice(0, 120);
    return cleaned || fallback || "download";
  }

  /* ------------------------------------------------------------------ *
   * الأرقام
   * ------------------------------------------------------------------ */
  function num(value) {
    if (typeof value === "number") return isFinite(value) ? value : null;
    if (value === null || value === undefined) return null;
    var text = String(value).trim();
    if (!text) return null;
    // Normalize Arabic-Indic and Eastern Arabic-Indic digits and separators.
    text = text
      .replace(/[\u0660-\u0669]/g, function (ch) { return String(ch.charCodeAt(0) - 0x0660); })
      .replace(/[\u06F0-\u06F9]/g, function (ch) { return String(ch.charCodeAt(0) - 0x06F0); })
      .replace(/\u066B/g, ".")
      .replace(/\u066C/g, ",");
    // يقبل "1,000" و"1 000"، ولا يقبل "1,5" كفاصل عشري.
    if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(text)) text = text.replace(/,/g, "");
    text = text.replace(/\s+/g, "");
    if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(text)) return null;
    var n = Number(text);
    return isFinite(n) ? n : null;
  }

  function round(value, digits) {
    var factor = Math.pow(10, digits === undefined ? 2 : digits);
    return Math.round((value + Number.EPSILON) * factor) / factor;
  }

  function nf(value, digits) {
    if (!isFinite(value)) return "—";
    return Number(value).toLocaleString(numberLocale, {
      minimumFractionDigits: 0,
      maximumFractionDigits: digits === undefined ? 4 : digits
    });
  }

  function mny(value) {
    if (!isFinite(value)) return "—";
    return Number(value).toLocaleString(numberLocale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  function quantity(value, unit) {
    if (!isFinite(value)) return "—";
    var category = "other";
    try { category = new Intl.PluralRules(locale).select(value); } catch (err) {}
    var forms = unitTranslations[unit] || {};
    var fallback = {
      year: { one: "year", other: "years" },
      month: { one: "month", other: "months" },
      week: { one: "week", other: "weeks" },
      day: { one: "day", other: "days" },
      businessDay: { one: "business day", other: "business days" },
      hour: { one: "hour", other: "hours" },
      minute: { one: "minute", other: "minutes" },
      second: { one: "second", other: "seconds" },
      page: { one: "page", other: "pages" }
    }[unit] || { other: unit };
    var label = forms[category] || forms.other || forms.one || fallback[category] || fallback.other || fallback.one || unit;
    return nf(value, Number.isInteger(value) ? 0 : 2) + " " + label;
  }
  QT.quantity = quantity;
  var FUTURE_FORMATS = {
    en: "in {n}",
    ar: "بعد {n}",
    es: "en {n}",
    hi: "{n} में",
    fr: "dans {n}",
    de: "in {n}",
    pt: "em {n}",
    tr: "{n} içinde",
    zh: "{n}后",
    ja: "{n}後",
    ko: "{n} 후",
    ru: "через {n}",
    id: "dalam {n}",
    bn: "{n} পরে",
    ur: "{n} بعد"
  };
  QT.futureQuantity = function (value, unit) {
    var amount = quantity(value, unit);
    var template = FUTURE_FORMATS[locale] || FUTURE_FORMATS.en;
    return template.replace("{n}", amount);
  };

  function bytes(value) {
    if (!isFinite(value) || value < 0) return "—";
    var units = ["B", "KB", "MB", "GB", "TB"];
    var i = 0;
    var n = value;
    while (n >= 1024 && i < units.length - 1) {
      n /= 1024;
      i += 1;
    }
    var digits = i === 0 || n >= 100 ? 0 : n >= 10 ? 1 : 2;
    return nf(i === 0 ? Math.round(n) : n, digits) + " " + units[i];
  }

  /* ------------------------------------------------------------------ *
   * عناصر إنشاء النماذج
   * ------------------------------------------------------------------ */
  function F(label, input, hint) {
    if (!input.id) input.id = nextId("field");
    var wrap = E("label", { class: "field", for: input.id });
    if (isNode(hint) && hint.tagName === "OUTPUT") {
      if (!hint.getAttribute("for")) hint.setAttribute("for", input.id);
      wrap.appendChild(E("span", { class: "field-head" },
        E("span", { class: "field-label" }, label),
        hint
      ));
      wrap.appendChild(input);
    } else {
      wrap.appendChild(E("span", { class: "field-label" }, label));
      wrap.appendChild(input);
      if (hint) {
        wrap.appendChild(isNode(hint) ? hint : E("small", { class: "hint" }, hint));
      }
    }
    return wrap;
  }

  /* Replace browser-native file chooser captions with localized site controls and drag-and-drop. */
  QT.decorateFileInputs = function (rootNode) {
    if (!rootNode || !rootNode.querySelectorAll) return;

    function decorate(input) {
      if (input.dataset.qtFilePicker === "true") return;
      var wrapper = document.createElement("div");
      wrapper.className = "qt-file-picker";

      var button = document.createElement("span");
      button.className = "qt-file-picker-button";
      button.textContent = QT.t(input.multiple ? "Choose files" : "Choose a file");

      var fileName = document.createElement("span");
      fileName.className = "qt-file-picker-name";
      fileName.textContent = QT.t(input.multiple ? "No files selected" : "No file chosen");

      var parent = input.parentNode;
      if (!parent) return;
      parent.insertBefore(wrapper, input);
      wrapper.appendChild(button);
      wrapper.appendChild(fileName);
      wrapper.appendChild(input);

      input.classList.add("qt-file-picker-input");
      input.dataset.qtFilePicker = "true";
      function syncName() {
        var files = Array.prototype.slice.call(input.files || []);
        if (!files.length) {
          fileName.textContent = QT.t(input.multiple ? "No files selected" : "No file chosen");
        } else if (files.length === 1) {
          fileName.textContent = files[0].name;
        } else {
          fileName.textContent = files.map(function (file) { return file.name; }).join(", ");
        }
      }
      input.addEventListener("change", syncName);

      var dragDepth = 0;
      wrapper.addEventListener("dragenter", function (ev) {
        ev.preventDefault();
        dragDepth += 1;
        wrapper.classList.add("is-dragover");
      });
      wrapper.addEventListener("dragover", function (ev) {
        ev.preventDefault();
        if (ev.dataTransfer) ev.dataTransfer.dropEffect = "copy";
      });
      wrapper.addEventListener("dragleave", function () {
        dragDepth = Math.max(0, dragDepth - 1);
        if (dragDepth === 0) wrapper.classList.remove("is-dragover");
      });
      wrapper.addEventListener("drop", function (ev) {
        ev.preventDefault();
        dragDepth = 0;
        wrapper.classList.remove("is-dragover");
        var dropped = ev.dataTransfer && ev.dataTransfer.files;
        if (!dropped || !dropped.length || typeof DataTransfer === "undefined") return;
        try {
          var dt = new DataTransfer();
          var limit = input.multiple ? dropped.length : 1;
          for (var i = 0; i < limit; i++) dt.items.add(dropped[i]);
          input.files = dt.files;
          input.dispatchEvent(new Event("change", { bubbles: true }));
        } catch (err) {}
      });
    }

    function scan(node) {
      if (!node || node.nodeType !== 1) return;
      if (node.matches && node.matches('input[type="file"]')) decorate(node);
      if (node.querySelectorAll) {
        Array.prototype.forEach.call(node.querySelectorAll('input[type="file"]'), decorate);
      }
    }

    scan(rootNode);
    if (typeof MutationObserver !== "undefined") {
      var observer = new MutationObserver(function (records) {
        records.forEach(function (record) {
          Array.prototype.forEach.call(record.addedNodes, scan);
        });
      });
      observer.observe(rootNode, { childList: true, subtree: true });
    }
  };

  function row() {
    var el = E("div", { class: "row" });
    appendChildren(el, Array.prototype.slice.call(arguments));
    return el;
  }

  function col() {
    var el = E("div", { class: "col" });
    appendChildren(el, Array.prototype.slice.call(arguments));
    return el;
  }

  function btn(label, onclick, variant) {
    return E("button", {
      type: "button",
      class: variant === "primary" || variant === "p" ? "btn primary" : "btn",
      onclick: onclick
    }, label);
  }

  function OUT(extraClass) {
    return E("div", { class: "out" + (extraClass ? " " + extraClass : ""), "aria-live": "polite" });
  }

  function M(out, text, kind) {
    out.className = "out" + (kind ? " msg " + kind : "");
    out.textContent = QT.t(text);
    return out;
  }

  function Mraw(out, text, kind) {
    out.className = "out" + (kind ? " msg " + kind : "");
    out.textContent = String(text == null ? "" : text);
    return out;
  }

  function kv(pairs, className) {
    var dl = E("dl", { class: "kv" + (className ? " " + className : "") });
    pairs.forEach(function (pair) {
      if (!pair) return;
      dl.appendChild(E("dt", {}, pair[0]));
      dl.appendChild(E("dd", {}, pair[1]));
    });
    return dl;
  }

  function stats(pairs) {
    var wrap = E("div", { class: "stats" });
    pairs.forEach(function (pair) {
      wrap.appendChild(E("div", { class: "stat" },
        E("span", { class: "stat-value" }, String(pair[1])),
        E("span", { class: "stat-label" }, String(pair[0]))
      ));
    });
    return wrap;
  }

  function ck(label, checked) {
    var input = E("input", { type: "checkbox", class: "checkbox" });
    input.checked = !!checked;
    var lab = E("label", { class: "check" });
    lab.appendChild(input);
    lab.appendChild(E("span", {}, label));
    return [input, lab];
  }

  function radioGroup(name, options, value) {
    var wrap = E("div", { class: "segmented", role: "radiogroup" });
    options.forEach(function (option) {
      var input = E("input", { type: "radio", name: name, value: option[0], class: "sr" });
      input.checked = option[0] === value;
      var lab = E("label", { class: "segment" });
      lab.appendChild(input);
      lab.appendChild(E("span", {}, option[1]));
      wrap.appendChild(lab);
    });
    return wrap;
  }

  /* ------------------------------------------------------------------ *
   * الحافظة والتنزيلات والإشعارات
   * ------------------------------------------------------------------ */
  var toastEl = null;
  var toastTimer = 0;
  function toast(message) {
    if (!document.body) return;
    if (!toastEl) {
      toastEl = E("div", { class: "toast", role: "status", "aria-live": "polite" });
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = QT.t(message);
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2400);
  }

  function copy(text, message) {
    var value = String(text == null ? "" : text);
    var done = function () {
      toast(message || "Copied to clipboard");
      return true;
    };
    var failCopy = function () {
      toast("Could not copy — select the text and copy manually");
      return false;
    };
    if (navigator.clipboard && window.isSecureContext !== false) {
      return navigator.clipboard.writeText(value).then(done).catch(function () {
        return legacyCopy(value) ? done() : failCopy();
      });
    }
    return Promise.resolve(legacyCopy(value) ? done() : failCopy());
  }

  function legacyCopy(value) {
    var area = E("textarea", { class: "sr", "aria-hidden": "true" });
    area.value = value;
    document.body.appendChild(area);
    area.focus();
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyButton(getText, label) {
    return E("button", {
      type: "button",
      class: "btn small",
      onclick: function () {
        var value = typeof getText === "function" ? getText() : getText;
        if (!value) {
          toast("Nothing to copy yet");
          return;
        }
        copy(value);
      }
    }, label || "Copy");
  }

  function dl(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = E("a", { href: url, download: safeFileName(name, "download") });
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 60000);
  }

  function downloadText(text, name, mime) {
    dl(new Blob([text], { type: (mime || "text/plain") + ";charset=utf-8" }), name);
  }

  /* ------------------------------------------------------------------ *
   * تحميل الملفات المرفقة محليًا
   * ------------------------------------------------------------------ */
  function rootPath() {
    var root = document.documentElement && document.documentElement.dataset
      ? document.documentElement.dataset.root
      : "";
    return root || "";
  }

  function asset(path) {
    /* Locale trees share the canonical vendor engines to avoid shipping
       identical multi-megabyte OCR/PDF runtimes in every language folder. */
    var assetRoot = locale === "en" ? "assets/" : "../assets/";
    return rootPath() + assetRoot + path;
  }

  function loadScript(src, globalName, label) {
    if (window[globalName]) return Promise.resolve(window[globalName]);
    return new Promise(function (resolve, reject) {
      var script = E("script", { src: src, defer: "" });
      script.onload = function () {
        if (window[globalName]) resolve(window[globalName]);
        else reject(new Error(QT.t(label) + " " + QT.t("Could not initialize it.")));
      };
      script.onerror = function () {
        reject(new Error(QT.t(label) + " " + QT.t("Could not load it.")));
      };
      document.head.appendChild(script);
    });
  }

  var pdfPromise = null;
  function PDFL() {
    if (window.PDFLib) return Promise.resolve(window.PDFLib);
    if (!pdfPromise) {
      pdfPromise = loadScript(asset("vendor/pdf-lib.min.js"), "PDFLib", "PDF engine").catch(function (err) {
        pdfPromise = null;
        throw err;
      });
    }
    return pdfPromise;
  }

  var pdfJsPromise = null;
  function PDFJS() {
    if (window.pdfjsLib && window.pdfjsLib.getDocument) return Promise.resolve(window.pdfjsLib);
    if (!pdfJsPromise) {
      var moduleUrl = new URL(asset("vendor/pdf.mjs?v=6.5.438"), document.baseURI).href;
      pdfJsPromise = import(moduleUrl).then(function (module) {
        if (!module || typeof module.getDocument !== "function") {
          throw new Error(QT.t("PDF.js failed to initialize."));
        }
        module.GlobalWorkerOptions.workerSrc = new URL(asset("vendor/pdf.worker.mjs?v=6.5.438"), document.baseURI).href;
        window.pdfjsLib = module;
        return module;
      }).catch(function (err) {
        pdfJsPromise = null;
        throw err;
      });
    }
    return pdfJsPromise;
  }

  var qrPromise = null;
  function QRL() {
    if (window.qrcode) return Promise.resolve(window.qrcode);
    if (!qrPromise) {
      qrPromise = loadScript(asset("vendor/qrcode.js"), "qrcode", "QR code generator").catch(function (err) {
        qrPromise = null;
        throw err;
      });
    }
    return qrPromise;
  }

  var heicPromise = null;
  function HEIC() {
    if (!heicPromise) {
      var moduleUrl = new URL(asset("vendor/heic-to.mjs?v=1.6.7"), document.baseURI).href;
      heicPromise = import(moduleUrl).then(function (module) {
        if (!module || typeof module.heicTo !== "function") throw new Error(QT.t("HEIC converter failed to initialize."));
        if (typeof module.isHeic === "function") module.heicTo.isHeic = module.isHeic;
        return module.heicTo;
      }).catch(function (err) {
        heicPromise = null;
        throw err;
      });
    }
    return heicPromise;
  }

  var ocrPromise = null;
  function OCR() {
    if (window.Tesseract && typeof window.Tesseract.createWorker === "function") return Promise.resolve(window.Tesseract);
    if (!ocrPromise) {
      ocrPromise = loadScript(asset("vendor/tesseract.min.js?v=7.0.0"), "Tesseract", "OCR engine").catch(function (err) {
        ocrPromise = null;
        throw err;
      });
    }
    return ocrPromise;
  }

  /* ------------------------------------------------------------------ *
   * الصور
   * ------------------------------------------------------------------ */
  function IMG(options) {
    options = options || {};
    var maxMB = options.maxMB || 50;
    var maxMP = options.maxMP || 100;
    var input = E("input", {
      type: "file",
      class: "file",
      accept: options.accept || "image/png,image/jpeg,image/webp,image/gif,image/bmp"
    });
    var image = null;
    var fileName = "";
    var fileSize = 0;
    var loadToken = 0;

    input.addEventListener("change", function () {
      loadToken += 1;
      var myToken = loadToken;
      image = null;
      fileName = "";
      fileSize = 0;
      var file = input.files && input.files[0];
      if (!file) {
        if (options.onclear) options.onclear();
        return;
      }
      if (file.size > maxMB * 1024 * 1024) {
        if (options.onerror) options.onerror(QT.t("File size exceeds") + " " + maxMB + " MB.");
        return;
      }
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        if (myToken !== loadToken) return;
        if (!img.naturalWidth || !img.naturalHeight) {
          if (options.onerror) options.onerror(QT.t("Could not read the image. Try a PNG, JPG or WebP file."));
          return;
        }
        if (img.naturalWidth * img.naturalHeight > maxMP * 1e6) {
          if (options.onerror) options.onerror(QT.t("Image exceeds") + " " + maxMP + " megapixels.");
          return;
        }
        image = img;
        fileName = file.name;
        fileSize = file.size;
        if (options.onload) options.onload(img, file);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        if (myToken !== loadToken) return;
        if (options.onerror) options.onerror(QT.t("Could not read the image. Try a PNG, JPG or WebP file."));
      };
      img.src = url;
    });

    return {
      input: input,
      get: function () { return image; },
      name: function () { return fileName; },
      size: function () { return fileSize; },
      reset: function () {
        loadToken += 1;
        image = null;
        fileName = "";
        fileSize = 0;
        input.value = "";
        input.dispatchEvent(new Event("change"));
      }
    };
  }

  function canvasToBlob(canvas, type, quality) {
    return new Promise(function (resolve) {
      canvas.toBlob(function (blob) { resolve(blob); }, type, quality);
    });
  }

  function showImage(blob, out, preview, name, extra) {
    if (preview._qtObjectUrl) {
      try { URL.revokeObjectURL(preview._qtObjectUrl); } catch (err) {}
    }
    var url = URL.createObjectURL(blob);
    preview._qtObjectUrl = url;
    preview.textContent = "";
    var img = E("img", { class: "preview", alt: QT.t("Processed image preview"), src: url });
    preview.appendChild(img);
    if (out) Mraw(out, QT.t("Ready:") + " " + bytes(blob.size) + (extra ? " · " + extra : ""), "ok");
    if (name) dl(blob, name);
    return img;
  }

  function drawToCanvas(image, width, height, background) {
    var canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width));
    canvas.height = Math.max(1, Math.round(height));
    var ctx = canvas.getContext("2d");
    if (background) {
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas;
  }

  /* ------------------------------------------------------------------ *
   * ملفات CSV
   * ------------------------------------------------------------------ */
  function detectDelimiter(text) {
    var lines = String(text).replace(/^\uFEFF/, "").split(/\r?\n/).filter(function (l) { return l.trim(); }).slice(0, 5);
    if (!lines.length) return ",";
    var candidates = [",", ";", "\t", "|"];
    var best = ",";
    var bestScore = 0;
    candidates.forEach(function (delim) {
      var counts = lines.map(function (line) {
        var inQuotes = false;
        var count = 0;
        for (var i = 0; i < line.length; i++) {
          var ch = line[i];
          if (ch === '"') {
            if (inQuotes && line[i + 1] === '"') { i += 1; }
            else inQuotes = !inQuotes;
          } else if (!inQuotes && ch === delim) {
            count += 1;
          }
        }
        return count;
      });
      var total = counts.reduce(function (a, b) { return a + b; }, 0);
      var consistent = counts[0] > 0 && counts.every(function (c) { return c === counts[0]; });
      var score = total + (consistent ? 100 : 0);
      if (counts[0] > 0 && score > bestScore) {
        bestScore = score;
        best = delim;
      }
    });
    return best;
  }

  function csvParse(text, delimiter) {
    var src = String(text).replace(/^\uFEFF/, "");
    var delim = delimiter || detectDelimiter(src);
    var rows = [];
    var row = [];
    var field = "";
    var quoted = false;
    for (var i = 0; i < src.length; i++) {
      var ch = src[i];
      if (quoted) {
        if (ch === '"') {
          if (src[i + 1] === '"') {
            field += '"';
            i += 1;
          } else {
            quoted = false;
          }
        } else {
          field += ch;
        }
      } else if (ch === '"' && field.trim() === "") {
        field = "";
        quoted = true;
      } else if (ch === delim) {
        row.push(field);
        field = "";
      } else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && src[i + 1] === "\n") i += 1;
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else {
        field += ch;
      }
    }
    if (field !== "" || row.length) {
      row.push(field);
      rows.push(row);
    }
    return rows.filter(function (r) {
      return r.some(function (cell) { return cell !== "" && cell !== undefined; });
    });
  }

  function csvOut(rows, options) {
    options = options || {};
    var protect = options.protectFormulas !== false;
    return rows.map(function (row) {
      return row.map(function (cell) {
        var value = cell === null || cell === undefined ? "" : typeof cell === "object" ? JSON.stringify(cell) : String(cell);
        if (protect && (/^[\s]*[=+@\t\r]/.test(value) || (/^[\s]*-/.test(value) && !/^-\d+(?:\.\d+)?$/.test(value.trim())))) {
          value = "'" + value;
        }
        return /[",\n\r]/.test(value) || (options.delimiter && value.indexOf(options.delimiter) !== -1) ? '"' + value.replace(/"/g, '""') + '"' : value;
      }).join(options.delimiter || ",");
    }).join("\n");
  }

  /* ------------------------------------------------------------------ *
   * الألوان
   * ------------------------------------------------------------------ */
  function normalizeHex(value) {
    var hex = String(value || "").trim().replace(/^#/, "");
    if (/^[0-9a-f]{3}$/i.test(hex)) {
      hex = hex.split("").map(function (c) { return c + c; }).join("");
    }
    return /^[0-9a-f]{6}$/i.test(hex) ? "#" + hex.toLowerCase() : null;
  }

  function hexToRgb(hex) {
    var value = normalizeHex(hex);
    if (!value) return null;
    return {
      r: parseInt(value.slice(1, 3), 16),
      g: parseInt(value.slice(3, 5), 16),
      b: parseInt(value.slice(5, 7), 16)
    };
  }

  function rgbToHex(r, g, b) {
    return "#" + [r, g, b].map(function (v) {
      var n = Math.max(0, Math.min(255, Math.round(v)));
      return n.toString(16).padStart(2, "0");
    }).join("");
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var max = Math.max(r, g, b);
    var min = Math.min(r, g, b);
    var h = 0;
    var s = 0;
    var l = (max + min) / 2;
    var d = max - min;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      if (max === r) h = ((g - b) / d) % 6;
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h = (h * 60 + 360) % 360;
    }
    return [Math.round(h) % 360, Math.round(s * 100), Math.round(l * 100)];
  }

  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = Math.max(0, Math.min(100, s)) / 100;
    l = Math.max(0, Math.min(100, l)) / 100;
    var a = s * Math.min(l, 1 - l);
    function f(n) {
      var k = (n + h / 30) % 12;
      return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
    }
    return rgbToHex(f(0), f(8), f(4));
  }

  function relativeLuminance(hex) {
    var rgb = hexToRgb(hex);
    if (!rgb) return 0;
    var channels = [rgb.r, rgb.g, rgb.b].map(function (v) {
      var c = v / 255;
      return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  function contrastRatio(a, b) {
    var la = relativeLuminance(a);
    var lb = relativeLuminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }

  function readableOn(hex) {
    return contrastRatio(hex, "#ffffff") >= contrastRatio(hex, "#000000") ? "#ffffff" : "#000000";
  }

  /* ------------------------------------------------------------------ *
   * Base64 والنطاقات وأدوات متنوعة
   * ------------------------------------------------------------------ */
  function bytesToBase64(bytesArray) {
    var binary = "";
    for (var i = 0; i < bytesArray.length; i += 0x8000) {
      binary += String.fromCharCode.apply(null, bytesArray.subarray(i, i + 0x8000));
    }
    return btoa(binary);
  }

  function base64ToBytes(text) {
    var value = String(text).replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
    var pad = value.length % 4;
    if (pad === 2) value += "==";
    else if (pad === 3) value += "=";
    else if (pad === 1) throw new Error(QT.t("Invalid Base64 length"));
    var binary = atob(value);
    var out = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    return out;
  }

  function parseRanges(text, max) {
    var value = String(text || "").trim();
    if (!value) return null;
    var seen = [];
    var parts = value.split(",");
    for (var i = 0; i < parts.length; i++) {
      var match = parts[i].trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
      if (!match) return null;
      var start = parseInt(match[1], 10);
      var end = parseInt(match[2] || match[1], 10);
      if (start < 1 || end < start || end > max) return null;
      for (var p = start; p <= end; p++) {
        if (seen.indexOf(p - 1) === -1) seen.push(p - 1);
      }
    }
    return seen.length ? seen : null;
  }

  function pdfFile(multiple) {
    var attrs = { type: "file", accept: "application/pdf,.pdf", class: "file" };
    if (multiple) attrs.multiple = true;
    return E("input", attrs);
  }

  function readFile(file, mode) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(reader.result); };
      reader.onerror = function () { reject(new Error(QT.t("Could not read the file."))); };
      if (mode === "buffer") reader.readAsArrayBuffer(file);
      else if (mode === "dataurl") reader.readAsDataURL(file);
      else reader.readAsText(file);
    });
  }

  function isSecure() {
    return typeof window.isSecureContext === "boolean" ? window.isSecureContext : location.protocol === "https:";
  }

  function downloadName(base, ext) {
    return safeFileName(base, "quicktools") + "." + ext;
  }

  function today() {
    var now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  /* ------------------------------------------------------------------ *
   * تصدير الوظائف
   * ------------------------------------------------------------------ */
  QT.E = E;
  QT.$q = $q;
  QT.$all = $all;
  QT.clear = clear;
  QT.on = on;
  QT.F = F;
  QT.row = row;
  QT.col = col;
  QT.btn = btn;
  QT.OUT = OUT;
  QT.M = M;
  QT.Mraw = Mraw;
  QT.raw = raw;
  QT.kv = kv;
  QT.stats = stats;
  QT.ck = ck;
  QT.radioGroup = radioGroup;
  QT.num = num;
  QT.round = round;
  QT.nf = nf;
  QT.mny = mny;
  QT.bytes = bytes;
  QT.debounce = debounce;
  QT.escapeHtml = escapeHtml;
  QT.slugify = slugify;
  QT.safeFileName = safeFileName;
  QT.copy = copy;
  QT.copyButton = copyButton;
  QT.toast = toast;
  QT.dl = dl;
  QT.downloadText = downloadText;
  QT.asset = asset;
  QT.rootPath = rootPath;
  QT.PDFL = PDFL;
  QT.PDFJS = PDFJS;
  QT.QRL = QRL;
  QT.HEIC = HEIC;
  QT.OCR = OCR;
  QT.IMG = IMG;
  QT.canvasToBlob = canvasToBlob;
  QT.showImage = showImage;
  QT.drawToCanvas = drawToCanvas;
  QT.csvParse = csvParse;
  QT.csvOut = csvOut;
  QT.detectDelimiter = detectDelimiter;
  QT.normalizeHex = normalizeHex;
  QT.hexToRgb = hexToRgb;
  QT.rgbToHex = rgbToHex;
  QT.rgbToHsl = rgbToHsl;
  QT.hslToHex = hslToHex;
  QT.relativeLuminance = relativeLuminance;
  QT.contrastRatio = contrastRatio;
  QT.readableOn = readableOn;
  QT.bytesToBase64 = bytesToBase64;
  QT.base64ToBytes = base64ToBytes;
  QT.parseRanges = parseRanges;
  QT.pdfFile = pdfFile;
  QT.readFile = readFile;
  QT.isSecure = isSecure;
  QT.downloadName = downloadName;
  QT.today = today;
})();
