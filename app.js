/* Homepage behaviour: search, category filter, sort and favourites.
   The tool grid is static HTML, so the page is fully readable without JavaScript. */
(function () {
  "use strict";

  var grid = document.getElementById("tool-grid");
  if (!grid) return;

  var docEl = document.documentElement;
  var langAttr = (docEl.getAttribute("data-locale") || docEl.getAttribute("lang") || "en").toLowerCase();
  var locale = langAttr.split("-")[0];
  var compareLocale = locale;
  var UI = {
    en:{save:"Save {name} to favourites",zero:"No tools",one:"tool",other:"tools"},
    ar:{save:"إضافة {name} إلى المفضلة",zero:"لا توجد أدوات",one:"أداة",two:"أداتان",few:"أدوات",many:"أداة"},
    fr:{save:"Ajouter {name} aux favoris",zero:"Aucun outil",one:"outil",other:"outils"},
    es:{save:"Guardar {name} en favoritos",zero:"No hay herramientas",one:"herramienta",other:"herramientas"},
    de:{save:"{name} zu Favoriten hinzufügen",zero:"Keine Tools",one:"Tool",other:"Tools"},
    pt:{save:"Guardar {name} nos favoritos",zero:"Nenhuma ferramenta",one:"ferramenta",other:"ferramentas"},
    tr:{save:"{name} öğesini favorilere ekle",zero:"Araç yok",one:"araç",other:"araç"},
    hi:{save:"{name} को पसंदीदा में जोड़ें",zero:"कोई टूल नहीं",one:"टूल",other:"टूल"},
    zh:{save:"收藏{name}",zero:"没有工具",one:"个工具",other:"个工具"},
    ja:{save:"{name}をお気に入りに追加",zero:"ツールはありません",one:"件のツール",other:"件のツール"},
    ko:{save:"{name} 즐겨찾기에 추가",zero:"도구가 없습니다",one:"개 도구",other:"개 도구"},
    ru:{save:"Добавить «{name}» в избранное",zero:"Нет инструментов",one:"инструмент",few:"инструмента",many:"инструментов",other:"инструмента"},
    id:{save:"Simpan {name} ke favorit",zero:"Tidak ada alat",one:"alat",other:"alat"},
    bn:{save:"{name} পছন্দের তালিকায় যোগ করুন",zero:"কোনো টুল নেই",one:"টি টুল",other:"টি টুল"},
    ur:{save:"{name} کو پسندیدہ میں شامل کریں",zero:"کوئی ٹول نہیں",one:"ٹول",other:"ٹولز"}
  };
  var words = UI[locale] || UI.en;
  var numberLocale = locale === "ar" ? "ar-u-nu-arab" : locale === "es" ? "es-ES" : locale;
  function formatCountNumber(value) {
    try { return new Intl.NumberFormat(numberLocale, { maximumFractionDigits: 0 }).format(value); }
    catch (err) { return String(value); }
  }
  function formatFavLabel(name) {
    return words.save.replace("{name}", name || "");
  }
  function formatCount(n) {
    if (n === 0) return words.zero;
    if (locale === "ar") {
      if (n === 1) return "أداة واحدة";
      if (n === 2) return "أداتان";
      if (n >= 3 && n <= 10) return formatCountNumber(n) + " أدوات";
      return formatCountNumber(n) + " أداة";
    }
    var category = "other";
    try { category = new Intl.PluralRules(locale).select(n); } catch (err) {}
    var unit = words[category] || words.other || words.one;
    if (locale === "zh" || locale === "ja" || locale === "ko") return formatCountNumber(n) + unit;
    return formatCountNumber(n) + " " + unit;
  }

  var cards = Array.prototype.slice.call(grid.querySelectorAll("[data-tool-card]"));
  var search = document.getElementById("tool-search");
  var sort = document.getElementById("tool-sort");
  var favOnly = document.getElementById("fav-only");
  var count = document.getElementById("result-count");
  var empty = document.getElementById("empty-state");
  var chips = Array.prototype.slice.call(document.querySelectorAll("[data-filter-cat]"));
  var currentCat = "";

  function readFavourites() {
    try {
      var value = JSON.parse(localStorage.getItem("qt-fav"));
      return Array.isArray(value) ? value : [];
    } catch (err) { return []; }
  }
  function writeFavourites(list) {
    try { localStorage.setItem("qt-fav", JSON.stringify(list)); } catch (err) { /* ignore */ }
  }
  var favourites = readFavourites();

  function addStar(card) {
    var id = card.getAttribute("data-id");
    var button = document.createElement("button");
    button.type = "button";
    button.className = "fav";
    button.setAttribute("aria-pressed", favourites.indexOf(id) === -1 ? "false" : "true");
    button.setAttribute("aria-label", formatFavLabel(card.getAttribute("data-name")));
    button.textContent = favourites.indexOf(id) === -1 ? "☆" : "★";
    button.addEventListener("click", function () {
      var index = favourites.indexOf(id);
      if (index === -1) favourites.push(id);
      else favourites.splice(index, 1);
      writeFavourites(favourites);
      button.setAttribute("aria-pressed", index === -1 ? "true" : "false");
      button.textContent = index === -1 ? "★" : "☆";
      if (favOnly && favOnly.checked) apply();
    });
    card.appendChild(button);
  }
  cards.forEach(addStar);

  // Remember recently opened tools locally; keep a short, duplicate-free list.
  grid.addEventListener("click", function (event) {
    var link = event.target.closest("a.title");
    if (!link) return;
    var card = link.closest("[data-tool-card]");
    if (!card) return;
    try {
      var recent = JSON.parse(localStorage.getItem("qt-recent") || "[]");
      if (!Array.isArray(recent)) recent = [];
      var id = card.getAttribute("data-id");
      recent = [id].concat(recent.filter(function (item) { return item !== id; })).slice(0, 12);
      localStorage.setItem("qt-recent", JSON.stringify(recent));
    } catch (err) { /* storage may be unavailable */ }
  });

  function matches(card, needle) {
    if (!needle) return true;
    var haystack = (card.getAttribute("data-name") + " " + card.getAttribute("data-desc") + " " + card.getAttribute("data-kw")).toLowerCase();
    return needle.split(/\s+/).every(function (word) { return haystack.indexOf(word) !== -1; });
  }

  function apply() {
    var needle = (search && search.value || "").trim().toLowerCase();
    var sortMode = sort ? sort.value : "az";
    var onlyFavourites = favOnly && favOnly.checked;
    var visible = cards.filter(function (card) {
      if (currentCat && card.getAttribute("data-cat") !== currentCat) return false;
      if (onlyFavourites && favourites.indexOf(card.getAttribute("data-id")) === -1) return false;
      return matches(card, needle);
    });

    visible.sort(function (a, b) {
      if (sortMode === "new") {
        return (b.getAttribute("data-added") || "").localeCompare(a.getAttribute("data-added") || "") ||
          a.getAttribute("data-name").localeCompare(b.getAttribute("data-name"), compareLocale);
      }
      return a.getAttribute("data-name").localeCompare(b.getAttribute("data-name"), compareLocale);
    });

    cards.forEach(function (card) { card.hidden = true; });
    visible.forEach(function (card) { card.hidden = false; grid.appendChild(card); });

    if (count) count.textContent = formatCount(visible.length);
    if (empty) empty.hidden = visible.length !== 0;
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function (event) {
      event.preventDefault();
      currentCat = chip.getAttribute("data-filter-cat") || "";
      chips.forEach(function (other) {
        other.classList.toggle("is-active", other === chip);
        if (other === chip) other.setAttribute("aria-current", "true");
        else other.removeAttribute("aria-current");
      });
      apply();
      var directory = document.getElementById("directory");
      if (directory && window.innerWidth < 860) directory.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  if (search) {
    var timer = 0;
    var searchForm = search.closest("form");
    function runSearch() {
      clearTimeout(timer);
      apply();
      var directory = document.getElementById("directory");
      // Search starts in the hero, while results live farther down the page.
      // Always bring the directory into view after an explicit search action.
      if (directory) {
        directory.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    search.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(apply, 90);
    });
    search.addEventListener("search", runSearch);
    search.addEventListener("change", runSearch);
    search.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        runSearch();
      }
      if (event.key === "Escape") { search.value = ""; runSearch(); }
    });
    if (searchForm) {
      searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        runSearch();
      });
    }
  }
  if (sort) sort.addEventListener("change", apply);
  if (favOnly) favOnly.addEventListener("change", apply);

  // Keyboard shortcut: "/" focuses the search box, as on many documentation sites.
  document.addEventListener("keydown", function (event) {
    var tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : "";
    if (event.key === "/" && tag !== "input" && tag !== "textarea" && tag !== "select") {
      event.preventDefault();
      if (search) search.focus();
    }
  });

  // If the page is opened with ?q=… or ?cat=…, preselect that search or category.
  var params = new URLSearchParams(location.search);
  var initialQuery = params.get("q");
  if (initialQuery && search) search.value = initialQuery;
  var requested = params.get("cat");
  if (requested) {
    var target = chips.filter(function (chip) { return chip.getAttribute("data-filter-cat") === requested; })[0];
    if (target) {
      currentCat = requested;
      chips.forEach(function (chip) {
        chip.classList.toggle("is-active", chip === target);
        if (chip === target) chip.setAttribute("aria-current", "true");
        else chip.removeAttribute("aria-current");
      });
    }
  }

  apply();
})();
