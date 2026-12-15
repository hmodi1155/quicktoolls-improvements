(function () {
  "use strict";

  const UI = {
    en: {
      copied: "Copied!",
      theme: "Toggle dark mode",
      routed: "Detected file type — opening the matching tool..."
    },
    ar: {
      copied: "تم النسخ!",
      theme: "تبديل الوضع الليلي والنهاري",
      routed: "تم التعرف على نوع الملف — جارٍ فتح الأداة المناسبة..."
    },
    es: {
      copied: "¡Copiado!",
      theme: "Cambiar tema",
      routed: "Archivo detectado — abriendo la herramienta adecuada..."
    }
  };

  const lang = (document.documentElement.lang || "en").toLowerCase().slice(0, 2);
  window.QT_I18N = UI[lang] || UI.en;

  if (window.QT_CONFIG && window.QT_CONFIG.ADS_ENABLED === true) {
    document.body.classList.add("ads-enabled");
  }

  // Light-first theme (just like PDFServices), remembers user toggle
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("qt_theme") || "light";
  root.setAttribute("data-theme", savedTheme);

  const themeBtn = document.getElementById("themeToggle");
  function renderThemeIcon(mode) {
    if (!themeBtn) return;
    themeBtn.innerHTML = mode === "dark"
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    themeBtn.setAttribute("aria-label", window.QT_I18N.theme);
  }
  renderThemeIcon(savedTheme);
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("qt_theme", next);
      renderThemeIcon(next);
    });
  }

  // Mobile Menu
  const menuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // Homepage Live Search & Category Filtering across all 83 tools
  const searchInput = document.getElementById("toolSearch");
  const catTabs = document.querySelectorAll("[data-filter]");
  const tiles = document.querySelectorAll(".tool-tile");
  const emptyState = document.getElementById("emptyState");
  let activeCat = "all";

  function filterTools() {
    if (!tiles.length) return;
    const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let shown = 0;
    tiles.forEach(function (tile) {
      const c = (tile.getAttribute("data-category") || "").toLowerCase();
      const hay = (tile.textContent + " " + (tile.getAttribute("data-slug") || "")).toLowerCase();
      const okCat = activeCat === "all" || c === activeCat;
      const okQ = !q || hay.includes(q);
      tile.style.display = (okCat && okQ) ? "flex" : "none";
      if (okCat && okQ) shown++;
    });
    if (emptyState) emptyState.style.display = shown === 0 ? "block" : "none";
  }

  if (searchInput) searchInput.addEventListener("input", filterTools);
  catTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      catTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeCat = tab.getAttribute("data-filter") || "all";
      filterTools();
    });
  });

  // Hero Smart File Dropzone Auto-Router
  const heroDrop = document.getElementById("heroDropzone");
  const heroFileBtn = document.getElementById("heroFileBtn");
  const heroFileInput = document.getElementById("heroFileInput");
  const rootPrefix = document.body.getAttribute("data-root") || "./";
  const langPrefix = lang === "ar" ? "ar/" : "";

  function routeDroppedFile(file) {
    if (!file) return;
    const name = file.name.toLowerCase();
    let target = rootPrefix + langPrefix + "tools/image-tool/index.html";
    if (name.endsWith(".json")) {
      target = rootPrefix + langPrefix + "tools/json-formatter/index.html";
    } else if (name.endsWith(".txt") || name.endsWith(".md")) {
      target = rootPrefix + langPrefix + "tools/word-counter/index.html";
    } else if (name.endsWith(".pdf")) {
      target = rootPrefix + "tools/pdf-merge/index.html";
      // Fallback to image-tool or all-tools if pdf-merge isn't built yet
      const pdfSection = document.querySelector('[data-filter="pdf"]');
      if (pdfSection) {
        pdfSection.click();
        document.getElementById("all-tools").scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.location.href = target;
  }

  if (heroFileBtn && heroFileInput) {
    heroFileBtn.addEventListener("click", () => heroFileInput.click());
    heroFileInput.addEventListener("change", () => routeDroppedFile(heroFileInput.files[0]));
  }
  if (heroDrop) {
    heroDrop.addEventListener("dragover", function (e) { e.preventDefault(); heroDrop.classList.add("dragover"); });
    heroDrop.addEventListener("dragleave", () => heroDrop.classList.remove("dragover"));
    heroDrop.addEventListener("drop", function (e) {
      e.preventDefault();
      heroDrop.classList.remove("dragover");
      if (e.dataTransfer.files && e.dataTransfer.files[0]) routeDroppedFile(e.dataTransfer.files[0]);
    });
  }

  // Strictly Localized Copy Helper (Zero hardcoded Arabic on English pages)
  window.qtCopyText = async function (text, btn) {
    if (!text || !text.trim()) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    if (btn) {
      const orig = btn.getAttribute("data-orig") || btn.textContent;
      btn.setAttribute("data-orig", orig);
      btn.textContent = window.QT_I18N.copied;
      setTimeout(() => { btn.textContent = orig; }, 1500);
    }
  };
})();
