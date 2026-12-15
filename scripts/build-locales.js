#!/usr/bin/env node
"use strict";

// Hindi SEO is enabled per tool only when its reviewed editorial fields are complete.

const fs = require("fs");
const path = require("path");
const { QT_LOCALES, QT_LOCALE_ORDER, QT_SEO_LOCALE_ORDER } = require("../locales.js");
const TOOL_TRANSLATIONS = require("../tool-translations.js");
const CONTENT_TRANSLATIONS = require("../content-translations.js");
const loadRegistry = require("./load.js");

const ROOT = path.resolve(__dirname, "..");
const sourceRegistry = loadRegistry(ROOT);
const sourceTools = sourceRegistry.tools;
const publicToolCount = sourceTools.filter(tool => tool.status !== "draft" && tool.status !== "hidden").length;
const publishedArticleRoutes = (() => {
  const file = path.join(ROOT, "seo", "published-article-routes.json");
  if (!fs.existsSync(file)) return new Set();
  try {
    const value = JSON.parse(fs.readFileSync(file, "utf8"));
    const routes = Array.isArray(value) ? value : value.routes;
    return new Set(Array.isArray(routes) ? routes : []);
  } catch (_) {
    return new Set();
  }
})();
function localizedHomeDesc(locale) {
  const source = String((QT_LOCALES[locale] || {}).homeDesc || "");
  return source.replace(/[0-9]+/, String(publicToolCount));
}
function isHindiEditorialReady(id) {
  const entry = (CONTENT_TRANSLATIONS.hi || {})[id];
  return !!(
    entry &&
    typeof entry.intro === "string" && entry.intro.trim().length >= 80 &&
    Array.isArray(entry.how) && entry.how.length >= 2 &&
    typeof entry.who === "string" && entry.who.trim() &&
    typeof entry.ex === "string" && entry.ex.trim() &&
    typeof entry.lim === "string" && entry.lim.trim() &&
    Array.isArray(entry.faq) && entry.faq.length >= 3
  );
}
const hindiArticleSlugByTool = {
  "compress-image-to-50kb": "make-image-50kb",
  "compress-image-to-100kb": "reduce-photo-to-100kb",
  "pdf-merge": "merge-pdf-files-in-order",
  "pdf-to-jpg": "convert-pdf-pages-to-jpg",
  "images-to-pdf": "turn-images-into-one-pdf",
  "png-to-webp": "png-vs-webp-convert"
};
function hindiArticleSlug(id) {
  return hindiArticleSlugByTool[id] || id;
}
const cfg = JSON.parse(
  fs.readFileSync(path.join(ROOT, "site.json"), "utf8").replace(/^\uFEFF/, "")
);

const base = String(
  process.env.SITE_BASE_URL ||
  cfg.baseUrl || ""
).replace(/\/+$/, "");

const runtime = [
  "style.css", "theme.js", "ui.js", "app.js", "page.js", "content.js", "studio.js",
  "registry.js", "tools.js", "tools2.js", "tools3.js", "tools4.js", "tools5.js", "locales.js", "tool-translations.js",
  "consent.js", "manifest.webmanifest", ".nojekyll"
];

const roots = ["assets", "categories", "pages", "tools"];

/* Overwrite generated files individually; locale trees may contain custom files. */

const htmlFiles = [];

function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);

    if (Object.prototype.hasOwnProperty.call(QT_LOCALES, ent.name) && dir === ROOT) continue;

    if (
      ent.isDirectory() &&
      [".qt-node", "node_modules", "tests", ".git", ".github", "scripts", "real-estate-tools"].includes(ent.name)
    ) continue;

    if (ent.isDirectory()) {
      walk(full);
    } else if (ent.name.endsWith(".html")) {
      htmlFiles.push(path.relative(ROOT, full).replace(/\\/g, "/"));
    }
  }
}

walk(ROOT);

/* Preserve source HTML so the English and translated versions are built from the same originals. */
const sourceHtml = new Map(htmlFiles.map(rel => [rel, fs.readFileSync(path.join(ROOT, rel), "utf8")]));

function esc(s) {
  return String(s).replace(/[&<>"']/g, ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

function urlFor(locale, rel) {
  const route = rel.replace(/index\.html$/, "");
  const prefix = locale === "en" ? "" : locale + "/";
  return base + "/" + prefix + route;
}

const OG_LOCALE = {
  en: "en_US", ar: "ar_AR", fr: "fr_FR", es: "es_ES", de: "de_DE", pt: "pt_BR", tr: "tr_TR",
  hi: "hi_IN", zh: "zh_CN", ja: "ja_JP", ko: "ko_KR", ru: "ru_RU", id: "id_ID", bn: "bn_BD", ur: "ur_PK"
};
const HREFLANG = {
  en: "en", ar: "ar", fr: "fr", es: "es", de: "de", pt: "pt-BR", tr: "tr",
  hi: "hi", zh: "zh-CN", ja: "ja", ko: "ko", ru: "ru", id: "id", bn: "bn", ur: "ur"
};
const DATE_LOCALE = {
  en: "en-GB", ar: "ar-u-nu-latn", fr: "fr-FR", es: "es-ES", de: "de-DE", pt: "pt-BR", tr: "tr-TR",
  hi: "hi-IN", zh: "zh-CN", ja: "ja-JP", ko: "ko-KR", ru: "ru-RU", id: "id-ID", bn: "bn-BD", ur: "ur-PK"
};
function localizedDate(iso, locale) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
  if (!match) return "";
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  try {
    return new Intl.DateTimeFormat(DATE_LOCALE[locale] || "en-GB", {
      day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
    }).format(date);
  } catch (_) {
    return "";
  }
}

function relativeHome(rel) {
  const depth = rel.split("/").length - 1;
  return "../".repeat(depth);
}

const GENERIC_TOOL_FAQ = /(Is this tool free to use|Can I use this tool on a phone|Do I need to install an app|Is my input uploaded to a server)/i;
function retainedFaqPairs(source, target) {
  const sourceFaq = Array.isArray(source && source.faq) ? source.faq : [];
  const targetFaq = Array.isArray(target && target.faq) ? target.faq : [];
  return sourceFaq.map((pair, index) => ({ source: pair, target: targetFaq[index], index }))
    .filter(entry => Array.isArray(entry.source) && !GENERIC_TOOL_FAQ.test(entry.source[0]));
}

function isIndexableRoute(locale, rel) {
  if (!QT_LOCALE_ORDER.includes(locale) || rel === "404.html" || !sourceHtml.has(rel)) return false;
  if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(sourceHtml.get(rel))) return false;
  if (QT_SEO_LOCALE_ORDER.includes(locale)) return true;
  return false;
}

function replaceCopy(html, pairs) {
  const protectedCopy = [];
  const protect = value => {
    const token = "__QT_PROTECTED_" + protectedCopy.length + "__";
    protectedCopy.push(value);
    return token;
  };
  let out = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, protect)
    .replace(/\b(?:href|src|action|data-root)="[^"]*"/gi, protect);
  for (const [from, to] of pairs) {
    if (from && to != null) out = out.split(String(from)).join(String(to));
  }
  return out.replace(/__QT_PROTECTED_(\d+)__/g, (_, index) => protectedCopy[Number(index)]);
}

function visibleText(html) {
  return String(html)
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/(?:p|div|li|h[1-6]|td|th|dd|dt|tr|section|article|header|footer|nav|summary|details)>/gi, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").trim();
}

function alignVisibleSchema(html, locale, rel) {
  const description = visibleText((html.match(/<meta name="description" content="([^"]*)">/) || [, ""])[1]);
  const heading = visibleText((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/) || [, ""])[1]);
  const pageBadge = visibleText((html.match(/<header class="page-head">\s*<span class="badge">([\s\S]*?)<\/span>/) || [, ""])[1]);
  const breadcrumbBlock = (html.match(/<nav class="crumbs"[^>]*>([\s\S]*?)<\/nav>/) || [, ""])[1];
  const breadcrumbNames = Array.from(breadcrumbBlock.matchAll(/<(?:a|span)\b[^>]*>([\s\S]*?)<\/(?:a|span)>/g))
    .filter(match => !/class="sep"/.test(match[0]))
    .map(match => visibleText(match[1]));
  const cardLinks = Array.from(html.matchAll(/<a class="title" href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g));
  const cardNames = cardLinks.map(match => visibleText(match[2]));
  const steps = (html.match(/<ol class="steps">([\s\S]*?)<\/ol>/) || [, ""])[1];
  const howHeading = visibleText((html.match(/<h2>([^<]*)<\/h2>\s*<ol class="steps">/) || [, ""])[1]);
  const faq = Array.from(html.matchAll(/<div class="faq">([\s\S]*?)<\/div>/g))
    .flatMap(block => Array.from(block[1].matchAll(/<details>\s*<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>\s*<\/details>/g)))
    .map(pair => ({ "@type": "Question", name: visibleText(pair[1]), acceptedAnswer: { "@type": "Answer", text: visibleText(pair[2]) } }));
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (whole, raw) => {
    try {
      const data = JSON.parse(raw);
      const visit = node => {
        if (!node || typeof node !== "object") return;
        const type = node["@type"];
        if (["WebSite", "WebPage", "CollectionPage", "WebApplication", "HowTo", "FAQPage", "Article", "BlogPosting"].includes(type) || node.inLanguage) node.inLanguage = locale;
        if (["WebSite", "WebPage", "CollectionPage", "WebApplication", "Article", "BlogPosting"].includes(type)) {
          node.description = description;
          if (base && rel !== "404.html") node.url = urlFor(locale, rel);
        }
        if (type === "WebApplication" && heading) node.name = heading;
        if (type === "WebApplication" && pageBadge) node.applicationSubCategory = pageBadge;
        if (type === "CollectionPage" && heading && rel !== "index.html") node.name = heading;
        if (type === "CollectionPage" && node.mainEntity && node.mainEntity.itemListElement && cardNames.length) {
          node.mainEntity.itemListElement.forEach((item, index) => {
            if (cardNames[index]) item.name = cardNames[index];
            if (base && cardLinks[index]) item.url = new URL(cardLinks[index][1], urlFor(locale, rel)).href;
          });
        }
        if (type === "BreadcrumbList" && Array.isArray(node.itemListElement) && breadcrumbNames.length) {
          node.itemListElement.forEach((item, index) => {
            if (breadcrumbNames[index]) item.name = breadcrumbNames[index];
            if (base && breadcrumbBlock) {
              const links = Array.from(breadcrumbBlock.matchAll(/<a href="([^"]+)"[^>]*>/g));
              if (links[index]) item.item = new URL(links[index][1], urlFor(locale, rel)).href;
            }
          });
        }
        if (type === "WebSite" && node.potentialAction && node.potentialAction.target && base) {
          node.potentialAction.target.urlTemplate = urlFor(locale, rel) + "?q={search_term_string}";
        }
        if (type === "HowTo" && steps) {
          node.name = howHeading || node.name;
          node.step = Array.from(steps.matchAll(/<li>([\s\S]*?)<\/li>/g)).map((step, index) => ({ "@type": "HowToStep", position: index + 1, text: visibleText(step[1]) }));
        }
        if (type === "FAQPage") node.mainEntity = faq;
        Object.values(node).forEach(value => {
          if (Array.isArray(value)) value.forEach(visit);
          else if (value && typeof value === "object") visit(value);
        });
      };
      visit(data);
      return '<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, "\\u003c") + '</script>';
    } catch (_) { return whole; }
  });
}

const ABOUT_LABEL = {
  en: "About this tool",
  ar: "نبذة عن هذه الأداة",
  fr: "À propos de cet outil",
  es: "Acerca de esta herramienta",
  de: "Über dieses Tool",
  pt: "Sobre esta ferramenta",
  tr: "Bu araç hakkında",
  hi: "इस टूल के बारे में",
  zh: "关于此工具",
  ja: "このツールについて",
  ko: "이 도구 소개",
  ru: "Об этом инструменте",
  id: "Tentang alat ini",
  bn: "এই টুল সম্পর্কে",
  ur: "اس ٹول کا تعارف"
};
const ABOUT_TITLE = {
  en: "About {name}",
  ar: "نبذة عن {name}",
  fr: "À propos de {name}",
  es: "Acerca de {name}",
  de: "Über {name}",
  pt: "Sobre {name}",
  tr: "{name} Hakkında",
  hi: "{name} के बारे में",
  zh: "关于 {name}",
  ja: "{name} について",
  ko: "{name} 소개",
  ru: "О {name}",
  id: "Tentang {name}",
  bn: "{name} সম্পর্কে",
  ur: "{name} کا تعارف"
};
const HOW_TITLE = {
  en: "How to use {name}",
  ar: "طريقة استخدام {name}",
  fr: "Comment utiliser {name}",
  es: "Cómo utilizar {name}",
  de: "So verwenden Sie {name}",
  pt: "Como usar {name}",
  tr: "{name} nasıl kullanılır",
  hi: "{name} का उपयोग कैसे करें",
  zh: "如何使用 {name}",
  ja: "{name} の使い方",
  ko: "{name} 사용 방법",
  ru: "Как использовать {name}",
  id: "Cara menggunakan {name}",
  bn: "{name} কীভাবে ব্যবহার করবেন",
  ur: "{name} استعمال کا طریقہ"
};

function phraseMap(locale) {
  const l = QT_LOCALES[locale];

  const map = {
    "Ads help keep this tool free.": locale === "ar" ? "تساعد الإعلانات في إبقاء هذه الأداة مجانية." : locale === "es" ? "Los anuncios ayudan a mantener esta herramienta gratuita." : locale === "pt" ? "Os anúncios ajudam a manter esta ferramenta gratuita." : "Ads help keep this tool free.",
    "Articles and guides": locale === "ar" ? "المقالات والأدلة" : locale === "es" ? "Artículos y guías" : "Articles and guides",
    "Practical tips, step-by-step guides, and answers to everyday digital tasks.": locale === "ar" ? "نصائح عملية وأدلة خطوة بخطوة وحلول للمهام الرقمية اليومية." : locale === "es" ? "Consejos prácticos, guías paso a paso y respuestas a tareas digitales cotidianas." : "Practical tips, step-by-step guides, and answers to everyday digital tasks.",
    "Studio": locale === "ar" ? "مساحة العمل" : locale === "es" ? "Espacio de trabajo" : "Studio",
    "Quicktoolls Studio": locale === "ar" ? "استوديو Quicktoolls" : locale === "es" ? "Estudio Quicktoolls" : "Quicktoolls Studio",
    "PRIVATE WORKSPACE · BROWSER-BASED": locale === "ar" ? "مساحة خاصة · تعمل في المتصفح" : locale === "es" ? "ESPACIO PRIVADO · EN EL NAVEGADOR" : "PRIVATE WORKSPACE · BROWSER-BASED",
    "All tools": l.nav.all,
    "About this tool": ABOUT_LABEL[locale] || "About this tool",
    "Categories": l.nav.categories,
    "About": l.nav.about,
    "Contact": l.nav.contact,
    "Privacy": l.nav.privacy,
    "Privacy Policy": l.nav.privacy,
    "Privacy policy": l.nav.privacy,
    "Search tools": l.ui.search,
    "Favourites only": l.ui.favourites,
    "Sort by": l.ui.sort,
    "Newest first": l.ui.newest,
    "No tools match that search.": l.ui.noMatch,
    "Try a shorter word, or clear the filters.": l.ui.clear,
    "Language": l.nav.language,
    "Free, browser-based tools for text, files, data and everyday calculations. No accounts and no uploads.": locale === "pt" ? "Ferramentas gratuitas no navegador para texto, ficheiros, dados e cálculos do dia a dia. Sem contas e sem carregamentos." : "Free, browser-based tools for text, files, data and everyday calculations. No accounts and no uploads.",
    "Gratuito, browser-based tools for text, files, data and everyday calculations. No accounts and no uploads.": locale === "pt" ? "Ferramentas gratuitas no navegador para texto, ficheiros, dados e cálculos do dia a dia. Sem contas e sem carregamentos." : "Gratuito, browser-based tools for text, files, data and everyday calculations. No accounts and no uploads.",
    "Gratuito to use.": locale === "pt" ? "Gratuito." : "Gratuito to use.",
    "Built with plain HTML, CSS and JavaScript.": locale === "pt" ? "Criado com HTML, CSS e JavaScript simples." : "Built with plain HTML, CSS and JavaScript.",
    "What you type or paste is processed in memory in this tab. It is not sent to a server, and nothing is saved after you close the page unless the tool says otherwise.": locale === "pt" ? "O que escreve ou cola é processado na memória deste separador. Não é enviado para um servidor e nada é guardado depois de fechar a página, salvo indicação em contrário da ferramenta." : "What you type or paste is processed in memory in this tab. It is not sent to a server, and nothing is saved after you close the page unless the tool says otherwise.",
    "Terms of use": locale === "pt" ? "Termos de utilização" : "Terms of use",
    "Cookie policy": locale === "pt" ? "Política de cookies" : "Cookie policy",
    "Accessibility": locale === "pt" ? "Acessibilidade" : "Accessibility",
    "Disclaimer": locale === "pt" ? "Aviso legal" : "Disclaimer",
    "Editorial policy": locale === "pt" ? "Política editorial" : "Editorial policy"
  };

  /* Apply only complete static labels from the reviewed UI catalog. Short
   * keys such as "id", "src" and "ar" must never be global replacements. */
  const ui = (TOOL_TRANSLATIONS[locale] || {}).ui || {};
  ["Use", "Save", "Language", "Loading…", "Download", "Copy", "Clear"].forEach(key => {
    if (ui[key]) map[key] = ui[key];
  });
  const commonChrome = {
    en: { Advertisement: "Advertisement", "Loading the tool…": "Loading the tool…", "This tool needs JavaScript. Everything still runs on your device.": "This tool needs JavaScript. Everything still runs on your device." },
    ar: { Advertisement: "إعلان", "Loading the tool…": "جارٍ تحميل الأداة…", "This tool needs JavaScript. Everything still runs on your device.": "تحتاج هذه الأداة إلى JavaScript. لكنها تعمل بالكامل على جهازك." },
    fr: { Advertisement: "Publicité", "Loading the tool…": "Chargement de l’outil…", "This tool needs JavaScript. Everything still runs on your device.": "Cet outil nécessite JavaScript. Tout fonctionne sur votre appareil." },
    es: { Advertisement: "Publicidad", "Loading the tool…": "Cargando la herramienta…", "This tool needs JavaScript. Everything still runs on your device.": "Esta herramienta necesita JavaScript. Todo funciona en tu dispositivo." },
    de: { Advertisement: "Werbung", "Loading the tool…": "Werkzeug wird geladen…", "This tool needs JavaScript. Everything still runs on your device.": "Dieses Werkzeug benötigt JavaScript. Alles läuft auf deinem Gerät." },
    pt: { Advertisement: "Publicidade", "Loading the tool…": "A carregar a ferramenta…", "This tool needs JavaScript. Everything still runs on your device.": "Esta ferramenta precisa de JavaScript. Tudo funciona no seu dispositivo." },
    tr: { Advertisement: "Reklam", "Loading the tool…": "Araç yükleniyor…", "This tool needs JavaScript. Everything still runs on your device.": "Bu araç JavaScript gerektirir. Her şey cihazınızda çalışır." },
    hi: { Advertisement: "विज्ञापन", "Loading the tool…": "टूल लोड हो रहा है…", "This tool needs JavaScript. Everything still runs on your device.": "इस टूल के लिए JavaScript ज़रूरी है। सब कुछ आपके डिवाइस पर चलता है।" },
    zh: { Advertisement: "广告", "Loading the tool…": "正在加载工具…", "This tool needs JavaScript. Everything still runs on your device.": "此工具需要 JavaScript。所有处理都在你的设备上进行。" },
    ja: { Advertisement: "広告", "Loading the tool…": "ツールを読み込んでいます…", "This tool needs JavaScript. Everything still runs on your device.": "このツールには JavaScript が必要です。すべて端末上で動作します。" },
    ko: { Advertisement: "광고", "Loading the tool…": "도구를 불러오는 중…", "This tool needs JavaScript. Everything still runs on your device.": "이 도구에는 JavaScript가 필요합니다. 모든 처리는 기기에서 실행됩니다." },
    ru: { Advertisement: "Реклама", "Loading the tool…": "Загрузка инструмента…", "This tool needs JavaScript. Everything still runs on your device.": "Для этого инструмента нужен JavaScript. Всё выполняется на вашем устройстве." },
    id: { Advertisement: "Iklan", "Loading the tool…": "Memuat alat…", "This tool needs JavaScript. Everything still runs on your device.": "Alat ini memerlukan JavaScript. Semua proses berjalan di perangkat Anda." },
    bn: { Advertisement: "বিজ্ঞাপন", "Loading the tool…": "টুল লোড হচ্ছে…", "This tool needs JavaScript. Everything still runs on your device.": "এই টুলের জন্য JavaScript প্রয়োজন। সবকিছু আপনার ডিভাইসেই চলে।" },
    ur: { Advertisement: "اشتہار", "Loading the tool…": "ٹول لوڈ ہو رہا ہے…", "This tool needs JavaScript. Everything still runs on your device.": "اس ٹول کے لیے JavaScript ضروری ہے۔ سب کچھ آپ کے آلے پر چلتا ہے۔" }
  };
  Object.assign(map, commonChrome[locale] || commonChrome.en);

  if (locale === "hi") Object.assign(map, {
    "Home":"होम","All tools":"सभी टूल","All categories":"सभी श्रेणियाँ","Popular tasks":"लोकप्रिय काम",
    "Categories":"श्रेणियाँ","About":"हमारे बारे में","Contact":"संपर्क","Privacy":"गोपनीयता","Privacy Policy":"गोपनीयता नीति",
    "Search tools":"टूल खोजें","Favourites only":"केवल पसंदीदा","Sort by":"क्रम से दिखाएँ","Newest first":"सबसे नए पहले",
    "No tools match that search.":"इस खोज से कोई टूल नहीं मिला।","Try a shorter word, or clear the filters.":"छोटा शब्द आज़माएँ या फ़िल्टर हटाएँ।",
    "Language":"भाषा","About this tool":"इस टूल के बारे में","Articles and guides":"लेख और गाइड",
    "Practical tips, step-by-step guides, and answers to everyday digital tasks.":"रोज़मर्रा के डिजिटल कामों के लिए उपयोगी सुझाव और चरण-दर-चरण गाइड।",
    "Studio":"वर्कस्पेस","Quicktoolls Studio":"Quicktoolls वर्कस्पेस","PRIVATE WORKSPACE · BROWSER-BASED":"निजी वर्कस्पेस · ब्राउज़र में काम करता है",
    "These are the tools people open most often.":"ये वे टूल हैं जिन्हें लोग अक्सर इस्तेमाल करते हैं।",
    "Not sure where to start?":"शुरुआत कहाँ से करें, समझ नहीं आ रहा?","Choosing the right tool":"सही टूल कैसे चुनें",
    "Other categories":"अन्य श्रेणियाँ","Jump to another group of tools.":"टूल के दूसरे समूह पर जाएँ।",
    "Ads help keep this tool free.":"विज्ञापन इस टूल को मुफ़्त रखने में मदद करते हैं।",
    "Open the free tool":"मुफ़्त टूल खोलें","Read the guide":"गाइड पढ़ें",
    "Text":"टेक्स्ट","Image":"इमेज","Images":"इमेज","PDF":"PDF","Download":"डाउनलोड","Copy":"कॉपी करें",
    "Choose a file":"फ़ाइल चुनें","Choose files":"फ़ाइलें चुनें","Upload":"अपलोड","Result":"परिणाम","Input":"इनपुट","Output":"आउटपुट"
  });

  if (locale === "hi") Object.assign(map, {
    "How to use this tool":"इस टूल का उपयोग कैसे करें",
    "Who this tool helps":"यह टूल किसके लिए उपयोगी है",
    "A practical example":"एक व्यावहारिक उदाहरण",
    "Tips for a better result":"बेहतर परिणाम के लिए सुझाव",
    "Limitations and things to check":"सीमाएँ और जाँचने योग्य बातें",
    "Privacy and file handling":"गोपनीयता और फ़ाइल प्रबंधन",
    "Frequently asked questions":"अक्सर पूछे जाने वाले प्रश्न",
    "Related tools":"संबंधित टूल",
    "Open the free tool":"मुफ़्त टूल खोलें",
    "Read the guide":"गाइड पढ़ें",
    "Open tool":"टूल खोलें",
    "What does this tool do?":"यह टूल क्या करता है?"
  });
    if (locale === "hi") Object.assign(map, {
    "Free · no sign-up · nothing uploaded":"मुफ़्त · साइन-अप नहीं · कोई अपलोड नहीं",
    "Everyday tools.":"रोज़मर्रा के कामों के टूल।",
    "Free online tools.":"मुफ़्त ऑनलाइन टूल।",
    "Zero uploads.":"कोई फ़ाइल अपलोड नहीं होती।",
    "61 free tools for text, images, PDFs, data and calculations. Everything runs on your device, so nothing you paste or open is sent to a server.":"टेक्स्ट, इमेज, PDF, डेटा और गणना के लिए मुफ़्त टूल। सब कुछ आपके डिवाइस पर चलता है; आपकी फ़ाइलें किसी सर्वर पर नहीं भेजी जातीं।",
    "Search 61 tools — try “PDF”, “JSON” or “BMI”":"टूल खोजें — “PDF”, “JSON” या “BMI” आज़माएँ",
    "Browse every tool":"सभी टूल देखें",
    "Filter by category or search by name, task or keyword.":"श्रेणी के अनुसार फ़िल्टर करें या नाम, काम अथवा कीवर्ड से खोजें।",
    "Name A–Z":"नाम A–Z",
    "JavaScript is off, so search and sorting are hidden. All 82 tools are listed below.":"JavaScript बंद है, इसलिए खोज और क्रमबद्ध करने की सुविधा उपलब्ध नहीं है। सभी 82 टूल नीचे दिए गए हैं।",
    "Why QuickTools":"Quicktoolls क्यों चुनें",
    "Small, focused pages instead of an app you have to trust.":"भरोसा करने के लिए किसी बड़े ऐप की जगह सरल और काम-केंद्रित पेज।",
    "Private by design":"डिज़ाइन से ही निजी",
    "Text stays in memory, images are drawn on a canvas and PDFs are edited by an engine served from this site. There is no upload endpoint to leak.":"टेक्स्ट मेमोरी में रहता है, इमेज कैनवास पर प्रोसेस होती हैं और PDF इसी साइट से उपलब्ध इंजन द्वारा संपादित होती हैं। फ़ाइल अपलोड करने का कोई सर्वर एंडपॉइंट नहीं है।",
    "No sign-up, no limits":"साइन-अप नहीं, कोई सीमा नहीं",
    "Open a tool and use it. No account, no email, no daily quota and no download behind a countdown.":"कोई भी टूल खोलें और इस्तेमाल करें। अकाउंट, ईमेल, दैनिक सीमा या डाउनलोड से पहले इंतज़ार की ज़रूरत नहीं।",
    "Fast and responsive":"तेज़ और हर स्क्रीन पर उपयोगी",
    "Static HTML, one small stylesheet and no framework. Every page works on a phone, a tablet and a desktop.":"हल्का HTML, छोटी स्टाइलशीट और बिना किसी भारी फ्रेमवर्क के। हर पेज मोबाइल, टैबलेट और कंप्यूटर पर काम करता है।",
    "Questions, answered":"आपके सवालों के जवाब",
    "The short version before you trust a tool with a file.":"किसी फ़ाइल के साथ टूल इस्तेमाल करने से पहले ज़रूरी जानकारी।",
    "Are all the tools free?":"क्या सभी टूल मुफ़्त हैं?",
    "Yes. Every tool is free to use, with no account, no trial and no paywall. There is nothing to install.":"हाँ। हर टूल मुफ़्त है। अकाउंट, ट्रायल या भुगतान की ज़रूरत नहीं और कुछ इंस्टॉल भी नहीं करना पड़ता।",
    "Are my files uploaded to a server?":"क्या मेरी फ़ाइलें सर्वर पर अपलोड होती हैं?",
    "No. Text, images and PDFs are processed by JavaScript in your browser. The PDF and QR engines are served from this site, not from a third-party CDN, and there is no upload endpoint.":"नहीं। टेक्स्ट, इमेज और PDF आपके ब्राउज़र में JavaScript से प्रोसेस होते हैं। PDF और QR इंजन इसी साइट से मिलते हैं, किसी बाहरी CDN से नहीं; फ़ाइल अपलोड करने का कोई एंडपॉइंट नहीं है।",
    "Do the tools work on a phone or tablet?":"क्या ये टूल मोबाइल या टैबलेट पर काम करते हैं?",
    "Yes. Every page is responsive and the controls are touch friendly. Very large images may take longer on older phones because all processing happens on the device.":"हाँ। हर पेज स्क्रीन के अनुसार ढलता है और कंट्रोल टच के लिए अनुकूल हैं। बड़ी इमेज पुराने फ़ोन पर धीरे प्रोसेस हो सकती हैं क्योंकि सारा काम डिवाइस पर होता है।",
    "Do I need an account?":"क्या मुझे अकाउंट बनाना होगा?",
    "No. There is no sign-up, no login and no email required. Preferences such as the theme and favourites are stored only in your browser.":"नहीं। साइन-अप, लॉगिन या ईमेल की ज़रूरत नहीं। थीम और पसंदीदा टूल जैसी सेटिंग केवल आपके ब्राउज़र में सेव होती हैं।",
    "Can I use the output commercially?":"क्या मैं परिणाम का व्यावसायिक उपयोग कर सकता हूँ?",
    "The text and files you create are yours to use. Make sure you have the rights to the material you put in, especially images, fonts and documents.":"आपके बनाए टेक्स्ट और फ़ाइलों का उपयोग आप कर सकते हैं। लेकिन जो सामग्री आप डालते हैं, विशेषकर इमेज, फ़ॉन्ट और दस्तावेज़, उसके अधिकार आपके पास होने चाहिए।",
    "Why do the tools need JavaScript?":"इन टूल को JavaScript की ज़रूरत क्यों है?",
    "All processing happens in your browser, so JavaScript is the engine. Without it the pages remain readable, but the interactive tools cannot run.":"सारी प्रोसेसिंग आपके ब्राउज़र में होती है, इसलिए JavaScript ज़रूरी है। इसके बिना पेज पढ़े जा सकते हैं, लेकिन इंटरैक्टिव टूल काम नहीं करेंगे।",
    "Free, browser-based tools for text, files, data and everyday calculations. No accounts and no uploads.":"टेक्स्ट, फ़ाइलों, डेटा और रोज़मर्रा की गणना के लिए मुफ़्त ब्राउज़र-आधारित टूल। न अकाउंट चाहिए, न फ़ाइल अपलोड।",
    "100% client-side":"100% आपके डिवाइस पर प्रोसेसिंग",
    "Popular tools":"लोकप्रिय टूल",
    "Site":"वेबसाइट",
    "Terms of use":"उपयोग की शर्तें",
    "Cookie policy":"कुकी नीति",
    "Accessibility":"सुलभता",
    "Disclaimer":"अस्वीकरण",
    "Editorial policy":"संपादकीय नीति"
  });
  map["About this tool"] = ABOUT_LABEL[locale] || "About this tool";

  /* Translate category names, descriptions and category-page interface copy. */
  const sourceCategories = sourceRegistry.catInfo || {};
  const targetCategories = l.categories || {};
  for (const key of Object.keys(sourceCategories)) {
    const source = sourceCategories[key] || {};
    const target = targetCategories[key] || {};
    [["name", "name"], ["short", "short"], ["blurb", "blurb"]].forEach(([fromKey, toKey]) => {
      if (!target[toKey]) return;
      const english = ((QT_LOCALES.en.categories || {})[key] || {})[fromKey];
      for (const from of [source[fromKey], english]) {
        if (!from) continue;
        map[from] = target[toKey];
        map[esc(from)] = esc(target[toKey]);
      }
    });
  }
  Object.assign(map, {
    "Home": locale === "ar" ? "الرئيسية" : locale === "es" ? "Inicio" : locale === "hi" ? "होम" : "Home",
    "Categories": locale === "ar" ? "التصنيفات" : locale === "es" ? "Categorías" : locale === "hi" ? "श्रेणियाँ" : "Categories",
    "All categories": locale === "ar" ? "جميع التصنيفات" : locale === "es" ? "Todas las categorías" : locale === "hi" ? "सभी श्रेणियाँ" : "All categories",
    "Popular tasks": locale === "ar" ? "مهام شائعة" : locale === "es" ? "Tareas habituales" : locale === "hi" ? "लोकप्रिय काम" : "Popular tasks",
    "Not sure where to start?": locale === "ar" ? "لست متأكدًا من أين تبدأ؟" : locale === "es" ? "¿No sabes por dónde empezar?" : locale === "hi" ? "शुरुआत कहाँ से करें, समझ नहीं आ रहा?" : "Not sure where to start?",
    "These are the tools people open most often.": locale === "ar" ? "هذه أكثر الأدوات التي يستخدمها الزوار." : locale === "es" ? "Estas son las herramientas que más suelen utilizar los visitantes." : locale === "hi" ? "ये वे टूल हैं जिन्हें लोग अक्सर इस्तेमाल करते हैं।" : "These are the tools people open most often.",
    "Choosing the right tool": locale === "ar" ? "كيف تختار الأداة المناسبة؟" : locale === "es" ? "Cómo elegir la herramienta adecuada" : locale === "hi" ? "सही टूल कैसे चुनें" : "Choosing the right tool",
    "Other categories": locale === "ar" ? "تصنيفات أخرى" : locale === "es" ? "Otras categorías" : locale === "hi" ? "अन्य श्रेणियाँ" : "Other categories",
    "Jump to another group of tools.": locale === "ar" ? "انتقل إلى مجموعة أخرى من الأدوات." : locale === "es" ? "Explora otro grupo de herramientas." : locale === "hi" ? "टूल के दूसरे समूह पर जाएँ।" : "Jump to another group of tools."
  });

  /* Translate tool names and descriptions in generated cards and tool pages. */
  const toolLocale = TOOL_TRANSLATIONS[locale] || {};
  const translatedTools = toolLocale.tools || {};
  for (const tool of sourceTools) {
    const translated = translatedTools[tool.id];
    if (!translated) continue;
    map[tool.name] = translated[0];
    map[tool.desc] = translated[1];
    if (tool.intro) map[tool.intro] = translated[1];
    /* HTML escapes ampersands and quotes in page copy and metadata. */
    map[esc(tool.name)] = esc(translated[0]);
    map[esc(tool.desc)] = esc(translated[1]);
    if (tool.intro) map[esc(tool.intro)] = esc(translated[1]);
  }

  /* Translate each tool's editorial copy by its stable tool id. */
  const localizedEditorial = CONTENT_TRANSLATIONS[locale] || {};
  const sourceEditorial = sourceRegistry.content || {};
  function addEditorialPhrase(from, to) {
    if (from == null || to == null || !String(from).length) return;
    map[String(from)] = String(to);
    map[esc(String(from))] = esc(String(to));
  }
  for (const tool of sourceTools) {
    const source = sourceEditorial[tool.id];
    const target = localizedEditorial[tool.id];
    if (!source || !target) continue;
    const sourceSteps = String(source.how || "").split("|");
    const targetSteps = Array.isArray(target.how)
      ? target.how
      : (typeof target.how === "string" ? target.how.split("|") : []);
    if (sourceSteps.length === targetSteps.length) {
      sourceSteps.forEach((phrase, index) => addEditorialPhrase(phrase, targetSteps[index]));
    }
    ["who", "ex", "lim"].forEach(key => addEditorialPhrase(source[key], target[key]));
    retainedFaqPairs(source, target).forEach(entry => {
      if (!Array.isArray(entry.target)) return;
      addEditorialPhrase(entry.source[0], entry.target[0]);
      addEditorialPhrase(entry.source[1], entry.target[1]);
    });
  }

  /* Keep the Data URI FAQ aligned even if source copy changes punctuation or casing. */
  const dataUriFaq = localizedEditorial["image-to-base64"] && localizedEditorial["image-to-base64"].faq;
  if (Array.isArray(dataUriFaq) && dataUriFaq[0]) {
    addEditorialPhrase("When should I use a data URI?", dataUriFaq[0][0]);
    addEditorialPhrase("For small, rarely changed assets such as icons or a logo in an email. Use a normal file for anything large.", dataUriFaq[0][1]);
  }

  /* Additional original guidance (tips and extra FAQs) lives in content-seo.js. */
  const seoLocale = (sourceRegistry.contentSeo || {})[locale] || {};
  const seoEnglish = (sourceRegistry.contentSeo || {}).en || {};
  for (const id of Object.keys(seoEnglish)) {
    const source = seoEnglish[id] || {};
    const target = seoLocale[id] || {};
    if (Array.isArray(source.tips) && Array.isArray(target.tips)) {
      source.tips.forEach((tip, index) => {
        if (target.tips[index]) addEditorialPhrase(tip, target.tips[index]);
      });
    }
    if (Array.isArray(source.faqAdd) && Array.isArray(target.faqAdd)) {
      source.faqAdd.forEach((pair, index) => {
        const localized = target.faqAdd[index];
        if (Array.isArray(pair) && Array.isArray(localized)) {
          addEditorialPhrase(pair[0], localized[0]);
          addEditorialPhrase(pair[1], localized[1]);
        }
      });
    }
  }
  const goodToKnow = { ar: "معلومات مفيدة", es: "Conviene saber", hi: "जानने योग्य बातें" };
  if (goodToKnow[locale]) map["Good to know"] = goodToKnow[locale];

  /* Common editorial labels on every tool detail page. */
  if (locale === "ar") {
    Object.assign(map, {
      "WhatsApp Chat Analyzer": "محلل محادثات واتساب",
      "WhatsApp Chat Analyzer & Wrapped 2026": "محلل محادثات واتساب وملخص 2026",
      "Analyze WhatsApp group chats, find funny awards and create a shareable Wrapped story. Private, free and processed on your device.": "حلّل محادثات مجموعات واتساب، واكتشف الألقاب المضحكة وأنشئ ملخصاً قابلاً للمشاركة. مجاني وخاص وتتم معالجته على جهازك.",
      "Discover who chats the most, peak group hours and funny awards. Create a shareable chat summary — your messages stay on your device.": "اكتشف أكثر شخص يرسل الرسائل وأوقات نشاط القروب والألقاب المضحكة. أنشئ ملخصاً لمشاركته مع أصدقائك — وتبقى محادثاتك على جهازك.",
      "Privacy · Chat": "الخصوصية · المحادثات",
      "How to use it": "طريقة الاستخدام",
      "Who it helps": "لمن تفيد هذه الأداة",
      "Worked example": "مثال عملي",
      "Limitations": "القيود",
      "Privacy": "الخصوصية",
      "FAQ": "الأسئلة الشائعة",
      "Quick facts": "معلومات سريعة",
      "Related tools": "أدوات ذات صلة",
      "More tools for the same kind of job.": "أدوات أخرى لمهام مشابهة.",
      "Category": "التصنيف",
      "Works on": "تعمل على",
      "Phone, tablet and desktop": "الهاتف والجهاز اللوحي والكمبيوتر",
      "Account": "الحساب",
      "Not required": "غير مطلوب",
      "Price": "السعر",
      "Free": "مجانية",
      "Data": "البيانات",
      "Stays on your device": "تبقى على جهازك",
      "Updated": "آخر تحديث",
      "Loading the tool…": "جارٍ تحميل الأداة…",
      "This tool needs JavaScript. Everything still runs on your device.": "تحتاج هذه الأداة إلى JavaScript. وتتم المعالجة على جهازك.",
      "Skip to content": "انتقل إلى المحتوى",
      "Free Online Tool": "أداة مجانية عبر الإنترنت",
      "No sign-up": "لا يتطلب التسجيل",
      "Runs on your device": "تعمل على جهازك"
    });
  }

  /* Shared editorial headings and facts for every supported language. */
  const editorialLabels = {
    fr: ["Comment l’utiliser","À qui s’adresse cet outil","Exemple pratique","Limites","Confidentialité","FAQ","Informations clés","Outils associés","D’autres outils pour des tâches similaires.","Catégorie","Compatible avec","Téléphone, tablette et ordinateur","Compte","Non requis","Prix","Gratuit","Données","Reste sur votre appareil","Mis à jour","Chargement de l’outil…","Cet outil nécessite JavaScript. Tout fonctionne sur votre appareil.","Aller au contenu","Outil gratuit en ligne","Sans inscription","Fonctionne sur votre appareil"],
    es: ["Cómo usarla","A quién ayuda","Ejemplo práctico","Limitaciones","Privacidad","Preguntas frecuentes","Datos rápidos","Herramientas relacionadas","Más herramientas para tareas similares.","Categoría","Compatible con","Teléfono, tableta y ordenador","Cuenta","No se requiere","Precio","Gratis","Datos","Permanece en tu dispositivo","Actualizado","Cargando la herramienta…","Esta herramienta necesita JavaScript. Todo sigue funcionando en tu dispositivo.","Saltar al contenido","Herramienta gratuita en línea","Sin registro","Funciona en tu dispositivo"],
    de: ["Anleitung","Für wen ist das hilfreich","Praktisches Beispiel","Einschränkungen","Datenschutz","FAQ","Kurzinfos","Ähnliche Tools","Weitere Tools für ähnliche Aufgaben.","Kategorie","Funktioniert auf","Telefon, Tablet und Desktop","Konto","Nicht erforderlich","Preis","Kostenlos","Daten","Bleiben auf deinem Gerät","Aktualisiert","Tool wird geladen…","Dieses Tool benötigt JavaScript. Alles läuft weiterhin auf deinem Gerät.","Zum Inhalt springen","Kostenloses Online-Tool","Keine Anmeldung","Läuft auf deinem Gerät"],
    pt: ["Como usar","A quem ajuda","Exemplo prático","Limitações","Privacidade","Perguntas frequentes","Informações rápidas","Ferramentas relacionadas","Mais ferramentas para tarefas semelhantes.","Categoria","Funciona em","Telemóvel, tablet e computador","Conta","Não é necessário","Preço","Gratuito","Dados","Permanecem no seu dispositivo","Atualizado","A carregar a ferramenta…","Esta ferramenta precisa de JavaScript. Tudo continua a funcionar no seu dispositivo.","Ir para o conteúdo","Ferramenta online gratuita","Sem registo","Funciona no seu dispositivo"],
    tr: ["Nasıl kullanılır","Kimler için yararlı","Uygulamalı örnek","Sınırlamalar","Gizlilik","SSS","Hızlı bilgiler","İlgili araçlar","Benzer işler için diğer araçlar.","Kategori","Çalıştığı cihazlar","Telefon, tablet ve bilgisayar","Hesap","Gerekli değil","Fiyat","Ücretsiz","Veriler","Cihazınızda kalır","Güncellendi","Araç yükleniyor…","Bu araç JavaScript gerektirir. Her şey yine cihazınızda çalışır.","İçeriğe geç","Ücretsiz çevrimiçi araç","Kayıt gerekmez","Cihazınızda çalışır"],
    hi: ["इस्तेमाल कैसे करें","किनके लिए उपयोगी","उदाहरण","सीमाएँ","गोपनीयता","अक्सर पूछे जाने वाले प्रश्न","त्वरित जानकारी","संबंधित टूल","इसी तरह के कामों के लिए अन्य टूल।","श्रेणी","इन पर काम करता है","फ़ोन, टैबलेट और डेस्कटॉप","खाता","आवश्यक नहीं","कीमत","निःशुल्क","डेटा","आपके डिवाइस पर रहता है","अपडेट किया गया","टूल लोड हो रहा है…","इस टूल के लिए JavaScript ज़रूरी है। सब कुछ आपके डिवाइस पर ही चलता है।","मुख्य सामग्री पर जाएँ","मुफ़्त ऑनलाइन टूल","साइन अप ज़रूरी नहीं","आपके डिवाइस पर चलता है"],
    zh: ["使用方法","适用人群","操作示例","限制","隐私","常见问题","快速信息","相关工具","适用于类似任务的其他工具。","类别","适用设备","手机、平板电脑和桌面设备","账户","无需","价格","免费","数据","保留在你的设备上","更新日期","正在加载工具…","此工具需要 JavaScript。所有处理仍在你的设备上进行。","跳转到正文","免费在线工具","无需注册","在你的设备上运行"],
    ja: ["使い方","対象となるユーザー","使用例","制限事項","プライバシー","よくある質問","基本情報","関連ツール","同じような作業に使えるツール。","カテゴリ","対応環境","スマートフォン、タブレット、デスクトップ","アカウント","不要","価格","無料","データ","端末内に保存","更新日","ツールを読み込み中…","このツールにはJavaScriptが必要です。処理はすべて端末内で行われます。","本文へ移動","無料オンラインツール","登録不要","端末内で動作"],
    ko: ["사용 방법","추천 사용자","사용 예시","제한 사항","개인정보 보호","자주 묻는 질문","빠른 정보","관련 도구","비슷한 작업을 위한 다른 도구입니다.","분류","지원 기기","휴대전화, 태블릿 및 데스크톱","계정","필요 없음","가격","무료","데이터","기기에 저장됩니다","업데이트","도구를 불러오는 중…","이 도구는 JavaScript가 필요합니다. 모든 처리는 기기에서 이루어집니다.","본문으로 건너뛰기","무료 온라인 도구","가입 불필요","기기에서 실행"],
    ru: ["Как пользоваться","Кому пригодится","Пример","Ограничения","Конфиденциальность","Частые вопросы","Краткие сведения","Похожие инструменты","Другие инструменты для похожих задач.","Категория","Работает на","Телефон, планшет и компьютер","Аккаунт","Не требуется","Цена","Бесплатно","Данные","Остаются на вашем устройстве","Обновлено","Загрузка инструмента…","Для работы инструмента нужен JavaScript. Все операции выполняются на вашем устройстве.","Перейти к содержимому","Бесплатный онлайн-инструмент","Без регистрации","Работает на вашем устройстве"],
    id: ["Cara menggunakan","Untuk siapa","Contoh penggunaan","Batasan","Privasi","Pertanyaan umum","Info singkat","Alat terkait","Alat lain untuk pekerjaan serupa.","Kategori","Berjalan di","Ponsel, tablet, dan desktop","Akun","Tidak diperlukan","Harga","Gratis","Data","Tetap di perangkat Anda","Diperbarui","Memuat alat…","Alat ini memerlukan JavaScript. Semua proses tetap berjalan di perangkat Anda.","Lewati ke konten","Alat online gratis","Tanpa pendaftaran","Berjalan di perangkat Anda"],
    bn: ["ব্যবহারের নিয়ম","কার জন্য উপযোগী","ব্যবহারিক উদাহরণ","সীমাবদ্ধতা","গোপনীয়তা","সাধারণ প্রশ্ন","দ্রুত তথ্য","সম্পর্কিত টুল","একই ধরনের কাজের জন্য আরও টুল।","বিভাগ","যেখানে কাজ করে","ফোন, ট্যাবলেট ও ডেস্কটপ","অ্যাকাউন্ট","প্রয়োজন নেই","মূল্য","বিনামূল্যে","ডেটা","আপনার ডিভাইসেই থাকে","আপডেট করা হয়েছে","টুল লোড হচ্ছে…","এই টুলের জন্য JavaScript দরকার। সবকিছু আপনার ডিভাইসেই চলে।","মূল কনটেন্টে যান","বিনামূল্যের অনলাইন টুল","নিবন্ধন দরকার নেই","আপনার ডিভাইসে চলে"],
    ur: ["استعمال کا طریقہ","کن لوگوں کے لیے مفید","عملی مثال","حدود","رازداری","اکثر پوچھے گئے سوالات","مختصر معلومات","متعلقہ ٹولز","اسی طرح کے کاموں کے لیے مزید ٹولز۔","زمرہ","دستیاب آلات","فون، ٹیبلٹ اور ڈیسک ٹاپ","اکاؤنٹ","ضروری نہیں","قیمت","مفت","ڈیٹا","آپ کے آلے پر رہتا ہے","اپ ڈیٹ شدہ","ٹول لوڈ ہو رہا ہے…","اس ٹول کے لیے JavaScript ضروری ہے۔ تمام کارروائی آپ کے آلے پر ہوتی ہے۔","مواد پر جائیں","مفت آن لائن ٹول","رجسٹریشن ضروری نہیں","آپ کے آلے پر چلتا ہے"]
  };
  const editorialKeys = ["How to use it","Who it helps","Worked example","Limitations","Privacy","FAQ","Quick facts","Related tools","More tools for the same kind of job.","Category","Works on","Phone, tablet and desktop","Account","Not required","Price","Free","Data","Stays on your device","Updated","Loading the tool…","This tool needs JavaScript. Everything still runs on your device.","Skip to content","Free Online Tool","No sign-up","Runs on your device"];
  if (editorialLabels[locale]) {
    editorialKeys.forEach((key, index) => { map[key] = editorialLabels[locale][index]; });
  }

  /* Translate the Arabic source category labels into the selected locale. */
  const categorySource = {
    text: ["أدوات النصوص", "النصوص"],
    dev: ["أدوات المطورين", "المطورون"],
    calc: ["الحاسبات", "الحسابات"],
    conv: ["محولات الوحدات", "التحويل"],
    time: ["أدوات التاريخ والوقت", "التاريخ والوقت"],
    design: ["أدوات الألوان والتصميم", "التصميم"],
    image: ["أدوات الصور", "الصور"],
    pdf: ["أدوات PDF", "PDF"],
    data: ["أدوات البيانات وCSV", "البيانات"],
    life: ["أدوات يومية", "يوميّات"],
    productivity: ["أدوات الإنتاجية", "الإنتاجية"]
  };
  const categoryLabels = l.categories || {};
  const categoryBlurbsSource = {
    text: "عدّ النصوص ونظّفها وحوّلها وقارن بينها وحلّلها بسهولة.",
    dev: "أدوات JSON وBase64 والتجزئة والتعبيرات النمطية والروابط والطوابع الزمنية.",
    calc: "حاسبات النسب المئوية والمال والصحة والإحصائيات مع توضيح خطوات الحساب.",
    conv: "حوّل وحدات الطول والكتلة والحرارة والبيانات والطاقة وغيرها بدقة.",
    time: "احسب الأعمار وفروق التواريخ والمناطق الزمنية وأيام العمل والعد التنازلي.",
    design: "حوّل الألوان وأنشئ لوحات لونية وتدرجات وظلال CSS.",
    image: "اضغط الصور وغيّر أحجامها واقصصها وحوّل صور HEIC وHEIF إلى JPG على جهازك.",
    pdf: "نظّم صفحات PDF ووقّعها وادمجها واضغطها واستخرج النص منها باستخدام OCR وحوّل صفحاتها إلى JPG وأنشئها من المتصفح.",
    data: "استعرض ملفات CSV وحوّل البيانات بين CSV وJSON.",
    life: "أنشئ كلمات مرور ورموز QR واختيارات عشوائية واستخدم النطق في المتصفح.",
    productivity: "مؤقتات وقوائم مهام تساعدك على التركيز وإنجاز أعمالك."
  };
  Object.keys(categorySource).forEach(function (key) {
    const translated = categoryLabels[key];
    if (!translated) return;
    map[categorySource[key][0]] = translated.name;
    map[categorySource[key][1]] = translated.short;
    if (translated.blurb && categoryBlurbsSource[key]) map[categoryBlurbsSource[key]] = translated.blurb;
  });

  if (locale === "ar") {
    Object.assign(map, {
      "Are all the tools free?": "هل جميع الأدوات مجانية؟",
      "Yes. Every tool is free to use, with no account, no trial and no paywall. There is nothing to install.": "نعم. جميع الأدوات مجانية، ولا تحتاج إلى حساب أو تجربة أو اشتراك مدفوع، ولا يلزم تثبيت أي شيء.",
      "Are my files uploaded to a server?": "هل تُرفع ملفاتي إلى خادم؟",
      "No. Text, images and PDFs are processed by JavaScript in your browser. The PDF and QR engines are served from this site, not from a third-party CDN, and there is no upload endpoint.": "لا. تتم معالجة النصوص والصور وملفات PDF باستخدام JavaScript داخل متصفحك. وتُحمّل محركات PDF ورموز QR من الموقع نفسه، ولا توجد نقطة لرفع الملفات.",
      "Do the tools work on a phone or tablet?": "هل تعمل الأدوات على الهاتف والجهاز اللوحي؟",
      "Yes. Every page is responsive and the controls are touch friendly. Very large images may take longer on older phones because all processing happens on the device.": "نعم. صفحات الموقع متجاوبة وأزرارها مناسبة للمس. وقد تستغرق الصور الكبيرة وقتًا أطول على الهواتف القديمة لأن المعالجة تتم على الجهاز.",
      "Do I need an account?": "هل أحتاج إلى حساب؟",
      "No. There is no sign-up, no login and no email required. Preferences such as the theme and favourites are stored only in your browser.": "لا. لا يلزم التسجيل أو تسجيل الدخول أو إدخال بريد إلكتروني. وتُحفظ تفضيلات مثل المظهر والأدوات المفضلة في متصفحك فقط.",
      "Can I use the output commercially?": "هل يمكنني استخدام النتائج لأغراض تجارية؟",
      "The text and files you create are yours to use. Make sure you have the rights to the material you put in, especially images, fonts and documents.": "يمكنك استخدام النصوص والملفات التي تنشئها. تأكد من امتلاكك حقوق المواد التي تدخلها، خصوصًا الصور والخطوط والمستندات.",
      "Why do the tools need JavaScript?": "لماذا تحتاج الأدوات إلى JavaScript؟",
      "All processing happens in your browser, so JavaScript is the engine. Without it the pages remain readable, but the interactive tools cannot run.": "تتم جميع عمليات المعالجة داخل متصفحك، لذا تُعد JavaScript المحرك الأساسي. من دونها تبقى الصفحات قابلة للقراءة، لكن الأدوات التفاعلية لن تعمل.",
      "Summary:": "الملخص:",
      "the tools run in your browser. Your text, images and PDFs are not uploaded to Quicktoolls. There are no accounts, no analytics, no advertising and no cookies set by this site at the time of publication.":
        "تعمل الأدوات في متصفحك. لا تُرفع النصوص أو الصور أو ملفات PDF إلى Quicktoolls. لا توجد حسابات أو أدوات تحليل أو إعلانات أو ملفات تعريف ارتباط يضعها الموقع وقت نشر هذه السياسة.",
      "Files and text you use in a tool": "الملفات والنصوص التي تستخدمها في إحدى الأدوات",
      "Text is processed in memory by JavaScript in the page. Images are decoded by your browser and redrawn on a canvas. PDFs are read with an open-source engine that is served from this site, not from a third party. None of these operations sends the content to a server operated by Quicktoolls, because no such upload endpoint exists.":
        "تُعالَج النصوص في ذاكرة JavaScript داخل الصفحة. ويفك متصفحك ترميز الصور ثم يعيد رسمها على لوحة رسم (Canvas). وتُقرأ ملفات PDF باستخدام محرك مفتوح المصدر مستضاف في هذا الموقع، وليس لدى جهة خارجية. لا ترسل أي من هذه العمليات المحتوى إلى خادم تديره Quicktoolls، لأنه لا توجد نقطة مخصصة لرفع الملفات.",
      "Data stored on your device": "البيانات المخزنة على جهازك",
      "Quicktoolls uses your browser's local storage for a small number of preferences:":
        "تستخدم Quicktoolls مساحة التخزين المحلية في متصفحك لحفظ عدد محدود من التفضيلات:",
      "whether you chose the light or dark theme.": "ما إذا كنت قد اخترت المظهر الفاتح أو الداكن.",
      "the list of tools you marked as favourites.": "قائمة الأدوات التي أضفتها إلى المفضلة.",
      "the tasks in the checklist tool, if you use it.": "المهام الموجودة في أداة قائمة التحقق، إذا كنت تستخدمها.",
      "These values stay on your device. They are not transmitted, not synced and not linked to an identity. You can remove them at any time by clearing site data for this domain in your browser settings.":
        "تبقى هذه البيانات على جهازك. ولا يتم إرسالها أو مزامنتها أو ربطها بهويتك. ويمكنك حذفها في أي وقت من خلال مسح بيانات هذا الموقع من إعدادات المتصفح.",
      "Cookies": "ملفات تعريف الارتباط",
      "Quicktoolls does not set cookies. If that changes, this page and the cookie policy will be updated before the change goes live.":
        "لا تقوم Quicktoolls بإنشاء ملفات تعريف ارتباط. وإذا تغير ذلك، فسيتم تحديث هذه الصفحة وسياسة ملفات تعريف الارتباط قبل تطبيق التغيير.",
      "Advertising and Google AdSense": "الإعلانات وGoogle AdSense",
      "Advertising is currently disabled. If Google AdSense is enabled in a future release, Google and its advertising partners may process device or usage information and may use cookies or similar local storage for ad delivery, frequency capping, measurement or personalization. Personalized ads use previous activity or inferred interests; non-personalized ads use contextual information but may still require cookies or local storage for frequency capping and aggregated reporting.":
        "الإعلانات معطلة حاليًا. إذا تمت إضافة Google AdSense في إصدار مستقبلي، فقد تعالج Google وشركاؤها الإعلانيون معلومات الجهاز أو الاستخدام، وقد يستخدمون ملفات تعريف الارتباط أو مساحة تخزين محلية مشابهة لعرض الإعلانات وتحديد معدل تكرار ظهورها وقياس أدائها أو تخصيصها. تعتمد الإعلانات المخصصة على النشاط السابق أو الاهتمامات المستنتجة، بينما تعتمد الإعلانات غير المخصصة على سياق الصفحة، ولكنها قد تحتاج أيضًا إلى ملفات تعريف الارتباط أو التخزين المحلي لتحديد التكرار وإعداد التقارير المجمعة.",
      "For visitors in the European Economic Area, the United Kingdom and Switzerland, advertising will not be enabled until an appropriate consent flow is configured. A Google-certified consent management platform integrated with the applicable IAB Europe Transparency and Consent Framework may be required for relevant Google ad serving options. This project does not claim that its static placeholder is a certified CMP.":
        "بالنسبة للزوار في المنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا، لن يتم تفعيل الإعلانات حتى إعداد آلية مناسبة للحصول على الموافقة. وقد تتطلب بعض خيارات عرض إعلانات Google استخدام منصة معتمدة لإدارة الموافقة، ومتكاملة مع إطار الشفافية والموافقة المعمول به لدى IAB Europe. ولا يدّعي هذا المشروع أن نموذج الموافقة الثابت الموجود فيه منصة معتمدة لإدارة الموافقة.",
      "Third-party requests": "طلبات الجهات الخارجية",
      "The site loads its own CSS, JavaScript and the bundled PDF and QR engines from the same origin. It does not use a CDN, web fonts, analytics scripts, tracking pixels or social embeds. The only third party involved in a normal visit is the hosting provider (for example GitHub Pages), which may keep standard server logs such as IP addresses for security and abuse prevention.":
        "يحمّل الموقع ملفات CSS وJavaScript ومحركات PDF وQR المضمنة فيه من نفس المصدر. ولا يستخدم شبكة توصيل محتوى (CDN)، أو خطوط ويب، أو نصوصًا برمجية للتحليلات، أو وحدات تتبع، أو محتوى مضمّنًا من الشبكات الاجتماعية. الجهة الخارجية الوحيدة المشاركة في الزيارة العادية هي مزود الاستضافة، مثل GitHub Pages، الذي قد يحتفظ بسجلات الخادم المعتادة، مثل عناوين IP، لأغراض الأمان ومنع إساءة الاستخدام.",
      "Clipboard and downloads": "الحافظة والتنزيلات",
      "Copy buttons use the Clipboard API only after you click them. Downloads are created from a temporary in-memory URL on your device and are not routed through a server.":
        "لا تستخدم أزرار النسخ واجهة الحافظة (Clipboard API) إلا بعد النقر عليها. ويتم إنشاء الملفات التي تنزّلها باستخدام رابط مؤقت في ذاكرة جهازك، ولا تمر عبر أي خادم.",
      "Children": "الأطفال",
      "The site is a general-purpose utility and is not directed at children. It collects no personal information from anyone.":
        "الموقع عبارة عن مجموعة أدوات للاستخدام العام، وليس موجهًا للأطفال. ولا يجمع أي معلومات شخصية من أي مستخدم.",
      "Your rights": "حقوقك",
      "Because Quicktoolls holds no personal data on a server, there is no server-side profile to access, correct or delete. The data described above is under your control in your browser and can be erased by clearing site data.":
        "نظرًا لأن Quicktoolls لا يحتفظ بأي بيانات شخصية على خادم، فلا يوجد ملف شخصي على الخادم يمكنك الوصول إليه أو تصحيحه أو حذفه. وتبقى البيانات الموضحة أعلاه تحت سيطرتك في متصفحك، ويمكنك حذفها بمسح بيانات الموقع.",
      "Changes": "التغييرات",
      "If the way the site handles data changes, this page will be updated and the change will be described in the project changelog. The date below reflects the last revision.":
        "إذا تغيرت طريقة تعامل الموقع مع البيانات، فسيتم تحديث هذه الصفحة وتوضيح التغيير في سجل تحديثات المشروع. ويشير التاريخ أدناه إلى آخر مراجعة للسياسة.",
      "Questions about privacy can be sent to {{EMAIL_REF}}.":
        "للاستفسارات المتعلقة بالخصوصية، يمكنك مراسلتنا عبر {{EMAIL_REF}}."
    });
  }

  if (locale === "ar") {
    Object.assign(map, {
      "Free online tools, built for privacy and speed": "أدوات مجانية عبر الإنترنت، سريعة وتراعي خصوصيتك",
      "Small, focused pages instead of an app you have to trust.": "صفحات بسيطة ومخصصة بدلًا من تطبيق كامل عليك الوثوق به.",
      "Private by design": "الخصوصية جزء من التصميم",
      "Text is processed in your browser's memory, images are handled on a canvas, and PDF files use an engine served from this site. Your files are processed on your device, not uploaded to Quicktoolls.": "تُعالج النصوص في ذاكرة متصفحك، وتُعالج الصور على لوحة رسم (Canvas)، وتستخدم ملفات PDF محركًا مستضافًا على هذا الموقع. تتم معالجة ملفاتك على جهازك ولا تُرفع إلى خوادم Quicktoolls.",
      "No account. No daily quota.": "دون حساب أو حصة استخدام يومية",
      "Open a tool and get started. No sign-up, email address or account is required, and there is no daily usage quota or countdown before downloads.": "افتح الأداة وابدأ مباشرة. لا يلزم التسجيل أو إدخال بريد إلكتروني أو إنشاء حساب، ولا توجد حصة يومية للاستخدام أو مهلة انتظار قبل التنزيل.",
      "Fast on every screen": "سريعة على جميع الأجهزة",
      "Lightweight, static pages load quickly without a large app framework. Use Quicktoolls on your phone, tablet or desktop.": "تُحمّل صفحات الموقع الثابتة والخفيفة بسرعة دون الحاجة إلى إطار عمل ضخم. استخدم Quicktoolls على الهاتف أو الجهاز اللوحي أو الكمبيوتر.",
      "Everyday tools.": "أدوات يومية لإنجاز مهامك.",
      "Zero uploads.": "دون رفع ملفات.",
      "Free online tools.": "أدوات مجانية عبر الإنترنت.",
      "Free · no sign-up · nothing uploaded": "مجانية · دون تسجيل · دون رفع ملفات",
      [sourceTools.length + " free tools for text, images, PDFs, data and calculations. Everything runs on your device, so nothing you paste or open is sent to a server."]: sourceTools.length + " أداة مجانية للنصوص والصور وملفات PDF والبيانات والحسابات. تتم المعالجة على جهازك، ولا يُرسل ما تلصقه أو تفتحه إلى خادم.",
      ["Search " + sourceTools.length + " tools — try “PDF”, “JSON” or “BMI”"]: "ابحث بين " + sourceTools.length + " أداة — جرّب PDF أو JSON أو BMI",
      "Browse every tool": "تصفح جميع الأدوات",
      "Filter by category or search by name, task or keyword.": "صفِّ الأدوات حسب التصنيف أو ابحث بالاسم أو المهمة أو الكلمة المفتاحية.",
      "Name A–Z": "الاسم من أ إلى ي",
      [sourceTools.length + " tools"]: sourceTools.length + " أداة",
      " tools</span>": " أدوات</span>",
      " uploads</span>": " ملفات مرفوعة</span>",
      " accounts</span>": " حسابات</span>",
      " categories</span>": " تصنيفًا</span>",
      "Questions, answered": "إجابات عن أسئلتك",
      "The short version before you trust a tool with a file.": "إليك ما تحتاج إلى معرفته قبل استخدام أدواتنا مع ملفاتك."
    });
  }

  if (locale === "es") {
    Object.assign(map, {
      "WhatsApp Chat Analyzer": "Analizador de chats de WhatsApp",
      "WhatsApp Chat Analyzer & Wrapped 2026": "Analizador de chats de WhatsApp y Wrapped 2026",
      "Analyze WhatsApp group chats, find funny awards and create a shareable Wrapped story. Private, free and processed on your device.": "Analiza chats de grupos de WhatsApp, descubre premios divertidos y crea un resumen para compartir. Gratis, privado y procesado en tu dispositivo.",
      "Discover who chats the most, peak group hours and funny awards. Create a shareable chat summary — your messages stay on your device.": "Descubre quién habla más, las horas de mayor actividad y premios divertidos. Crea un resumen para compartir: tus mensajes permanecen en tu dispositivo.",
      "Privacy · Chat": "Privacidad · Chats",
      "Free online tools, built for privacy and speed": "Herramientas online gratuitas, rápidas y diseñadas para proteger tu privacidad",
      "Small, focused pages instead of an app you have to trust.": "Páginas sencillas y específicas, en lugar de una aplicación en la que tengas que confiar.",
      "Private by design": "Privacidad desde el diseño",
      "Text is processed in your browser's memory, images are handled on a canvas, and PDF files use an engine served from this site. Your files are processed on your device, not uploaded to Quicktoolls.": "El texto se procesa en la memoria de tu navegador, las imágenes se trabajan en un lienzo (Canvas) y los archivos PDF utilizan un motor alojado en este sitio. Tus archivos se procesan en tu dispositivo y no se suben a los servidores de Quicktoolls.",
      "No account. No daily quota.": "Sin cuenta y sin cuota diaria",
      "Open a tool and get started. No sign-up, email address or account is required, and there is no daily usage quota or countdown before downloads.": "Abre una herramienta y empieza. No necesitas registrarte, facilitar tu correo ni crear una cuenta. Tampoco hay un límite diario de uso ni una espera antes de descargar.",
      "Fast on every screen": "Rápido en cualquier dispositivo",
      "Lightweight, static pages load quickly without a large app framework. Use Quicktoolls on your phone, tablet or desktop.": "Las páginas estáticas y ligeras cargan rápidamente sin un gran framework. Utiliza Quicktoolls en tu móvil, tableta u ordenador.",
      "Everyday tools.": "Herramientas para cada día.",
      "Zero uploads.": "Sin subir archivos.",
      "Free online tools.": "Herramientas online gratis.",
      "Free · no sign-up · nothing uploaded": "Gratis · sin registro · sin subir archivos",
      [sourceTools.length + " free tools for text, images, PDFs, data and calculations. Everything runs on your device, so nothing you paste or open is sent to a server."]: sourceTools.length + " herramientas gratuitas para texto, imágenes, PDF, datos y cálculos. Todo se procesa en tu dispositivo, sin enviar a un servidor el contenido que pegas o abres.",
      ["Search " + sourceTools.length + " tools — try “PDF”, “JSON” or “BMI”"]: "Buscar entre " + sourceTools.length + " herramientas — prueba PDF, JSON o BMI",
      "Browse every tool": "Explora todas las herramientas",
      "Filter by category or search by name, task or keyword.": "Filtra por categoría o busca por nombre, tarea o palabra clave.",
      "Name A–Z": "Nombre de A a Z",
      [sourceTools.length + " tools"]: sourceTools.length + " herramientas",
      " tools</span>": " herramientas</span>",
      " uploads</span>": " cargas</span>",
      " accounts</span>": " cuentas</span>",
      " categories</span>": " categorías</span>",
      "Questions, answered": "Resolvemos tus preguntas",
      "The short version before you trust a tool with a file.": "Lo esencial que debes saber antes de utilizar una herramienta con tus archivos.",
      "Are all the tools free?": "¿Todas las herramientas son gratuitas?",
      "Yes. Every tool is free to use, with no account, no trial and no paywall. There is nothing to install.": "Sí. Todas las herramientas son gratuitas, sin cuenta, período de prueba ni pago. No necesitas instalar nada.",
      "Are my files uploaded to a server?": "¿Se suben mis archivos a un servidor?",
      "No. Text, images and PDFs are processed by JavaScript in your browser. The PDF and QR engines are served from this site, not from a third-party CDN, and there is no upload endpoint.": "No. El texto, las imágenes y los PDF se procesan con JavaScript en tu navegador. Los motores de PDF y QR se sirven desde este sitio, no desde una CDN externa, y no existe un punto de carga de archivos.",
      "Do the tools work on a phone or tablet?": "¿Funcionan las herramientas en un móvil o una tableta?",
      "Yes. Every page is responsive and the controls are touch friendly. Very large images may take longer on older phones because all processing happens on the device.": "Sí. Todas las páginas se adaptan a móviles y tabletas, y los controles son fáciles de usar con los dedos. Las imágenes muy grandes pueden tardar más en teléfonos antiguos porque todo el procesamiento se realiza en el dispositivo.",
      "Do I need an account?": "¿Necesito una cuenta?",
      "No. There is no sign-up, no login and no email required. Preferences such as the theme and favourites are stored only in your browser.": "No. No necesitas registrarte, iniciar sesión ni facilitar tu correo electrónico. Las preferencias, como el tema y los favoritos, se guardan únicamente en tu navegador.",
      "Can I use the output commercially?": "¿Puedo utilizar los resultados con fines comerciales?",
      "The text and files you create are yours to use. Make sure you have the rights to the material you put in, especially images, fonts and documents.": "Puedes utilizar los textos y archivos que crees. Asegúrate de tener los derechos del material que introduces, especialmente imágenes, fuentes y documentos.",
      "Why do the tools need JavaScript?": "¿Por qué necesitan JavaScript las herramientas?",
      "All processing happens in your browser, so JavaScript is the engine. Without it the pages remain readable, but the interactive tools cannot run.": "Todo el procesamiento tiene lugar en tu navegador, por lo que JavaScript es esencial. Sin él, las páginas seguirán siendo legibles, pero las herramientas interactivas no funcionarán."
    });
  }

  if (locale === "ar") {
    Object.assign(map, {
      "Home": "الرئيسية",
      "Categories": "التصنيفات",
      "All categories": "جميع التصنيفات",
      "Popular tools": "أدوات شائعة",
      "Quick links to useful free online tools.": "روابط سريعة إلى أدوات مجانية مفيدة عبر الإنترنت.",
      "Free online tools for everyday tasks": "أدوات مجانية عبر الإنترنت لمهامك اليومية",
      "Find the right tool, learn what it does and move between related tasks.": "اعثر على الأداة المناسبة، وتعرّف على وظيفتها، وانتقل بسهولة بين المهام المرتبطة.",
      "Quicktoolls brings together free online tools for text editing, developer utilities, calculators, unit conversion, date and time, image editing, PDF tasks and data conversion. Each tool has its own page with practical instructions, clear limitations and links to related tools. Processing takes place in your browser for supported tasks, so your files are not uploaded to Quicktoolls.": "يجمع Quicktoolls أدوات مجانية عبر الإنترنت لتحرير النصوص ومهام المطورين والحسابات وتحويل الوحدات والتاريخ والوقت وتعديل الصور وملفات PDF وتحويل البيانات. لكل أداة صفحة مستقلة تتضمن إرشادات عملية وقيود الاستخدام وروابط إلى أدوات ذات صلة. تتم معالجة المهام المدعومة داخل متصفحك، لذلك لا تُرفع ملفاتك إلى Quicktoolls.",
      "Explore the": "استكشف",
      "all tool categories": "جميع تصنيفات الأدوات",
      "Site": "الموقع",
      "Terms of use": "شروط الاستخدام",
      "Cookie policy": "سياسة ملفات تعريف الارتباط",
      "Accessibility": "إمكانية الوصول",
      "Disclaimer": "إخلاء المسؤولية",
      "Editorial policy": "السياسة التحريرية",
      "Free, browser-based tools for text, files, data and everyday calculations. No accounts and no uploads.": "أدوات مجانية تعمل في المتصفح للنصوص والملفات والبيانات والحسابات اليومية، دون حسابات أو رفع للملفات.",
      "100% client-side": "تعمل بالكامل على جهازك",
      "Free to use. Not affiliated with Google.": "مجانية الاستخدام. ولسنا تابعين لشركة Google.",
      "Built with plain HTML, CSS and JavaScript.": "مبنيّة باستخدام HTML وCSS وJavaScript.",
      "Files you open are read by your browser and processed on this device. They are not uploaded to Quicktoolls or to any third party. Closing the tab discards them.": "يقرأ متصفحك الملفات التي تفتحها ويعالجها على هذا الجهاز. لا تُرفع الملفات إلى Quicktoolls أو إلى أي جهة خارجية. عند إغلاق علامة التبويب تُزال الملفات من ذاكرة المعالجة.",
      "What you type or paste is processed in memory in this tab. It is not sent to a server, and nothing is saved after you close the page unless the tool says otherwise.": "تتم معالجة ما تكتبه أو تلصقه في ذاكرة علامة التبويب الحالية. لا يُرسل إلى أي خادم، ولا يُحفظ بعد إغلاق الصفحة إلا إذا أوضحت الأداة خلاف ذلك.",
      "¿Se envían mis datos a un servidor?": "هل تُرسل بياناتي إلى خادم؟",
      "El procesamiento de esta herramienta se realiza en tu navegador. El contenido que introduces no se carga en los servidores de Quicktoolls.": "تتم معالجة البيانات في متصفحك. ولا يُرفع المحتوى الذي تدخله إلى خوادم Quicktoolls.",
      "Are my PDFs uploaded?": "هل تُرفع ملفات PDF الخاصة بي؟",
      "No. The PDF engine is bundled with the site and runs in your browser.": "لا. محرك PDF مضمّن في الموقع ويعمل داخل متصفحك.",
      "Can I reorder pages?": "هل يمكنني إعادة ترتيب الصفحات؟",
      "This tool keeps the order you list. To rearrange pages, extract them in the order you want or merge the parts afterwards.": "تحافظ الأداة على الترتيب الذي تحدده. لإعادة ترتيب الصفحات، استخرجها بالترتيب المطلوب أو ادمج الأجزاء بعد ذلك."
    });
  }

  if (locale === "es") {
    Object.assign(map, {
      "Home": "Inicio",
      "Categories": "Categorías",
      "All categories": "Todas las categorías",
      "Popular tools": "Herramientas populares",
      "Quick links to useful free online tools.": "Accesos rápidos a herramientas online gratuitas y útiles.",
      "Free online tools for everyday tasks": "Herramientas online gratuitas para las tareas diarias",
      "Find the right tool, learn what it does and move between related tasks.": "Encuentra la herramienta adecuada, descubre cómo funciona y continúa con tareas relacionadas.",
      "Quicktoolls brings together free online tools for text editing, developer utilities, calculators, unit conversion, date and time, image editing, PDF tasks and data conversion. Each tool has its own page with practical instructions, clear limitations and links to related tools. Processing takes place in your browser for supported tasks, so your files are not uploaded to Quicktoolls.": "Quicktoolls reúne herramientas online gratuitas para editar texto, tareas de desarrollo, cálculos, conversión de unidades, fechas y horas, edición de imágenes, tareas PDF y conversión de datos. Cada herramienta tiene su propia página con instrucciones prácticas, limitaciones claras y enlaces a herramientas relacionadas. Las tareas compatibles se procesan en tu navegador, por lo que tus archivos no se suben a Quicktoolls.",
      "Explore the": "Explora",
      "all tool categories": "todas las categorías de herramientas",
      "Site": "Sitio",
      "Terms of use": "Términos de uso",
      "Cookie policy": "Política de cookies",
      "Accessibility": "Accesibilidad",
      "Disclaimer": "Aviso legal",
      "Editorial policy": "Política editorial",
      "Free, browser-based tools for text, files, data and everyday calculations. No accounts and no uploads.": "Herramientas gratuitas en el navegador para texto, archivos, datos y cálculos diarios. Sin cuentas ni cargas.",
      "100% client-side": "100 % en tu dispositivo",
      "Free to use. Not affiliated with Google.": "Uso gratuito. No estamos afiliados a Google.",
      "Built with plain HTML, CSS and JavaScript.": "Creado con HTML, CSS y JavaScript.",
      "Files you open are read by your browser and processed on this device. They are not uploaded to Quicktoolls or to any third party. Closing the tab discards them.": "Tu navegador lee los archivos que abres y los procesa en este dispositivo. No se suben a Quicktoolls ni a terceros. Al cerrar la pestaña, se descartan.",
      "What you type or paste is processed in memory in this tab. It is not sent to a server, and nothing is saved after you close the page unless the tool says otherwise.": "Lo que escribes o pegas se procesa en la memoria de esta pestaña. No se envía a un servidor y no se guarda al cerrar la página, salvo que la herramienta indique lo contrario.",
      "Terms of use": "Términos de uso",
      "¿Se envían mis datos a un servidor?": "¿Se envían mis datos a un servidor?",
      "El procesamiento de esta herramienta se realiza en tu navegador. El contenido que introduces no se carga en los servidores de Quicktoolls.": "El procesamiento se realiza en tu navegador. El contenido que introduces no se sube a los servidores de Quicktoolls."
    });
  }

  if (locale === "ar") Object.assign(map, {
    "How to Compress a PDF to 100 KB": "كيفية ضغط ملف PDF إلى 100 كيلوبايت",
    "Learn how to reduce a PDF to 100 KB, check exact byte limits, use grayscale when suitable, and verify every page before uploading.": "تعرّف على كيفية تقليل حجم ملف PDF إلى 100 كيلوبايت، والتحقق من حد البايتات الدقيق، واستخدام التدرج الرمادي عند الحاجة، ومراجعة كل صفحة قبل الرفع.",
    "A careful, step-by-step guide to reducing PDF size and checking readability before upload.": "دليل عملي خطوة بخطوة لتقليل حجم PDF والتحقق من وضوحه قبل رفعه.",
    "Articles": "المقالات",
    "All tools": "كل الأدوات",
    "Quicktoolls · Practical guide": "Quicktoolls · دليل عملي",
    "Last updated:": "آخر تحديث:",
    "December 3, 2026": "3 ديسمبر 2026",
    "Need to upload a PDF but the form says the file must be 100 KB or smaller? Work from a copy, check the portal’s exact byte limit, compress the document, then inspect every page before submitting. A 100 KB result is not possible for every PDF without sacrificing readability.": "هل تحتاج إلى رفع ملف PDF لكن النموذج يشترط ألا يتجاوز حجمه 100 كيلوبايت؟ ابدأ بنسخة من الملف، وتحقق من الحد الدقيق بالبايت الذي تقبله البوابة، ثم اضغط الملف وافحص كل صفحة قبل الإرسال. لا يمكن تقليل حجم كل ملف PDF إلى 100 كيلوبايت مع الحفاظ على وضوحه.",
    "Quick answer": "الخلاصة السريعة",
    "Quicktoolls PDF-to-100KB compressor": "أداة Quicktoolls لضغط PDF إلى 100 كيلوبايت",
    " accepts one PDF up to 25 MB and 20 pages. It reduces page resolution and JPEG quality in stages. You can optionally convert pages to grayscale, but the resulting pages become images rather than selectable text.": " تقبل ملف PDF واحدًا لا يتجاوز 25 ميجابايت و20 صفحة. تقلل الأداة دقة الصفحات وجودة JPEG تدريجيًا. ويمكنك اختيار تحويل الصفحات إلى التدرج الرمادي، لكن الصفحات الناتجة تصبح صورًا وليست نصًا قابلًا للتحديد.",
    "Before you compress: check the portal’s exact limit": "قبل الضغط: تحقق من الحد الدقيق للبوابة",
    "“100 KB” can mean two different byte counts. Some systems use decimal kilobytes, while others use the 1,024-byte convention commonly displayed by operating systems. This matters when an upload form enforces a strict maximum.": "قد يشير مصطلح «100 كيلوبايت» إلى قيمتين مختلفتين بالبايت. تستخدم بعض الأنظمة الكيلوبايت العشري، بينما تستخدم أنظمة أخرى طريقة 1,024 بايت الشائعة في أنظمة التشغيل. ويهم هذا الفرق عندما يفرض نموذج الرفع حدًا أقصى صارمًا.",
    "What the limit means": "معنى الحد",
    "100 KB (decimal)": "100 كيلوبايت (عشري)",
    "100 KiB (binary)": "100 كيلوبايت ثنائي (KiB)",
    "The Quicktoolls tool calculates its 100 KB target as 100 × 1,024 bytes (102,400 bytes). If the portal explicitly says 100,000 bytes, a result between 100,000 and 102,400 bytes may still be rejected. Follow the portal’s stated byte limit when it provides one, and check the downloaded file’s exact size rather than relying only on a rounded “KB” label.": "تحسب أداة Quicktoolls هدف 100 كيلوبايت على أنه 100 × 1,024 بايت (102,400 بايت). إذا كانت البوابة تحدد صراحةً 100,000 بايت، فقد ترفض ملفًا يتراوح حجمه بين 100,000 و102,400 بايت. اتبع حد البايتات الذي تحدده البوابة، وتحقق من الحجم الدقيق للملف الذي نزّلته بدل الاعتماد على رقم كيلوبايت مقرب.",
    "Why some PDFs are harder to shrink": "لماذا يصعب ضغط بعض ملفات PDF؟",
    "A PDF exported directly from a document editor may contain real text and vector elements that are already compact. A scanned PDF is different: each page can contain a large image. Colour, high image resolution, shadows, patterned backgrounds and photographs can all increase the file size.": "قد يحتوي ملف PDF المُصدّر مباشرة من محرر مستندات على نصوص وعناصر متجهية صغيرة الحجم أصلًا. أما الملف الممسوح ضوئيًا فيختلف؛ فقد تحتوي كل صفحة فيه على صورة كبيرة. كما تزيد الألوان والدقة العالية والظلال والخلفيات المزخرفة والصور الفوتوغرافية حجم الملف.",
    "That is why a short, text-based PDF may fit under 100 KB while a two-page colour scan may not. The result depends on the original file, the number of pages and how much detail must remain readable.": "لهذا قد يتسع ملف PDF نصي قصير ضمن 100 كيلوبايت، بينما قد لا يتسع ملف ممسوح ضوئيًا من صفحتين بالألوان. تعتمد النتيجة على الملف الأصلي وعدد الصفحات ومقدار التفاصيل التي يجب أن تبقى واضحة.",
    "How to compress a PDF to 100 KB with QuickTools": "كيفية ضغط PDF إلى 100 كيلوبايت باستخدام QuickTools",
    "Keep the original file.": "احتفظ بالملف الأصلي.",
    "Make a copy before compressing. You may need the original quality or searchable text later.": "أنشئ نسخة قبل الضغط. فقد تحتاج لاحقًا إلى الجودة الأصلية أو النص القابل للبحث.",
    "Open the compressor.": "افتح أداة الضغط.",
    "Go to the ": "انتقل إلى ",
    "Compress PDF to 100 KB tool": "أداة ضغط PDF إلى 100 كيلوبايت",
    " and choose one PDF file. The current tool limit is 25 MB per file and up to 20 pages.": " واختر ملف PDF واحدًا. الحد الحالي للأداة هو 25 ميجابايت للملف الواحد وبحد أقصى 20 صفحة.",
    "Choose grayscale only when it is appropriate.": "اختر التدرج الرمادي عند الحاجة فقط.",
    "For a black-and-white form, turning on grayscale may reduce image data. Leave it off when colour carries meaning, such as coloured stamps, charts, maps or highlighted information.": "قد يؤدي تفعيل التدرج الرمادي إلى تقليل بيانات الصورة في النماذج بالأبيض والأسود. اتركه مغلقًا عندما تكون الألوان مهمة، مثل الأختام الملونة أو الرسوم البيانية أو الخرائط أو المعلومات المميزة بالألوان.",
    "Read the image-only warning.": "اقرأ تحذير تحويل الصفحات إلى صور.",
    "This compression method redraws each page as an image inside a new PDF. Confirm only when you accept that text in the result will not be selectable or searchable.": "تعيد طريقة الضغط هذه رسم كل صفحة على هيئة صورة داخل ملف PDF جديد. تابع فقط إذا كنت تقبل أن النص في النتيجة لن يكون قابلًا للتحديد أو البحث.",
    "Start compression.": "ابدأ الضغط.",
    "The tool tests progressively smaller page resolutions and JPEG quality settings. It stops when the target is reached or when it has produced its smallest attempt.": "تختبر الأداة دقات أصغر للصفحات ومستويات أقل لجودة JPEG تدريجيًا. وتتوقف عند الوصول إلى الحجم المستهدف أو بعد إنشاء أصغر نتيجة ممكنة.",
    "Download and inspect the result.": "نزّل النتيجة وافحصها.",
    "Check the reported size, open the PDF and review every page before uploading it.": "تحقق من الحجم المعروض، وافتح ملف PDF وراجع كل صفحة قبل رفعه.",
    "If the original PDF is already at or below the tool’s target, the tool keeps the original file unchanged and offers it for download.": "إذا كان ملف PDF الأصلي عند الحجم المستهدف للأداة أو أقل منه، فستُبقي الأداة الملف الأصلي دون تغيير وتتيح تنزيله.",
    "What changes after this type of compression?": "ما الذي يتغير بعد هذا النوع من الضغط؟",
    "This tool prioritizes a smaller file by turning the page contents into images. The page may look similar, but the underlying document is different:": "تعطي هذه الأداة الأولوية لتقليل حجم الملف من خلال تحويل محتوى الصفحات إلى صور. قد تبدو الصفحة متشابهة بصريًا، لكن بنية المستند تتغير:",
    "You will not be able to select or copy words as normal PDF text.": "لن تتمكن من تحديد الكلمات أو نسخها كنص عادي داخل PDF.",
    "Search within the PDF will not find words in the page images.": "لن يعثر البحث داخل PDF على الكلمات الموجودة في صور الصفحات.",
    "Interactive form fields and clickable links will not behave like their original PDF elements.": "لن تعمل حقول النماذج التفاعلية والروابط القابلة للنقر كما كانت في ملف PDF الأصلي.",
    "A digital signature will not remain a verifiable digital signature in the newly created file.": "لن يبقى التوقيع الرقمي قابلًا للتحقق منه في الملف الجديد.",
    "Do not use this image-based method when the recipient requires searchable text, editable fields, working links or a valid digital signature. Use a PDF optimizer that preserves document structure instead, and check the recipient’s requirements.": "لا تستخدم هذه الطريقة المعتمدة على الصور إذا كان المستلم يشترط نصًا قابلًا للبحث أو حقولًا قابلة للتحرير أو روابط فعالة أو توقيعًا رقميًا صالحًا. استخدم بدلًا منها أداة تحسين PDF تحافظ على بنية المستند، وتحقق من متطلبات الجهة المستلمة.",
    "If the PDF is still over 100 KB": "إذا ظل حجم PDF أكبر من 100 كيلوبايت",
    "Reaching a strict size limit may not be realistic while keeping every detail readable. The tool reports when it cannot reach the target and provides the smallest result it produced. Consider these options only when the receiving portal allows them:": "قد لا يكون الوصول إلى حد صارم للحجم ممكنًا مع الحفاظ على وضوح كل التفاصيل. ستخبرك الأداة إذا تعذر الوصول إلى الحجم المستهدف، وتقدم أصغر نتيجة أنشأتها. فكّر في الخيارات التالية فقط إذا كانت بوابة الاستقبال تسمح بها:",
    "Scan the original again using a suitable resolution and grayscale for ordinary black-and-white pages. Do not lower quality until small print, handwriting and stamps become difficult to read.": "أعد مسح المستند الأصلي بدقة مناسبة وبالتدرج الرمادي للصفحات العادية بالأبيض والأسود. لا تخفض الجودة إلى درجة يصعب معها قراءة النص الصغير أو الكتابة اليدوية أو الأختام.",
    "Remove blank or duplicate pages only if they are genuinely unnecessary and the application does not require them. You can review pages with the ": "احذف الصفحات الفارغة أو المكررة فقط إذا لم تكن مطلوبة فعلًا، وكانت الجهة لا تشترط وجودها. يمكنك مراجعة الصفحات باستخدام ",
    "PDF page organizer": "أداة تنظيم صفحات PDF",
    "If the portal accepts several files, split the document into logical parts with the ": "إذا كانت البوابة تقبل عدة ملفات، فقسّم المستند إلى أجزاء منطقية باستخدام ",
    "PDF split-by-size tool": "أداة تقسيم PDF حسب الحجم",
    ". Do not split a required single document if the portal expects one complete file.": " . لا تقسّم مستندًا واحدًا مطلوبًا إذا كانت البوابة تشترط رفعه كاملًا في ملف واحد.",
    "If the portal allows a larger limit, use the ": "إذا كانت البوابة تسمح بحجم أكبر، فاستخدم ",
    "200 KB PDF compressor": "أداة ضغط PDF إلى 200 كيلوبايت",
    " rather than making text or signatures unreadable.": " بدلًا من جعل النص أو التوقيعات غير واضحة.",
    "Check the final PDF before uploading": "افحص ملف PDF النهائي قبل رفعه",
    "Confirm the exact file-size limit and check the actual byte count.": "تأكد من حد حجم الملف الدقيق، ثم تحقق من عدد البايتات الفعلي.",
    "Make sure every required page is present and in the right order.": "تأكد من وجود جميع الصفحات المطلوبة وبالترتيب الصحيح.",
    "Zoom in on names, ID numbers, dates, small print, signatures, stamps and QR codes.": "كبّر أسماء الأشخاص وأرقام الهوية والتواريخ والنصوص الصغيرة والتوقيعات والأختام ورموز QR للتحقق من وضوحها.",
    "Check that page orientation and margins are still correct.": "تحقق من بقاء اتجاه الصفحات والهوامش بالشكل الصحيح.",
    "Keep the untouched original until the portal accepts the compressed copy.": "احتفظ بالنسخة الأصلية دون تغيير حتى تقبل البوابة النسخة المضغوطة.",
    "Frequently asked questions": "الأسئلة الشائعة",
    "Can every PDF be compressed to 100 KB?": "هل يمكن ضغط كل ملفات PDF إلى 100 كيلوبايت؟",
    "No. A long document or a detailed colour scan may not fit while remaining readable. Page count and image content have a major effect on the result.": "لا. قد لا يتسع مستند طويل أو مسح ضوئي ملون مليء بالتفاصيل لهذا الحجم مع الحفاظ على وضوحه. يؤثر عدد الصفحات ومحتوى الصور كثيرًا في النتيجة.",
    "Will the compressed PDF keep selectable text?": "هل سيحتفظ ملف PDF المضغوط بالنص القابل للتحديد؟",
    "Not with this image-based compressor. Each page is placed into the new PDF as an image, so text selection and text search are not preserved.": "ليس باستخدام أداة الضغط المعتمدة على الصور هذه. تُدرج كل صفحة في ملف PDF الجديد كصورة، لذلك لا يتم الاحتفاظ بإمكانية تحديد النص أو البحث فيه.",
    "Does Quicktoolls upload my PDF?": "هل يرفع Quicktoolls ملف PDF إلى خوادمه؟",
    "No. The compression runs in your browser, and the document is processed on your device.": "لا. تتم عملية الضغط داخل متصفحك، وتُعالج الوثيقة على جهازك.",
    "What are the tool’s file limits?": "ما حدود الملفات في الأداة؟",
    "It accepts one PDF up to 25 MB and 20 pages per run.": "تقبل ملف PDF واحدًا لا يتجاوز 25 ميجابايت و20 صفحة في كل عملية.",
    "Why does a file shown as 100 KB still get rejected?": "لماذا يُرفض ملف يظهر حجمه على أنه 100 كيلوبايت؟",
    "The portal may use a 100,000-byte limit while a device or tool may display 100 KB using 1,024-byte units. Check the exact byte count and the portal’s instructions.": "قد تستخدم البوابة حدًا قدره 100,000 بايت، بينما يعرض الجهاز أو الأداة حجم 100 كيلوبايت وفق وحدات 1,024 بايت. تحقق من عدد البايتات الدقيق وتعليمات البوابة.",
    "Related tools": "أدوات ذات صلة",
    "Compress PDF to 200 KB": "ضغط PDF إلى 200 كيلوبايت",
    "Organize PDF pages": "تنظيم صفحات PDF",
    "Split PDF by file size": "تقسيم PDF حسب حجم الملف",
    "Sources and further reading": "المصادر ومراجع إضافية",
    "Adobe: Scanned PDF settings": "Adobe: إعدادات ملفات PDF الممسوحة ضوئيًا",
    " — colour mode, resolution and OCR options.": " — خيارات الألوان والدقة والتعرف الضوئي على الحروف OCR.",
    "Adobe: Reduce PDF file size": "Adobe: تقليل حجم ملف PDF",
    " — options for saving a smaller PDF.": " — خيارات حفظ نسخة أصغر من ملف PDF.",
    "Free tools that run in your browser.": "أدوات مجانية تعمل في متصفحك."
  });

  if (locale === "es") Object.assign(map, {
    "How to Compress a PDF to 100 KB": "Cómo comprimir un PDF a 100 KB",
    "Learn how to reduce a PDF to 100 KB, check exact byte limits, use grayscale when suitable, and verify every page before uploading.": "Aprende a reducir un PDF a 100 KB, comprobar el límite exacto en bytes, usar escala de grises cuando convenga y revisar cada página antes de subirlo.",
    "A careful, step-by-step guide to reducing PDF size and checking readability before upload.": "Una guía práctica paso a paso para reducir el tamaño de un PDF y comprobar que siga siendo legible antes de subirlo.",
    "Articles": "Artículos",
    "All tools": "Todas las herramientas",
    "Quicktoolls · Practical guide": "Quicktoolls · Guía práctica",
    "Last updated:": "Última actualización:",
    "December 3, 2026": "3 de diciembre de 2026",
    "Need to upload a PDF but the form says the file must be 100 KB or smaller? Work from a copy, check the portal’s exact byte limit, compress the document, then inspect every page before submitting. A 100 KB result is not possible for every PDF without sacrificing readability.": "¿Necesitas subir un PDF, pero el formulario exige que pese 100 KB o menos? Trabaja con una copia, comprueba el límite exacto en bytes del portal, comprime el documento y revisa todas las páginas antes de enviarlo. No todos los PDF pueden reducirse a 100 KB sin perder legibilidad.",
    "Quick answer": "Respuesta rápida",
    "Quicktoolls PDF-to-100KB compressor": "compresor de PDF a 100 KB de Quicktoolls",
    " accepts one PDF up to 25 MB and 20 pages. It reduces page resolution and JPEG quality in stages. You can optionally convert pages to grayscale, but the resulting pages become images rather than selectable text.": " acepta un PDF de hasta 25 MB y 20 páginas. Reduce gradualmente la resolución de las páginas y la calidad JPEG. Puedes convertirlas a escala de grises, pero las páginas resultantes serán imágenes y no texto seleccionable.",
    "Before you compress: check the portal’s exact limit": "Antes de comprimir: comprueba el límite exacto del portal",
    "“100 KB” can mean two different byte counts. Some systems use decimal kilobytes, while others use the 1,024-byte convention commonly displayed by operating systems. This matters when an upload form enforces a strict maximum.": "«100 KB» puede representar dos cantidades distintas de bytes. Algunos sistemas usan kilobytes decimales y otros emplean la convención de 1.024 bytes que suelen mostrar los sistemas operativos. La diferencia importa cuando el formulario aplica un máximo estricto.",
    "What the limit means": "Qué significa el límite",
    "100 KB (decimal)": "100 KB (decimal)",
    "100 KiB (binary)": "100 KiB (binario)",
    "The Quicktoolls tool calculates its 100 KB target as 100 × 1,024 bytes (102,400 bytes). If the portal explicitly says 100,000 bytes, a result between 100,000 and 102,400 bytes may still be rejected. Follow the portal’s stated byte limit when it provides one, and check the downloaded file’s exact size rather than relying only on a rounded “KB” label.": "La herramienta de Quicktoolls calcula su objetivo de 100 KB como 100 × 1.024 bytes (102.400 bytes). Si el portal indica expresamente un límite de 100.000 bytes, puede rechazar un archivo de entre 100.000 y 102.400 bytes. Respeta el límite en bytes indicado por el portal y comprueba el tamaño exacto del archivo descargado, en lugar de confiar solo en una cifra redondeada en KB.",
    "Why some PDFs are harder to shrink": "Por qué algunos PDF son más difíciles de reducir",
    "A PDF exported directly from a document editor may contain real text and vector elements that are already compact. A scanned PDF is different: each page can contain a large image. Colour, high image resolution, shadows, patterned backgrounds and photographs can all increase the file size.": "Un PDF exportado directamente desde un editor puede contener texto real y elementos vectoriales que ya ocupan poco espacio. Un PDF escaneado es distinto: cada página puede incluir una imagen grande. El color, la alta resolución, las sombras, los fondos con textura y las fotografías pueden aumentar el tamaño del archivo.",
    "That is why a short, text-based PDF may fit under 100 KB while a two-page colour scan may not. The result depends on the original file, the number of pages and how much detail must remain readable.": "Por eso, un PDF breve con texto puede quedar por debajo de 100 KB, mientras que un escaneo en color de dos páginas quizá no. El resultado depende del archivo original, del número de páginas y del nivel de detalle que deba conservarse.",
    "How to compress a PDF to 100 KB with QuickTools": "Cómo comprimir un PDF a 100 KB con QuickTools",
    "Keep the original file.": "Conserva el archivo original.",
    "Make a copy before compressing. You may need the original quality or searchable text later.": "Crea una copia antes de comprimir. Más adelante podrías necesitar la calidad original o el texto con capacidad de búsqueda.",
    "Open the compressor.": "Abre el compresor.",
    "Go to the ": "Ve a la ",
    "Compress PDF to 100 KB tool": "herramienta para comprimir PDF a 100 KB",
    " and choose one PDF file. The current tool limit is 25 MB per file and up to 20 pages.": " y selecciona un archivo PDF. El límite actual es de 25 MB por archivo y hasta 20 páginas.",
    "Choose grayscale only when it is appropriate.": "Usa escala de grises solo cuando sea adecuado.",
    "For a black-and-white form, turning on grayscale may reduce image data. Leave it off when colour carries meaning, such as coloured stamps, charts, maps or highlighted information.": "En un formulario en blanco y negro, activar la escala de grises puede reducir los datos de imagen. Déjala desactivada cuando el color transmita información, como en sellos, gráficos, mapas o elementos resaltados.",
    "Read the image-only warning.": "Lee el aviso sobre páginas convertidas en imágenes.",
    "This compression method redraws each page as an image inside a new PDF. Confirm only when you accept that text in the result will not be selectable or searchable.": "Este método vuelve a dibujar cada página como una imagen dentro de un PDF nuevo. Confirma solo si aceptas que el texto del resultado no se podrá seleccionar ni buscar.",
    "Start compression.": "Inicia la compresión.",
    "The tool tests progressively smaller page resolutions and JPEG quality settings. It stops when the target is reached or when it has produced its smallest attempt.": "La herramienta prueba resoluciones de página y niveles de calidad JPEG cada vez menores. Se detiene cuando alcanza el objetivo o cuando obtiene su versión más pequeña.",
    "Download and inspect the result.": "Descarga y revisa el resultado.",
    "Check the reported size, open the PDF and review every page before uploading it.": "Comprueba el tamaño indicado, abre el PDF y revisa todas las páginas antes de subirlo.",
    "If the original PDF is already at or below the tool’s target, the tool keeps the original file unchanged and offers it for download.": "Si el PDF original ya está dentro del tamaño objetivo o por debajo, la herramienta lo conserva sin cambios y permite descargarlo.",
    "What changes after this type of compression?": "Qué cambia con este tipo de compresión",
    "This tool prioritizes a smaller file by turning the page contents into images. The page may look similar, but the underlying document is different:": "Esta herramienta prioriza reducir el tamaño convirtiendo el contenido de las páginas en imágenes. La página puede parecer igual, pero el documento cambia internamente:",
    "You will not be able to select or copy words as normal PDF text.": "No podrás seleccionar ni copiar palabras como texto normal de un PDF.",
    "Search within the PDF will not find words in the page images.": "La búsqueda dentro del PDF no encontrará palabras que estén en las imágenes de las páginas.",
    "Interactive form fields and clickable links will not behave like their original PDF elements.": "Los campos interactivos y los enlaces no funcionarán como en el PDF original.",
    "A digital signature will not remain a verifiable digital signature in the newly created file.": "La firma digital dejará de ser una firma verificable en el archivo nuevo.",
    "Do not use this image-based method when the recipient requires searchable text, editable fields, working links or a valid digital signature. Use a PDF optimizer that preserves document structure instead, and check the recipient’s requirements.": "No uses este método basado en imágenes si el destinatario necesita texto buscable, campos editables, enlaces activos o una firma digital válida. En ese caso, utiliza un optimizador que conserve la estructura del documento y comprueba los requisitos del destinatario.",
    "If the PDF is still over 100 KB": "Si el PDF sigue superando los 100 KB",
    "Reaching a strict size limit may not be realistic while keeping every detail readable. The tool reports when it cannot reach the target and provides the smallest result it produced. Consider these options only when the receiving portal allows them:": "Puede que no sea posible alcanzar un límite estricto sin perder legibilidad. La herramienta avisa cuando no puede llegar al objetivo y ofrece el resultado más pequeño que ha generado. Considera estas opciones solo si el portal las permite:",
    "Scan the original again using a suitable resolution and grayscale for ordinary black-and-white pages. Do not lower quality until small print, handwriting and stamps become difficult to read.": "Vuelve a escanear el original con una resolución adecuada y en escala de grises para páginas normales en blanco y negro. No reduzcas la calidad hasta el punto de dificultar la lectura de letra pequeña, escritura manual o sellos.",
    "Remove blank or duplicate pages only if they are genuinely unnecessary and the application does not require them. You can review pages with the ": "Elimina páginas en blanco o duplicadas solo si realmente sobran y el trámite no las exige. Puedes revisar las páginas con la ",
    "PDF page organizer": "herramienta para organizar páginas PDF",
    "If the portal accepts several files, split the document into logical parts with the ": "Si el portal acepta varios archivos, divide el documento en partes lógicas con la ",
    "PDF split-by-size tool": "herramienta para dividir PDF por tamaño",
    ". Do not split a required single document if the portal expects one complete file.": " . No dividas un documento que deba entregarse completo en un solo archivo.",
    "If the portal allows a larger limit, use the ": "Si el portal permite un límite mayor, utiliza el ",
    "200 KB PDF compressor": "compresor de PDF a 200 KB",
    " rather than making text or signatures unreadable.": " en lugar de volver ilegibles el texto o las firmas.",
    "Check the final PDF before uploading": "Comprueba el PDF final antes de subirlo",
    "Confirm the exact file-size limit and check the actual byte count.": "Confirma el límite exacto del archivo y comprueba el número real de bytes.",
    "Make sure every required page is present and in the right order.": "Asegúrate de que estén todas las páginas necesarias y en el orden correcto.",
    "Zoom in on names, ID numbers, dates, small print, signatures, stamps and QR codes.": "Amplía nombres, números de identificación, fechas, letra pequeña, firmas, sellos y códigos QR para comprobar su nitidez.",
    "Check that page orientation and margins are still correct.": "Comprueba que la orientación y los márgenes de las páginas sigan siendo correctos.",
    "Keep the untouched original until the portal accepts the compressed copy.": "Conserva el original sin modificar hasta que el portal acepte la copia comprimida.",
    "Frequently asked questions": "Preguntas frecuentes",
    "Can every PDF be compressed to 100 KB?": "¿Se puede comprimir cualquier PDF a 100 KB?",
    "No. A long document or a detailed colour scan may not fit while remaining readable. Page count and image content have a major effect on the result.": "No. Puede que un documento largo o un escaneo en color con muchos detalles no quepa sin perder legibilidad. El número de páginas y el contenido de las imágenes influyen mucho en el resultado.",
    "Will the compressed PDF keep selectable text?": "¿El PDF comprimido conservará el texto seleccionable?",
    "Not with this image-based compressor. Each page is placed into the new PDF as an image, so text selection and text search are not preserved.": "No con este compresor basado en imágenes. Cada página se incorpora al nuevo PDF como una imagen, por lo que no se conservan la selección ni la búsqueda de texto.",
    "Does Quicktoolls upload my PDF?": "¿Quicktoolls sube mi PDF a un servidor?",
    "No. The compression runs in your browser, and the document is processed on your device.": "No. La compresión se ejecuta en tu navegador y el documento se procesa en tu dispositivo.",
    "What are the tool’s file limits?": "¿Cuáles son los límites de archivo de la herramienta?",
    "It accepts one PDF up to 25 MB and 20 pages per run.": "Acepta un PDF de hasta 25 MB y 20 páginas por operación.",
    "Why does a file shown as 100 KB still get rejected?": "¿Por qué se rechaza un archivo que aparece como de 100 KB?",
    "The portal may use a 100,000-byte limit while a device or tool may display 100 KB using 1,024-byte units. Check the exact byte count and the portal’s instructions.": "El portal puede aplicar un límite de 100.000 bytes, mientras que un dispositivo o una herramienta puede mostrar 100 KB usando unidades de 1.024 bytes. Comprueba el número exacto de bytes y las instrucciones del portal.",
    "Related tools": "Herramientas relacionadas",
    "Compress PDF to 200 KB": "Comprimir PDF a 200 KB",
    "Organize PDF pages": "Organizar páginas PDF",
    "Split PDF by file size": "Dividir PDF por tamaño",
    "Sources and further reading": "Fuentes y lecturas adicionales",
    "Adobe: Scanned PDF settings": "Adobe: Configuración de PDF escaneados",
    " — colour mode, resolution and OCR options.": " — modo de color, resolución y opciones de OCR.",
    "Adobe: Reduce PDF file size": "Adobe: Reducir el tamaño del PDF",
    " — options for saving a smaller PDF.": " — opciones para guardar un PDF más pequeño.",
    "Free tools that run in your browser.": "Herramientas gratuitas que funcionan en tu navegador."
  });

  if (locale === "hi") Object.assign(map, {
    "How to Compress a PDF to 100 KB": "PDF को 100 KB तक कैसे संपीड़ित करें",
    "Learn how to reduce a PDF to 100 KB, check exact byte limits, use grayscale when suitable, and verify every page before uploading.": "जानें कि PDF को 100 KB तक कैसे छोटा करें, बाइट की सटीक सीमा कैसे जाँचें, ज़रूरत पड़ने पर ग्रेस्केल कैसे चुनें और अपलोड से पहले हर पेज कैसे जाँचें।",
    "A careful, step-by-step guide to reducing PDF size and checking readability before upload.": "PDF का आकार घटाने और अपलोड से पहले उसकी पठनीयता जाँचने के लिए चरण-दर-चरण उपयोगी मार्गदर्शिका।",
    "Articles": "लेख",
    "All tools": "सभी टूल",
    "Quicktoolls · Practical guide": "Quicktoolls · व्यावहारिक गाइड",
    "Last updated:": "अंतिम अपडेट:",
    "December 3, 2026": "3 दिसंबर 2026",
    "Need to upload a PDF but the form says the file must be 100 KB or smaller? Work from a copy, check the portal’s exact byte limit, compress the document, then inspect every page before submitting. A 100 KB result is not possible for every PDF without sacrificing readability.": "क्या आपको PDF अपलोड करना है, लेकिन फ़ॉर्म कहता है कि फ़ाइल 100 KB या उससे छोटी होनी चाहिए? पहले एक कॉपी बनाएँ, पोर्टल की सटीक बाइट सीमा जाँचें, PDF संपीड़ित करें और भेजने से पहले हर पेज देखें। पठनीयता बनाए रखते हुए हर PDF को 100 KB तक छोटा करना संभव नहीं होता।",
    "Quick answer": "तुरंत उत्तर",
    "Quicktoolls PDF-to-100KB compressor": "Quicktoolls का PDF से 100 KB कंप्रेसर",
    " accepts one PDF up to 25 MB and 20 pages. It reduces page resolution and JPEG quality in stages. You can optionally convert pages to grayscale, but the resulting pages become images rather than selectable text.": " एक PDF स्वीकार करता है, जिसका आकार 25 MB और लंबाई 20 पेज तक हो। यह पेज की रेज़ोल्यूशन और JPEG गुणवत्ता को चरणों में घटाता है। आप चाहें तो पेज को ग्रेस्केल में बदल सकते हैं, लेकिन नतीजे में पेज चुने जाने योग्य टेक्स्ट के बजाय इमेज बन जाते हैं।",
    "Before you compress: check the portal’s exact limit": "कंप्रेस करने से पहले पोर्टल की सटीक सीमा जाँचें",
    "“100 KB” can mean two different byte counts. Some systems use decimal kilobytes, while others use the 1,024-byte convention commonly displayed by operating systems. This matters when an upload form enforces a strict maximum.": "“100 KB” का मतलब बाइट की दो अलग-अलग संख्याएँ हो सकती हैं। कुछ सिस्टम दशमलव किलोबाइट इस्तेमाल करते हैं, जबकि कुछ ऑपरेटिंग सिस्टम में दिखने वाली 1,024-बाइट की गणना अपनाते हैं। अपलोड फ़ॉर्म की सख्त सीमा होने पर यह अंतर महत्वपूर्ण है।",
    "What the limit means": "सीमा का अर्थ",
    "100 KB (decimal)": "100 KB (दशमलव)",
    "100 KiB (binary)": "100 KiB (बाइनरी)",
    "The Quicktoolls tool calculates its 100 KB target as 100 × 1,024 bytes (102,400 bytes). If the portal explicitly says 100,000 bytes, a result between 100,000 and 102,400 bytes may still be rejected. Follow the portal’s stated byte limit when it provides one, and check the downloaded file’s exact size rather than relying only on a rounded “KB” label.": "Quicktoolls टूल अपने 100 KB लक्ष्य की गणना 100 × 1,024 बाइट (102,400 बाइट) के रूप में करता है। यदि पोर्टल स्पष्ट रूप से 100,000 बाइट की सीमा बताता है, तो 100,000 से 102,400 बाइट के बीच की फ़ाइल भी अस्वीकार हो सकती है। पोर्टल द्वारा बताई गई बाइट सीमा का पालन करें और केवल गोल किए गए “KB” आकार पर निर्भर रहने के बजाय डाउनलोड की गई फ़ाइल का सटीक आकार जाँचें।",
    "Why some PDFs are harder to shrink": "कुछ PDF का आकार घटाना मुश्किल क्यों होता है",
    "A PDF exported directly from a document editor may contain real text and vector elements that are already compact. A scanned PDF is different: each page can contain a large image. Colour, high image resolution, shadows, patterned backgrounds and photographs can all increase the file size.": "डॉक्यूमेंट एडिटर से सीधे एक्सपोर्ट की गई PDF में असली टेक्स्ट और वेक्टर तत्व हो सकते हैं, जो पहले से छोटे होते हैं। स्कैन की गई PDF अलग होती है: हर पेज में बड़ी इमेज हो सकती है। रंग, अधिक रेज़ोल्यूशन, छाया, पैटर्न वाली पृष्ठभूमि और फ़ोटो फ़ाइल का आकार बढ़ाते हैं।",
    "That is why a short, text-based PDF may fit under 100 KB while a two-page colour scan may not. The result depends on the original file, the number of pages and how much detail must remain readable.": "इसीलिए छोटी टेक्स्ट-आधारित PDF 100 KB से कम हो सकती है, जबकि दो पेज का रंगीन स्कैन नहीं। नतीजा मूल फ़ाइल, पेजों की संख्या और पढ़ने योग्य बनाए रखने वाले विवरण पर निर्भर करता है।",
    "How to compress a PDF to 100 KB with QuickTools": "QuickTools से PDF को 100 KB तक कैसे कंप्रेस करें",
    "Keep the original file.": "मूल फ़ाइल सुरक्षित रखें।",
    "Make a copy before compressing. You may need the original quality or searchable text later.": "कंप्रेस करने से पहले कॉपी बनाएँ। बाद में आपको मूल गुणवत्ता या खोजने योग्य टेक्स्ट की ज़रूरत पड़ सकती है।",
    "Open the compressor.": "कंप्रेसर खोलें।",
    "Go to the ": "यहाँ जाएँ: ",
    "Compress PDF to 100 KB tool": "PDF को 100 KB तक कंप्रेस करने वाला टूल",
    " and choose one PDF file. The current tool limit is 25 MB per file and up to 20 pages.": " और एक PDF फ़ाइल चुनें। टूल की मौजूदा सीमा प्रति फ़ाइल 25 MB और अधिकतम 20 पेज है।",
    "Choose grayscale only when it is appropriate.": "ग्रेस्केल का उपयोग तभी करें जब उचित हो।",
    "For a black-and-white form, turning on grayscale may reduce image data. Leave it off when colour carries meaning, such as coloured stamps, charts, maps or highlighted information.": "काले-सफेद फ़ॉर्म के लिए ग्रेस्केल चालू करने से इमेज डेटा कम हो सकता है। जहाँ रंग महत्वपूर्ण हों, जैसे रंगीन मुहरें, चार्ट, नक्शे या हाइलाइट की गई जानकारी, वहाँ इसे बंद रखें।",
    "Read the image-only warning.": "केवल इमेज बनने की चेतावनी पढ़ें।",
    "This compression method redraws each page as an image inside a new PDF. Confirm only when you accept that text in the result will not be selectable or searchable.": "यह तरीका हर पेज को नई PDF के अंदर इमेज के रूप में फिर से बनाता है। तभी पुष्टि करें जब आप स्वीकार करते हों कि नतीजे में टेक्स्ट न तो चुना जा सकेगा और न खोजा जा सकेगा।",
    "Start compression.": "कंप्रेशन शुरू करें।",
    "The tool tests progressively smaller page resolutions and JPEG quality settings. It stops when the target is reached or when it has produced its smallest attempt.": "टूल पेज की रेज़ोल्यूशन और JPEG गुणवत्ता की क्रमशः छोटी सेटिंग आज़माता है। लक्ष्य मिलने पर या सबसे छोटा परिणाम बनने पर प्रक्रिया रुक जाती है।",
    "Download and inspect the result.": "नतीजा डाउनलोड करके जाँचें।",
    "Check the reported size, open the PDF and review every page before uploading it.": "दिखाया गया आकार जाँचें, PDF खोलें और अपलोड करने से पहले हर पेज देखें।",
    "If the original PDF is already at or below the tool’s target, the tool keeps the original file unchanged and offers it for download.": "यदि मूल PDF पहले से टूल के लक्ष्य के बराबर या उससे छोटी है, तो टूल मूल फ़ाइल को बिना बदले डाउनलोड के लिए देता है।",
    "What changes after this type of compression?": "इस तरह के कंप्रेशन के बाद क्या बदलता है?",
    "This tool prioritizes a smaller file by turning the page contents into images. The page may look similar, but the underlying document is different:": "यह टूल पेज की सामग्री को इमेज में बदलकर फ़ाइल का आकार घटाता है। पेज देखने में समान लग सकता है, लेकिन दस्तावेज़ की आंतरिक संरचना बदल जाती है:",
    "You will not be able to select or copy words as normal PDF text.": "आप सामान्य PDF टेक्स्ट की तरह शब्दों को चुन या कॉपी नहीं कर पाएँगे।",
    "Search within the PDF will not find words in the page images.": "PDF में खोज करने पर पेज की इमेज के अंदर के शब्द नहीं मिलेंगे।",
    "Interactive form fields and clickable links will not behave like their original PDF elements.": "इंटरैक्टिव फ़ॉर्म फ़ील्ड और क्लिक करने योग्य लिंक मूल PDF की तरह काम नहीं करेंगे।",
    "A digital signature will not remain a verifiable digital signature in the newly created file.": "नई फ़ाइल में डिजिटल हस्ताक्षर सत्यापित किए जा सकने वाले हस्ताक्षर के रूप में नहीं रहेगा।",
    "Do not use this image-based method when the recipient requires searchable text, editable fields, working links or a valid digital signature. Use a PDF optimizer that preserves document structure instead, and check the recipient’s requirements.": "यदि प्राप्तकर्ता को खोजने योग्य टेक्स्ट, संपादन योग्य फ़ील्ड, काम करने वाले लिंक या वैध डिजिटल हस्ताक्षर चाहिए, तो यह इमेज-आधारित तरीका न अपनाएँ। इसके बजाय ऐसा PDF ऑप्टिमाइज़र इस्तेमाल करें जो दस्तावेज़ की संरचना बनाए रखे, और प्राप्तकर्ता की शर्तें जाँचें।",
    "If the PDF is still over 100 KB": "अगर PDF अब भी 100 KB से बड़ी है",
    "Reaching a strict size limit may not be realistic while keeping every detail readable. The tool reports when it cannot reach the target and provides the smallest result it produced. Consider these options only when the receiving portal allows them:": "हर विवरण को पढ़ने योग्य रखते हुए सख्त आकार सीमा तक पहुँचना हमेशा संभव नहीं होता। लक्ष्य प्राप्त न होने पर टूल इसकी सूचना देता है और सबसे छोटा परिणाम दिखाता है। नीचे दिए विकल्प तभी अपनाएँ जब पोर्टल अनुमति देता हो:",
    "Scan the original again using a suitable resolution and grayscale for ordinary black-and-white pages. Do not lower quality until small print, handwriting and stamps become difficult to read.": "मूल दस्तावेज़ को उचित रेज़ोल्यूशन पर दोबारा स्कैन करें और सामान्य काले-सफेद पेजों के लिए ग्रेस्केल चुनें। गुणवत्ता इतनी कम न करें कि छोटा टेक्स्ट, हस्तलिखित नोट या मुहर पढ़ना मुश्किल हो जाए।",
    "Remove blank or duplicate pages only if they are genuinely unnecessary and the application does not require them. You can review pages with the ": "खाली या दोहराए गए पेज तभी हटाएँ जब वे वास्तव में अनावश्यक हों और आवेदन में उनकी ज़रूरत न हो। आप पेज देखने के लिए यह टूल इस्तेमाल कर सकते हैं: ",
    "PDF page organizer": "PDF पेज व्यवस्थित करने वाला टूल",
    "If the portal accepts several files, split the document into logical parts with the ": "यदि पोर्टल कई फ़ाइलें स्वीकार करता है, तो दस्तावेज़ को इस टूल से उचित भागों में बाँटें: ",
    "PDF split-by-size tool": "PDF को आकार के अनुसार बाँटने वाला टूल",
    ". Do not split a required single document if the portal expects one complete file.": "। यदि पोर्टल एक ही पूरी फ़ाइल माँगता है, तो दस्तावेज़ को विभाजित न करें।",
    "If the portal allows a larger limit, use the ": "यदि पोर्टल बड़ी सीमा स्वीकार करता है, तो ",
    "200 KB PDF compressor": "200 KB PDF कंप्रेसर",
    " rather than making text or signatures unreadable.": " का उपयोग करें, ताकि टेक्स्ट या हस्ताक्षर अपठनीय न हों।",
    "Check the final PDF before uploading": "अपलोड करने से पहले अंतिम PDF जाँचें",
    "Confirm the exact file-size limit and check the actual byte count.": "फ़ाइल की सटीक आकार सीमा की पुष्टि करें और वास्तविक बाइट संख्या जाँचें।",
    "Make sure every required page is present and in the right order.": "सुनिश्चित करें कि सभी आवश्यक पेज मौजूद हैं और सही क्रम में हैं।",
    "Zoom in on names, ID numbers, dates, small print, signatures, stamps and QR codes.": "नाम, पहचान संख्या, तारीख, छोटा टेक्स्ट, हस्ताक्षर, मुहर और QR कोड ज़ूम करके जाँचें।",
    "Check that page orientation and margins are still correct.": "जाँचें कि पेज की दिशा और मार्जिन सही हैं।",
    "Keep the untouched original until the portal accepts the compressed copy.": "जब तक पोर्टल कंप्रेस की गई कॉपी स्वीकार न कर ले, मूल फ़ाइल सुरक्षित रखें।",
    "Frequently asked questions": "अक्सर पूछे जाने वाले प्रश्न",
    "Can every PDF be compressed to 100 KB?": "क्या हर PDF को 100 KB तक कंप्रेस किया जा सकता है?",
    "No. A long document or a detailed colour scan may not fit while remaining readable. Page count and image content have a major effect on the result.": "नहीं। लंबा दस्तावेज़ या बारीकियों वाला रंगीन स्कैन पढ़ने योग्य रहते हुए इस आकार में नहीं आ सकता। पेजों की संख्या और इमेज की सामग्री नतीजे पर बड़ा असर डालती है।",
    "Will the compressed PDF keep selectable text?": "क्या कंप्रेस की गई PDF में टेक्स्ट चुना जा सकेगा?",
    "Not with this image-based compressor. Each page is placed into the new PDF as an image, so text selection and text search are not preserved.": "इस इमेज-आधारित कंप्रेसर में नहीं। हर पेज नई PDF में इमेज के रूप में जोड़ा जाता है, इसलिए टेक्स्ट चुनने और खोजने की सुविधा नहीं रहती।",
    "Does Quicktoolls upload my PDF?": "क्या Quicktoolls मेरी PDF अपलोड करता है?",
    "No. The compression runs in your browser, and the document is processed on your device.": "नहीं। कंप्रेशन आपके ब्राउज़र में चलता है और दस्तावेज़ आपके डिवाइस पर ही प्रोसेस होता है।",
    "What are the tool’s file limits?": "टूल की फ़ाइल सीमा क्या है?",
    "It accepts one PDF up to 25 MB and 20 pages per run.": "यह एक बार में 25 MB तक और अधिकतम 20 पेज वाली एक PDF स्वीकार करता है।",
    "Why does a file shown as 100 KB still get rejected?": "100 KB दिखने वाली फ़ाइल फिर भी क्यों अस्वीकार हो जाती है?",
    "The portal may use a 100,000-byte limit while a device or tool may display 100 KB using 1,024-byte units. Check the exact byte count and the portal’s instructions.": "पोर्टल 100,000 बाइट की सीमा लगा सकता है, जबकि डिवाइस या टूल 1,024 बाइट की इकाई से 100 KB दिखा सकता है। वास्तविक बाइट संख्या और पोर्टल के निर्देश जाँचें।",
    "Related tools": "संबंधित टूल",
    "Compress PDF to 200 KB": "PDF को 200 KB तक कंप्रेस करें",
    "Organize PDF pages": "PDF पेज व्यवस्थित करें",
    "Split PDF by file size": "PDF को फ़ाइल आकार के अनुसार बाँटें",
    "Sources and further reading": "स्रोत और आगे पढ़ें",
    "Adobe: Scanned PDF settings": "Adobe: स्कैन की गई PDF की सेटिंग",
    " — colour mode, resolution and OCR options.": " — रंग मोड, रेज़ोल्यूशन और OCR विकल्प।",
    "Adobe: Reduce PDF file size": "Adobe: PDF फ़ाइल का आकार घटाएँ",
    " — options for saving a smaller PDF.": " — छोटी PDF सहेजने के विकल्प।",
    "Free tools that run in your browser.": "मुफ़्त टूल जो आपके ब्राउज़र में चलते हैं।"
  });

  const commonPrivacy = {
    ar: "تتم معالجة ما تكتبه أو تلصقه في ذاكرة علامة التبويب الحالية. لا يُرسل إلى أي خادم، ولا يُحفظ بعد إغلاق الصفحة إلا إذا أوضحت الأداة خلاف ذلك.",
    fr: "Ce que vous saisissez ou collez est traité en mémoire dans cet onglet. Rien n’est envoyé à un serveur et rien n’est conservé après la fermeture de la page, sauf indication contraire de l’outil.",
    es: "Lo que escribes o pegas se procesa en la memoria de esta pestaña. No se envía a un servidor ni se guarda al cerrar la página, salvo que la herramienta indique lo contrario.",
    de: "Was Sie eingeben oder einfügen, wird im Speicher dieses Tabs verarbeitet. Es wird nicht an einen Server gesendet und nach dem Schließen der Seite nicht gespeichert, sofern das Tool nichts anderes angibt.",
    pt: "O que escreve ou cola é processado na memória deste separador. Não é enviado para um servidor e nada é guardado depois de fechar a página, salvo indicação em contrário da ferramenta.",
    tr: "Yazdığınız veya yapıştırdığınız içerik bu sekmenin belleğinde işlenir. Bir sunucuya gönderilmez ve araç aksini belirtmedikçe sayfayı kapattığınızda kaydedilmez.",
    hi: "आप जो लिखते या पेस्ट करते हैं, उसे इसी टैब की मेमोरी में प्रोसेस किया जाता है। इसे किसी सर्वर पर नहीं भेजा जाता और पेज बंद करने के बाद कुछ भी सेव नहीं होता, जब तक टूल कुछ और न बताए।",
    zh: "您输入或粘贴的内容会在此标签页的内存中处理。内容不会发送到服务器，关闭页面后也不会保存，除非工具另有说明。",
    ja: "入力または貼り付けた内容は、このタブのメモリ上で処理されます。サーバーには送信されず、ツールに別の記載がない限りページを閉じると保存されません。",
    ko: "입력하거나 붙여 넣은 내용은 이 탭의 메모리에서 처리됩니다. 서버로 전송되지 않으며 도구에 별도 안내가 없는 한 페이지를 닫으면 저장되지 않습니다.",
    ru: "Введённый или вставленный текст обрабатывается в памяти этой вкладки. Он не отправляется на сервер и не сохраняется после закрытия страницы, если инструмент не сообщает иное.",
    id: "Teks yang Anda ketik atau tempel diproses di memori tab ini. Teks tidak dikirim ke server dan tidak disimpan setelah halaman ditutup, kecuali alat menyatakan sebaliknya.",
    bn: "আপনি যে লেখা টাইপ বা পেস্ট করেন তা এই ট্যাবের মেমরিতে প্রক্রিয়া করা হয়। এটি কোনো সার্ভারে পাঠানো হয় না এবং টুল অন্যথা না বললে পৃষ্ঠা বন্ধ করার পর সংরক্ষিত থাকে না।",
    ur: "آپ جو لکھتے یا پیسٹ کرتے ہیں اسے اسی ٹیب کی میموری میں پروسیس کیا جاتا ہے۔ یہ کسی سرور کو نہیں بھیجا جاتا اور صفحہ بند کرنے کے بعد محفوظ نہیں رہتا، جب تک ٹول کچھ اور نہ بتائے۔"
  };
  if (commonPrivacy[locale]) map["What you type or paste is processed in memory in this tab. It is not sent to a server, and nothing is saved after you close the page unless the tool says otherwise."] = commonPrivacy[locale];
  const filePrivacy = {
    fr: "Les fichiers ouverts sont lus par votre navigateur et traités sur cet appareil. Ils ne sont envoyés ni à Quicktoolls ni à un tiers. La fermeture de l’onglet les supprime.",
    es: "Tu navegador lee los archivos que abres y los procesa en este dispositivo. No se suben a Quicktoolls ni a terceros. Al cerrar la pestaña, se descartan.",
    de: "Geöffnete Dateien werden von Ihrem Browser gelesen und auf diesem Gerät verarbeitet. Sie werden weder an Quicktoolls noch an Dritte hochgeladen. Beim Schließen des Tabs werden sie verworfen.",
    pt: "Os ficheiros abertos são lidos pelo navegador e processados neste dispositivo. Não são enviados para a Quicktoolls nem para terceiros. Ao fechar o separador, são descartados.",
    tr: "Açtığınız dosyalar tarayıcınız tarafından okunur ve bu cihazda işlenir. Quicktoolls'a veya üçüncü taraflara yüklenmez. Sekmeyi kapattığınızda silinir.",
    hi: "आपके खोले हुए फ़ाइलों को ब्राउज़र पढ़कर इसी डिवाइस पर प्रोसेस करता है। उन्हें Quicktoolls या किसी तीसरे पक्ष को अपलोड नहीं किया जाता। टैब बंद करने पर वे हटा दी जाती हैं।",
    zh: "您打开的文件由浏览器读取并在此设备上处理。文件不会上传到 Quicktoolls 或任何第三方。关闭标签页后文件会被丢弃。",
    ja: "開いたファイルはブラウザで読み込まれ、この端末上で処理されます。Quicktoollsや第三者にはアップロードされません。タブを閉じると破棄されます。",
    ko: "연 파일은 브라우저가 읽어 이 기기에서 처리합니다. Quicktoolls나 제3자에게 업로드되지 않으며 탭을 닫으면 삭제됩니다.",
    ru: "Открытые файлы читаются браузером и обрабатываются на этом устройстве. Они не загружаются в Quicktoolls или третьим лицам. При закрытии вкладки файлы удаляются.",
    id: "File yang Anda buka dibaca oleh browser dan diproses di perangkat ini. File tidak diunggah ke Quicktoolls atau pihak ketiga mana pun. Menutup tab akan membuangnya.",
    bn: "আপনি যে ফাইল খুলবেন সেগুলো ব্রাউজার পড়ে এই ডিভাইসেই প্রক্রিয়া করে। এগুলো Quicktoolls বা কোনো তৃতীয় পক্ষের কাছে আপলোড হয় না। ট্যাব বন্ধ করলে এগুলো মুছে যায়।",
    ur: "آپ کی کھولی ہوئی فائلیں براؤزر پڑھ کر اسی ڈیوائس پر پروسیس کرتا ہے۔ انہیں Quicktoolls یا کسی تیسرے فریق کو اپ لوڈ نہیں کیا جاتا۔ ٹیب بند کرنے پر یہ ختم ہو جاتی ہیں۔"
  };
  if (filePrivacy[locale]) map["Files you open are read by your browser and processed on this device. They are not uploaded to Quicktoolls or to any third party. Closing the tab discards them."] = filePrivacy[locale];
  const copyStatistics = { hi: "आँकड़ों की कॉपी", bn: "পরিসংখ্যান কপি", ur: "اعداد و شمار کاپی" };
  if (copyStatistics[locale]) map["Copy statistics"] = copyStatistics[locale];

  /* Homepage phrases must not be partially translated by replacing only
   * short English fragments such as “Free” or “No”. Replace the remaining
   * shared fragments in one reviewed pass for every locale. */
  const homeCopy = {
    ar: { signup: "لا يتطلب التسجيل", uploaded: "هل تُرفع أي ملفات", zero: "لا توجد عمليات رفع.", online: "أدوات مجانية عبر الإنترنت", links: "روابط سريعة إلى أدوات مجانية مفيدة عبر الإنترنت.", browser: "أدوات تعمل في المتصفح للنصوص والملفات والبيانات والحسابات اليومية. لا حسابات ولا رفع للملفات.", built: "مبني باستخدام HTML وCSS وJavaScript البسيطة.", google: "غير تابع لـ Google.", use: "مجاني للاستخدام." },
    fr: { signup: "sans inscription", uploaded: "rien n’est téléversé", zero: "Aucun téléversement.", online: "outils en ligne", links: "Accès rapide à des outils en ligne gratuits et utiles.", browser: "Outils dans le navigateur pour le texte, les fichiers, les données et les calculs courants. Sans compte ni téléversement.", built: "Créé avec HTML, CSS et JavaScript simples.", google: "Non affilié à Google.", use: "Gratuit à utiliser." },
    es: { signup: "sin registro", uploaded: "no se sube nada", zero: "Cero cargas.", online: "herramientas online", links: "Enlaces rápidos a herramientas online gratuitas y útiles.", browser: "Herramientas en el navegador para texto, archivos, datos y cálculos cotidianos. Sin cuentas ni cargas.", built: "Creado con HTML, CSS y JavaScript sencillos.", google: "No afiliado a Google.", use: "Gratis para usar." },
    de: { signup: "keine Anmeldung", uploaded: "nichts wird hochgeladen", zero: "Keine Uploads.", online: "Online-Tools", links: "Schnellzugriff auf nützliche kostenlose Online-Tools.", browser: "Browserbasierte Tools für Texte, Dateien, Daten und alltägliche Berechnungen. Keine Konten und keine Uploads.", built: "Erstellt mit einfachem HTML, CSS und JavaScript.", google: "Nicht mit Google verbunden.", use: "Kostenlos nutzbar." },
    pt: { signup: "sem registo", uploaded: "nada é carregado", zero: "Zero carregamentos.", online: "ferramentas online", links: "Ligações rápidas para ferramentas online gratuitas e úteis.", browser: "Ferramentas no navegador para texto, ficheiros, dados e cálculos do dia a dia. Sem contas e sem carregamentos.", built: "Criado com HTML, CSS e JavaScript simples.", google: "Não afiliado à Google.", use: "Gratuito para utilizar." },
    tr: { signup: "kayıt gerekmez", uploaded: "hiçbir şey yüklenmez", zero: "Sıfır yükleme.", online: "çevrim içi araçlar", links: "Yararlı ücretsiz çevrim içi araçlara hızlı bağlantılar.", browser: "Metin, dosya, veri ve günlük hesaplamalar için tarayıcı tabanlı araçlar. Hesap ve yükleme yok.", built: "Sade HTML, CSS ve JavaScript ile oluşturuldu.", google: "Google ile bağlantılı değildir.", use: "Kullanımı ücretsizdir." },
    hi: { signup: "साइन अप नहीं", uploaded: "कोई फ़ाइल अपलोड नहीं होती", zero: "कोई फ़ाइल अपलोड नहीं होती", online: "ऑनलाइन टूल", links: "उपयोगी मुफ़्त ऑनलाइन टूल के त्वरित लिंक।", browser: "टेक्स्ट, फ़ाइलों, डेटा और रोज़मर्रा की गणनाओं के लिए ब्राउज़र-आधारित टूल। कोई खाता या अपलोड नहीं।", built: "सादे HTML, CSS और JavaScript से बनाया गया।", google: "Google से संबद्ध नहीं।", use: "उपयोग के लिए मुफ़्त।" },
    zh: { signup: "无需注册", uploaded: "不会上传任何内容", zero: "零上传。", online: "在线工具", links: "快速访问实用的免费在线工具。", browser: "用于文本、文件、数据和日常计算的浏览器工具。不需要账户，也不会上传文件。", built: "使用简洁的 HTML、CSS 和 JavaScript 构建。", google: "与 Google 无关。", use: "免费使用。" },
    ja: { signup: "登録不要", uploaded: "アップロードなし", zero: "アップロードゼロ。", online: "オンラインツール", links: "便利な無料オンラインツールへのクイックリンク。", browser: "テキスト、ファイル、データ、日常の計算に使えるブラウザツール。アカウント不要でアップロードもありません。", built: "シンプルな HTML、CSS、JavaScript で構築。", google: "Google とは提携していません。", use: "無料で利用できます。" },
    ko: { signup: "가입 불필요", uploaded: "업로드되지 않음", zero: "업로드 0건.", online: "온라인 도구", links: "유용한 무료 온라인 도구로 빠르게 이동하세요.", browser: "텍스트, 파일, 데이터와 일상 계산을 위한 브라우저 도구입니다. 계정과 업로드가 필요 없습니다.", built: "간단한 HTML, CSS 및 JavaScript로 제작되었습니다.", google: "Google과 제휴하지 않습니다.", use: "무료로 사용할 수 있습니다." },
    ru: { signup: "без регистрации", uploaded: "ничего не загружается", zero: "Загрузок нет.", online: "онлайн-инструменты", links: "Быстрые ссылки на полезные бесплатные онлайн-инструменты.", browser: "Инструменты в браузере для текста, файлов, данных и повседневных расчётов. Без аккаунтов и загрузки файлов.", built: "Создано на простых HTML, CSS и JavaScript.", google: "Не связано с Google.", use: "Бесплатно для использования." },
    id: { signup: "tanpa pendaftaran", uploaded: "tidak ada yang diunggah", zero: "Nol unggahan.", online: "alat online", links: "Tautan cepat ke alat online gratis yang berguna.", browser: "Alat berbasis browser untuk teks, file, data, dan perhitungan sehari-hari. Tanpa akun dan tanpa unggahan.", built: "Dibuat dengan HTML, CSS, dan JavaScript sederhana.", google: "Tidak berafiliasi dengan Google.", use: "Gratis digunakan." },
    bn: { signup: "নিবন্ধন দরকার নেই", uploaded: "কিছুই আপলোড হয় না", zero: "শূন্য আপলোড।", online: "অনলাইন টুল", links: "উপযোগী বিনামূল্যের অনলাইন টুলের দ্রুত লিংক।", browser: "টেক্সট, ফাইল, ডেটা ও দৈনন্দিন হিসাবের জন্য ব্রাউজার-ভিত্তিক টুল। কোনো অ্যাকাউন্ট বা আপলোড নেই।", built: "সাধারণ HTML, CSS ও JavaScript দিয়ে তৈরি।", google: "Google-এর সঙ্গে যুক্ত নয়।", use: "ব্যবহারের জন্য বিনামূল্যে।" },
    ur: { signup: "رجسٹریشن کی ضرورت نہیں", uploaded: "کچھ بھی اپ لوڈ نہیں ہوتا", zero: "صفر اپ لوڈ۔", online: "آن لائن ٹولز", links: "مفید مفت آن لائن ٹولز کے فوری روابط۔", browser: "متن، فائلوں، ڈیٹا اور روزمرہ حساب کے لیے براؤزر پر چلنے والے ٹولز۔ اکاؤنٹ یا اپ لوڈ کی ضرورت نہیں۔", built: "سادہ HTML، CSS اور JavaScript سے بنایا گیا۔", google: "Google سے وابستہ نہیں۔", use: "استعمال کے لیے مفت۔" }
  }[locale];
  if (homeCopy) {
    map["no sign-up"] = homeCopy.signup;
    map["nothing uploaded"] = homeCopy.uploaded;
    map["Zero uploads."] = homeCopy.zero;
    map["online tools"] = homeCopy.online;
    map["Quick links to useful free online tools."] = homeCopy.links;
    map["browser-based tools for text, files, data and everyday calculations. No accounts and no uploads."] = homeCopy.browser;
    map["Built with plain HTML, CSS and JavaScript."] = homeCopy.built;
    map["Not affiliated with Google."] = homeCopy.google;
    map["to use."] = homeCopy.use;
    map[" is processed in your browser's memory, images are handled on a canvas, and PDF files use an engine served from this site. Your files are processed on your device, not uploaded to Quicktoolls."] = " " + homeCopy.browser;
    map["for text editing, developer utilities, calculators, unit conversion, date and time, image editing, PDF tasks and data conversion. Each tool has its own page with practical instructions, clear limitations and links to related tools. Processing takes place in your browser for supported tasks, so your files are not uploaded to Quicktoolls."] = homeCopy.browser;
    map["Quicktoolls brings together free "] = "Quicktoolls: " + homeCopy.online + " ";
    map["all tool categories"] = locale === "ar" ? "جميع فئات الأدوات" : locale === "fr" ? "toutes les catégories d’outils" : locale === "es" ? "todas las categorías de herramientas" : locale === "de" ? "alle Tool-Kategorien" : locale === "pt" ? "todas as categorias de ferramentas" : locale === "tr" ? "tüm araç kategorileri" : locale === "hi" ? "सभी टूल श्रेणियाँ" : locale === "zh" ? "所有工具类别" : locale === "ja" ? "すべてのツールカテゴリ" : locale === "ko" ? "모든 도구 카테고리" : locale === "ru" ? "все категории инструментов" : locale === "id" ? "semua kategori alat" : locale === "bn" ? "সব টুলের বিভাগ" : "تمام ٹول زمرے";
    map["Questions, answered"] = locale === "bn" ? "প্রশ্নের উত্তর" : locale === "hi" ? "सवालों के जवाब" : homeCopy.online;
    map["The short version before you trust a tool with a file."] = homeCopy.browser;
    map["Yes. Every tool is free to use, with no account, no trial and no paywall. There is nothing to install."] = homeCopy.use;
    map["Are my files uploaded to a server?"] = locale === "bn" ? "আমার ফাইল কি সার্ভারে আপলোড হয়?" : locale === "hi" ? "क्या मेरी फ़ाइलें सर्वर पर अपलोड होती हैं?" : homeCopy.uploaded + (locale === "ar" ? "؟" : "?");
    map["Yes. Every page is responsive and the controls are touch friendly. Very large images may take longer on older phones because all processing happens on the device."] = locale === "bn" ? "হ্যাঁ। প্রতিটি পৃষ্ঠা সব পর্দায় মানিয়ে যায় এবং নিয়ন্ত্রণগুলো স্পর্শবান্ধব।" : homeCopy.browser;
    map["No account. No daily quota."] = homeCopy.signup + ".";
    map["Open a tool and get started."] = homeCopy.online + ".";
    map["email address or account is required, and there is no daily usage quota or countdown before downloads."] = homeCopy.signup + ".";
    map["Lightweight, static pages load quickly without a large app framework."] = homeCopy.browser;
    map["use Quicktoolls on your phone, tablet or desktop."] = homeCopy.browser;
    map["online tools for everyday tasks"] = homeCopy.online;
    map[". You can also start with popular tools above, then follow the related-tool links on each tool page to complete the next step in your workflow."] = ".";
    map["images and PDFs are processed by JavaScript in your browser. The PDF and QR engines are served from this site, not from a third-party CDN, and there is no upload endpoint."] = homeCopy.browser;
    map["No. There is no sign-up, no login and no email required. Preferences such as the theme and favourites are stored only in your browser."] = homeCopy.signup + ".";
    map["The text and files you create are yours to use. Make sure you have the rights to the material you put in, especially images, fonts and documents."] = homeCopy.use;
    map["processing happens in your browser, so JavaScript is the engine. Without it the pages remain readable, but the interactive tools cannot run."] = homeCopy.browser;
    map["Why do the tools need JavaScript?"] = "JavaScript";
    map["Browse every tool"] = locale === "bn" ? "সব টুল দেখুন" : locale === "hi" ? "सभी टूल देखें" : homeCopy.online;
    map["Quicktoolls on your phone, tablet or desktop."] = homeCopy.browser;
    map["Questions, answered"] = locale === "hi" ? "आपके सवालों के जवाब" : map["Questions, answered"];
    map["No. "] = "";
  }

  return map;
}

function fitMetaTitle(value, locale) {
  const title = String(value || "").replace(/\s+/g, " ").trim();
  const brand = " | Quicktoolls";
  if (title.length <= 60) return title;
  const core = title.endsWith(brand) ? title.slice(0, -brand.length).trim() : title;
  return clampText(core, 60 - brand.length) + brand;
}
function fitMetaDescription(value, locale) {
  return clampText(String(value || "").replace(/\s+/g, " ").trim(), 155);
}

const hindiSeoMetadata = {
  "compress-image-to-50kb": {
    title: "फोटो 50 KB करें ऑनलाइन – इमेज कंप्रेस | Quicktoolls",
    description: "फोटो का साइज 50 KB तक कम करें। JPG क्वालिटी और इमेज के आयाम समायोजित करें। मुफ़्त ऑनलाइन टूल; फ़ाइल आपके ब्राउज़र में प्रोसेस होती है।"
  },
  "compress-image-to-100kb": {
    title: "फोटो 100 KB करें – इमेज साइज कम करें | Quicktoolls",
    description: "फोटो को 100 KB तक कंप्रेस करें और JPG क्वालिटी व आयाम नियंत्रित करें। ऑनलाइन मुफ़्त टूल से फ़ॉर्म या वेबसाइट के लिए छोटी इमेज तैयार करें।"
  },
  "compress-pdf-to-100kb": {
    title: "PDF 100 KB तक कंप्रेस करें ऑनलाइन | Quicktoolls",
    description: "PDF का साइज 100 KB तक कम करने की कोशिश करें। छोटे अपलोड लिमिट वाले फ़ॉर्म के लिए मुफ़्त टूल; प्रोसेसिंग आपके ब्राउज़र में होती है।"
  },
  "compress-pdf-to-200kb": {
    title: "PDF 200 KB तक कंप्रेस करें ऑनलाइन | Quicktoolls",
    description: "PDF फ़ाइल को 200 KB तक छोटा करें और अपलोड से पहले परिणाम जाँचें। मुफ़्त ऑनलाइन PDF कंप्रेसर, बिना अकाउंट और ब्राउज़र में प्रोसेसिंग।"
  },
  "pdf-merge": {
    title: "PDF जोड़ें ऑनलाइन – कई PDF एक फ़ाइल में | Quicktoolls",
    description: "कई PDF फ़ाइलों को एक PDF में जोड़ें और पेजों का क्रम जाँचें। मुफ़्त PDF मर्ज टूल; दस्तावेज़ आपके ब्राउज़र में प्रोसेस होते हैं।"
  },
  "pdf-to-jpg": {
    title: "PDF से JPG कन्वर्ट करें ऑनलाइन – मुफ़्त टूल | Quicktoolls",
    description: "PDF के हर पेज को JPG इमेज में बदलें और डाउनलोड करें। मुफ़्त PDF to JPG कन्वर्टर; फ़ाइलें आपके ब्राउज़र में प्रोसेस होती हैं।"
  },
  "images-to-pdf": {
    title: "फोटो से PDF बनाएँ ऑनलाइन – Images to PDF | Quicktoolls",
    description: "JPG और अन्य इमेज को एक PDF दस्तावेज़ में बदलें। फोटो का क्रम जाँचें और मुफ़्त में डाउनलोड करें; प्रोसेसिंग ब्राउज़र में होती है।"
  },
  "heic-to-jpg": {
    title: "HEIC से JPG कन्वर्टर ऑनलाइन – iPhone फोटो | Quicktoolls",
    description: "iPhone की HEIC और HEIF फोटो को JPG में बदलें। मुफ़्त ऑनलाइन कन्वर्टर से तस्वीर डाउनलोड करें; इमेज आपके ब्राउज़र में प्रोसेस होती है।"
  },
  "image-resizer": {
    title: "फोटो का साइज और रिज़ॉल्यूशन बदलें ऑनलाइन | Quicktoolls",
    description: "फोटो की चौड़ाई और ऊँचाई बदलें और अनुपात बनाए रखें। वेबसाइट, प्रोफ़ाइल और फ़ॉर्म के लिए मुफ़्त ऑनलाइन इमेज रिसाइज़र इस्तेमाल करें।"
  },
  "png-to-webp": {
    title: "PNG से WebP कन्वर्टर ऑनलाइन – मुफ़्त | Quicktoolls",
    description: "PNG इमेज को WebP फ़ॉर्मैट में बदलें और वेबसाइट के लिए हल्की इमेज बनाएँ। मुफ़्त कन्वर्टर; पारदर्शिता और आउटपुट जाँचें।"
  },
  "image-crop-rotate": {
    title: "फोटो क्रॉप और रोटेट करें ऑनलाइन | Quicktoolls",
    description: "फोटो को क्रॉप करें, काटें और सही दिशा में घुमाएँ। ऑनलाइन इमेज एडिटर से ज़रूरी हिस्सा चुनें और बदली हुई तस्वीर मुफ़्त डाउनलोड करें।"
  },
  "image-watermark": {
    title: "फोटो पर टेक्स्ट वॉटरमार्क लगाएँ ऑनलाइन | Quicktoolls",
    description: "अपनी फोटो पर टेक्स्ट वॉटरमार्क जोड़ें और उसकी जगह व स्पष्टता जाँचें। मुफ़्त ऑनलाइन टूल से इमेज पर अपना नाम या ब्रांड दिखाएँ।"
  },
  "pdf-extract-pages": {
    title: "PDF से पेज निकालें ऑनलाइन – Extract Pages | Quicktoolls",
    description: "PDF से चुने हुए पेज अलग फ़ाइल में निकालें। पेज नंबर चुनें, नई PDF डाउनलोड करें और जमा करने से पहले क्रम जाँचें। मुफ़्त ऑनलाइन टूल।"
  },
  "pdf-rotate": {
    title: "PDF पेज घुमाएँ ऑनलाइन – PDF Rotate | Quicktoolls",
    description: "PDF के गलत दिशा वाले पेज 90 या 180 डिग्री घुमाएँ। नई फ़ाइल डाउनलोड करने से पहले हर पेज की दिशा जाँचें। मुफ़्त ऑनलाइन टूल।"
  },
  "pdf-organize-pages": {
    title: "PDF पेज का क्रम बदलें और व्यवस्थित करें | Quicktoolls",
    description: "PDF पेजों का क्रम बदलें, अनचाहे पेज हटाएँ या पेज व्यवस्थित करें। मुफ़्त ऑनलाइन टूल से नई PDF बनाएँ और परिणाम जाँचें।"
  },
  "sign-pdf": {
    title: "PDF पर ऑनलाइन हस्ताक्षर जोड़ें – Sign PDF | Quicktoolls",
    description: "PDF में अपना हस्ताक्षर बनाएँ और दस्तावेज़ पर जोड़ें। हस्ताक्षरित कॉपी मुफ़्त डाउनलोड करें; यह प्रमाणित डिजिटल सिग्नेचर नहीं है।"
  },
  "pdf-page-numbers": {
    title: "PDF में पेज नंबर जोड़ें ऑनलाइन | Quicktoolls",
    description: "PDF के पेजों पर नंबर जोड़ें और उनकी जगह जाँचें। रिपोर्ट, असाइनमेंट या दस्तावेज़ के लिए मुफ़्त ऑनलाइन PDF पेज नंबर टूल।"
  },
  "pdf-watermark": {
    title: "PDF पर टेक्स्ट वॉटरमार्क लगाएँ ऑनलाइन | Quicktoolls",
    description: "PDF के पेजों पर Draft या Sample जैसा टेक्स्ट वॉटरमार्क लगाएँ। मुफ़्त ऑनलाइन टूल से स्थिति और पठनीयता जाँचकर फ़ाइल डाउनलोड करें।"
  },
  "pdf-split-by-size": {
    title: "PDF को फ़ाइल साइज के अनुसार बाँटें | Quicktoolls",
    description: "बड़ी PDF को चुने हुए फ़ाइल आकार के छोटे हिस्सों में बाँटें। अपलोड लिमिट के लिए पार्ट बनाएँ और सभी PDF फ़ाइलें डाउनलोड करें।"
  },
  "pdf-metadata-remover": {
    title: "PDF से Metadata हटाएँ ऑनलाइन – मुफ़्त | Quicktoolls",
    description: "PDF फ़ाइल से लेखक, शीर्षक और उपलब्ध मेटाडेटा हटाएँ। साझा करने से पहले Properties जाँचें; दिखाई देने वाला पेज टेक्स्ट अलग से हटाएँ।"
  },
  "pdf-flattener": {
    title: "PDF फ़ॉर्म फ़्लैटन करें ऑनलाइन – Flatten PDF | Quicktoolls",
    description: "PDF के फ़ॉर्म फ़ील्ड और टिप्पणियों को पेज सामग्री में फ़्लैटन करें। डाउनलोड से पहले टेक्स्ट व हस्ताक्षर जाँचें और मूल कॉपी रखें।"
  }
};

function seoMetaTitle(name, locale, toolId) {
  if (locale === "es") {
    if (toolId === "sales-tax-calculator") return "Calculadora de Impuestos (IVA) Online Gratis | Quicktoolls";
    if (toolId === "unit-converter") return "Convertidor de Unidades Online Gratis | Quicktoolls";
    if (toolId === "date-calculator") return "Calculadora de Días Entre Fechas Online Gratis | Quicktoolls";
  }
  if (locale === "ar") {
    if (toolId === "find-replace") return "أداة البحث والاستبدال في النصوص أونلاين مجاناً | Quicktoolls";
    if (toolId === "text-cleaner") return "منظّف النصوص أونلاين – إزالة المسافات | Quicktoolls";
    if (toolId === "unit-converter") return "محوّل الوحدات أونلاين – الطول والوزن | Quicktoolls";
    if (toolId === "pdf-merge") return "دمج ملفات PDF أونلاين مجاناً – بدون رفع ملفات | Quicktoolls";
  }
  if (locale === "hi" && hindiSeoMetadata[toolId]) return hindiSeoMetadata[toolId].title;
  if (toolId === "pdf-organize-pages") {
    if (locale === "ar") return "تنظيم صفحات PDF أونلاين مجانًا مع المعاينة | Quicktoolls";
    if (locale === "es") return "Organizar páginas PDF online gratis y privado | Quicktoolls";
  }
  if (toolId === "sign-pdf") {
    if (locale === "ar") return "التوقيع على ملفات PDF أونلاين مجانًا | Quicktoolls";
    if (locale === "es") return "Firmar archivos PDF online gratis | Quicktoolls";
  }
  if (toolId === "heic-to-jpg") {
    if (locale === "ar") return "تحويل صور HEIC إلى JPG أونلاين مجانًا | Quicktoolls";
    if (locale === "es") return "Convertir HEIC a JPG online gratis y privado | Quicktoolls";
  }
  if (toolId === "ocr-pdf") {
    if (locale === "ar") return "استخراج النص من PDF باستخدام OCR أونلاين | Quicktoolls";
    if (locale === "es") return "Extraer texto de PDF con OCR online gratis | Quicktoolls";
  }
  if (toolId === "pdf-to-jpg") {
    if (locale === "ar") return "تحويل PDF إلى JPG أونلاين مجانًا أداة خاصة | Quicktoolls";
    if (locale === "es") return "Convertir PDF a JPG online gratis y privado | Quicktoolls";
  }
  if (toolId === "compress-pdf-to-100kb") {
    if (locale === "ar") return "ضغط PDF إلى 100KB أداة مجانية وخاصة أونلاين | Quicktoolls";
    if (locale === "es") return "Comprimir PDF a 100KB online gratis y privado | Quicktoolls";
  }
  if (toolId === "compress-pdf-to-200kb") {
    if (locale === "ar") return "ضغط PDF إلى 200KB أداة مجانية وخاصة أونلاين | Quicktoolls";
    if (locale === "es") return "Comprimir PDF a 200KB online gratis y privado | Quicktoolls";
  }
  if (toolId === "compress-image-to-50kb") {
    if (locale === "ar") return "ضغط صورة إلى 50KB أداة مجانية وخاصة أونلاين | Quicktoolls";
    if (locale === "es") return "Comprimir imagen a 50KB gratis online | Quicktoolls Tool";
  }
  if (toolId === "qr-code-generator") {
    if (locale === "ar") return "مولّد رموز QR وباركود مجاني للروابط وWi-Fi | Quicktoolls";
    if (locale === "es") return "Generador de códigos QR gratis: Wi-Fi y URL | Quicktoolls";
  }
  if (toolId === "pdf-merge") {
    if (locale === "ar") return "دمج ملفات PDF أونلاين مجانًا | Quicktoolls";
    if (locale === "es") return "Unir archivos PDF online gratis | Quicktoolls";
  }
  if (toolId === "pdf-extract-pages") {
    if (locale === "ar") return "تقسيم PDF واستخراج الصفحات أونلاين مجانًا | Quicktoolls";
    if (locale === "es") return "Extraer páginas de PDF online gratis | Quicktoolls";
  }
  if (toolId === "pdf-rotate") {
    if (locale === "ar") return "تدوير صفحات PDF أونلاين مجانًا | Quicktoolls";
    if (locale === "es") return "Girar páginas de PDF online gratis | Quicktoolls";
  }
  if (toolId === "images-to-pdf") {
    if (locale === "ar") return "تحويل الصور إلى PDF أونلاين مجانًا | Quicktoolls";
    if (locale === "es") return "Convertir JPG y PNG a PDF online gratis | Quicktoolls";
  }
  if (toolId === "image-resizer") {
    if (locale === "ar") return "تغيير حجم الصورة بالبكسل أونلاين مجانًا | Quicktoolls";
    if (locale === "es") return "Cambiar tamaño de imágenes por píxeles | Quicktoolls";
  }
  if (toolId === "png-to-webp") {
    if (locale === "ar") return "تحويل PNG إلى WebP أونلاين مجانًا | Quicktoolls";
    if (locale === "es") return "Convertir PNG a WebP online gratis | Quicktoolls";
  }
  if (toolId === "age-calculator") {
    if (locale === "ar") return "حاسبة العمر بالسنوات والأشهر والأيام | Quicktoolls";
    if (locale === "es") return "Calculadora de edad exacta | Quicktoolls";
  }
  if (toolId === "discount-calculator") {
    if (locale === "ar") return "حاسبة الخصم وسعر البيع والتوفير | Quicktoolls";
    if (locale === "es") return "Calculadora de descuentos y precio final | Quicktoolls";
  }
  if (toolId === "unit-converter" && locale === "es") return "Convertidor de unidades online — Gratis | Quicktoolls";
  if (toolId === "checklist" && locale === "es") return "Checklist online — Creador de listas | Quicktoolls";
  if (toolId === "case-converter" && locale === "es") return "Convertidor de texto: mayúsculas y minúsculas | Quicktoolls";
  if (locale === "ar") return String(name) + " | مجاني | Quicktoolls";
  if (locale === "es") return String(name) + " | Gratis | Quicktoolls";
  const suffix = locale === "ar" ? " | مجاني | Quicktoolls" : locale === "es" ? " | Gratis | Quicktoolls" : locale === "hi" ? " | मुफ़्त | Quicktoolls" : " | Free | Quicktoolls";
  const title = String(name) + suffix;
  if (title.length <= 60) return title;
  return clampText(String(name), 60 - suffix.length) + suffix;
}
function seoMetaH1(name, locale, toolId) {
  const titles = {
    es: {
      "sales-tax-calculator": "Calculadora de impuestos e IVA online",
      "unit-converter": "Conversor de unidades online",
      "date-calculator": "Calculadora de días entre fechas"
    },
    ar: {
      "find-replace": "أداة البحث والاستبدال في النصوص",
      "text-cleaner": "منظّف النصوص العربية والإنجليزية",
      "unit-converter": "محوّل الوحدات أونلاين مجاناً",
      "pdf-merge": "دمج ملفات PDF أونلاين بدون رفع ملفات"
    }
  };
  return (titles[locale] && titles[locale][toolId]) || name;
}
function seoMetaDescription(description, locale, toolId) {
  if (locale === "es") {
    if (toolId === "sales-tax-calculator") return "Calcula el IVA o impuesto sobre ventas al instante: añade o desglosa impuestos de cualquier precio. Gratis, rápida y sin registro.";
    if (toolId === "unit-converter") return "Convierte unidades de longitud, peso, temperatura, volumen y más al instante. Herramienta online gratuita, precisa y sin registro desde tu navegador.";
    if (toolId === "date-calculator") return "Calcula exactamente cuántos días, semanas o meses hay entre dos fechas, o suma y resta días al instante. Gratis y 100% en tu navegador.";
  }
  if (locale === "ar") {
    if (toolId === "find-replace") return "ابحث عن أي كلمة أو عبارة واستبدلها في النص بالكامل بضغطة واحدة. أداة مجانية سريعة تعمل داخل متصفحك بخصوصية تامة بدون تسجيل.";
    if (toolId === "text-cleaner") return "نظّف النصوص العربية والإنجليزية فوراً: احذف المسافات الزائدة والأسطر المكررة والتنسيقات غير المرغوبة بضغطة زر ومجاناً.";
    if (toolId === "unit-converter") return "حوّل بين وحدات القياس (المتر، الكيلوجرام، الحرارة والحجم) بدقة فورية. محوّل مجاني وسريع يعمل بخصوصية كاملة داخل متصفحك دون تسجيل.";
    if (toolId === "pdf-merge") return "ادمج عدة ملفات PDF في ملف واحد بالترتيب الذي تختاره مجاناً وبخصوصية 100% داخل متصفحك دون رفع مستنداتك لأي خادم.";
  }
  if (locale === "hi" && hindiSeoMetadata[toolId]) return hindiSeoMetadata[toolId].description;
  if (toolId === "pdf-organize-pages") {
    if (locale === "ar") return "رتّب صفحات ملفات PDF أو دوّرها أو كررها أو احذفها، ثم نزّل نسخة جديدة. معاينة مباشرة ومعالجة مجانية داخل المتصفح دون رفع الملف.";
    if (locale === "es") return "Reordena, gira, duplica o elimina páginas PDF y guarda una nueva copia en tu navegador. Gratis, privado y sin subir documentos.";
  }
  if (toolId === "sign-pdf") {
    if (locale === "ar") return "ارسم توقيعك وأضفه إلى صفحة في ملف PDF. نزّل نسخة موقعة مجانًا، مع معالجة المستند داخل المتصفح دون رفعه.";
    if (locale === "es") return "Dibuja una firma y añádela a una página del PDF. Descarga una copia firmada gratis; el documento se procesa en tu navegador.";
  }
  if (toolId === "heic-to-jpg") {
    if (locale === "ar") return "حوّل صور HEIC وHEIF من الآيفون إلى JPG. اختر جودة الصورة ونزّلها مجانًا، مع معالجة محلية دون رفع الصور.";
    if (locale === "es") return "Convierte fotos HEIC y HEIF del iPhone a JPG. Ajusta la calidad y descarga tus imágenes gratis, sin subir los archivos.";
  }
  if (toolId === "ocr-pdf") {
    if (locale === "ar") return "استخرج النص من ملفات PDF المصورة باستخدام OCR. تعرّف على العربية والإنجليزية والإسبانية ونزّل النص دون رفع الملف.";
    if (locale === "es") return "Extrae texto de PDF escaneados con OCR en inglés, árabe o español. Descarga texto editable gratis, sin subir documentos.";
  }
  if (toolId === "pdf-to-jpg") {
    if (locale === "ar") return "حوّل صفحات PDF إلى صور JPG مجانًا. عاين الصفحات ونزّل الصور في ملف ZIP واحد. تتم المعالجة داخل متصفحك دون رفع الملفات أو إنشاء حساب، مباشرة على جهازك.";
    if (locale === "es") return "Convierte páginas PDF en imágenes JPG y descárgalas en un ZIP. Gratis y privado, sin subir archivos ni crear una cuenta. Todo se procesa en tu navegador.";
  }
  if (toolId === "compress-pdf-to-100kb") {
    if (locale === "ar") return "اضغط PDF إلى 100 كيلوبايت لتلبية حدود الرفع. تتم المعالجة داخل المتصفح دون رفع الملف. قد يتحول النص إلى صور ولا يبقى قابلًا للبحث أو النسخ. مجانًا.";
    if (locale === "es") return "Comprime PDF a 100 KB para límites de carga. Se procesa en tu navegador sin subir archivos. El texto se convierte en imagen y deja de ser seleccionable.";
  }
  if (toolId === "compress-pdf-to-200kb") {
    if (locale === "ar") return "اضغط PDF إلى 200 كيلوبايت لتلبية حدود الرفع. تتم المعالجة داخل المتصفح دون رفع الملف. قد يتحول النص إلى صور ولا يبقى قابلًا للبحث أو النسخ. مجانًا.";
    if (locale === "es") return "Comprime PDF a 200 KB para formularios. Se procesa en tu navegador sin subir archivos. El texto se convierte en imagen y deja de ser seleccionable.";
  }
  if (toolId === "compress-image-to-50kb") {
    if (locale === "ar") return "اضغط صورة إلى 50 كيلوبايت للنماذج والمواقع. عدّل الأبعاد وجودة JPG داخل متصفحك دون رفع الصورة. مجاني وخاص، ولا تحتاج إلى إنشاء حساب أو تثبيت برنامج.";
    if (locale === "es") return "Comprime imágenes a 50 KB para formularios y sitios web. Ajusta el tamaño y la calidad JPG en tu navegador. Gratis, privado y sin subir archivos.";
  }
  if (toolId === "qr-code-generator") {
    if (locale === "ar") return "أنشئ رمز QR أو باركود مجانًا للروابط وشبكة Wi-Fi والنصوص والبريد والهاتف وجهات الاتصال. خصّص الألوان ونزّل PNG أو SVG بسرعة دون تسجيل أو رفع بيانات.";
    if (locale === "es") return "Aprende cómo hacer un código QR para enlaces, Wi-Fi, texto, email y contactos. Personaliza colores y descarga PNG o SVG gratis, sin registro.";
  }
  if (toolId === "unit-converter" && locale === "es") return "Convierte longitud, peso, temperatura, área, volumen, velocidad y más con un convertidor de unidades online. Gratis, privado y sin cuenta.";
  if (toolId === "checklist" && locale === "es") return "Crea una checklist online, añade tareas y marca lo que ya has completado. Lista privada en tu navegador, gratis y sin cuenta.";
  if (toolId === "case-converter" && locale === "es") return "Convierte texto a MAYÚSCULAS, minúsculas, formato de título, camelCase, snake_case y más. Copia el resultado gratis y de forma privada.";
  if (toolId === "pdf-merge" && locale === "es") return "¿Cómo unir PDF? Combina varios archivos en un solo documento, ordénalos y descarga el resultado. Gratis, privado y procesado en tu navegador.";
  const tail = locale === "ar" ? " مجانية وتعمل في المتصفح دون رفع الملفات أو إنشاء حساب." : locale === "es" ? " Gratis y privada en tu navegador, sin subir archivos ni crear una cuenta." : locale === "hi" ? " मुफ़्त और निजी; फ़ाइलें अपलोड किए बिना सीधे आपके ब्राउज़र में।" : " Free and private in your browser; no upload or account required.";
  const cleanDescription = String(description || "").replace(/[.。।!！?؟]+$/, "").trim();
  const value = cleanDescription + (locale === "hi" ? "।" : ".") + tail;
  return clampText(value, 155);
}
function localizedSeoParagraph(locale, name, description, editorial) {
  const intro = typeof editorial.intro === "string" ? editorial.intro.trim() : "";
  return intro || String(description || "").trim();
}
function clampText(value, max) {
  const text = String(value || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  const candidate = text.slice(0, max - 1);
  const sentenceEnds = Array.from(candidate.matchAll(/[.!?؟。！？।۔](?=\s|$)/g));
  const sentenceEnd = sentenceEnds.length ? sentenceEnds[sentenceEnds.length - 1].index : -1;
  if (sentenceEnd >= Math.floor(max * 0.55)) return candidate.slice(0, sentenceEnd + 1).trim();
  const wordEnd = candidate.lastIndexOf(" ");
  if (wordEnd >= Math.floor(max * 0.55)) {
    return candidate.slice(0, wordEnd).replace(/[,;:\-–—]+$/, "").trim() + "…";
  }
  // Preserve a complete token rather than cutting through a word.
  return text;
}

function renderSpanishPage(html) {
  const email = String(cfg.contactEmail || "").trim();
  const operator = String(cfg.operatorName || "").trim();
  const mail = email ? '<a href="mailto:' + esc(email) + '">' + esc(email) + "</a>" : "";
  const contactBlock = email
    ? "Para consultas, informar de un problema o sugerir una herramienta, escríbenos a " + mail + "."
    : "Los datos de contacto se publicarán en esta página cuando estén disponibles.";
  return String(html)
    .split("{{OPERATOR}}").join(operator ? esc(operator) : "el responsable de este sitio web")
    .split("{{EMAIL_REF}}").join(email ? mail : "los datos de contacto de esta página")
    .split("{{CONTACT_BLOCK}}").join(contactBlock);
}

function renderHindiPage(html) {
  const email = String(cfg.contactEmail || "").trim();
  const operator = String(cfg.operatorName || "").trim();
  const mail = email ? '<a href="mailto:' + esc(email) + '">' + esc(email) + "</a>" : "";
  const contactBlock = email
    ? "प्रश्न, समस्या की सूचना या टूल सुझाव के लिए हमें " + mail + " पर लिखें।"
    : "संपर्क जानकारी उपलब्ध होने पर इस पेज पर प्रकाशित की जाएगी।";
  return String(html)
    .split("{{OPERATOR}}").join(operator ? esc(operator) : "इस वेबसाइट का संचालक")
    .split("{{EMAIL_REF}}").join(email ? mail : "इस पेज पर दी गई संपर्क जानकारी")
    .split("{{CONTACT_BLOCK}}").join(contactBlock);
}

function renderArabicPage(html) {
  const email = String(cfg.contactEmail || "").trim();
  const operator = String(cfg.operatorName || "").trim();
  const address = String(cfg.address || "").trim();
  const mail = email ? '<a href="mailto:' + esc(email) + '">' + esc(email) + "</a>" : "";
  const contactBlock = email
    ? "للاستفسارات أو الإبلاغ عن مشكلة أو اقتراح أداة، راسلنا عبر " + mail + "." + (address ? " العنوان البريدي: " + esc(address) + "." : "")
    : "لم نضف عنوان تواصل بعد، وسنحدّث هذه الصفحة عند توفره.";
  return String(html)
    .split("{{OPERATOR}}").join(operator ? esc(operator) : "the owner of this website")
    .split("{{EMAIL_REF}}").join(email ? mail : "the contact details on this page")
    .split("{{CONTACT_BLOCK}}").join(contactBlock);
}

function localizedStaticPage(locale, key) {
  if (locale === "ar") return sourceRegistry.pages && sourceRegistry.pages[key];
  if (locale === "es") return sourceRegistry.pagesEs && sourceRegistry.pagesEs[key];
  if (locale === "hi") return sourceRegistry.pagesHi && sourceRegistry.pagesHi[key];
  return sourceRegistry.pagesI18n && sourceRegistry.pagesI18n[locale] && sourceRegistry.pagesI18n[locale][key];
}

function renderLocalizedPage(locale, html) {
  if (locale === "ar") return renderArabicPage(html);
  if (locale === "es") return renderSpanishPage(html);
  if (locale === "hi") return renderHindiPage(html);
  const email = String(cfg.contactEmail || "").trim();
  const operator = String(cfg.operatorName || "").trim();
  const mail = email ? '<a href="mailto:' + esc(email) + '">' + esc(email) + "</a>" : "";
  const contact = email ? "Contact us at " + mail + " for questions, suggestions or problem reports." : "Contact details will be published here when available.";
  return String(html).split("{{OPERATOR}}").join(operator ? esc(operator) : "the owner of this website")
    .split("{{EMAIL_REF}}").join(email ? mail : "the contact details on this page")
    .split("{{CONTACT_BLOCK}}").join(contact);
}

const categoryGuideTranslations = {
  ar: {
    text: ["استخدم هذه الأدوات لعدّ الكلمات والحروف، وتنظيف النصوص، وتنسيقها ومقارنة المسودات قبل النشر.", "اختر الأداة بحسب المهمة: قياس طول النص أو تعديل حالة الأحرف أو مقارنة نسختين أو إزالة التنسيق غير المرغوب.", "راجع النص الناتج بعد التحويل، واحتفظ بنسخة من المسودة الأصلية عند إجراء تعديلات كبيرة."],
    dev: ["أنجز مهام التطوير المتكررة مثل تنسيق البيانات والتحقق منها وفحص الترميز والروابط.", "تساعدك الأدوات على تنسيق JSON والتحقق منه، واستخدام Base64 والتجزئة والتعبيرات النمطية وفحص مكونات URL.", "لا تلصق كلمات المرور أو مفاتيح API أو بيانات الإنتاج السرية في أي أداة عبر الإنترنت."],
    calc: ["استخدم الحاسبات للحصول على نتائج واضحة في النسب المئوية والأسعار والمسائل الرقمية اليومية.", "احسب الخصومات والنسب وقارن الأسعار واستكشف الدفعات والقيم الإحصائية بإدخال مباشر.", "تأكد من الوحدات والمدخلات، وتعامل مع النتائج المالية كتقديرات أولية لا كبديل للتحقق المستقل."],
    conv: ["حوّل القياسات الشائعة للدراسة والعمل والسفر والاستخدام اليومي دون الحاجة إلى حفظ المعادلات.", "انتقل بين وحدات الطول والكتلة والحرارة والبيانات وغيرها من الوحدات التي تدعمها الأدوات.", "تحقق من وحدة المصدر ووحدة الهدف قبل التحويل، خصوصًا عند تشابه الاختصارات."],
    time: ["سهّل حسابات التقويم والتوقيت عند التخطيط للمواعيد والسفر ومتابعة الفترات الزمنية.", "احسب العمر والفواصل بين التواريخ والمناطق الزمنية وأيام العمل والوقت المتبقي للمناسبات.", "راجع المنطقة الزمنية والتاريخ المحدد وأيام العطلات قبل الاعتماد على النتيجة في موعد مهم."],
    design: ["أنشئ قيم ألوان مناسبة وافحصها لمواقع الويب والواجهات والمشروعات البصرية.", "حوّل صيغ الألوان وأنشئ لوحات متناسقة وتدرجات لونية وقيم ظلال CSS.", "اختبر تباين الألوان على الخلفية الفعلية لضمان وضوح النص والعناصر."],
    image: ["جهّز الصور على جهازك لمشاركتها أو رفعها إلى المواقع والنماذج دون الحاجة إلى برنامج تحرير منفصل.", "غيّر الأبعاد واقصص الصور واضغطها وحوّل صور HEIC وHEIF إلى JPG قبل استخدامها في المواقع أو المستندات.", "احتفظ بنسخة أصلية، ثم افحص أبعاد الصورة وجودتها بعد التصدير."],
    pdf: ["أنجز مهام PDF مباشرة من المتصفح لتنظيم المستندات وتوقيعها وتجهيزها للإرسال أو الرفع.", "نظّم الصفحات واحذفها أو دوّرها، وأضف توقيعًا مرسومًا، واستخرج النص من المستندات الممسوحة باستخدام OCR، واضغط الملفات وحوّل الصفحات إلى JPG.", "التوقيع هنا صورة مرسومة وليس توقيعًا رقميًا موثقًا، كما أن OCR قد يخطئ في قراءة المسح الرديء؛ احتفظ بالأصل وراجع النتائج."],
    data: ["تعامل مع البيانات الجدولية والمنظمة بأدوات بسيطة لعرض الصيغ الشائعة وتحويلها.", "استعرض ملفات CSV وحوّل السجلات بين CSV وJSON لاستخدامها في الجداول والبرامج.", "تحقق من الفواصل والعناوين والترميز وأنواع البيانات قبل استيراد الملف في نظام آخر."],
    life: ["أدوات صغيرة لمهام يومية سريعة لا تتطلب تثبيت تطبيق أو إنشاء حساب.", "أنشئ كلمات مرور ورموز QR واختيارات عشوائية واستخدم ميزات النطق التي يدعمها المتصفح.", "احفظ كلمات المرور في مكان آمن، وافحص وجهة رمز QR قبل فتحها، وراجع أذونات المتصفح."],
    productivity: ["أدوات خفيفة تساعدك على تنظيم المهام القصيرة وبناء روتين يومي أكثر وضوحًا.", "استخدم المؤقتات وقوائم المهام لتقسيم العمل ومتابعة الجلسات وتذكّر الخطوات البسيطة.", "اختر فترات واقعية وخذ استراحات مناسبة، واحتفظ بنسخة من تفاصيل المهام المهمة."]
  },
  es: {
    text: ["Trabaja con palabras sin cambiar de aplicación: mide, limpia, transforma y compara textos para escribir y publicar.", "Cuenta palabras y caracteres, cambia mayúsculas, compara borradores y prepara el contenido antes de compartirlo.", "Elige la herramienta según la tarea y revisa el resultado antes de publicar o reutilizar el texto."],
    dev: ["Utilidades prácticas para tareas habituales de desarrollo, desde datos estructurados hasta codificación y análisis de URL.", "Formatea y valida JSON, codifica Base64, calcula hashes, prueba expresiones regulares y examina componentes de URL.", "No introduzcas contraseñas, claves API ni datos privados de producción en herramientas en línea."],
    calc: ["Calculadoras claras para porcentajes, precios y comprobaciones numéricas de uso cotidiano.", "Calcula descuentos y porcentajes, compara precios y consulta estimaciones de pagos o estadísticas.", "Introduce valores y unidades correctos; verifica por separado cualquier decisión financiera importante."],
    conv: ["Convierte medidas habituales con resultados rápidos para estudiar, trabajar, viajar y resolver tareas diarias.", "Cambia entre unidades de longitud, masa, temperatura, datos y otras magnitudes disponibles.", "Comprueba las unidades de origen y destino, especialmente cuando las abreviaturas se parecen."],
    time: ["Simplifica los cálculos de calendario y hora para planificar citas, viajes y diferencias temporales.", "Calcula edades, intervalos entre fechas, zonas horarias, días laborables y cuentas atrás.", "Revisa la zona horaria, la fecha y los días festivos antes de usar el resultado para un plazo."],
    design: ["Crea y comprueba valores de color útiles para sitios web, interfaces y proyectos visuales.", "Convierte formatos de color, crea paletas, previsualiza degradados y genera sombras CSS.", "Comprueba el contraste sobre el fondo real donde aparecerá el diseño."],
    image: ["Prepara imágenes en tu dispositivo para compartirlas o subirlas a sitios y formularios sin instalar otro editor.", "Cambia el tamaño, recorta, comprime y convierte fotos HEIC y HEIF a JPG antes de usarlas en sitios o documentos.", "Conserva una copia original y revisa las dimensiones y la calidad después de exportar."],
    pdf: ["Realiza tareas PDF desde el navegador para organizar, firmar y preparar documentos antes de compartirlos o subirlos.", "Reordena o elimina páginas, añade una firma dibujada, extrae texto con OCR de documentos escaneados, comprime PDF y convierte páginas a JPG.", "La firma es una imagen y no una firma digital certificada; el OCR puede cometer errores en escaneos deficientes. Conserva el original y revisa el resultado."],
    data: ["Trabaja con datos tabulares y estructurados mediante herramientas sencillas para visualizar y convertir formatos.", "Consulta archivos CSV y convierte registros entre CSV y JSON para hojas de cálculo y flujos de datos.", "Comprueba separadores, encabezados, codificación y tipos de datos antes de importar el archivo."],
    life: ["Pequeñas utilidades para tareas cotidianas que no requieren instalar una aplicación ni crear una cuenta.", "Genera contraseñas y códigos QR, realiza elecciones aleatorias y utiliza la voz del navegador.", "Guarda las contraseñas de forma segura, verifica los destinos QR y revisa los permisos del navegador."],
    productivity: ["Herramientas ligeras para organizar tareas breves y estructurar mejor las rutinas diarias.", "Usa temporizadores y listas para dividir el trabajo, seguir sesiones y recordar acciones sencillas.", "Elige bloques de tiempo realistas, haz pausas y conserva aparte los detalles importantes."]
  },
  hi: {
    text: ["इन टूल से शब्द और अक्षर गिनें, टेक्स्ट साफ़ करें, फ़ॉर्मैट बदलें और प्रकाशित करने से पहले ड्राफ़्ट की तुलना करें।", "काम के अनुसार टूल चुनें: टेक्स्ट की लंबाई मापें, अक्षरों का रूप बदलें, दो संस्करणों की तुलना करें या अनचाही फ़ॉर्मैटिंग हटाएँ।", "बदलाव के बाद परिणाम पढ़ें और बड़े संपादन से पहले मूल ड्राफ़्ट की कॉपी सुरक्षित रखें।"],
    dev: ["डेटा फ़ॉर्मैट करने, वैधता जाँचने, Encoding और URL का विश्लेषण करने जैसे डेवलपर कार्य आसानी से करें।", "JSON व्यवस्थित करें और जाँचें, Base64 और Hash का उपयोग करें, Regex टेस्ट करें और URL के हिस्से देखें।", "ऑनलाइन टूल में पासवर्ड, API कुंजी या उत्पादन सिस्टम का गोपनीय डेटा न डालें।"],
    calc: ["प्रतिशत, कीमत और रोज़मर्रा की संख्यात्मक गणनाओं के लिए स्पष्ट कैलकुलेटर इस्तेमाल करें।", "छूट और प्रतिशत निकालें, कीमतों की तुलना करें और किस्तों या आँकड़ों का अनुमान लगाएँ।", "सही इकाइयाँ और मान दर्ज करें; महत्वपूर्ण वित्तीय निर्णयों के लिए परिणाम अलग से सत्यापित करें।"],
    conv: ["पढ़ाई, काम, यात्रा और रोज़मर्रा के उपयोग के लिए सामान्य माप इकाइयों को आसानी से बदलें।", "लंबाई, वजन, तापमान, डेटा और उपलब्ध अन्य माप इकाइयों के बीच रूपांतरण करें।", "रूपांतरण से पहले स्रोत और लक्ष्य इकाई जाँचें, खासकर जब उनके संक्षिप्त नाम मिलते-जुलते हों।"],
    time: ["अपॉइंटमेंट, यात्रा और समय-अंतर की योजना बनाने के लिए कैलेंडर और समय की गणनाएँ आसान करें।", "उम्र, तारीखों के बीच अंतर, टाइम ज़ोन, कार्यदिवस और किसी तारीख तक बचा समय निकालें।", "महत्वपूर्ण समय-सीमा के लिए परिणाम इस्तेमाल करने से पहले टाइम ज़ोन, तारीख और छुट्टियाँ जाँचें।"],
    design: ["वेबसाइट, इंटरफ़ेस और दृश्य प्रोजेक्ट के लिए रंग बनाएँ और उनकी जाँच करें।", "रंग फ़ॉर्मैट बदलें, मेल खाते पैलेट बनाएँ, Gradient का प्रीव्यू देखें और CSS Shadow तैयार करें।", "जिस वास्तविक बैकग्राउंड पर डिज़ाइन दिखेगा, उसी पर रंगों का Contrast जाँचें।"],
    image: ["अलग इमेज एडिटर इंस्टॉल किए बिना अपने डिवाइस पर तस्वीरें साझा करने या वेबसाइट पर अपलोड करने के लिए तैयार करें।", "आयाम बदलें, क्रॉप करें, कंप्रेस करें और वेबसाइट या दस्तावेज़ में इस्तेमाल से पहले HEIC और HEIF को JPG में बदलें।", "मूल कॉपी रखें और Export के बाद इमेज के आयाम तथा गुणवत्ता जाँचें।"],
    pdf: ["दस्तावेज़ व्यवस्थित करने, हस्ताक्षर जोड़ने और भेजने या अपलोड करने से पहले PDF कार्य ब्राउज़र में करें।", "पेज का क्रम बदलें या हटाएँ, हस्ताक्षर की छवि जोड़ें, स्कैन किए दस्तावेज़ से OCR द्वारा टेक्स्ट निकालें, PDF कंप्रेस करें और पेज को JPG में बदलें।", "यहाँ हस्ताक्षर बनाई गई छवि है, प्रमाणित डिजिटल हस्ताक्षर नहीं। खराब स्कैन पर OCR गलती कर सकता है; मूल फ़ाइल रखें और परिणाम जाँचें।"],
    data: ["सामान्य डेटा फ़ॉर्मैट देखने और बदलने के लिए सरल टूल से तालिका और संरचित डेटा संभालें।", "CSV फ़ाइलें देखें और Spreadsheet या डेटा वर्कफ़्लो के लिए CSV तथा JSON के बीच रिकॉर्ड बदलें।", "दूसरे सिस्टम में आयात करने से पहले Separator, Header, Encoding और Data Type जाँचें।"],
    life: ["रोज़मर्रा के छोटे कामों के लिए ऐसे टूल जिनके लिए ऐप इंस्टॉल या अकाउंट बनाने की ज़रूरत नहीं।", "पासवर्ड और QR कोड बनाएँ, यादृच्छिक विकल्प चुनें और ब्राउज़र की आवाज़ सुविधा इस्तेमाल करें।", "पासवर्ड सुरक्षित रखें, QR कोड का लिंक खोलने से पहले जाँचें और ब्राउज़र अनुमतियाँ देखें।"],
    productivity: ["छोटे काम व्यवस्थित करने और रोज़मर्रा की दिनचर्या बेहतर बनाने के लिए हल्के टूल।", "काम को हिस्सों में बाँटने, सत्रों पर नज़र रखने और सरल काम याद रखने के लिए Timer और Checklist इस्तेमाल करें।", "समय के यथार्थवादी हिस्से चुनें, बीच में विराम लें और महत्वपूर्ण कामों का विवरण अलग से सुरक्षित रखें।"]
  }

};

function localize(html, locale, rel) {
  const l = QT_LOCALES[locale];
  const depthRoot = relativeHome(rel);
  const canonical = urlFor(locale, rel);
  const hindiToolRoute = /^tools\/([^/]+)\/index\.html$/.exec(rel);
  const indexable = isIndexableRoute(locale, rel);
  const indexableLocales = QT_LOCALE_ORDER.filter(code => isIndexableRoute(code, rel));
  const alternates = base && indexable ?
    indexableLocales.map(code =>
      '<link rel="alternate" hreflang="' + (HREFLANG[code] || code) + '" href="' +
      esc(urlFor(code, rel)) + '">'
    ).join("\n") +
    (indexableLocales.includes("en") ? '<link rel="alternate" hreflang="x-default" href="' +
    esc(urlFor("en", rel)) + '">' : '') : '';

  let out = html
    .replace(/<link rel="alternate" hreflang="[^"]+" href="[^"]*">\n?/g, "")
    .replace(
      /<html lang="en" dir="ltr" class="no-js" data-locale="en" data-root="[^"]*">/,
      '<html lang="' + esc(locale) + '" dir="' + esc(l.dir) +
      '" class="no-js" data-locale="' + esc(locale) +
      '" data-root="' + esc(depthRoot) + '">'
    )
    .replace(
      /<meta name="robots" content="[^"]*">/,
      '<meta name="robots" content="' + (indexable ? "index,follow,max-image-preview:large,max-snippet:-1" : "noindex,follow") + '">'
    )
    .replace(
      /<link rel="canonical" href="[^"]*">/,
      base && rel !== "404.html" ? '<link rel="canonical" href="' + esc(canonical) + '">' : ''
    )
    .replace(
      /<meta property="og:url" content="[^"]*">/,
      '<meta property="og:url" content="' + esc(canonical) + '">'
    );
  if (alternates) out = out.replace("</head>", alternates + "\n</head>");

  /* Never translate JSON strings with raw HTML replacements. */
  const ldBlocks = [];
  out = out.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, block => {
    const token = "__QT_LD_BLOCK_" + ldBlocks.length + "__";
    ldBlocks.push(block);
    return token;
  });

  /* Translate the all-categories directory introduction. */
  if (rel === "categories/index.html" && locale === "ar") {
    out = out.replace(
      /<header class="page-head"><h1>(?:All categories|Free online tools by category)<\/h1><p class="lede">[\s\S]*?<\/p><\/header>/,
      '<header class="page-head"><h1>أدوات مجانية عبر الإنترنت حسب التصنيف</h1><p class="lede">' +
        esc(new Intl.NumberFormat("ar").format(sourceTools.length)) +
        ' أداة، منظّمة حسب المهمة التي تؤديها. جميع الأدوات مجانية وتعمل مباشرة في متصفحك.</p></header>'
    );
  } else if (rel === "categories/index.html" && locale === "hi") {
    out = out.replace(
      /<header class="page-head"><h1>(?:All categories|Free online tools by category)<\/h1><p class="lede">[\s\S]*?<\/p><\/header>/,
      '<header class="page-head"><h1>श्रेणी के अनुसार मुफ़्त ऑनलाइन टूल</h1><p class="lede">' +
        esc(new Intl.NumberFormat("hi-IN").format(sourceTools.length)) +
        ' टूल, उनके काम के अनुसार व्यवस्थित। सभी टूल मुफ़्त हैं और सीधे आपके ब्राउज़र में काम करते हैं।</p></header>'
    );
  } else if (rel === "categories/index.html" && locale === "es") {
    out = out.replace(
      /<header class="page-head"><h1>(?:All categories|Free online tools by category)<\/h1><p class="lede">[\s\S]*?<\/p><\/header>/,
      '<header class="page-head"><h1>Herramientas online gratis por categoría</h1><p class="lede">' +
        esc(new Intl.NumberFormat("es").format(sourceTools.length)) +
        ' herramientas agrupadas por el trabajo que realizan. Todas son gratuitas y funcionan en tu navegador.</p></header>'
    );
  }

  /* Apply page-specific editorial text before shared phrase replacements. */
  const editorialRoute = /^tools\/([^/]+)\/index\.html$/.exec(rel);
  const toolRoute = editorialRoute;
  let visibleEditorial = null;
  if (editorialRoute && locale !== "en") {
    const id = editorialRoute[1];
    const source = (sourceRegistry.content || {})[id];
    const hindiTool = ((TOOL_TRANSLATIONS.hi || {}).tools || {})[id] || [];
    const hindiName = hindiTool[0] || "यह टूल";
    const hindiDesc = hindiTool[1] || "यह टूल ब्राउज़र में एक सामान्य कार्य पूरा करने में मदद करता है।";
    const hindiFallback = locale === "hi" && source ? {
      how: String(source.how || "").split("|").filter(Boolean).map((step, index) =>
        index === 0 ? hindiName + " खोलें और आवश्यक टेक्स्ट, मान या फ़ाइल जोड़ें।" :
        index === 1 ? "उपलब्ध विकल्प चुनें और " + hindiName + " में दिखाए गए निर्देशों का पालन करें।" :
        "प्रोसेस पूरा होने पर परिणाम जाँचें और उसे डाउनलोड या कॉपी करें।"
      ),
      who: "यह टूल उन लोगों के लिए उपयोगी है जिन्हें " + hindiDesc,
      ex: "उदाहरण के लिए, " + hindiName + " में आवश्यक इनपुट दें, प्रक्रिया पूरी करें और उपयोग से पहले तैयार परिणाम की जाँच करें।",
      lim: "परिणाम इनपुट की गुणवत्ता, चुनी गई सेटिंग और ब्राउज़र की क्षमता पर निर्भर कर सकता है। महत्वपूर्ण फ़ाइल या डेटा पर भरोसा करने से पहले परिणाम की पुष्टि करें और मूल कॉपी सुरक्षित रखें।",
      faq: source.faq
    } : null;
    const target = ((CONTENT_TRANSLATIONS[locale] || {})[id]) || hindiFallback;
    visibleEditorial = target;
    if (source && target) {
      const exactPairs = [];
      const sourceSteps = String(source.how || "").split("|");
      const targetSteps = Array.isArray(target.how)
        ? target.how
        : (typeof target.how === "string" ? target.how.split("|") : []);
      if (sourceSteps.length === targetSteps.length) {
        sourceSteps.forEach((from, index) => exactPairs.push([from, targetSteps[index]]));
      }
      ["who", "ex", "lim"].forEach(key => {
        if (source[key] && target[key]) exactPairs.push([source[key], target[key]]);
      });
      retainedFaqPairs(source, target).forEach(entry => {
        if (!Array.isArray(entry.target)) return;
        exactPairs.push([entry.source[0], entry.target[0]]);
        exactPairs.push([entry.source[1], entry.target[1]]);
      });
      exactPairs.sort((a, b) => String(b[0]).length - String(a[0]).length);
      for (const [from, to] of exactPairs) {
        if (!from || to == null) continue;
        out = replaceCopy(out, [[esc(String(from)), esc(String(to))], [String(from), String(to)]]);
      }
    }
  }

  const replacements = phraseMap(locale);
  const sortedEntries = Object.entries(replacements).sort((a, b) => b[0].length - a[0].length);

  out = replaceCopy(out, sortedEntries);

  /* Never expose the English SEO tips as a fallback in a translated page.
   * Arabic and Spanish have reviewed localized tips; other locales omit the
   * optional block until a reviewed translation exists. */
  if (locale !== "en" && locale !== "ar" && locale !== "es") {
    out = out.replace(/<h2>[^<]*<\/h2><ul class="tips">[\s\S]*?<\/ul>/g, "");
  }

  /* Categories index metadata must be authored, not phrase-replaced. */
  if (rel === "categories/index.html" && (locale === "ar" || locale === "es" || locale === "hi")) {
    const indexMeta = {
      ar: {
        title: "أدوات مجانية عبر الإنترنت حسب التصنيف | Quicktoolls",
        description: "تصفّح 82 أداة مجانية عبر الإنترنت مصنّفة حسب المهمة: النصوص والتطوير والحاسبات وتحويل الوحدات وPDF والصور والبيانات. تعمل في متصفحك دون رفع ملفات."
      },
      es: {
        title: "Herramientas online gratis por categoría | Quicktoolls",
        description: "Explora 82 herramientas online gratis por tarea: texto, desarrollo, calculadoras, conversores, PDF, imágenes y datos. Funcionan en tu navegador."
      },
      hi: {
        title: "श्रेणी के अनुसार मुफ़्त ऑनलाइन टूल | Quicktoolls",
        description: "टेक्स्ट, डेवलपर, कैलकुलेटर, यूनिट कन्वर्टर, PDF, इमेज और डेटा के लिए 82 मुफ़्त ऑनलाइन टूल, काम के अनुसार श्रेणियों में। सब ब्राउज़र में चलते हैं।"
      }
    }[locale];
    const description = clampText(indexMeta.description.replace("82", String(sourceTools.length)), 158);
    out = out
      .replace(/<title>[\s\S]*?<\/title>/, "<title>" + esc(indexMeta.title) + "</title>")
      .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(description) + '">')
      .replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(indexMeta.title) + '">')
      .replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(description) + '">')
      .replace(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="' + esc(indexMeta.title) + '">')
      .replace(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="' + esc(description) + '">');
  }

  /* Keep the Hindi homepage copy in sync with the live tool count. */
  if (locale === "hi" && rel === "index.html") {
    const hindiCount = raw => new Intl.NumberFormat("hi-IN").format(Number(raw));
    out = out.replace(
      /(<p class="lede">)(\d+)( free tools for text, images, PDFs, data and calculations\. Everything runs on your device, so nothing you paste or open is sent to a server\.<\/p>)/,
      (_match, prefix, rawCount) => prefix + "टेक्स्ट, इमेज, PDF, डेटा और गणना के लिए " + hindiCount(rawCount) + " मुफ़्त टूल। सब कुछ आपके डिवाइस पर चलता है; आप जो लिखते या खोलते हैं, वह किसी सर्वर पर नहीं भेजा जाता।</p>"
    );
    out = out.replace(
      /placeholder="Search (\d+) tools — try “PDF”, “JSON” or “BMI”"/,
      (_match, rawCount) => 'placeholder="' + hindiCount(rawCount) + ' टूल खोजें — “PDF”, “JSON” या “BMI” आज़माएँ"'
    );
    out = out.replace(
      /JavaScript is off, so search and sorting are hidden\. All (\d+) tools are listed below\./,
      (_match, rawCount) => "JavaScript बंद है, इसलिए खोज और क्रमबद्ध करने की सुविधा उपलब्ध नहीं है। नीचे सभी " + hindiCount(rawCount) + " टूल दिए गए हैं।"
    );
    out = out.replace(
      /(<div class="hero-stats">[\s\S]*?<b>)(\d+)(<\/b>) tools<\/span>/,
      (_match, before, rawCount, after) => before + hindiCount(rawCount) + after + " टूल</span>"
    );
    out = out.replace(
      /(<span class="result-count" id="result-count">)(\d+) tools(<\/span>)/,
      (_match, before, rawCount, after) => before + hindiCount(rawCount) + " टूल" + after
    );
  }
  if (rel === "articles/compress-pdf-to-100kb/index.html" && ["ar", "es", "hi"].includes(locale)) {
    for (let index = 0; index < ldBlocks.length; index += 1) {
      for (const [from, to] of sortedEntries) {
        ldBlocks[index] = ldBlocks[index].split(from).join(to);
      }
    }
  }
  out = out.replace(/__QT_LD_BLOCK_(\d+)__/g, (_, index) => ldBlocks[Number(index)] || "");
  if (rel === "categories/index.html" && locale !== "en") {
    const indexSchemaName = locale === "ar" ? "أدوات مجانية عبر الإنترنت حسب التصنيف" : locale === "es" ? "Herramientas online gratis por categoría" : "श्रेणी के अनुसार मुफ़्त ऑनलाइन टूल";
    out = out.replace(/"name":"Free online tools by category"/g, '"name":' + JSON.stringify(indexSchemaName));
  }

  /* Localize human-readable dates for every published locale. */
  const monthNames = "January|February|March|April|May|June|July|August|September|October|November|December";
  const monthIndex = Object.fromEntries(monthNames.split("|").map((name, index) => [name, index]));
  out = out.replace(/\b(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})\b/g,
    function (_match, day, month, year) {
      const iso = year + "-" + String(monthIndex[month] + 1).padStart(2, "0") + "-" + String(day).padStart(2, "0");
      return localizedDate(iso, locale) || _match;
    });

  /* Localize category guide copy and keep metadata concise after translation. */
  const categoryRoute = /^categories\/([^/]+)\/index\.html$/.exec(rel);
  if (categoryRoute) {
    const key = categoryRoute[1];
    const category = (l.categories || {})[key];
    const guide = (categoryGuideTranslations[locale] || {})[key];
    if (category) {
      if (locale === "ar") {
        const countMatch = /<span class="badge">([0-9]+)(?: tools?| أداة| أدوات)<\/span>/.exec(out);
        const count = countMatch ? Number(countMatch[1]) : 0;
        const countText = new Intl.NumberFormat("ar").format(count) + (count === 1 ? " أداة" : " أدوات");
        const header = '<header class="page-head"><span class="badge">' + countText + '</span><h1>' + esc(category.name) + '</h1><p class="lede">' + esc(category.blurb || "") + '</p></header>';
        out = out.replace(/<header class="page-head">[\s\S]*?<\/header>/, header);
        out = out.replace(/<h2>Other categories<\/h2>/, "<h2>تصنيفات أخرى</h2>")
          .replace(/<p>Jump to another group of tools\.<\/p>/, "<p>انتقل إلى مجموعة أخرى من الأدوات.</p>");
      } else if (locale === "hi") {
        const countMatch = /<span class="badge">([0-9]+)(?: tools?| टूल)<\/span>/.exec(out);
        const count = countMatch ? Number(countMatch[1]) : 0;
        const countText = new Intl.NumberFormat("hi-IN").format(count) + " टूल";
        const header = '<header class="page-head"><span class="badge">' + countText + '</span><h1>' + esc(category.name) + '</h1><p class="lede">' + esc(category.blurb || "") + '</p></header>';
        out = out.replace(/<header class="page-head">[\s\S]*?<\/header>/, header);
        out = out.replace(/<h2>Other categories<\/h2>/, "<h2>अन्य श्रेणियाँ</h2>")
          .replace(/<p>Jump to another group of tools\.<\/p>/, "<p>टूल के दूसरे समूह पर जाएँ।</p>");
      }
      if (guide) {
        const guideHtml = '<section class="category-guide" data-category-guide="' + key + '"><p class="guide-intro">' + esc(category.blurb || "") + '</p><h2>' +
          (locale === "ar" ? "مهام شائعة" : locale === "hi" ? "लोकप्रिय काम" : "Tareas habituales") + '</h2><p class="guide-use">' + esc(guide[0]) + '</p><h2>' +
          (locale === "ar" ? "كيف تختار الأداة المناسبة؟" : locale === "hi" ? "सही टूल कैसे चुनें" : "Cómo elegir la herramienta adecuada") + '</h2><p class="guide-tip">' + esc(guide[1]) + '</p><p class="guide-note">' + esc(guide[2]) + '</p></section>';
        out = out.replace(/<section class="category-guide" data-category-guide="[^"]+">[\s\S]*?<\/section>/, guideHtml);
      }
      const categoryCount = sourceTools.filter(tool => tool.cat === key && tool.status !== "draft" && tool.status !== "hidden").length;
      const countLabel = categoryCount === 1 ? "Tool" : "Tools";
      const englishCategoryTitles = {
        text: "Free Online Text Tools — " + categoryCount + " " + countLabel + " | Quicktoolls",
        dev: "Free Online Developer Tools — " + categoryCount + " " + countLabel + " | Quicktoolls",
        calc: "Free Online Calculators — " + categoryCount + " " + countLabel + " | Quicktoolls",
        conv: "Free Unit Converter — " + categoryCount + " " + countLabel + " | Quicktoolls",
        time: "Date and Time Tools — " + categoryCount + " Free " + countLabel + " | Quicktoolls",
        design: "Color and Design Tools — " + categoryCount + " Free " + countLabel + " | Quicktoolls",
        image: "Free Image Tools Online — " + categoryCount + " " + countLabel + " | Quicktoolls",
        pdf: "PDF Tools Online — " + categoryCount + " Free " + countLabel + " | Quicktoolls",
        data: "CSV and JSON Tools — " + categoryCount + " Free " + countLabel + " | Quicktoolls",
        life: "Everyday Online Tools — " + categoryCount + " Free " + countLabel + " | Quicktoolls",
        productivity: "Free Productivity Tools — " + categoryCount + " " + countLabel + " | Quicktoolls"
      };
      const title = locale === "en"
        ? (englishCategoryTitles[key] || category.name + " — Free Online Tools | Quicktoolls")
        : category.name + (locale === "ar" ? " — مجانية عبر الإنترنت | Quicktoolls" : locale === "hi" ? " — मुफ़्त टूल | Quicktoolls" : " — Gratis | Quicktoolls");
      const description = clampText((category.blurb || "") + " " + (guide ? guide[0] : ""), 158);
      out = out
        .replace(/<title>[\s\S]*?<\/title>/, "<title>" + esc(title) + "</title>")
        .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(description) + '">')
        .replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(title) + '">')
        .replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(description) + '">')
        .replace(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="' + esc(title) + '">')
        .replace(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="' + esc(description) + '">');
    }
  }

  /* Set localized, length-checked SEO metadata and long-form page copy. */
  let localizedTool = null;
  if (toolRoute) {
    const sourceTool = sourceTools.find(item => item.id === toolRoute[1]);
    const catalog = (TOOL_TRANSLATIONS[locale] || {}).tools || {};
    localizedTool = sourceTool && (catalog[sourceTool.id] || [sourceTool.name, sourceTool.desc]);
    const sourceEditorial = (sourceRegistry.content || {})[toolRoute[1]];
    if (sourceEditorial) {
      const seoAdd = ((sourceRegistry.contentSeo || {})[locale] || {})[toolRoute[1]] || {};
      const addedFaq = Array.isArray(seoAdd.faqAdd) ? seoAdd.faqAdd : [];
      const faq = retainedFaqPairs(sourceEditorial, locale === "en" ? sourceEditorial : visibleEditorial)
        .map(entry => Array.isArray(entry.target) ? entry.target : entry.source)
        .concat(addedFaq);
      out = out.replace(/<div class="faq">[\s\S]*?<\/div>/, '<div class="faq">' + faq.map(pair => '<details><summary>' + esc(pair[0]) + '</summary><p>' + esc(pair[1]) + '</p></details>').join('') + '</div>');
    }
    if (localizedTool) {
      const aboutTitle = (ABOUT_TITLE[locale] || ABOUT_TITLE.en).replace("{name}", localizedTool[0]);
      const howTitle = (HOW_TITLE[locale] || HOW_TITLE.en).replace("{name}", localizedTool[0]);
      out = out.replace('<h2>' + esc(replacements["About this tool"] || "About this tool") + '</h2>', '<h2>' + esc(aboutTitle) + '</h2>')
        .replace('<h2>' + esc(replacements["How to use it"] || "How to use it") + '</h2>', '<h2>' + esc(howTitle) + '</h2>');
    }
    if (localizedTool && locale !== "en") {
      const title = fitMetaTitle(seoMetaTitle(localizedTool[0], locale, toolRoute[1]), locale);
      const description = fitMetaDescription(seoMetaDescription(localizedTool[1], locale, toolRoute[1]), locale);
      const editorial = ((CONTENT_TRANSLATIONS[locale] || {})[toolRoute[1]]) || {};
      const seoIntro = localizedSeoParagraph(locale, localizedTool[0], localizedTool[1], editorial);
      out = out
        .replace(/<title>[\s\S]*?<\/title>/, "<title>" + esc(title) + "</title>")
        .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(description) + '">')
        .replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(title) + '">')
        .replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(description) + '">')
        .replace(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="' + esc(title) + '">')
        .replace(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="' + esc(description) + '">')
        .replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/, '<h1>' + esc(seoMetaH1(localizedTool[0], locale, toolRoute[1])) + '</h1>')
        .replace(/(<p class="lede">)[\s\S]*?(<\/p>)/, "$1" + esc(localizedTool[1]) + "$2")
        .replace(/<p data-seo-intro>[\s\S]*?<\/p>/, '<p data-seo-intro>' + esc(seoIntro) + '</p>');
      if (toolRoute[1] === "date-calculator" && (locale === "es" || locale === "ar")) {
        const businessDaysHref = urlFor(locale, "tools/business-days/index.html");
        const businessDaysLink = locale === "es"
          ? '<p class="related-calculator-link">¿Necesitas contar solo los días laborables? Consulta la <a href="' + esc(businessDaysHref) + '">Calculadora de días laborables</a>.</p>'
          : '<p class="related-calculator-link">لحساب أيام العمل فقط، استخدم <a href="' + esc(businessDaysHref) + '">حاسبة أيام العمل</a>.</p>';
        const introEnd = out.indexOf('</p>', out.indexOf('<p data-seo-intro>'));
        if (introEnd >= 0) out = out.slice(0, introEnd + 4) + businessDaysLink + out.slice(introEnd + 4);
      }
      if (toolRoute[1] === "base64" && (locale === "es" || locale === "ar")) {
        const imageToolHref = urlFor(locale, "tools/image-to-base64/index.html");
        const imageToolLabel = locale === "es" ? "conversor de imágenes a Base64" : "أداة تحويل الصور إلى Base64";
        const limitationHeading = '<h2>' + esc(replacements["Limitations"] || "Limitations") + '</h2>';
        const limitationStart = out.indexOf(limitationHeading);
        const paragraphStart = out.indexOf("<p>", limitationStart);
        const paragraphEnd = out.indexOf("</p>", paragraphStart);
        if (limitationStart >= 0 && paragraphStart >= 0 && paragraphEnd >= 0) {
          const paragraph = out.slice(paragraphStart, paragraphEnd);
          const linkedLabel = '<a href="' + esc(imageToolHref) + '">' + imageToolLabel + '</a>';
          if (!paragraph.includes('href="' + esc(imageToolHref) + '"')) {
            out = out.slice(0, paragraphStart) + paragraph.replace(imageToolLabel, linkedLabel) + out.slice(paragraphEnd);
          }
        }
      }
      if (locale === "hi" && isHindiEditorialReady(toolRoute[1])) {
        const guideRoute = "articles/" + hindiArticleSlug(toolRoute[1]) + "/index.html";
        const publishedRoute = "/hi/articles/" + hindiArticleSlug(toolRoute[1]) + "/";
        const guideHref = sourceHtml.has(guideRoute) || publishedArticleRoutes.has(publishedRoute)
          ? urlFor("hi", guideRoute) : null;
        const guideLink = '<p class="hindi-guide-link"><a href="' + esc(guideHref) + '">इस टूल की चरण-दर-चरण हिंदी गाइड पढ़ें</a></p>';
        if (guideHref) out = out.replace(/(<p data-seo-intro>[\s\S]*?<\/p>)/, "$1" + guideLink);
      }
      out = out.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (whole, raw) => {
        try {
          const data = JSON.parse(raw);
          const visit = node => {
            if (!node || typeof node !== "object") return;
            if (node["@type"] === "WebApplication") {
              node.name = localizedTool[0];
              node.description = description;
              node.inLanguage = locale;
            }
            Object.keys(node).forEach(key => {
              if (Array.isArray(node[key])) node[key].forEach(visit);
              else if (node[key] && typeof node[key] === "object") visit(node[key]);
            });
          };
          visit(data);
          return '<script type="application/ld+json">' + JSON.stringify(data) + '</script>';
        } catch (_) { return whole; }
      });

      /* Reciprocal link from each tool page to its practical guide. */
      const guideSlugForTool = locale === "hi" ? hindiArticleSlug(toolRoute[1]) : toolRoute[1];
      const guideRoutePath = "articles/" + guideSlugForTool + "/index.html";
      const guidePublished = "/" + (locale === "en" ? "" : locale + "/") + "articles/" + guideSlugForTool + "/";
      if (publishedArticleRoutes.has(guidePublished)) {
        const guideHref = urlFor(locale, guideRoutePath);
        const guideLabel = locale === "ar" ? "اقرأ الدليل العملي خطوة بخطوة" : locale === "es" ? "Lee la guía práctica paso a paso" : locale === "hi" ? "व्यावहारिक गाइड पढ़ें" : "Read the step-by-step guide";
        const localizedGuideLink = '<p class="tool-guide-link"><a href="' + esc(guideHref) + '">' + guideLabel + '</a></p>';
        if (/<p class="tool-guide-link">[\s\S]*?<\/p>/.test(out)) {
          out = out.replace(/<p class="tool-guide-link">[\s\S]*?<\/p>/, localizedGuideLink);
        } else {
          out = out.replace(/(<section class="related">)/, localizedGuideLink + "$1");
        }
      } else {
        out = out.replace(/<p class="tool-guide-link">[\s\S]*?<\/p>/, "");
      }
    }
  }
  /* English is served from the root URL, not from a duplicate /en/ tree. */
  if (rel === "index.html") {
    const title = l.homeTitle + " | Quicktoolls";
    const homeDesc = localizedHomeDesc(locale);
    out = out
      .replace(/<title>[\s\S]*?<\/title>/, "<title>" + esc(title) + "</title>")
      .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(homeDesc) + '">')
      .replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(title) + '">')
      .replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(homeDesc) + '">')
      .replace(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="' + esc(title) + '">')
      .replace(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="' + esc(homeDesc) + '">');
  }

  /* Use authored static-page copy on every localized route. */
  const staticRoute = /^pages\/([^/]+)\/index\.html$/.exec(rel);
  if (staticRoute) {
    const entry = localizedStaticPage(locale, staticRoute[1]);
    if (Array.isArray(entry) && entry.length >= 2) {
      const staticSeoTitles = {
        about: { ar: "حول Quicktoolls — أدوات مجانية عبر الإنترنت", es: "Acerca de Quicktoolls — Herramientas online gratis" },
        contact: { ar: "اتصل بـ Quicktoolls — أبلغ عن مشكلة أو اقترح أداة", es: "Contacto Quicktoolls — Informar de un error" },
        privacy: { ar: "سياسة الخصوصية — كيف يتعامل Quicktoolls مع بياناتك", es: "Política de privacidad — Datos en Quicktoolls" },
        terms: { ar: "شروط الاستخدام — أدوات Quicktoolls المجانية", es: "Términos de uso — Herramientas de Quicktoolls" },
        accessibility: { ar: "إمكانية الوصول — استخدام Quicktoolls", es: "Accesibilidad — Herramientas Quicktoolls" },
        cookies: { ar: "سياسة ملفات تعريف الارتباط | Quicktoolls", es: "Política de cookies — Quicktoolls" },
        disclaimer: { ar: "إخلاء المسؤولية — استخدام الأدوات | Quicktoolls", es: "Aviso legal — Herramientas Quicktoolls" }
      };
      const title = (staticSeoTitles[staticRoute[1]] || {})[locale] || String(entry[0]) + " | Quicktoolls";
      const body = renderLocalizedPage(locale, entry[1]);
      const description = clampText(body, 158);
      out = out
        .replace(/<title>[\s\S]*?<\/title>/, "<title>" + esc(title) + "</title>")
        .replace(/<h1>[\s\S]*?<\/h1>/, "<h1>" + esc(entry[0]) + "</h1>")
        .replace(/<nav class="crumbs"[^>]*>[\s\S]*?<\/nav>/, '<nav class="crumbs" aria-label="Breadcrumb"><a href="../../">' + esc((QT_LOCALES[locale] && QT_LOCALES[locale].nav && QT_LOCALES[locale].nav.home) || (locale === "ar" ? "الرئيسية" : locale === "es" ? "Inicio" : locale === "hi" ? "होम" : "Home")) + '</a><span class="sep" aria-hidden="true">/</span><span aria-current="page">' + esc(entry[0]) + '</span></nav>')
        .replace(/<article class="prose">[\s\S]*?<\/article>/, '<article class="prose">' + body + "</article>")
        .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(description) + '">')
        .replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(title) + '">')
        .replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(description) + '">')
        .replace(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="' + esc(title) + '">')
        .replace(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="' + esc(description) + '">');
    }
  }

  /* Studio page metadata needs authored translations instead of mixed-language phrases. */
  if (rel === "pages/studio/index.html" && (locale === "ar" || locale === "es" || locale === "hi")) {
    const studioMeta = {
      ar: {
        title: "استوديو Quicktoolls — مساحة عمل خاصة للأدوات",
        description: "حوّل الصور دفعة واحدة، وحلّل النصوص، ونسّق JSON، ونظّم مهام PDF داخل مساحة عمل تعمل في متصفحك دون رفع ملفاتك."
      },
      es: {
        title: "Estudio Quicktoolls — Espacio de trabajo privado",
        description: "Convierte imágenes por lotes, analiza textos, formatea JSON y organiza tareas PDF en un espacio de trabajo que funciona en tu navegador."
      },
      hi: {
        title: "Quicktoolls वर्कस्पेस — निजी कार्यक्षेत्र",
        description: "इमेज को बैच में बदलें, टेक्स्ट का विश्लेषण करें, JSON फ़ॉर्मैट करें और PDF काम संभालें — सब आपके ब्राउज़र में, बिना फ़ाइल अपलोड किए।"
      }
    }[locale];
    out = out
      .replace(/<title>[\s\S]*?<\/title>/, "<title>" + esc(studioMeta.title) + "</title>")
      .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(studioMeta.description) + '">')
      .replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(studioMeta.title) + '">')
      .replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(studioMeta.description) + '">')
      .replace(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="' + esc(studioMeta.title) + '">')
      .replace(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="' + esc(studioMeta.description) + '">');
  }

  /* Match structured-data language, URL and localized tool content to the HTML. */
  const editorialForSchema = visibleEditorial;
  out = out.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, function (whole, raw) {
    try {
      const data = JSON.parse(raw);
      const nodes = Array.isArray(data) ? data : [data];
      nodes.forEach(function (node) {
        if (!node || typeof node !== "object") return;
        if (node.inLanguage || (toolRoute && node["@type"] === "WebApplication")) node.inLanguage = locale;
        if (categoryRoute && node["@type"] === "CollectionPage") {
          const key = categoryRoute[1];
          const category = (QT_LOCALES[locale].categories || {})[key];
          const guide = (categoryGuideTranslations[locale] || {})[key];
          if (category && guide) {
            node.name = category.name;
            node.description = category.blurb || guide[0];
            node.url = urlFor(locale, rel);
            if (node.mainEntity && Array.isArray(node.mainEntity.itemListElement)) {
              node.mainEntity.itemListElement.forEach(function (item) {
                if (!item || !item.identifier) return;
                item.url = urlFor(locale, "tools/" + item.identifier + "/index.html");
              });
            }
          }
        }
        if (node["@type"] === "WebSite" && rel === "index.html") {
          node.description = localizedHomeDesc(locale);
          node.url = urlFor(locale, rel);
        }
        if (toolRoute && node["@type"] === "WebApplication" && localizedTool) {
          node.name = localizedTool[0];
          node.description = visibleText((out.match(/<meta name="description" content="([^"]*)">/) || [, ""])[1]);
          node.url = urlFor(locale, rel);
        }
        if (toolRoute && node["@type"] === "HowTo" && editorialForSchema) {
          node.name = (locale === "ar" ? "طريقة استخدام " : locale === "es" ? "Cómo utilizar " : locale === "pt" ? "Como utilizar " : "How to use ") + (localizedTool ? localizedTool[0] : toolRoute[1]);
          if (Array.isArray(editorialForSchema.how)) {
            node.step = editorialForSchema.how.map(function (step, index) {
              return { "@type": "HowToStep", position: index + 1, text: step };
            });
          }
        }
        if (toolRoute && node["@type"] === "FAQPage" && editorialForSchema) {
          node.mainEntity = retainedFaqPairs((sourceRegistry.content || {})[toolRoute[1]], editorialForSchema).map(function (entry) {
            const pair = Array.isArray(entry.target) ? entry.target : entry.source;
            return { "@type": "Question", name: pair[0], acceptedAnswer: { "@type": "Answer", text: pair[1] } };
          });
        }
        if (staticRoute && ["WebPage", "AboutPage", "ContactPage"].includes(node["@type"])) {
          const pageEntry = localizedStaticPage(locale, staticRoute[1]);
          if (pageEntry) {
            node.name = pageEntry[0];
            node.description = clampText(renderLocalizedPage(locale, pageEntry[1]), 158);
            node.url = urlFor(locale, rel);
          }
        }
        if (node["@type"] === "BreadcrumbList" && base && locale !== "en" && Array.isArray(node.itemListElement)) {
          const pageEntry = staticRoute ? localizedStaticPage(locale, staticRoute[1]) : null;
          if (pageEntry && node.itemListElement.length >= 2) {
            node.itemListElement[0].name = (QT_LOCALES[locale] && QT_LOCALES[locale].nav && QT_LOCALES[locale].nav.home) || (locale === "ar" ? "الرئيسية" : locale === "es" ? "Inicio" : locale === "hi" ? "होम" : "Home");
            node.itemListElement[1].name = pageEntry[0];
          }
          node.itemListElement.forEach(function (crumb) {
            if (crumb && typeof crumb.item === "string" && crumb.item.indexOf(base + "/") === 0) {
              let route = crumb.item.slice(base.length + 1);
              const firstPart = route.split("/")[0];
              if (Object.prototype.hasOwnProperty.call(QT_LOCALES, firstPart)) route = route.slice(firstPart.length + 1);
              crumb.item = urlFor(locale, route);
            }
          });
        }
      });
      return '<script type="application/ld+json">' + JSON.stringify(data) + "</script>";
    } catch (error) {
      return whole;
    }
  });


  /* Article language routes and a compact launch card for the related tool. */
  const articleRoute = /^articles\/([^/]+)\/index\.html$/.exec(rel);
  const articleHub = rel === "articles/index.html";
  if (articleRoute || articleHub) {
    const homeHref = urlFor(locale, "index.html");
    const hubHref = urlFor(locale, "articles/index.html");
    const allTools = locale === "ar" ? "جميع الأدوات" : locale === "es" ? "Todas las herramientas" : "All tools";
    const articles = locale === "ar" ? "المقالات" : locale === "es" ? "Artículos" : "Articles";
    const brandHeader = '<header class="site"><div class="w nav"><a class="logo" href="' + esc(homeHref) + '" aria-label="QuickTools home"><span class="logo-mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#fff" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.1-3.1a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/></svg></span><span>Quick<b>Tools</b></span></a><nav class="nav-links"><a href="' + esc(homeHref) + '#directory">' + allTools + '</a><a href="' + esc(hubHref) + '">' + articles + '</a></nav></div></header>';
    out = out.replace(/<header class="site">[\s\S]*?<\/header>/, brandHeader);
    out = out.replace(/<html lang="[^"]+" dir="[^"]+" class="no-js"[^>]*>/,
      '<html lang="' + esc(locale) + '" dir="' + (locale === "ar" ? "rtl" : "ltr") + '" class="no-js">');
    const articleCss = '<style>.article-detail,.article-hub{max-width:980px;margin:0 auto;padding:36px 20px 70px}.article-detail h1,.article-hub h1{line-height:1.2;letter-spacing:-.025em}.article-detail p,.article-detail li{line-height:1.85}.article-detail p{color:var(--muted)}.article-detail h2{margin-top:28px}.article-support-ad{margin:28px 0 16px;padding:17px 20px;border:1px dashed var(--border);border-radius:16px;background:var(--surface);text-align:center;color:var(--muted);font-size:.92rem}.article-support-ad strong{display:block;color:var(--text);margin-bottom:5px}.article-tool-card{display:flex;align-items:center;justify-content:space-between;gap:18px;margin:20px 0 34px;padding:18px;border:1px solid var(--border);border-radius:20px;background:var(--surface);box-shadow:var(--shadow-sm)}.article-detail-art{display:grid;place-items:center;min-height:150px;margin:18px 0 26px;border:1px solid var(--border);border-radius:20px;background:radial-gradient(circle at 20% 15%,color-mix(in srgb,var(--accent) 20%,transparent),transparent 35%),linear-gradient(135deg,color-mix(in srgb,var(--primary) 12%,var(--surface)),var(--surface-2))}.article-detail-art span{display:grid;place-items:center;width:82px;height:82px;border:1px solid var(--border);border-radius:22px;background:var(--surface);font-size:3rem;box-shadow:var(--shadow-md)}.article-tool-art{display:grid;place-items:center;flex:0 0 112px;width:112px;height:88px;border-radius:15px;background:linear-gradient(135deg,color-mix(in srgb,var(--primary) 17%,var(--surface-2)),color-mix(in srgb,var(--accent) 12%,var(--surface)));border:1px solid var(--border)}.article-tool-art span{display:grid;place-items:center;width:56px;height:56px;border-radius:16px;background:var(--surface);font-size:2rem;box-shadow:var(--shadow-sm)}.article-tool-copy{flex:1;min-width:0}.article-tool-card h2{margin:4px 0 8px;font-size:1.2rem}.article-tool-card p{margin:0}.article-tool-card .tool-kicker{font-size:.78rem;font-weight:750;color:var(--primary)}.article-tool-open{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;padding:12px 18px;border-radius:12px;background:var(--primary);color:#fff;text-decoration:none;font-weight:750}.article-tool-open:hover{filter:brightness(.95)}.article-steps-visual{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:18px 0 26px}.article-steps-visual div{padding:14px;border:1px solid var(--border);border-radius:13px;background:var(--surface);font-weight:650}.article-steps-visual b{display:block;color:var(--primary);font-size:.8rem;margin-bottom:6px}.article-hub{max-width:1160px}.article-hero{position:relative;overflow:hidden;padding:clamp(28px,5vw,54px);border:1px solid var(--border);border-radius:26px;background:radial-gradient(circle at 88% 12%,color-mix(in srgb,var(--accent) 17%,transparent),transparent 32%),linear-gradient(135deg,color-mix(in srgb,var(--primary) 12%,var(--surface)),var(--surface))}.article-hero:after{content:"✦";position:absolute;inset-inline-end:5%;top:5%;font-size:clamp(5rem,13vw,10rem);color:color-mix(in srgb,var(--primary) 12%,transparent);pointer-events:none}.article-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:18px;margin-top:28px}.article-card{display:flex;min-width:0;flex-direction:column;gap:10px;overflow:hidden;padding:14px;border:1px solid var(--border);border-radius:20px;background:var(--surface);color:var(--text);text-decoration:none;box-shadow:var(--shadow-sm);transition:transform .2s,border-color .2s,box-shadow .2s}.article-card:hover{transform:translateY(-4px);border-color:var(--primary);box-shadow:var(--shadow-md)}.article-card-art{position:relative;display:grid;place-items:center;min-height:138px;overflow:hidden;border-radius:14px;background:linear-gradient(135deg,color-mix(in srgb,var(--art-color) 15%,var(--surface-2)),color-mix(in srgb,var(--art-color) 5%,var(--surface)));color:var(--art-color)}.article-card-art:before,.article-card-art:after{content:"";position:absolute;border:1px solid color-mix(in srgb,var(--art-color) 22%,transparent);border-radius:50%}.article-card-art:before{width:118px;height:118px;inset-inline-start:-30px;top:-55px}.article-card-art:after{width:82px;height:82px;inset-inline-end:-22px;bottom:-40px}.article-card-art svg{position:relative;z-index:1;width:62px;height:62px;padding:13px;border:1px solid color-mix(in srgb,var(--art-color) 24%,transparent);border-radius:18px;background:var(--surface)}.article-card-art i{position:absolute;width:42px;height:42px;inset-inline-end:24%;top:20%;border-radius:12px;background:color-mix(in srgb,var(--art-color) 12%,transparent);transform:rotate(18deg)}.article-card-read{margin-top:auto;padding-top:5px;color:var(--primary);font-weight:700;font-size:.9rem}.article-site-footer{border-top:1px solid var(--border);background:var(--surface);padding:26px 0;margin-top:30px}.article-site-footer .w{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}.article-site-footer p{margin:0;color:var(--muted);font-size:.9rem}.article-footer-links{display:flex;gap:16px;flex-wrap:wrap}.article-footer-links a{font-size:.88rem;color:var(--muted);text-decoration:none}.article-footer-links a:hover{color:var(--primary)}@media(max-width:650px){.article-card-art{min-height:118px}.article-site-footer .w{align-items:flex-start;flex-direction:column}}.article-detail[dir=rtl]{text-align:right}.article-detail[dir=rtl] .article-tool-card{direction:rtl}@media(max-width:650px){.article-languages{width:100%;justify-content:center;padding:0 0 10px}.article-tool-card{align-items:stretch;flex-wrap:wrap}.article-tool-open{width:100%;box-sizing:border-box}.article-steps-visual{grid-template-columns:1fr}}</style>';
    out = out.replace("</head>", articleCss + "</head>");

    const toolMap = {
      "compress-pdf-to-100kb":"compress-pdf-to-100kb",
      "compress-pdf-to-200kb":"compress-pdf-to-200kb",
      "merge-pdf-files-in-order":"pdf-merge",
      "convert-pdf-pages-to-jpg":"pdf-to-jpg",
      "turn-images-into-one-pdf":"images-to-pdf",
      "make-image-50kb":"compress-image-to-50kb",
      "reduce-photo-to-100kb":"compress-image-to-100kb",
      "png-vs-webp-convert":"png-to-webp",
      "create-qr-code-that-scans":"qr-code-generator",
      "fix-common-json-errors":"json-formatter"
    };
    const copy = {
      "compress-pdf-to-100kb": {
        ar:["ضغط ملف PDF إلى 100 كيلوبايت","دليل عملي لتقليل حجم ملف PDF عند التقديم إلى بوابة تفرض حدًا صارمًا، مع الحفاظ على وضوح النصوص والتوقيعات قدر الإمكان.","قد يكون الوصول إلى 100 كيلوبايت صعبًا، خصوصًا إذا كان المستند ممسوحًا ضوئيًا ويتكون من صور كاملة الصفحات. ابدأ بنسخة احتياطية، وتحقق من الحد الفعلي الذي تقبله الجهة، ثم قارن الحجم والوضوح بعد المعالجة.","قبل البدء، تأكد مما إذا كان المقصود 100 KB أو 100 KiB، وما إذا كانت الجهة تقبل ملفات PDF بالأبيض والأسود. بعض الأنظمة تعرض حجمًا مقربًا، لكنها تتحقق من عدد البايتات بدقة؛ لذلك اترك هامشًا بسيطًا تحت الحد بدل استهداف الرقم نفسه.","احفظ الملف الأصلي في مكان منفصل. قد يؤدي الضغط القوي إلى تقليل دقة الصور أو تسطيح الطبقات أو جعل بعض التفاصيل الدقيقة أقل وضوحًا. وجود نسخة أصلية يسمح لك بتجربة إعدادات أخرى دون فقدان المستند الجيد.","اختر ملف PDF من الأداة الموجودة في الصفحة، ثم ابدأ عملية الضغط إلى الحجم المستهدف. انتظر حتى تظهر نتيجة المعالجة، وبعدها نزّل الملف. لا تغلق الصفحة أثناء العمل على ملف كبير، لأن المتصفح يحتاج إلى إكمال المعالجة قبل إنشاء النسخة النهائية.","افتح الناتج وافحص جميع الصفحات. راجع الأسماء والتواريخ والأرقام الصغيرة والتوقيعات والأختام والجداول وحواف الصفحات. كبّر الأجزاء المهمة ثم عد إلى الحجم الطبيعي لتتأكد من سهولة القراءة. تأكد أيضًا من أن عدد الصفحات وترتيبها لم يتغيرا.","إذا ظل الملف أكبر من المطلوب، فابحث عن السبب قبل زيادة الضغط. قد تكون الصور الملونة أو الهوامش الفارغة أو الصفحات المكررة هي ما يرفع الحجم. استخدم التدرج الرمادي فقط عندما يكون مناسبًا لطبيعة المستند، واقص المساحات الفارغة بدل حذف معلومات مطلوبة.","لا توجد طريقة تضمن وصول كل ملف إلى 100 كيلوبايت بجودة مقبولة. فالنتيجة تعتمد على عدد الصفحات ونوع الصور والخطوط وطريقة إنشاء PDF. إذا أصبح النص غير مقروء، فالأفضل طلب حد أكبر أو طريقة إرسال بديلة بدل تقديم مستند تالف.","مثال عملي: إذا كان لديك نموذج من أربع صفحات يحتوي على نصوص وتوقيع وصورة هوية، افحص ما إذا كانت صورة الهوية هي الجزء الأكبر من الملف. لا تحول المستند كله إلى صورة منخفضة الجودة لمجرد تحقيق الحجم؛ حافظ على التفاصيل التي تحتاج الجهة إلى التحقق منها.","تجنب الأخطاء الشائعة مثل حذف صفحة مطلوبة، أو قص ختم قريب من الحافة، أو الضغط المتكرر على النسخة المضغوطة نفسها. ارجع دائمًا إلى الأصل عند تغيير الإعدادات. وبعد التنزيل، افتح الملف في قارئ PDF مستقل وتأكد من أنه يعمل قبل رفعه إلى البوابة.","هل يمكن ضمان 100 كيلوبايت؟ لا، لأن حجم الملف يعتمد على محتواه. هل يبقى النص قابلًا للتحديد؟ غالبًا، لكن بعض أنواع الضغط قد تحول الصفحات إلى صور. هل أحذف الأصل بعد الضغط؟ لا، احتفظ به حتى تؤكد الجهة قبول النسخة النهائية."],
        es:["Comprimir un PDF a 100 KB","Una guía práctica para reducir un PDF cuando un portal impone un límite estricto, procurando conservar la legibilidad del texto, las firmas y los detalles importantes.","Llegar a 100 KB puede ser difícil, sobre todo si el documento se ha escaneado como imágenes de página completa. Empieza con una copia, confirma el límite real del destinatario y compara tanto el tamaño como la claridad después del proceso.","Antes de empezar, confirma si el límite indicado es 100 KB o 100 KiB y si el portal admite documentos en blanco y negro. Algunos sitios muestran un tamaño redondeado, pero validan el número exacto de bytes. Deja un pequeño margen por debajo del límite en lugar de apuntar justo a la cifra.","Guarda el PDF original en otra ubicación. Una compresión intensa puede reducir la resolución, aplanar capas o hacer menos visibles los detalles pequeños. Conservar el archivo fuente te permite probar otros ajustes sin perder el documento de buena calidad.","Selecciona el PDF en la herramienta que aparece en esta página e inicia la compresión al tamaño objetivo. Espera a que termine el procesamiento y descarga el resultado. No cierres la pestaña mientras se procesa un documento grande: el navegador necesita completar la operación antes de crear el archivo final.","Abre el resultado y revisa todas las páginas. Comprueba nombres, fechas, números pequeños, firmas, sellos, tablas y bordes. Amplía los elementos importantes y vuelve al tamaño normal para valorar la lectura. Confirma también que el número y el orden de las páginas siguen siendo correctos.","Si el archivo continúa siendo demasiado grande, busca la causa antes de aplicar más compresión. Las fotografías en color, los márgenes vacíos o las páginas duplicadas pueden aumentar el tamaño. Utiliza escala de grises solo cuando el contenido lo permita y recorta espacios vacíos sin eliminar información necesaria.","No existe un método que garantice que todos los PDF alcancen 100 KB con calidad aceptable. El resultado depende del número de páginas, las imágenes, las fuentes y la forma en que se creó el archivo. Si el texto deja de leerse, solicita un límite mayor o un método alternativo de entrega.","Ejemplo: si tienes un formulario de cuatro páginas con texto, una firma y una fotografía de identificación, comprueba si la fotografía es la parte más pesada. No conviertas todo el documento en una imagen de baja calidad solo para alcanzar el tamaño; conserva los detalles que el destinatario debe verificar.","Evita errores como eliminar una página obligatoria, recortar un sello cercano al borde o comprimir varias veces el archivo ya reducido. Vuelve siempre al original al cambiar los ajustes. Después de descargar, abre el PDF en otro lector y confirma que funciona antes de enviarlo.","¿Se pueden garantizar 100 KB? No, depende del contenido. ¿El texto seguirá siendo seleccionable? A menudo sí, aunque algunos métodos pueden rasterizar las páginas. ¿Debo borrar el original? No, consérvalo hasta que el destinatario confirme que acepta el archivo final."]
      },
      "compress-pdf-to-200kb": {
        ar:["ضغط ملف PDF إلى 200 كيلوبايت","خطوات لتجهيز مستندات PDF للنماذج الإلكترونية عندما يكون الحد الأقصى قريبًا من 200 كيلوبايت، مع فحص النتيجة قبل الإرسال.","يمنح حد 200 كيلوبايت مساحة أكبر من 100 كيلوبايت، لكنه قد يظل صغيرًا للمستندات التي تحتوي على صور كثيرة. يتأثر الحجم بالصور المضمنة ودقة المسح والخطوط وعدد الصفحات، وليس بعدد الصفحات وحده.","راجع شروط الرفع أولًا: تحقق من الحجم الأقصى، وصيغة الملف المقبولة، وعدد الصفحات، وما إذا كان استخدام التدرج الرمادي مسموحًا. احتفظ بنسخة من المستند الأصلي لأن الضغط قد يغير جودة الصور أو طريقة عرض بعض العناصر.","افتح الأداة واختر ملف PDF المراد ضغطه. ابدأ العملية إلى 200 كيلوبايت وانتظر اكتمالها. نزّل النتيجة ثم تحقق من حجمها الفعلي من خصائص الملف، ولا تعتمد على رقم تقريبي يظهر في المعاينة فقط.","افحص الصفحات من البداية إلى النهاية. تأكد من وضوح النصوص الصغيرة والتواقيع والأختام والملاحظات المكتوبة بخط اليد والرسوم. تحقق من اتجاه الصفحات وترتيبها، وافتح الملف في قارئ آخر للتأكد من عدم وجود صفحات فارغة أو تالفة.","إذا تجاوز الحجم المطلوب، أزل العناصر غير الضرورية فقط، مثل الصفحات المكررة أو المساحات الفارغة الكبيرة. يمكن أن يقلل قص الهوامش من حجم الصور الممسوحة. وقد يساعد التدرج الرمادي في المستندات النصية، لكنه ليس مناسبًا للصور أو المخططات التي تعتمد على اللون.","إذا أصبح الملف صغيرًا جدًا وفقد وضوحه، فلا تتابع الضغط بصورة عشوائية. ارجع إلى الأصل، وجرّب مصدرًا أوضح أو إعدادًا أقل شدة. الهدف هو الوصول إلى ملف مقبول لدى البوابة ويمكن قراءته، وليس إنتاج أصغر حجم ممكن.","قد تفشل المعالجة مع ملف محمي بكلمة مرور أو تالف. كما أن بعض المستندات الممسوحة لا يمكن تصغيرها إلى 200 كيلوبايت دون خسارة كبيرة. في هذه الحالات، اطلب نسخة رقمية أصلية أو اسأل الجهة المستقبلة عن قبول حجم أكبر أو تقسيم المستند إذا كانت تسمح بذلك.","مثال: تقرير نصي من ست صفحات قد يصل إلى الحجم المطلوب بسهولة أكبر من ملف من صفحتين يحتوي على صور عالية الدقة. لذلك لا تحكم على إمكانية الضغط من عدد الصفحات وحده؛ راجع نوع المحتوى داخل الملف.","قبل الرفع، افتح نسخة التنزيل وتأكد من ظهور كل صفحة ومن أن الروابط أو النماذج الضرورية ما زالت تعمل. احتفظ بالأصل إلى أن تنتهي عملية التقديم. ولا تضغط ملفًا موقعًا رقميًا قبل معرفة أثر التعديل في صلاحية التوقيع.","هل كل ملف يصل إلى 200 كيلوبايت؟ لا. هل يجب أن يكون الملف أقل من الحد؟ يفضل ترك هامش بسيط. هل يتطلب ذلك رفع الملف إلى خادم؟ لا، تتم المعالجة في المتصفح. هل يمكن أن تتغير الجودة؟ نعم، ولذلك يجب فحص النص والصور قبل الإرسال."],
        es:["Comprimir un PDF a 200 KB","Pasos para preparar documentos PDF para formularios en línea cuando el límite se aproxima a 200 KB, con una revisión cuidadosa antes de enviarlos.","Un límite de 200 KB ofrece más margen que uno de 100 KB, pero puede seguir siendo reducido para documentos con muchas imágenes. El tamaño depende de las imágenes incrustadas, la resolución del escaneo, las fuentes y el número de páginas, no solo de la cantidad de páginas.","Consulta primero las condiciones de carga: tamaño máximo, formato admitido, límite de páginas y posibilidad de utilizar escala de grises. Conserva una copia del documento original, porque la compresión puede modificar la calidad de las imágenes o la apariencia de algunos elementos.","Abre la herramienta y selecciona el PDF que deseas comprimir. Inicia el proceso hacia 200 KB y espera a que termine. Descarga el resultado y comprueba su tamaño real en las propiedades del archivo; no confíes únicamente en una cifra aproximada de la vista previa.","Revisa las páginas desde el principio hasta el final. Comprueba la letra pequeña, firmas, sellos, notas manuscritas y diagramas. Verifica la orientación y el orden, y abre el documento en otro lector para descartar páginas vacías o dañadas.","Si supera el tamaño permitido, elimina únicamente elementos prescindibles, como páginas duplicadas o grandes espacios vacíos. Recortar márgenes puede reducir el tamaño de imágenes escaneadas. La escala de grises puede ayudar con documentos de texto, pero no conviene para fotografías o gráficos cuyo significado depende del color.","Si el archivo queda demasiado pequeño y pierde claridad, no sigas comprimiéndolo a ciegas. Vuelve al original, prueba con una fuente más nítida o utiliza un ajuste menos intenso. El objetivo es crear un documento legible que acepte el portal, no el archivo más pequeño posible.","El procesamiento puede fallar con un PDF protegido por contraseña o dañado. Algunos escaneos tampoco pueden reducirse a 200 KB sin una pérdida importante. En esos casos, solicita una copia digital original o pregunta al destinatario si admite un archivo mayor o documentos divididos.","Ejemplo: un informe de texto de seis páginas puede acercarse al objetivo con más facilidad que un archivo de dos páginas con fotografías de alta resolución. No deduzcas la compresibilidad solo por el número de páginas; revisa el contenido real.","Antes de cargarlo, abre la descarga y confirma que todas las páginas aparecen y que los enlaces o formularios necesarios siguen funcionando. Conserva el original hasta completar el trámite. No comprimas un documento con firma digital sin conocer el efecto sobre su validez.","¿Todos los PDF pueden llegar a 200 KB? No. ¿Conviene quedar por debajo del límite? Sí, deja un pequeño margen. ¿Hay que subir el archivo a un servidor? No, el procesamiento se realiza en el navegador. ¿Puede cambiar la calidad? Sí, por eso debes revisar textos e imágenes."]
      },
      "merge-pdf-files-in-order": {
        ar:["دمج ملفات PDF بالترتيب الصحيح","تعلم كيفية جمع عدة ملفات PDF في مستند واحد مرتب، مع الحفاظ على تسلسل الصفحات ومراجعة الملف النهائي قبل مشاركته.","يُستخدم دمج PDF في جمع العقود والمرفقات والفواتير والتقارير والمستندات المطلوبة في معاملة واحدة. نجاح الدمج لا يعتمد على إنشاء ملف واحد فقط؛ بل على وضع كل مستند في الموضع الصحيح والتأكد من أن الصفحات الناتجة متسقة وسهلة التصفح.","قبل الدمج، ضع الملفات في مجلد واحد وسمّها أو رتّبها وفق التسلسل المطلوب. فكر في إضافة صفحة غلاف أو فهرس إذا كان المستند طويلًا. تأكد من أن الصفحات موجهة بشكل صحيح، وأن الملفات التي تضيفها هي النسخ النهائية وليست مسودات قديمة.","افتح أداة دمج PDF واختر الملفات التي تريد جمعها. راجع القائمة قبل التنفيذ، واستخدم أزرار الترتيب المتاحة لنقل الملفات إلى مواضعها الصحيحة. إذا كان ملف معين يجب أن يأتي أولًا، فتأكد من ظهوره في أعلى القائمة قبل إنشاء المستند.","بعد الدمج، افتح الملف الناتج وتحقق من عدد الصفحات وترتيبها. افحص بداية ونهاية كل ملف مصدر داخل المستند الجديد، لأن الخطأ قد يحدث عند انتقال الدمج من ملف إلى آخر. راجع اتجاه الصفحات وحجمها، خصوصًا إذا كانت الملفات الأصلية مختلفة.","قد تختلف أحجام الصفحات أو اتجاهاتها بين ملفات PDF. من الأفضل معالجة الصفحات المقلوبة أو غير المتناسقة قبل الدمج، أو مراجعة الناتج في قارئ PDF يسمح بتدوير الصفحات. لا تفترض أن الدمج سيصحح كل الاختلافات تلقائيًا.","احتفظ بالملفات الأصلية إلى أن تتأكد من سلامة المستند المجمع. قد لا تبقى التوقيعات الرقمية صالحة بعد تعديل ملفات PDF أو جمعها، وقد تتأثر الحقول التفاعلية والنماذج. إذا كانت صلاحية التوقيع مهمة، اسأل الجهة المختصة عن طريقة الجمع المقبولة.","مثال عملي: عند إرسال طلب يتضمن نموذجًا رئيسيًا وإثبات هوية وشهادة وفاتورة، رتب النموذج أولًا ثم المرفقات وفق ترتيب قائمة المتطلبات. بعد الدمج، تحقق من أن كل مرفق موجود وأنه لم يتكرر أو يظهر في موضع خاطئ.","من الأخطاء الشائعة إضافة الملف نفسه مرتين، أو استخدام نسخة قديمة، أو نسيان صفحة خلفية، أو تجاهل اتجاه صفحات المسح الضوئي. افحص أسماء الملفات قبل البدء ولا تعتمد على ترتيبها الأبجدي إذا كان لا يطابق التسلسل المطلوب.","هل يؤثر الدمج في جودة الصفحات؟ عادةً لا ينبغي أن يغير محتواها المرئي، لكن يجب فحص الناتج. هل يمكن دمج ملفات كثيرة؟ يعتمد ذلك على ذاكرة الجهاز وحجم الملفات. هل تبقى التوقيعات الرقمية صالحة؟ قد لا تبقى؛ تحقق من ذلك قبل استخدام المستند رسميًا."],
        es:["Cómo unir varios archivos PDF en el orden correcto","Aprende cómo unir varios PDF en un solo documento organizado, manteniendo la secuencia de las páginas y revisando el archivo final antes de compartirlo.","La unión de PDF sirve para reunir contratos, anexos, facturas, informes y documentos de una solicitud en un solo archivo. No basta con crear un documento combinado: cada parte debe aparecer en el lugar correcto y el resultado debe ser coherente y fácil de consultar.","Antes de unirlos, coloca los archivos en una carpeta y ordénalos según la secuencia que necesitas. Considera añadir una portada o un índice si el documento será largo. Comprueba que las páginas estén orientadas correctamente y que estás utilizando las versiones finales, no borradores antiguos.","Abre la herramienta para unir PDF y selecciona los archivos que quieres combinar. Revisa la lista antes de ejecutar la acción y utiliza los controles de orden para mover cada archivo a su posición. Si un documento debe aparecer primero, confirma que está arriba de la lista antes de crear el archivo.","Después de unirlos, abre el resultado y comprueba el número y el orden de las páginas. Revisa el inicio y el final de cada archivo original dentro del nuevo documento, ya que los errores suelen aparecer en las transiciones. Examina también la orientación y el tamaño de las páginas.","Los archivos pueden tener tamaños y orientaciones diferentes. Conviene corregir las páginas giradas o incoherentes antes de unirlos, o revisar el resultado en un lector que permita rotarlas. No des por hecho que la unión corregirá automáticamente todas las diferencias.","Conserva los archivos originales hasta comprobar que el documento combinado está completo. Las firmas digitales pueden dejar de ser válidas después de modificar o unir PDF, y los campos interactivos o formularios pueden verse afectados. Si la validez de una firma es importante, consulta el procedimiento aceptado por el destinatario.","Ejemplo: para enviar una solicitud con un formulario principal, una identificación, un certificado y una factura, coloca primero el formulario y añade los anexos según la lista de requisitos. Después de unirlos, confirma que cada documento aparece una sola vez y en el lugar correcto.","Entre los errores habituales están añadir dos veces el mismo archivo, utilizar una versión antigua, olvidar una página posterior o ignorar la orientación de los escaneos. Revisa los nombres antes de empezar y no dependas del orden alfabético si no coincide con la secuencia requerida.","¿La unión cambia la calidad? Normalmente no debería cambiar el contenido visible, pero revisa el resultado. ¿Se pueden combinar muchos archivos? Depende de la memoria del dispositivo y del tamaño total. ¿Las firmas digitales siguen siendo válidas? Puede que no; compruébalo antes de utilizar el documento oficialmente."]
      },
      "convert-pdf-pages-to-jpg": {
        ar:["تحويل صفحات PDF إلى صور JPG","متى يكون تحويل صفحات PDF إلى JPG مفيدًا، وكيف تختار دقة مناسبة وتحافظ على وضوح النصوص والرسوم بعد التصدير.","يكون JPG مناسبًا عندما يطلب الموقع صورة بدل ملف PDF، أو عندما تحتاج إلى معاينة صفحة أو مشاركة صورة ثابتة. لكن التحويل يغيّر طبيعة المحتوى: تصبح كل صفحة صورة، ولا يعود النص قابلًا للتحديد أو البحث بالطريقة نفسها.","قبل التحويل، اسأل نفسك عن الغرض من الصور. هل ستعرض على شاشة هاتف؟ هل ستطبع؟ هل تحتاج إلى كل الصفحات أم صفحات محددة؟ الإجابة تحدد الدقة المناسبة وعدد الملفات التي ستنشأ. لا تختَر أعلى دقة دائمًا، لأنها قد تنتج ملفات كبيرة بلا فائدة واضحة.","افتح أداة PDF إلى JPG واختر ملف PDF. حدّد الدقة أو الإعداد المتاح، ثم ابدأ التحويل. انتظر حتى تنتهي جميع الصفحات، وبعدها نزّل الصور أو الحزمة التي توفرها الأداة. لا تغلق الصفحة قبل اكتمال تجهيز الملفات.","افتح الصور الناتجة وتحقق من ترتيبها، خاصة إذا كان الملف يحتوي على صفحات كثيرة. افحص النص الصغير والخطوط الرفيعة والجداول والرسوم وحواف الصفحة. قد تبدو الصورة جيدة عند تصغيرها، لكنها تكشف تشوشًا أو فقدانًا للتفاصيل عند التكبير.","تعتمد جودة JPG أيضًا على طبيعة الصفحة. الصفحات التي تحتوي على نص أسود وخلفية بيضاء تكون عادة أسهل في القراءة من الصفحات التي تحتوي على تفاصيل دقيقة أو صور ملونة. إذا كان النص صغيرًا، اختر دقة أعلى أو احتفظ بالنسخة الأصلية بصيغة PDF.","تذكر أن JPG لا يحفظ الروابط أو الحقول التفاعلية أو النص القابل للبحث كما يفعل PDF. إذا كان المطلوب مراجعة نص أو نسخ أجزاء منه، فاحتفظ بملف PDF. وإذا كنت تحتاج إلى صور فقط، فاختر الصفحات المطلوبة لتجنب إنشاء عدد كبير من الملفات بلا داعٍ.","مثال: قد تحتاج إلى تحويل صفحة واحدة من دليل إلى JPG لإرسالها في محادثة. في هذه الحالة لا داعي لتحويل الملف كله؛ صدّر الصفحة المطلوبة، وافحص وضوح العناوين والأرقام قبل مشاركتها.","من الأخطاء الشائعة اختيار دقة منخفضة جدًا، أو تجاهل ترتيب الصفحات، أو افتراض أن تحويل PDF إلى صورة يحافظ على النص القابل للتحديد. احتفظ بنسخة من PDF، وافحص الصور على الجهاز الذي سيستخدمها المستلم.","هل يمكن البحث داخل JPG؟ لا، لأنها صورة وليست نصًا منظمًا. هل يمكن تحويل كل الصفحات؟ نعم، وفق إمكانات الأداة وحجم الملف. هل ستكون الصور مطابقة للـPDF؟ قد تختلف التفاصيل بحسب الدقة وجودة التصدير، لذلك افحص النتيجة."],
        es:["Convertir páginas PDF a JPG","Cuándo conviene convertir un PDF a JPG, cómo elegir una resolución adecuada y cómo conservar la claridad del texto y los gráficos después de exportar.","JPG resulta útil cuando una página web solicita una imagen en lugar de un PDF, o cuando necesitas una vista previa o compartir una página estática. Sin embargo, la conversión cambia la naturaleza del contenido: cada página se convierte en una imagen y el texto deja de ser seleccionable o buscable del mismo modo.","Antes de convertir, piensa en el uso final. ¿Las imágenes se verán en la pantalla de un móvil? ¿Se imprimirán? ¿Necesitas todas las páginas o solo algunas? La respuesta determina la resolución adecuada y el número de archivos que se crearán. No elijas siempre la resolución máxima: puede producir archivos grandes sin una mejora útil.","Abre la herramienta de PDF a JPG y selecciona el documento. Elige la resolución o el ajuste disponible e inicia la conversión. Espera a que terminen todas las páginas y descarga las imágenes o el paquete que ofrezca la herramienta. No cierres la pestaña antes de que se preparen los archivos.","Abre las imágenes y comprueba su orden, especialmente si el PDF tiene muchas páginas. Examina textos pequeños, líneas finas, tablas, gráficos y bordes. Una imagen puede parecer nítida al reducirla y mostrar desenfoque o pérdida de detalles al ampliarla.","La calidad de JPG también depende del contenido de cada página. Las páginas con texto negro sobre fondo blanco suelen ser más fáciles de leer que las que contienen detalles muy finos o fotografías en color. Si el texto es pequeño, utiliza una resolución mayor o conserva el PDF original.","Recuerda que JPG no conserva enlaces, campos interactivos ni texto buscable como lo hace un PDF. Si alguien necesita revisar o copiar el texto, conserva el documento PDF. Si solo necesitas imágenes, selecciona las páginas necesarias para no generar archivos innecesarios.","Ejemplo: quizá necesites convertir una sola página de un manual a JPG para enviarla en un mensaje. En ese caso no hace falta convertir todo el documento: exporta la página concreta y comprueba que los títulos y números se lean antes de compartirla.","Los errores comunes incluyen elegir una resolución demasiado baja, ignorar el orden de las páginas o suponer que una imagen conserva el texto seleccionable. Guarda el PDF original y revisa las imágenes en el dispositivo que utilizará el destinatario.","¿Se puede buscar texto dentro de JPG? No, porque es una imagen. ¿Se pueden convertir todas las páginas? Sí, según la herramienta y el tamaño del archivo. ¿Las imágenes serán idénticas al PDF? Los detalles pueden variar según la resolución y la calidad de exportación; revisa el resultado."]
      },
      "turn-images-into-one-pdf": {
        ar:["تحويل الصور إلى ملف PDF واحد","طريقة مرتبة لجمع صور المستندات والإيصالات والصفحات المصورة في ملف PDF واحد يمكن إرساله أو حفظه بسهولة.","يكون ملف PDF واحد أكثر سهولة في الرفع والأرشفة والإرسال من مجموعة صور منفصلة. لكن جودة النتيجة تعتمد على وضوح الصور واتجاهها وترتيبها. جهّز الصور قبل التحويل، ولا تعتمد على أن الأداة ستصحح كل مشكلة تلقائيًا.","اختر صورة واضحة لكل صفحة وتجنب الصور المهزوزة أو المقتطعة. دوّر الصور الجانبية، وتأكد من أن النص غير محجوب وأن الإضاءة مناسبة. إذا كانت هناك عدة نسخ للصورة نفسها، احتفظ بالنسخة الأكثر وضوحًا حتى لا تضيف صفحات مكررة.","افتح أداة تحويل الصور إلى PDF وحدد الصور بالترتيب الذي تريد ظهورها به. راجع القائمة قبل إنشاء الملف، ثم نفّذ التحويل وانتظر اكتماله. بعد التنزيل، افتح ملف PDF وتأكد من أن كل صورة أصبحت صفحة مستقلة وبالاتجاه الصحيح.","تختلف أبعاد الصور ونسبها، وقد ينتج عن ذلك اختلاف في الهوامش أو المساحات البيضاء داخل صفحات PDF. افحص القصّ والحواف وحجم النص. إذا كان المستند سيُطبع، تحقق من ملاءمة الصفحة للطباعة وعدم خروج أجزاء مهمة خارج المساحة الظاهرة.","إذا كان حجم PDF كبيرًا، فابدأ بتقليل الصور الأصلية الكبيرة أو أزل النسخ المكررة. يمكنك ضغط PDF بعد إنشائه، لكن افحص الجودة مرة أخرى. لا تضغط الصور قبل التحويل وبعده عدة مرات؛ التكرار قد يضيف تشوهات دون حاجة.","ملف PDF المصنوع من الصور لا يحتوي عادة على نص قابل للتحديد أو البحث. إذا كنت تحتاج إلى استخراج النص أو البحث عنه، فستحتاج إلى تقنية OCR، ويجب مراجعة النص المستخرج لأن التعرف الآلي قد يخطئ مع الخط الصغير أو الصور المائلة.","مثال: إذا أردت جمع صور فاتورة من عدة صفحات، رتّب صور الصفحة الأولى ثم الثانية ثم المرفقات. بعد التحويل، تأكد من وضوح رقم الفاتورة والتاريخ والمبالغ في كل صفحة قبل إرسال الملف.","من الأخطاء الشائعة ترتيب الصور عشوائيًا، أو نسيان تدوير صورة، أو استخدام لقطة شاشة منخفضة الدقة. احتفظ بالصور الأصلية، وراجع الناتج في قارئ PDF مستقل، ولا ترسل نسخة لا تظهر فيها المعلومات المهمة بوضوح.","هل يمكن وضع صورة واحدة في كل صفحة؟ نعم، هذا هو النمط المعتاد في الأداة. هل يتحول النص إلى نص قابل للبحث؟ لا تلقائيًا؛ الصور تبقى صورًا. هل يمكن تقليل حجم الملف؟ نعم، بتقليل أبعاد الصور أو ضغط PDF مع فحص الوضوح."],
        es:["Convertir imágenes en un solo PDF","Una forma ordenada de reunir fotografías de documentos, recibos y páginas escaneadas en un único PDF fácil de enviar y archivar.","Un solo PDF suele ser más cómodo para cargar, archivar y enviar que varias imágenes separadas. Sin embargo, la calidad depende de la nitidez, la orientación y el orden de las fotos. Prepara las imágenes antes de convertirlas y no des por hecho que la herramienta corregirá automáticamente todos los problemas.","Elige una imagen clara para cada página y evita fotografías movidas o recortadas. Gira las imágenes tomadas de lado y comprueba que el texto no esté tapado y que la iluminación sea suficiente. Si tienes varias copias de una misma imagen, conserva la más nítida para evitar páginas duplicadas.","Abre la herramienta para convertir imágenes a PDF y selecciona las fotos en el orden deseado. Revisa la lista antes de crear el documento, inicia la conversión y espera a que termine. Después de descargarlo, abre el PDF y confirma que cada imagen ocupa una página independiente y está orientada correctamente.","Las imágenes pueden tener dimensiones y proporciones distintas, lo que puede producir márgenes o espacios blancos diferentes en las páginas del PDF. Revisa el recorte, los bordes y el tamaño del texto. Si vas a imprimir el documento, comprueba que la página se ajuste al papel y que no se corte información importante.","Si el PDF pesa demasiado, empieza por reducir las imágenes originales que sean muy grandes o elimina las copias duplicadas. Puedes comprimir el PDF después de crearlo, pero vuelve a revisar la calidad. Evita comprimir las fotos repetidamente antes y después de convertirlas; cada paso puede añadir defectos.","Un PDF creado a partir de imágenes normalmente no contiene texto seleccionable ni buscable. Si necesitas extraer texto o buscar palabras, hará falta una tecnología OCR. Revisa siempre el texto reconocido, porque puede equivocarse con letras pequeñas o fotografías inclinadas.","Ejemplo: para reunir fotografías de una factura de varias páginas, ordena primero la primera página, después la segunda y finalmente los anexos. Tras convertirlas, comprueba que el número de factura, la fecha y los importes se leen en cada página antes de enviarlo.","Los errores frecuentes son seleccionar las fotos en un orden aleatorio, olvidar girar una imagen o utilizar capturas de pantalla de baja resolución. Conserva los originales, revisa el resultado en otro lector de PDF y no envíes un documento donde falte claridad en los datos importantes.","¿Puede haber una imagen por página? Sí, es el formato habitual de la herramienta. ¿El texto se vuelve buscable automáticamente? No, las imágenes siguen siendo imágenes. ¿Se puede reducir el tamaño? Sí, disminuyendo las dimensiones o comprimiendo el PDF y revisando después la legibilidad."]
      },
      "make-image-50kb": {
        ar:["ضغط صورة إلى 50 كيلوبايت","إرشادات لتجهيز صورة أو توقيع أو مرفق صغير لنموذج إلكتروني يفرض حدًا أقصى يبلغ 50 كيلوبايت.","حد 50 كيلوبايت صغير جدًا للصور التفصيلية، لذلك لا يكفي خفض الجودة دائمًا. يعتمد الحجم النهائي على أبعاد الصورة ونوعها وتفاصيلها والألوان الموجودة فيها. الهدف هو تقليل البيانات غير الضرورية مع الإبقاء على المعلومات التي يحتاج النموذج إلى قراءتها.","تحقق من تعليمات النموذج أولًا. قد يطلب JPG تحديدًا، أو أبعادًا معينة، أو خلفية موحدة، أو حدًا أقصى للحجم. لا تغيّر الصيغة أو تقص الصورة قبل معرفة هذه الشروط، خصوصًا عندما يتعلق الأمر بصورة هوية أو توقيع رسمي.","اختر الصورة الأصلية في الأداة وابدأ الضغط إلى 50 كيلوبايت. إذا كانت الأبعاد كبيرة، جرّب تقليلها بشكل معتدل ثم أعد المعالجة. لا تستخدم نسخة مضغوطة سابقًا إن كانت لديك النسخة الأصلية، لأن إعادة الضغط قد تزيد التشوهات.","افتح الناتج بالحجم الذي سيظهر به في النموذج. افحص الحروف والأرقام والتوقيع وحواف الوجه أو العنصر الأساسي. إذا كانت الصورة تبدو مشوشة عند الحجم الحقيقي، فلا تعتمدها حتى لو كان حجمها أقل من الحد؛ الوضوح أهم من الرقم وحده.","يمكن أن يساعد قص المساحات الفارغة حول العنصر على تقليل حجم الملف دون التأثير الكبير في التفاصيل المهمة. كما قد تقلل الأبعاد الأصغر الحجم، لكن لا تقص جزءًا مطلوبًا ولا تغير نسبة الصورة إذا كانت الجهة تشترط أبعادًا محددة.","الصور التي تحتوي على نص صغير أو خطوط دقيقة قد تتأثر بضغط JPG أكثر من الصور البسيطة. إذا كانت الصورة تخص مستندًا، فاحرص على بقاء النص مقروءًا. وإذا كان النموذج يقبل PNG وكان المحتوى رسوميًا أو شفافًا، فتحقق مما إذا كانت هذه الصيغة مناسبة.","مثال: عند تجهيز توقيع لاستمارة، اجعل التوقيع في منتصف الصورة مع خلفية نظيفة ومساحة فارغة محدودة. بعد الضغط، تحقق من عدم اختفاء أطراف القلم أو تحول الخط إلى نقاط غير واضحة.","من الأخطاء الشائعة الضغط المتكرر، أو حفظ الصورة بجودة منخفضة للغاية، أو إزالة خلفية مطلوبة. احتفظ بالأصل، واستخدم نتيجة واحدة واضحة، ثم اختبر رفعها في النموذج إذا كان ذلك متاحًا قبل الموعد النهائي.","هل يمكن ضغط كل صورة إلى 50 كيلوبايت؟ ليس دائمًا دون فقدان واضح. هل تغيير الأبعاد مفيد؟ نعم، إذا لم تخالف شروط النموذج. هل أحذف الصورة الأصلية؟ لا؛ احتفظ بها لتتمكن من إعادة التصدير بإعدادات أفضل."],
        es:["Comprimir una imagen a 50 KB","Consejos para preparar una fotografía, una firma o un pequeño adjunto para un formulario que impone un máximo de 50 KB.","Un límite de 50 KB es muy reducido para imágenes detalladas, por lo que bajar la calidad no siempre basta. El tamaño final depende de las dimensiones, el formato, la cantidad de detalles y los colores. El objetivo es eliminar datos innecesarios sin perder la información que el formulario debe mostrar.","Consulta primero las instrucciones del formulario. Puede exigir JPG, unas dimensiones concretas, un fondo uniforme o un tamaño máximo. No cambies el formato ni recortes la imagen sin conocer esos requisitos, especialmente si se trata de una identificación o una firma oficial.","Selecciona la imagen original en la herramienta e inicia la compresión a 50 KB. Si las dimensiones son grandes, redúcelas moderadamente y vuelve a procesarla. Evita partir de una copia ya comprimida cuando tengas el original, porque comprimirla de nuevo puede aumentar los defectos.","Abre el resultado al tamaño con el que aparecerá en el formulario. Comprueba letras, números, firmas, bordes del rostro y el elemento principal. Si se ve borroso en su tamaño real, no lo utilices aunque pese menos del límite: la legibilidad importa más que la cifra por sí sola.","Recortar el espacio vacío alrededor del objeto puede reducir el tamaño sin afectar demasiado a los detalles importantes. También ayudan unas dimensiones menores, pero no recortes información necesaria ni cambies la proporción cuando el destinatario exige unas medidas específicas.","Las imágenes con texto pequeño o líneas finas pueden verse más afectadas por la compresión JPG que las imágenes sencillas. Si es un documento, asegúrate de que el texto sigue siendo legible. Si el formulario admite PNG y el contenido requiere transparencia, comprueba si ese formato resulta adecuado.","Ejemplo: para preparar una firma para un formulario, sitúala en el centro de una imagen con fondo limpio y poco espacio vacío. Después de comprimir, comprueba que no hayan desaparecido los extremos del trazo ni se hayan convertido en puntos borrosos.","Los errores habituales son comprimir varias veces, guardar con una calidad demasiado baja o eliminar un fondo que el formulario exige. Conserva el original, utiliza una sola versión clara y, cuando sea posible, prueba la carga en el formulario antes de la fecha límite.","¿Todas las imágenes pueden quedar en 50 KB? No, no siempre sin una pérdida visible. ¿Ayuda cambiar las dimensiones? Sí, si no incumple los requisitos. ¿Debo borrar el original? No; consérvalo para poder exportar otra versión con mejores ajustes."]
      },
      "reduce-photo-to-100kb": {
        ar:["تقليل حجم الصورة إلى 100 كيلوبايت","تعرف على طريقة موازنة أبعاد الصورة وجودتها حتى تصبح مناسبة للرفع بحد 100 كيلوبايت دون ضغط مبالغ فيه.","لا يوجد إعداد جودة واحد يناسب كل الصور. فالصورة الشخصية ذات الخلفية الهادئة تختلف عن صورة تحتوي على أوراق ونصوص وأوراق شجر وتفاصيل كثيرة. تتأثر النتيجة أيضًا بأبعاد الصورة وصيغتها، لذلك افحص الناتج بدل الاعتماد على قيمة ضغط ثابتة.","تأكد من صيغة الملف والحجم الأقصى والأبعاد التي يطلبها الموقع المستقبِل. احتفظ بنسخة أصلية عالية الجودة، وحدد ما إذا كانت الصورة ستعرض بحجم صغير أو ستحتاج إلى تكبير. هذه المعلومات تساعدك على اختيار إعداد واقعي.","حمّل الصورة إلى الأداة وابدأ الضغط باتجاه 100 كيلوبايت. إذا لم يقترب الملف من الهدف، جرّب تقليل الأبعاد تدريجيًا. عادةً ما يكون تصغير العرض والارتفاع باعتدال أفضل من خفض الجودة بقوة في صورة كبيرة جدًا.","قارن النتيجة بالأصل عند الحجم الفعلي المتوقع. انتبه إلى التشويش حول الحروف والحواف الحادة والوجوه والأنسجة الدقيقة. قد تظهر آثار الضغط على شكل مربعات أو هالات أو فقدان تفاصيل، خصوصًا عند إعادة حفظ JPG عدة مرات.","قص الصورة حول العنصر المهم لإزالة المساحات التي لا تضيف قيمة. ثم جرّب صيغة مناسبة للمنصة. JPG شائع للصور الفوتوغرافية، بينما قد يكون PNG أفضل للرسوم ذات الحواف الحادة أو الشفافية، إذا كان الموقع يقبله.","إذا كان الهدف صورة شخصية أو صورة منتج، فحافظ على الألوان الطبيعية والتفاصيل التي تميز الموضوع. لا ترفع التشبع أو الحدة لتعويض آثار الضغط؛ قد ينتج عن ذلك مظهر مصطنع. الأفضل تعديل الأبعاد من نسخة أصلية جيدة.","مثال: صورة كاميرا بأبعاد كبيرة قد تصل إلى 100 كيلوبايت بعد تقليل الأبعاد لتناسب عرض النموذج، بينما قد تحتاج صورة مليئة بالنصوص إلى مساحة أكبر لتظل مقروءة. اختر الإعداد وفق الاستخدام الفعلي لا الرقم فقط.","تجنب استخدام الصورة المضغوطة نفسها كمصدر لعدة محاولات، ولا تحذف الأصل. وإذا رفض الموقع الملف رغم أن الحجم مناسب، تحقق من الامتداد والأبعاد ونوع MIME؛ فقد يكون سبب الرفض مختلفًا عن الحجم.","هل 100 كيلوبايت مناسب لكل صورة؟ لا، يعتمد على التفاصيل والاستخدام. هل يجب اختيار أقل جودة؟ لا، ابدأ بالأبعاد ثم اضبط الجودة. هل JPG يحافظ على الشفافية؟ لا، وقد يحول الخلفية إلى لون ثابت؛ راجع الصيغة المطلوبة."],
        es:["Reducir una foto a 100 KB","Aprende a equilibrar las dimensiones y la calidad de una imagen para cargarla con un límite de 100 KB sin comprimirla en exceso.","No existe un único ajuste de calidad adecuado para todas las fotos. Un retrato con fondo sencillo no es igual que una imagen con documentos, texto, hojas y muchos detalles. El resultado también depende de las dimensiones y del formato, por eso debes revisar la imagen final en lugar de confiar en un valor fijo.","Confirma el formato, el tamaño máximo y las dimensiones que solicita el sitio de destino. Conserva una copia original de alta calidad y piensa si la imagen se mostrará pequeña o necesitará ampliarse. Estos datos ayudan a elegir un ajuste realista.","Carga la foto en la herramienta e inicia la compresión hacia 100 KB. Si el archivo no se acerca al objetivo, reduce las dimensiones poco a poco. Normalmente es mejor disminuir moderadamente el ancho y el alto que bajar demasiado la calidad de una imagen enorme.","Compara el resultado con el original al tamaño real de visualización. Observa los bordes del texto, las líneas definidas, los rostros y las texturas. Los artefactos pueden aparecer como bloques, halos o pérdida de detalle, especialmente cuando un JPG se guarda varias veces.","Recorta la imagen alrededor del elemento importante para eliminar zonas que no aportan información. Después prueba un formato compatible con la plataforma. JPG es habitual para fotografías; PNG puede ser mejor para gráficos con bordes definidos o transparencia, siempre que el sitio lo admita.","Si la imagen es un retrato o una fotografía de producto, conserva colores naturales y detalles que identifican el objeto. No aumentes saturación o nitidez para compensar los defectos de compresión: puede producir un aspecto artificial. Es preferible partir de un original limpio.","Ejemplo: una foto de cámara con dimensiones grandes puede acercarse a 100 KB al reducirla para ajustarla al formulario. Una imagen llena de texto quizá necesite más espacio para seguir siendo legible. Elige el ajuste según el uso real, no solo según el número.","Evita utilizar la imagen comprimida como fuente para varios intentos y no elimines el original. Si el sitio rechaza el archivo aunque tenga el tamaño correcto, comprueba la extensión, las dimensiones y el tipo MIME: quizá el problema no sea el peso.","¿100 KB sirve para todas las fotos? No, depende del detalle y del uso. ¿Debo elegir la calidad más baja? No; empieza por las dimensiones y después ajusta la calidad. ¿JPG conserva transparencia? No, puede sustituirla por un fondo; revisa el formato exigido."]
      },
      "png-vs-webp-convert": {
        ar:["PNG أم WebP: متى تحوّل الصور؟","مقارنة عملية بين PNG وWebP لمساعدتك على اختيار صيغة مناسبة للصور والرسوم والشعارات وتحسين سرعة صفحات الويب.","قد تنتج WebP ملفات أصغر من PNG في كثير من الحالات، لكن الاختيار الصحيح يعتمد على نوع الصورة وطريقة استخدامها. الشعار واللقطة التي تحتوي على نصوص والرسمة ذات الخلفية الشفافة لا تتصرف مثل الصورة الفوتوغرافية، لذلك قارن الحجم والجودة معًا.","يُستخدم PNG كثيرًا عندما تكون الحواف دقيقة أو تحتاج إلى شفافية أو تريد تجنب آثار الضغط الفاقد. أما WebP فيوفر ضغطًا فعالًا ويدعم الشفافية أيضًا، وقد يكون مناسبًا للصور التي تعرض على الويب. تحقق من توافق المنصة والمتصفحات والأدوات التي ستستخدم الملف.","افتح أداة PNG إلى WebP واختر نسخة من الصورة الأصلية. اضبط الجودة إذا كان الخيار متاحًا، ثم نفّذ التحويل ونزّل الناتج. لا تستبدل الملف الأصلي فورًا؛ احتفظ بالنسختين حتى تنتهي من فحصهما على الصفحة الفعلية.","قارن حجم الملفين بالبايت وليس بالانطباع فقط. ثم افحص الحواف الشفافة والنصوص الصغيرة والتدرجات اللونية والأشكال الهندسية. قد يبدو WebP أصغر لكنه يظهر هالات حول النص، أو يفقد جزءًا من التفاصيل إذا كانت الجودة منخفضة جدًا.","للشعارات والواجهات والرسوم ذات النصوص، انتبه إلى وضوح الحواف. للصور الفوتوغرافية، ركز على تدرجات السماء والوجوه والظلال والتفاصيل الدقيقة. جرّب أكثر من مستوى جودة على صورة نموذجية قبل تحويل مكتبة كاملة.","تحقق من أن نظام إدارة المحتوى أو منصة المتجر يقبل WebP وأن صور المعاينة والتحميل تعمل بعد النشر. بعض العمليات القديمة أو التطبيقات المتخصصة قد تتوقع PNG تحديدًا. لا تضحِّ بالتوافق لتوفير بضعة كيلوبايت في حالة واحدة.","مثال: صورة منتج على متجر إلكتروني قد تكون مناسبة بصيغة WebP لتقليل وقت التحميل، بينما شعار يحتاج إلى حواف شفافة ونظيفة قد يستفيد من الاحتفاظ بملف PNG أصلي بجانب نسخة WebP للعرض.","من الأخطاء الشائعة تحويل PNG إلى WebP ثم إعادة حفظ الناتج مرارًا، أو مقارنة جودة صورتين بأبعاد مختلفة، أو حذف الأصل قبل اختبار العرض. استخدم الأبعاد نفسها عند المقارنة، وافحص الصورة على شاشة فعلية وعلى خلفيات فاتحة وداكنة.","هل WebP أفضل دائمًا؟ لا، فالأفضل يعتمد على المحتوى والدعم. هل يدعم الشفافية؟ نعم، لكن افحص الحواف. هل أحذف PNG؟ احتفظ بالأصل القابل للتحرير حتى تتأكد من أن نسخة WebP تعمل في كل الأماكن المطلوبة."],
        es:["PNG o WebP: cuándo convertir imágenes","Una comparación práctica entre PNG y WebP para elegir un formato adecuado para fotografías, gráficos, logotipos y mejorar la velocidad de las páginas web.","WebP puede generar archivos más pequeños que PNG en muchos casos, pero la elección depende del tipo de imagen y de cómo se utilizará. Un logotipo, una captura con texto y una ilustración transparente no se comportan igual que una fotografía. Compara siempre el tamaño y la calidad.","PNG se utiliza mucho cuando los bordes deben ser precisos, se necesita transparencia o se quieren evitar ciertos defectos de compresión con pérdida. WebP ofrece una compresión eficaz y también admite transparencia, por lo que puede ser útil para imágenes web. Comprueba la compatibilidad de la plataforma, los navegadores y las aplicaciones que abrirán el archivo.","Abre la herramienta de PNG a WebP y selecciona una copia de la imagen original. Ajusta la calidad si la opción está disponible, convierte y descarga el resultado. No reemplaces inmediatamente el original: conserva ambos archivos hasta probarlos en la página real.","Compara el tamaño de ambos archivos en bytes, no solo a simple vista. Después examina los bordes transparentes, textos pequeños, degradados y formas geométricas. WebP puede pesar menos y aun así mostrar halos alrededor del texto o perder detalles si la calidad es demasiado baja.","En logotipos, interfaces e ilustraciones con texto, presta atención a la nitidez de los bordes. En fotografías, revisa degradados del cielo, rostros, sombras y texturas. Prueba varios niveles de calidad con una imagen representativa antes de convertir una biblioteca completa.","Comprueba que el gestor de contenidos o la plataforma de comercio electrónico acepta WebP y que las imágenes se muestran y descargan correctamente después de publicar. Algunas aplicaciones antiguas o especializadas pueden esperar específicamente un PNG. No sacrifiques compatibilidad por ahorrar unos pocos kilobytes en un caso aislado.","Ejemplo: una fotografía de producto puede funcionar bien como WebP para reducir el tiempo de carga de una tienda, mientras que un logotipo que necesita bordes transparentes limpios puede conservarse como PNG original junto con una copia WebP para la web.","Los errores habituales son convertir un PNG a WebP y volver a guardar el resultado repetidamente, comparar imágenes de dimensiones distintas o borrar el original antes de probar la visualización. Utiliza las mismas dimensiones y revisa la imagen en fondos claros y oscuros.","¿WebP es siempre mejor? No, depende del contenido y de la compatibilidad. ¿Admite transparencia? Sí, pero revisa los bordes. ¿Debo borrar PNG? Conserva el original editable hasta confirmar que WebP funciona en todos los lugares necesarios."]
      },
      "create-qr-code-that-scans": {
        ar:["إنشاء رمز QR قابل للمسح بسهولة","تعرف على اختيار المحتوى المناسب وحجم الرمز والتباين الصحيح، ثم اختبر رمز QR قبل طباعته أو مشاركته.","لا تكون فائدة رمز QR في شكله فقط، بل في سهولة مسحه ووضوح الوجهة التي يفتحها. قد يبدو الرمز جميلًا على الشاشة لكنه يفشل عند الطباعة أو عند عرضه بحجم صغير. لذلك ابدأ بالمحتوى واختبر النتيجة في ظروف الاستخدام الفعلية.","حدد نوع البيانات قبل إنشاء الرمز: رابط موقع، نص، شبكة Wi-Fi، بريد إلكتروني أو رقم هاتف. أدخل المحتوى بدقة، وتحقق من الروابط وعناوين الاتصال حرفًا حرفًا. أي خطأ في البيانات سينتقل إلى الرمز ويؤثر في جميع من يمسحونه.","استخدم مولّد QR لاختيار النوع وإدخال المحتوى. اجعل لون الرمز مختلفًا بوضوح عن الخلفية، وتجنب الخلفيات المزخرفة أو التدرجات التي تقلل التباين. إذا أضفت شعارًا أو زخرفة، فلا تغطّ المناطق المهمة من النمط.","اختر حجمًا يناسب مسافة المسح المتوقعة. الرمز على بطاقة صغيرة يحتاج إلى تفاصيل واضحة ومساحة هادئة حوله، بينما الرمز على ملصق كبير يجب أن يكون قابلًا للمسح من المسافة التي يقف عندها المستخدم. لا تقتص الحواف البيضاء المحيطة بالرمز.","اختبر الرمز بعد تنزيله على أكثر من هاتف إن أمكن. جرّب الإضاءة الضعيفة والقوية، والشاشة والنسخة المطبوعة، والمسافة المعتادة. امسح الرمز بنفسك وتأكد من أن الوجهة صحيحة وآمنة، لا أن الكاميرا اكتفت بقراءة البيانات.","احتفظ بنسخة عالية الجودة للطباعة، مثل SVG عندما تكون متاحة ومناسبة، واستخدم PNG للمشاركة السريعة. لا تمدد الصورة أو تضغطها بطريقة تغيّر مربعات الرمز. وإذا تغيرت الوجهة بعد الطباعة، فقد تحتاج إلى إنشاء رمز جديد أو استخدام رابط وسيط تملكه.","مثال: عند وضع QR على قائمة طعام، اختبر الرمز على نسخة مطبوعة بالحجم النهائي، وتأكد أن الرابط يفتح الصفحة الصحيحة على الهاتف. لا تكتفِ بالاختبار من شاشة الكمبيوتر التي أنشأت الرمز عليها.","من الأخطاء الشائعة استخدام لونين متقاربين، ووضع شعار كبير في الوسط، وطباعة الرمز بحجم صغير جدًا، وعدم اختبار الرابط بعد التوليد. تذكر أن رمز QR لا يثبت أن الرابط آمن؛ افحص الوجهة قبل مشاركته مع الآخرين.","هل يعمل الرمز بعد تغيير لونه؟ نعم، إذا بقي التباين كافيًا. هل يمكن وضع شعار؟ يمكن، لكن اختبر المسح ولا تغطّ النمط. هل الرمز آمن تلقائيًا؟ لا، فقد يحتوي على رابط ضار؛ تحقق من الوجهة قبل فتحها أو نشرها."],
        es:["Cómo hacer un código QR que se pueda escanear fácilmente","Aprende cómo hacer un código QR, elegir el contenido, ajustar el tamaño y el contraste, y probarlo antes de imprimirlo o compartirlo.","La utilidad de un código QR no depende solo de su aspecto, sino de que se pueda escanear fácilmente y de que la dirección de destino sea clara. Un código puede verse bien en pantalla y fallar al imprimirse o mostrarse en pequeño. Empieza por el contenido y prueba el resultado en condiciones reales.","Decide qué datos incluirás: un enlace web, texto, una red Wi-Fi, un correo electrónico o un número de teléfono. Introduce el contenido con cuidado y revisa las direcciones carácter por carácter. Cualquier error quedará incorporado al código y afectará a todas las personas que lo escaneen.","Utiliza el generador QR para elegir el tipo e introducir los datos. Mantén una diferencia clara entre el color del código y el fondo, y evita fondos decorativos o degradados que reduzcan el contraste. Si añades un logotipo o una decoración, no cubras las zonas importantes del patrón.","Elige un tamaño adecuado para la distancia de escaneo prevista. Un código en una tarjeta pequeña necesita detalles claros y espacio libre alrededor; uno colocado en un cartel grande debe poder leerse desde la distancia donde se sitúe la persona. No recortes el margen blanco que rodea el código.","Prueba el código descargado con más de un teléfono cuando sea posible. Comprueba condiciones de luz distintas, la pantalla y la versión impresa, así como la distancia habitual. Escanéalo tú mismo y confirma que lleva al destino correcto y seguro, no solo que la cámara reconoce los datos.","Conserva una versión de alta calidad para imprimir, como SVG cuando esté disponible y sea adecuado, y utiliza PNG para compartir rápidamente. No estires ni comprimas la imagen de manera que cambie los módulos del código. Si la dirección cambia después de imprimirlo, quizá debas generar otro código.","Ejemplo: al colocar un QR en un menú, pruébalo en una copia impresa al tamaño definitivo y confirma que abre la página correcta en un móvil. No te limites a escanearlo desde la pantalla del ordenador donde lo creaste.","Los errores frecuentes son utilizar colores demasiado parecidos, colocar un logotipo grande en el centro, imprimir el código demasiado pequeño y no probar el enlace después de generarlo. Recuerda que un QR no demuestra que un enlace sea seguro: revisa el destino antes de compartirlo.","¿Funciona si cambio los colores? Sí, siempre que haya suficiente contraste. ¿Puedo añadir un logotipo? Sí, pero prueba el escaneo y no tapes el patrón. ¿Es seguro automáticamente? No; puede contener un enlace peligroso. Comprueba el destino antes de abrirlo o publicarlo."]
      },
      "fix-common-json-errors": {
        ar:["إصلاح أخطاء JSON الشائعة","طريقة منظمة لاكتشاف أخطاء علامات الاقتباس والفواصل وأنواع القيم، ثم تنسيق JSON والتحقق من صحته قبل استخدامه.","JSON صيغة نصية صارمة لتبادل البيانات. قد يبدو الملف صحيحًا عند قراءته، لكنه يفشل بسبب فاصلة مفقودة أو علامة اقتباس غير صحيحة أو قيمة مكتوبة بصيغة غير مقبولة. يساعدك التحقق على تحديد موضع الخطأ، لكنه لا يثبت أن البيانات مناسبة لمنطق تطبيقك.","ابدأ بنسخة من النص أو الملف الأصلي حتى تتمكن من الرجوع إليه. افتح المنسق والصق محتوى JSON، ثم شغّل التحقق أو التنسيق. اقرأ رسالة الخطأ وحدد السطر والعمود المذكورين قبل تعديل النص؛ لا تغيّر عدة أجزاء دفعة واحدة إذا لم تعرف سبب المشكلة.","تذكر أن أسماء الخصائص والنصوص يجب أن تكون بين علامتي اقتباس مزدوجتين. تفصل الفواصل بين العناصر، لكن لا تضع فاصلة بعد آخر عنصر في الكائن أو المصفوفة. القيم المنطقية تكتب true أو false بحروف صغيرة، والقيمة الفارغة تكتب null.","راجع الأقواس المعقوفة للكائنات والأقواس المربعة للمصفوفات. يجب أن يكون لكل قوس فتح قوس إغلاق مطابق. إذا كانت القيمة نصًا، استخدم علامات الاقتباس المزدوجة واهرب المحارف الخاصة مثل علامة الاقتباس داخل النص والشرطة العكسية والسطر الجديد وفق قواعد JSON.","بعد إصلاح الأخطاء، نسّق الملف لتوضيح مستويات التداخل. التنسيق لا يغير معنى البيانات عادةً، لكنه يجعل مراجعة المفاتيح والمصفوفات والكائنات أسهل. استخدم التصغير فقط عندما تحتاج إلى نص أصغر للنقل أو التخزين، واحتفظ بنسخة مقروءة للعمل.","هناك فرق بين صحة الصياغة وصحة البيانات. قد يكون JSON صالحًا نحويًا لكنه يفتقد حقلًا مطلوبًا أو يحتوي على نوع قيمة غير متوقع بالنسبة إلى API. قارن المفاتيح وأنواع القيم مع وثائق النظام الذي سيقرأ الملف، واختبره في البيئة المقصودة.","مثال: إذا رفض المحلل نصًا يحتوي على اسم خاصية دون اقتباس أو فاصلة أخيرة، أصلح الموضع المحدد ثم أعد التحقق. لا تكتفِ بحذف الرسالة؛ تأكد من أن الكائن الناتج ما زال يحتوي على كل الحقول المطلوبة وبالأنواع الصحيحة.","من الأخطاء الشائعة استخدام علامات اقتباس مفردة، وكتابة True بدل true، وإضافة تعليق داخل JSON القياسي، وترك فاصلة في نهاية القائمة. لا تلصق كلمات مرور أو مفاتيح API أو بيانات إنتاج سرية في أي أداة عامة، حتى لو كانت المعالجة تتم في المتصفح.","هل يدعم JSON التعليقات؟ لا، ليس في الصيغة القياسية. هل التنسيق يصلح البيانات الخاطئة تلقائيًا؟ لا؛ هو يساعد على القراءة ويكشف أخطاء الصياغة. هل يعني نجاح التحقق أن التطبيق سيقبل الملف؟ لا، تحقق أيضًا من بنية البيانات ومتطلبات النظام."],
        es:["Corregir errores habituales de JSON","Un método ordenado para localizar errores de comillas, comas y tipos de valores, y después validar y dar formato a JSON antes de utilizarlo.","JSON es un formato de texto estricto para intercambiar datos. Un archivo puede parecer correcto y fallar por una coma ausente, unas comillas incorrectas o un valor escrito con una sintaxis no admitida. La validación ayuda a localizar el error, pero no demuestra que los datos sean adecuados para la lógica de tu aplicación.","Empieza guardando una copia del texto o del archivo original para poder recuperarlo. Abre el formateador y pega el contenido JSON; después ejecuta la validación o el formato. Lee el mensaje de error y localiza la línea y la columna indicadas antes de modificar el texto. Evita cambiar muchas partes a la vez si no sabes qué ha fallado.","Recuerda que los nombres de las propiedades y las cadenas deben ir entre comillas dobles. Las comas separan los elementos, pero no debe haber una coma después del último elemento de un objeto o una matriz. Los valores booleanos se escriben true o false en minúsculas y el valor vacío se escribe null.","Revisa las llaves de los objetos y los corchetes de las matrices. Cada símbolo de apertura debe tener su cierre correspondiente. Si el valor es una cadena, utiliza comillas dobles y escapa los caracteres especiales, como comillas dentro del texto, barras invertidas y saltos de línea, según las reglas de JSON.","Después de corregir los errores, da formato al documento para que se vean los niveles de anidamiento. El formato normalmente no cambia el significado de los datos, pero facilita revisar propiedades, matrices y objetos. Utiliza la minificación solo cuando necesites un texto compacto para transferir o almacenar, y conserva una versión legible para trabajar.","Hay una diferencia entre la validez sintáctica y la validez de los datos. Un JSON puede ser correcto y, aun así, carecer de un campo obligatorio o contener un tipo de valor inesperado para una API. Compara las claves y los tipos con la documentación del sistema que leerá el archivo y pruébalo en el entorno previsto.","Ejemplo: si el analizador rechaza un texto porque una propiedad no lleva comillas o porque hay una coma final, corrige la ubicación indicada y vuelve a validar. No te limites a eliminar el mensaje; comprueba que el objeto conserva todos los campos necesarios y sus tipos correctos.","Los errores frecuentes incluyen usar comillas simples, escribir True en lugar de true, añadir comentarios al JSON estándar y dejar una coma al final de una lista. No pegues contraseñas, claves API ni datos privados de producción en una herramienta pública, aunque el procesamiento se realice en el navegador.","¿JSON admite comentarios? No, no en el formato estándar. ¿El formateador corrige automáticamente los datos erróneos? No; facilita la lectura y detecta errores de sintaxis. ¿Una validación correcta garantiza que la aplicación acepte el archivo? No, revisa también la estructura y los requisitos del sistema."]
      }
    };

    /* Topic-specific supplemental guidance keeps every guide substantial in
       all three indexable languages without repeating generic filler. */
    const articleExtensions = {
      "compress-pdf-to-100kb": {
        ar: "قبل اعتماد النسخة النهائية، قارن حجم الملف بالحد الذي تعرضه صفحة الرفع بعد التنزيل، وليس بحجم تقريبي أثناء المعالجة. انتبه إلى أن بعض الأنظمة ترفض الملف إذا بلغ الحد تمامًا، لذلك اترك مساحة احتياطية صغيرة. إذا كان المستند يحتوي على صورة هوية أو ختم أو توقيع، فافحصها منفصلة بالتكبير وتأكد من بقاء حوافها واضحة. قد يكون من الأفضل إرسال المستند على أكثر من ملف إذا كانت الجهة تسمح بذلك، أو طلب نسخة رقمية أصلية بدل مسح ورقي منخفض الجودة. لا تستخدم إعدادًا يزيل بيانات مهمة لمجرد توفير بضعة كيلوبايت، ولا تفترض أن كل ملف كبير يمكن ضغطه إلى الحجم نفسه. احتفظ باسم واضح للنسخة النهائية حتى لا تخلطها بالأصل، وجرّب فتحها من مجلد التنزيلات قبل رفعها. بهذه الخطوات تقل احتمالات رفض الطلب بسبب الحجم أو بسبب مستند غير مقروء.",
        es: "Antes de aceptar la versión final, compara el tamaño del archivo descargado con el límite que muestra el formulario, no con una cifra aproximada durante el procesamiento. Algunos portales rechazan archivos que alcanzan exactamente el máximo, así que deja un pequeño margen. Si el documento contiene una identificación, un sello o una firma, amplía esas zonas y confirma que los bordes siguen nítidos. Puede ser preferible enviar varios documentos por separado cuando el destinatario lo permita, o solicitar una copia digital original en lugar de un escaneo deficiente. No utilices un ajuste que elimine información importante para ahorrar unos pocos kilobytes y no supongas que todos los PDF se pueden reducir al mismo tamaño. Guarda la versión final con un nombre reconocible, separada del original, y vuelve a abrirla desde la carpeta de descargas antes de cargarla. Estas comprobaciones reducen el riesgo de rechazo por tamaño o falta de legibilidad.",
        en: [
          "A strict target is best treated as an acceptance requirement, not as a score. The receiving portal may count bytes differently from the rounded size shown by your operating system. Leave a small safety margin and check the downloaded file itself. If the portal still rejects it, read the exact error message: it may be reporting a page limit, an unsupported PDF version, a password restriction or a file-name rule rather than a size problem.",
          "Scanned documents need special attention because every page may be stored as an image. A four-page scan can be larger than a much longer text-based PDF. Before compressing, look for blank pages, large photographs, dark scanner backgrounds and wide empty borders. Correcting those issues at the source can reduce the amount of data without making the remaining text unnecessarily blurry.",
          "Do not judge the result only by looking at a small thumbnail. Zoom in on names, identification numbers, dates, signatures, seals and fine print, then return to normal size to judge whether a person can read the document comfortably. Compare the compressed file with the original side by side. If a critical detail disappears, return to the original and try a less aggressive workflow.",
          "If the requested size cannot be reached safely, consider the alternatives allowed by the organization. It may accept a larger PDF, separate attachments, a grayscale scan or a digital copy generated by the issuing service. Do not remove required pages, crop evidence or replace readable information with a low-quality image without permission. A smaller file that fails review is not a successful submission.",
          "For a reliable hand-off, give the final file a clear name, store it separately from the source and open it once more from your downloads folder. Confirm that it contains all pages and that a second PDF reader can display it. Keep the original until the application is accepted. This simple final check helps distinguish a completed compression job from a document that is genuinely ready to submit."
        ]
      },
      "compress-pdf-to-200kb": {
        ar: "ينبغي التعامل مع 200 كيلوبايت على أنه شرط قبول للبوابة وليس مقياسًا لجودة المستند. فقد يقبل الموقع الحجم لكنه يرفض نوع الملف أو عدد الصفحات أو وجود كلمة مرور. اقرأ رسالة الرفض كاملة إذا حدثت، ولا تعاود الضغط مباشرة دون معرفة السبب. في الملفات الممسوحة، افحص الخلفية الرمادية أو السوداء الناتجة عن الماسح الضوئي؛ فقد تستهلك مساحة كبيرة دون إضافة معلومات. أما الصور الملونة والمخططات، فتحقق من أن تحويلها إلى رمادي لا يغيّر معناها. إذا كنت تجمع مستندات عدة، اضغط كل ملف على حدة أولًا ثم اتبع طريقة الدمج التي تسمح بها الجهة. احتفظ بسجل بسيط لأسماء النسخ وأحجامها لتعرف أي ملف رفعته. وعند وجود توقيع رقمي أو نموذج تفاعلي، تحقق من أثر الضغط قبل الإرسال الرسمي، لأن بعض التعديلات قد تؤثر في خصائص المستند.",
        es: "Conviene tratar los 200 KB como un requisito de aceptación del portal, no como una medida de calidad del documento. El sitio puede admitir el tamaño y aun así rechazar el formato, el número de páginas o un archivo protegido con contraseña. Si ocurre, lee el mensaje completo y no vuelvas a comprimir sin identificar la causa. En los escaneos, revisa los fondos grises u oscuros del escáner: pueden ocupar mucho espacio sin aportar información. En fotografías y gráficos en color, comprueba que pasar a escala de grises no cambie su significado. Si necesitas presentar varios documentos, comprime cada uno por separado y después sigue el método de combinación que permita el destinatario. Conserva nombres y tamaños de las versiones para saber cuál has enviado. Si hay firmas digitales o formularios interactivos, comprueba el efecto de la compresión antes de presentar el documento, porque algunos cambios pueden afectar a sus funciones.",
        en: [
          "A 200 KB ceiling is common in forms that were designed for quick uploads, but it is not a universal property of PDF files. The recipient may impose separate rules for file type, page count, password protection or naming. When an upload fails, read the full message before repeating the compression. Changing image quality will not fix a restriction that is unrelated to file size.",
          "Think about the source before changing settings. A document exported directly from a word processor often contains efficient text and vector elements. A scan of the same pages may store them as large images. If you can obtain a clean digital original, it may be a better starting point than compressing a photograph of a printed copy. Avoid scanning a document again when a reliable electronic version already exists.",
          "For multi-page paperwork, make a quick checklist of the required sections. Check that the first page identifies the document, that attachments are in the expected order and that no page is missing. If the receiving organization permits separate uploads, it may be safer to submit distinct documents rather than forcing every page into one very small file.",
          "Review the output at the scale where it will be read. A document can look sharp when zoomed out and lose thin lines or small characters when enlarged. Pay attention to financial amounts, dates, reference numbers and handwritten notes. Where color communicates a warning or category, do not convert it to grayscale simply to reduce the file.",
          "After downloading, verify the exact file size and test the PDF in another viewer. Check that forms, links and page orientation still behave as expected. Keep the original until you receive confirmation that the upload has been accepted. If you must make another attempt, start from the source copy so that repeated compression does not gradually degrade the only available version."
        ]
      },
      "merge-pdf-files-in-order": {
        ar: "عند التعامل مع طلب رسمي أو تقرير طويل، اكتب قائمة بالمستندات المطلوبة قبل الدمج، ثم ضع علامة أمام كل ملف بعد إضافته إلى الأداة. لا تعتمد على أسماء مثل scan001 وscan002 وحدها إذا كان ترتيبها غير واضح؛ افتح كل ملف سريعًا للتأكد من محتواه. إذا كان أحد المستندات يتكون من وجهين أو أكثر، فتأكد من ترتيب الصفحات الداخلية قبل الانتقال إلى الملف التالي. قد يكون من المفيد وضع صفحة الغلاف أو خطاب التقديم في البداية، لكن لا تضف صفحة فارغة لمجرد الفصل بين المرفقات ما لم تكن مطلوبة. بعد إنشاء الملف، راجع الصفحات عند نقاط الانتقال بين الملفات، لأنها أكثر المواضع التي تظهر فيها أخطاء الترتيب أو التكرار. احتفظ بنسخة من كل ملف منفصل، خاصةً إذا احتجت لاحقًا إلى استبدال مرفق واحد دون إعادة تجهيز جميع المستندات.",
        es: "Para una solicitud oficial o un informe extenso, prepara una lista de los documentos necesarios antes de unirlos y marca cada archivo al añadirlo a la herramienta. No confíes únicamente en nombres como scan001 o scan002 si no indican claramente el contenido; abre cada documento para identificarlo. Si un archivo tiene varias caras o páginas, confirma su orden interno antes de pasar al siguiente. Puede ser útil colocar una portada o una carta de presentación al principio, pero no añadas páginas vacías entre anexos salvo que sean necesarias. Después de crear el PDF, revisa las transiciones entre archivos, porque ahí aparecen con mayor frecuencia los errores de orden o duplicación. Conserva una copia de cada documento separado, especialmente si más adelante tienes que sustituir un anexo sin preparar de nuevo todos los archivos.",
        en: [
          "A useful way to plan a merge is to write the intended sequence before opening the tool. For example, an application may require a completed form, proof of identity, a certificate and then supporting evidence. Arrange the source files in that order and give each one a descriptive name. This reduces the chance of relying on a remembered sequence while selecting files.",
          "Check whether the documents have different page sizes or orientations. A portrait letter, a landscape spreadsheet and a photographed receipt can all appear in one PDF, but the transitions may look awkward. Rotate or prepare individual pages where needed before sharing the combined file. Do not crop a page simply to make it match another page if the crop would remove a reference number or signature.",
          "When a source file contains a form, links or a digital signature, understand that merging can affect interactive features and signature validity. A visible signature image is not the same thing as a cryptographically valid digital signature. For regulated or official records, follow the recipient's instructions and keep the original signed documents available.",
          "After merging, check the document at three points: the first page, every boundary between source files and the final page. Confirm the page count against your checklist. Look for repeated pages, accidental omissions, blank backs of scans and rotated attachments. A quick review of every transition is often more effective than scrolling randomly through the combined file.",
          "If you need to replace one attachment later, return to the separate source files and rebuild the PDF rather than editing the only combined copy. Keep a dated folder with the originals and a separate folder for the final submission. This makes it easier to explain which version was sent and to recreate the same order if the recipient asks for a correction."
        ]
      },
      "convert-pdf-pages-to-jpg": {
        ar: "تختلف الدقة المناسبة بحسب طريقة استخدام الصورة. فصورة ستظهر داخل رسالة أو صفحة هاتف لا تحتاج عادة إلى نفس عدد البكسلات الذي تحتاجه صفحة ستُطبع بحجم كبير. ومع ذلك، لا تخفض الدقة قبل فحص أصغر نص في الصفحة، فقد يكون رقمًا مرجعيًا أو ملاحظة مهمة. إذا كان ملف PDF يحتوي على صفحات مختلطة، مثل صفحة نصية وأخرى بها مخطط، فافحص كل نوع على حدة. احتفظ بملف PDF الأصلي لأنه يحافظ على خصائص لا تنتقل إلى JPG، مثل الروابط وبعض الحقول القابلة للتعبئة والبحث داخل النص. وعند إرسال الصور في رسالة، استخدم أسماء ملفات متسلسلة حتى لا تختلط الصفحات. إذا كانت الصفحة مائلة أو تحتوي على حواف سوداء، فصحح المصدر أولًا بدل محاولة إصلاحها بعد التصدير.",
        es: "La resolución adecuada depende del uso de la imagen. Una página que se mostrará dentro de un mensaje o en la pantalla de un móvil normalmente no necesita tantos píxeles como otra que se imprimirá en gran formato. Aun así, no reduzcas la resolución sin revisar el texto más pequeño: puede tratarse de un número de referencia o una nota importante. Si el PDF contiene páginas distintas, como una página de texto y otra con un gráfico, examina cada tipo por separado. Conserva el PDF original porque mantiene funciones que no pasan a JPG, como enlaces, algunos campos rellenables y la búsqueda de texto. Al enviar las imágenes, utiliza nombres secuenciales para que las páginas no se mezclen. Si una página está inclinada o tiene bordes negros, corrige primero el documento fuente en lugar de intentar arreglarla después de exportar.",
        en: [
          "Choose resolution according to the destination rather than selecting the largest option by default. An image shown inside a chat message or a small web panel usually needs fewer pixels than a page intended for a full-size print. However, the smallest text on the page sets a practical lower limit. Review that text before deciding that a lower resolution is acceptable.",
          "A PDF can contain a mixture of selectable text, vector diagrams and scanned photographs. When converted to JPG, all of those elements become pixels. This makes the output convenient for platforms that accept images, but it removes document features such as searchable text, clickable links and fillable form fields. Keep the PDF whenever those features matter.",
          "If you only need a few pages, avoid exporting the entire document unnecessarily. Select the relevant pages when the tool provides that option, and use clear sequential file names when saving multiple images. This helps the recipient understand the order and prevents a page from being overlooked when images are sent as separate attachments.",
          "Inspect fine lines, small print, charts, signatures and page edges after conversion. JPG uses lossy compression, so subtle artifacts may appear around sharp text or high-contrast lines. A page can look acceptable as a thumbnail and still be difficult to read when opened at full size. Compare it with the source before sharing.",
          "For documents that must remain searchable, consider keeping the PDF and using an OCR workflow when text extraction is the real requirement. OCR results should be reviewed because recognition can confuse similar characters, especially in low-quality scans. Converting to JPG is useful for visual sharing, but it is not a replacement for an accessible, structured document."
        ]
      },
      "turn-images-into-one-pdf": {
        ar: "قبل التحويل، رتب الصور في مجلد واضح وتأكد من أن كل صورة تمثل صفحة مستقلة وليست لقطة مكررة. إذا كانت الصور ملتقطة بالهاتف، فانتبه إلى الظلال وانعكاس الإضاءة والمنظور المائل؛ إذ قد تجعل المستند يبدو غير احترافي حتى لو كانت الدقة عالية. حاول التقاط الصفحة من الأعلى مباشرة مع ترك حواف صغيرة حولها، ولا تقص أجزاء من الأختام أو التوقيعات. عند جمع إيصالات بأحجام مختلفة، راجع طريقة ظهور كل صفحة في ملف PDF النهائي، فقد تختلف الهوامش بين صورة وأخرى. وإذا كنت تحتاج إلى إرسال المستند بالبريد الإلكتروني، فتحقق من حجم الملف بعد إنشائه؛ يمكن تقليل أبعاد الصور الكبيرة قبل التحويل مع الاحتفاظ بنسخها الأصلية. هذه المراجعة توفر عليك إعادة إنشاء الملف بعد اكتشاف صورة مقلوبة أو صفحة غير واضحة.",
        es: "Antes de convertir, organiza las imágenes en una carpeta clara y confirma que cada una representa una página distinta, no una captura duplicada. Si las fotografías se tomaron con un móvil, presta atención a las sombras, los reflejos y la perspectiva inclinada: pueden hacer que el documento parezca poco profesional incluso con una resolución alta. Intenta fotografiar cada página desde arriba y deja un pequeño margen alrededor; no recortes sellos ni firmas. Al reunir recibos de distintos tamaños, revisa cómo aparece cada página en el PDF final, porque los márgenes pueden variar. Si vas a enviarlo por correo electrónico, comprueba el tamaño del archivo después de crearlo. Puedes reducir las dimensiones de las imágenes grandes antes de convertirlas, pero conserva los originales. Esta revisión evita tener que reconstruir el documento al descubrir una fotografía girada o una página ilegible.",
        en: [
          "The quality of the final PDF begins with the photographs. Use even lighting, keep the camera parallel to the page and avoid shadows from your hand or phone. If the page is curved, flatten it safely before taking the picture. A high-resolution image with glare or a strong angle can be less useful than a smaller, evenly lit photograph.",
          "Prepare the page sequence before selecting files. Receipts, identity documents and application pages are easy to mix up when the camera assigns automatic file names. Rename or sort the images, then check the selection order in the tool. If a document has a front and back, make sure both sides appear in the intended sequence.",
          "Review how different image proportions fit into the PDF. A narrow receipt and a full-page letter may leave different margins. Check that no important corner is clipped and that text does not sit too close to the page edge. If the final PDF will be printed, confirm that the content fits within a normal printable area.",
          "Image-based PDFs are convenient for sharing, but they usually do not contain searchable text. Optical character recognition can create a text layer, yet it may misread small type, handwriting, stamps or low-contrast images. If search and copy functions matter, use an OCR tool and proofread its output rather than assuming the conversion created editable text.",
          "For an efficient workflow, keep a folder of original photographs and a separate copy of the generated PDF. Open the result on a second device or in another reader to check that it is not corrupt. If the file is too large, resize only oversized photographs or compress the completed PDF once, then inspect readability again before sending it."
        ]
      },
      "make-image-50kb": {
        ar: "عند تجهيز صورة لنموذج رسمي، ابدأ بمعرفة ما إذا كانت الجهة تطلب أبعادًا ثابتة أو نسبة عرض إلى ارتفاع محددة، فهذه الشروط قد تكون أهم من الحجم وحده. لا تمدد الصورة لتناسب مربعًا إذا كان ذلك يغيّر شكل الوجه أو التوقيع. استخدم قصًا متوازنًا يحافظ على العنصر الأساسي، ثم افحص الخلفية والحواف بعد التنزيل. قد تظهر آثار الضغط على شكل مربعات أو خطوط حول الكتابة، خصوصًا إذا كانت الصورة تحتوي على مستند أو توقيع. جرّب رفع الصورة إلى النموذج التجريبي إن كان متاحًا، لأن المعاينة قد تكشف مشكلة في الأبعاد أو الامتداد قبل الإرسال النهائي. إذا رفض النظام الملف، راجع رسالة الخطأ؛ فقد يكون نوع الملف أو قياسه هو السبب وليس حجمه. احتفظ بالأصل حتى لا تضطر إلى إعادة تصوير المستند.",
        es: "Al preparar una imagen para un formulario oficial, averigua si el destinatario exige dimensiones fijas o una proporción determinada, porque esas condiciones pueden ser tan importantes como el tamaño. No estires la fotografía para encajarla en un cuadrado si eso deforma un rostro o una firma. Recorta de forma equilibrada y conserva el elemento principal; después revisa el fondo y los bordes del archivo descargado. La compresión puede crear bloques o líneas alrededor de las letras, sobre todo si la imagen contiene un documento o una firma. Prueba la carga en el formulario cuando exista una vista previa: puede revelar un problema de dimensiones o extensión antes del envío definitivo. Si el sistema rechaza el archivo, lee el mensaje completo; quizá el formato o las medidas sean incorrectos y no el peso. Conserva el original para no tener que fotografiar el documento de nuevo.",
        en: [
          "Before reducing the file, read the form's image instructions carefully. Some portals specify pixel dimensions, aspect ratio, file extension and maximum size at the same time. Meeting only the 50 KB limit may still result in rejection. Record those requirements so that you can distinguish a size issue from a format or dimension issue.",
          "A signature image, identification photograph and scanned document have different quality needs. A signature requires clean, continuous strokes; a document image requires readable characters; a portrait needs enough detail to identify the subject. Do not apply the same crop or quality setting to every image simply because the upload ceiling is identical.",
          "If a photo is larger than necessary, resizing it modestly can save more data than forcing JPEG quality to a very low level. Keep the subject's proportions intact and avoid stretching. For a signature on a plain background, remove only empty margins that are genuinely unnecessary. Do not erase marks or details that the receiving organization expects to see.",
          "Inspect the downloaded image at its actual display size. Zoom in on thin strokes, printed numbers and edges. Blocky patterns, halos or broken lines are signs that compression has gone too far. A result that looks good when enlarged by the browser may still appear too small or soft inside the form's preview, so test it in context.",
          "If the portal provides a preview or validation stage, use it before the final submission. Check the displayed crop, orientation and image dimensions. Keep the original in a separate folder and give the reduced file a distinct name. If the form rejects it, change one setting at a time and compare the new result with the saved source."
        ]
      },
      "reduce-photo-to-100kb": {
        ar: "للحصول على صورة مناسبة للرفع، لا تبدأ من رقم الجودة وحده. قارن أولًا بين أبعاد الصورة الأصلية والأبعاد التي ستظهر بها على الموقع. إذا كانت الصورة بعرض آلاف البكسلات بينما ستعرض داخل مربع صغير، فقد يكون تقليل الأبعاد هو الخيار الأكثر منطقية. بعد ذلك، افحص الألوان والتفاصيل عند الحجم الحقيقي. بعض المواقع تقبل JPG فقط، وبعضها يحدد الأبعاد أو يرفض الصور ذات الامتداد غير المتوقع. وعند استخدام صورة منتج أو صورة شخصية، تأكد من أن القص لا يخفي العنصر المهم. احفظ النسخة الأصلية عالية الجودة، وسمّ النسخة المخصصة للرفع باسم مختلف. إذا رفضها الموقع رغم أن الحجم أقل من 100 كيلوبايت، فراجع نوع الملف ونسبة الأبعاد ورسالة التحقق، ولا تواصل تقليل الجودة دون معرفة السبب.",
        es: "Para preparar una imagen adecuada para la carga, no empieces únicamente por el valor de calidad. Compara primero las dimensiones originales con el tamaño al que se mostrará en el sitio. Si la fotografía tiene miles de píxeles de ancho pero aparecerá en un recuadro pequeño, reducir sus dimensiones puede ser la opción más lógica. Después revisa los colores y los detalles al tamaño real. Algunos sitios solo aceptan JPG y otros limitan las dimensiones o rechazan extensiones inesperadas. Si utilizas una foto de producto o un retrato, comprueba que el recorte no oculte el elemento principal. Conserva la versión original de alta calidad y asigna otro nombre al archivo preparado para subir. Si el portal lo rechaza aunque pese menos de 100 KB, revisa el formato, la proporción y el mensaje de validación; no sigas bajando la calidad sin saber la causa.",
        en: [
          "The most efficient order is usually to confirm the required format, resize to the dimensions actually needed and then adjust compression quality. A very large camera image may contain far more pixels than a web form can display. Reducing those dimensions can lower the file size while preserving a cleaner appearance than an extreme quality reduction.",
          "Different photographs respond differently to compression. Smooth skies and plain backgrounds may remain attractive at a smaller size, while hair, fabric, foliage and fine textures can show artifacts quickly. Images containing text or labels need extra care around sharp edges. Use a representative crop to compare settings instead of judging only a flat background.",
          "Think about the background and the transparency requirement. JPEG does not preserve transparent pixels; it replaces them with a solid background. If the destination expects a transparent product image or logo, a JPEG export may be unsuitable even when it meets the size target. Check the receiving platform's format rules before converting.",
          "A reduced image should still look natural on the page where it will appear. Review it on a phone as well as a desktop if the audience may use both. Some upload systems generate another thumbnail after receiving the file, which can introduce additional softness. Starting with sensible dimensions helps avoid repeated resizing by the platform.",
          "Keep the camera original or high-quality source in a separate folder. Repeatedly compressing an already compressed JPEG can increase blocking and color banding. If a new version is needed, return to the source and change one setting at a time. Give the upload copy a clear name so it is not mistaken for the master image."
        ]
      },
      "png-vs-webp-convert": {
        ar: "عند اختيار الصيغة، فكر فيمن سيعرض الصورة والأدوات التي ستتعامل معها بعد التحويل. لا يكفي أن يكون الملف أصغر على جهازك إذا كانت منصة النشر لا تعرض WebP أو كانت أداة التصميم اللاحقة تحتاج إلى PNG. افحص شفافية الخلفية على لون فاتح وآخر داكن، لأن الحواف شبه الشفافة قد تبدو مختلفة. كما ينبغي مقارنة الصورة بالأبعاد نفسها؛ فاختلاف حجم المعاينة قد يعطي انطباعًا غير عادل عن الجودة. احتفظ بالملف الأصلي القابل للتحرير، وجرّب النسخة المحولة في صفحة تجريبية قبل استبدال الصور المنشورة. إذا كانت الصورة تحتوي على نصوص دقيقة أو عناصر واجهة، فافحصها بالتكبير. وقد تحتاج إلى PNG للمصدر وWebP للعرض على الويب، بدلاً من فرض صيغة واحدة على جميع الاستخدامات.",
        es: "Al elegir el formato, piensa quién mostrará la imagen y qué aplicaciones la utilizarán después de convertirla. No basta con que el archivo sea más pequeño en tu equipo si la plataforma no muestra WebP o el programa de diseño posterior necesita PNG. Comprueba la transparencia sobre fondos claros y oscuros, porque los bordes semitransparentes pueden verse distintos. Compara también las imágenes con las mismas dimensiones; una vista previa de otro tamaño puede dar una impresión engañosa de la calidad. Conserva el archivo original editable y prueba la versión convertida en una página de prueba antes de sustituir imágenes publicadas. Si contiene texto pequeño o elementos de interfaz, amplíala para revisarla. Quizá te convenga guardar PNG como fuente y utilizar WebP para mostrarla en la web, en lugar de imponer un único formato a todos los usos.",
        en: [
          "Format choice is a workflow decision, not simply a contest to create the smallest file. A website may support WebP while a print workflow, editing application or older content system expects PNG. Identify where the image will be uploaded, edited, cached and reused. Keep the source format if another person may need to make future changes.",
          "Transparency deserves a separate check. Both PNG and WebP can represent transparent areas, but the appearance of soft edges may vary after conversion. Preview the result against both a light and a dark background. Look for fringes around logos, icons and cut-out product photographs. A transparent image should not acquire an unwanted colored halo.",
          "The content itself affects the best choice. Screenshots, diagrams and text-heavy illustrations have sharp transitions that reveal compression artifacts. Photographs contain more continuous tonal changes and may tolerate a lossy WebP setting better. Test the most difficult image in your collection rather than choosing settings based on a simple sample.",
          "Compare the files at the same pixel dimensions and at the size they will actually appear on the page. A smaller file is useful when the visual result remains acceptable, but a few saved kilobytes may not justify blurry labels or jagged edges. Keep notes about the chosen quality setting if you convert many related assets.",
          "Before replacing an image in a live site, test the converted file in a staging page or a local copy. Confirm that it loads, retains transparency and looks correct on mobile and desktop. Keep the original PNG as a master file so you can create another export later without accumulating quality loss from repeated conversions."
        ]
      },
      "create-qr-code-that-scans": {
        ar: "يتأثر نجاح المسح بطول البيانات أيضًا؛ فالرابط الطويل أو النص الكبير ينتج رمزًا أكثر تعقيدًا وقد يحتاج إلى مساحة أكبر. إذا كانت الوجهة صفحة ويب، فاستخدم رابطًا واضحًا وقصيرًا تملكه وتتحكم فيه، وتجنب خدمات اختصار غير موثوقة. عند الطباعة، اختبر الرمز بالحجم الفعلي وعلى نوع الورق الذي ستستخدمه، لأن اللمعان أو الطباعة الرديئة قد يصعبان القراءة. اترك مساحة فارغة حول النمط ولا تضع إطارًا أو كتابة تلامس المربعات. وعند مشاركة رمز لشبكة Wi-Fi، تحقق من اسم الشبكة ونوع الحماية وكلمة المرور قبل التوليد. إذا تغيرت البيانات بعد الطباعة، فلن يتغير الرمز القديم تلقائيًا؛ يجب إنشاء نسخة جديدة وتوزيعها. ومن الأفضل تجربة المسح قبل إنتاج عدد كبير من الملصقات أو البطاقات.",
        es: "La longitud de los datos también influye en el escaneo: un enlace muy largo o un texto extenso puede producir un patrón más complejo que necesita más espacio. Si el destino es una página web, utiliza una dirección clara y breve que controles, y evita servicios de acortamiento poco fiables. Al imprimir, prueba el código al tamaño definitivo y sobre el papel que utilizarás, porque los reflejos o una impresión deficiente pueden dificultar la lectura. Deja un margen libre alrededor del patrón y no coloques marcos o texto en contacto con los módulos. Para compartir una red Wi-Fi, comprueba el nombre, el tipo de seguridad y la contraseña antes de generar el código. Si los datos cambian después de imprimirlo, el código anterior no se actualizará automáticamente; tendrás que crear y distribuir uno nuevo. Haz una prueba antes de producir muchas etiquetas o tarjetas.",
        en: [
          "The amount of data affects the density of the QR pattern. A long web address or a large text block can create a more complex code that needs more physical space. When possible, use a short, trustworthy destination that you control. Do not shorten a sensitive link through an unfamiliar service, and remember that a QR image does not make the destination safe.",
          "The quiet zone is the clear area around the code. It helps a camera distinguish the pattern from nearby text, borders or other graphics. Do not trim that margin to make a design look tighter. Keep strong contrast between foreground and background and avoid placing decorative elements where they touch the code modules.",
          "Testing should match the real use. A code displayed on a bright phone may scan easily while the printed version fails because of glare, low ink or small dimensions. Print a sample on the actual paper or label stock, test it under ordinary lighting and try more than one phone camera before ordering a large batch.",
          "For Wi-Fi codes, verify the network name, security type and password before generation. For contact codes, check names, phone numbers and email addresses. For web links, inspect the domain and make sure it uses the intended secure address. A single incorrect character can send every scanner to the wrong place.",
          "Plan for updates. A printed QR code contains the data that was encoded when it was created; changing a page or password elsewhere does not rewrite the old image. If you control a destination page, you may be able to update the content behind a stable address. Otherwise, create a replacement code and update every printed or shared copy."
        ]
      },
      "fix-common-json-errors": {
        ar: "بعد نجاح التحقق، لا تتوقف عند ظهور أن JSON صالح نحويًا. قارن أسماء المفاتيح والحقول المطلوبة مع وثائق API أو إعدادات التطبيق الذي سيقرأ الملف. قد يقبل المحلل قيمة نصية بينما يتوقع النظام رقمًا، أو يقبل مصفوفة فارغة بينما يتطلب التطبيق عنصرًا واحدًا على الأقل. افحص كذلك الترميز والمحارف الخاصة عند نقل النصوص بين الأنظمة. لا تستخدم التعليقات أو الفواصل الإضافية إذا كنت تعمل وفق JSON القياسي، ولا تخلط بين null والنص \"null\" لأنهما قيمتان مختلفتان. قبل اعتماد التغييرات، احتفظ بنسخة من المصدر وشغّل الاختبار في البيئة المستهدفة. وإذا كان الملف طويلًا، صغّر المثال إلى الجزء الذي يسبب المشكلة مع الإبقاء على البنية الضرورية. هذا يسهل اكتشاف الخطأ دون تعريض بيانات الإنتاج أو الأسرار للخطر.",
        es: "Después de validar el archivo, no te detengas en el mensaje de que JSON es sintácticamente correcto. Compara los nombres de las propiedades y los campos obligatorios con la documentación de la API o de la aplicación que leerá el archivo. El analizador puede aceptar una cadena cuando el sistema espera un número, o permitir una matriz vacía cuando la aplicación exige al menos un elemento. Revisa también la codificación y los caracteres especiales al trasladar texto entre sistemas. No utilices comentarios ni comas adicionales en el JSON estándar, y no confundas null con la cadena de texto \"null\": son valores distintos. Antes de aceptar los cambios, guarda una copia de la fuente y ejecuta una prueba en el entorno de destino. Si el archivo es extenso, reduce el ejemplo a la parte que reproduce el fallo, manteniendo la estructura necesaria. Así será más fácil localizar el problema sin exponer secretos ni datos de producción.",
        en: [
          "A parser checks whether the document follows JSON syntax. It does not know the business rules of your application. A field may be missing, a number may be outside the allowed range or a string may use a value that the receiving system does not recognize. Treat successful formatting as one validation step, then compare the object with the API or configuration schema.",
          "Pay attention to the distinction between strings, numbers, booleans and null. The string \"42\" is not the same type as the number 42, and the string \"null\" is not the same value as the null literal. Applications often reject a structurally valid file when a value uses the wrong type. Check examples and documentation before changing data types.",
          "Unicode and escaping can create problems when JSON contains names, symbols, line breaks or quotation marks. Use double quotes around strings and escape special characters inside them. When moving data between systems, verify the text encoding and preserve characters that matter to the user. Do not replace unfamiliar characters automatically; inspect the source and expected output.",
          "If the input is large, create a small reproducible example that keeps the same nesting and the field where the error occurs. Remove unrelated records and private values, but retain the punctuation that demonstrates the issue. A minimal example is easier to inspect and safer to share with a colleague or include in a bug report.",
          "Never paste passwords, private keys, access tokens, customer records or production secrets into a public formatter. Even when a particular tool processes text locally, follow your organization's data-handling rules. Keep a backup, validate the edited result and test it with the actual software that will consume it before deploying the change."
        ]
      }
    };


    if (articleHub && (locale === "ar" || locale === "es")) {
      const slugs = Object.keys(copy);
      const hubTitle = locale === "ar" ? "المقالات والأدلة العملية" : "Artículos y guías prácticas";
      const hubIntro = locale === "ar"
        ? "شروحات عملية باللغة العربية لأعمال PDF والصور ورموز QR وبيانات JSON. اقرأ الخطوات ثم افتح الأداة المرتبطة مباشرة."
        : "Guías prácticas en español sobre PDF, imágenes, códigos QR y datos JSON. Lee los pasos y abre directamente la herramienta relacionada.";
      const art = [
        '<path d="M8 3h6l5 5v13H8z"/><path d="M14 3v5h5M11 13h5M11 17h5"/>',
        '<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v5h4M10 12h6M10 16h6"/>',
        '<path d="M5 4h9l4 4v12H5z"/><path d="M14 4v4h4M8 12h7M8 16h7"/>',
        '<rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m5 17 5-5 3 3 2-2 4 4"/>',
        '<rect x="4" y="4" width="11" height="13" rx="2"/><path d="m5 14 3-3 2 2 2-3 3 4M9 20h11V8"/>',
        '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="m5 17 5-5 3 3 2-2 4 4"/>',
        '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m5 17 5-4 3 2 3-3 3 5"/>',
        '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><path d="M14 16h6m-3-3 3 3-3 3"/>',
        '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 14v2m-4 2h2m2 0h2v2"/>',
        '<path d="M9 4C6 4 6 6 6 8v2c0 2-1 2-2 2 1 0 2 1 2 3v1c0 2 0 4 3 4M15 4c3 0 3 2 3 4v2c0 2 1 2 2 2-1 0-2 1-2 3v1c0 2 0 4-3 4"/><path d="m10 12 2 2 4-5"/>'
      ];
      const colors = ["#4f46e5","#0891b2","#7c3aed","#0f766e","#c2410c","#2563eb","#be185d","#0d9488","#4338ca","#475569"];
      const cards = slugs.map((slug, index) => {
        const item = copy[slug][locale];
        const illustration = '<span class="article-card-art" aria-hidden="true" style="--art-color:' + colors[index] + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">' + art[index] + '</svg><i></i></span>';
        return '<a class="article-card" href="' + esc(urlFor(locale, "articles/" + slug + "/index.html")) + '">' + illustration + '<span class="article-card-tag">' + (locale === "ar" ? "دليل عملي" : locale === "es" ? "Guía práctica" : "Practical guide") + '</span><strong>' + esc(item[0]) + '</strong><span class="article-card-read">' + (locale === "ar" ? "اقرأ الدليل ←" : locale === "es" ? "Leer la guía →" : "Read the guide →") + '</span></a>';
      }).join("");
      const hubBody = '<main id="main" class="article-hub" dir="' + (locale === "ar" ? "rtl" : "ltr") + '"><section class="article-hero"><span class="eyebrow">Quicktoolls</span><h1>' + esc(hubTitle) + '</h1><p>' + esc(hubIntro) + '</p></section><section class="article-grid" aria-label="' + (locale === "ar" ? "المقالات" : "Artículos") + '">' + cards + '</section></main>';
      const hubMetaTitle = hubTitle + " | Quicktoolls";
      const hubTitleStart = out.indexOf("<title>");
      const hubTitleEnd = out.indexOf("</title>", hubTitleStart);
      if (hubTitleStart >= 0 && hubTitleEnd > hubTitleStart) {
        out = out.slice(0, hubTitleStart) + "<title>" + esc(hubMetaTitle) + "</title>" + out.slice(hubTitleEnd + 8);
      }
      out = out.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(hubIntro) + '">');
      out = out.replace(/<main id="main" class="article-hub">[\s\S]*?<\/main>/, hubBody);
    }

    const footerAbout = locale === "ar" ? "من نحن" : locale === "es" ? "Acerca de" : "About";
    const footerPrivacy = locale === "ar" ? "الخصوصية" : locale === "es" ? "Privacidad" : "Privacy";
    const footerContact = locale === "ar" ? "اتصل بنا" : locale === "es" ? "Contacto" : "Contact";
    const footerTagline = locale === "ar" ? "أدوات مجانية وسهلة تعمل مباشرة في متصفحك." : locale === "es" ? "Herramientas gratuitas y sencillas que funcionan en tu navegador." : "Free, simple tools that work right in your browser.";
    if (rel.includes("articles/")) {
      const toggleLabel = locale === "ar" ? "التبديل بين الوضعين الليلي والنهاري" : locale === "es" ? "Cambiar entre modo oscuro y claro" : "Toggle dark and light mode";
      const themeButton = '<button type="button" class="icon-btn article-theme-toggle" id="theme-toggle" aria-label="' + esc(toggleLabel) + '" title="' + esc(toggleLabel) + '"><svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>';
      const languageOptions = QT_LOCALE_ORDER.map(code => '<option value="' + esc(code) + '">' + esc(QT_LOCALES[code].native) + '</option>').join('');
      const languagePicker = '<div class="nav-tools article-nav-tools"><label class="language-picker"><span class="sr-only">Language</span><select id="locale-select" data-locale-select aria-label="Language">' + languageOptions + '</select></label>' + themeButton + '</div>';
      out = out.replace("</nav>", "</nav>" + languagePicker);
      const assetPrefix = relativeHome(rel);
      if (!out.includes(assetPrefix + "theme.js")) {
        out = out.replace("</head>", '<script src="' + assetPrefix + 'theme.js"></script></head>');
      }
      if (!out.includes(assetPrefix + "ui.js")) {
        out = out.replace("</body>", '<script src="' + assetPrefix + 'ui.js"></script></body>');
      }
      out = out.replace("</style>", ".article-nav-tools{display:flex;align-items:center;gap:10px;margin-inline-start:auto}.article-theme-toggle{flex:0 0 auto}@media(max-width:650px){.article-nav-tools{width:100%;justify-content:flex-end;margin-top:10px}}\n</style>");
    }

    const footer = '<footer class="site article-site-footer"><div class="w"><p>Quicktoolls · ' + footerTagline + '</p><nav class="article-footer-links" aria-label="' + (locale === "ar" ? "روابط التذييل" : locale === "es" ? "Enlaces del pie" : "Footer links") + '"><a href="' + esc(urlFor(locale, "pages/about/index.html")) + '">' + footerAbout + '</a><a href="' + esc(urlFor(locale, "pages/privacy/index.html")) + '">' + footerPrivacy + '</a><a href="' + esc(urlFor(locale, "pages/contact/index.html")) + '">' + footerContact + '</a><a href="' + esc(hubHref) + '">' + articles + '</a></nav></div></footer>';
    out = out.replace(/<footer class="site">[\s\S]*?<\/footer>/, footer);
    if (!/<footer\b[^>]*class=["'][^"']*\barticle-site-footer\b/.test(out)) out = out.replace(/<\/body>/, footer + '</body>');

    if (articleRoute) {
      const slug = articleRoute[1];
      const toolId = toolMap[slug];
      const localized = copy[slug] && copy[slug][locale];
      const crumb = locale === "ar" ? "المقالات" : locale === "es" ? "Artículos" : "Articles";
      const label = locale === "ar" ? "دليل عملي" : locale === "es" ? "Guía práctica" : "Practical guide";
      const adText = locale === "ar"
        ? "نشكر دعمك! هذا الإعلان يساعدنا على إبقاء هذه الأداة مجانية."
        : locale === "es"
          ? "¡Gracias por apoyar! Este anuncio nos ayuda a mantener esta herramienta gratis."
          : "Thanks for your support! This ad helps us keep this tool free to use.";
      const adLabel = locale === "ar" ? "إعلان يدعم الخدمة المجانية" : locale === "es" ? "Anuncio que apoya el servicio gratuito" : "Ad supporting the free service";
      const toolLabel = locale === "ar" ? "الأداة المرتبطة بهذا الدليل" : locale === "es" ? "Herramienta relacionada con esta guía" : "Tool related to this guide";
      const toolNamesAr = ["ضغط PDF إلى 100 كيلوبايت","ضغط PDF إلى 200 كيلوبايت","دمج ملفات PDF","تحويل PDF إلى JPG","تحويل الصور إلى PDF","ضغط صورة إلى 50 كيلوبايت","ضغط صورة إلى 100 كيلوبايت","تحويل PNG إلى WebP","مولّد رموز QR","منسق JSON"];
      const toolNamesEs = ["Comprimir PDF a 100 KB","Comprimir PDF a 200 KB","Unir archivos PDF","Convertir PDF a JPG","Convertir imágenes a PDF","Comprimir imagen a 50 KB","Comprimir imagen a 100 KB","Convertir PNG a WebP","Generador de códigos QR","Formateador JSON"];
      const toolNamesEn = ["Compress PDF to 100 KB","Compress PDF to 200 KB","Merge PDF Files","PDF to JPG","Images to PDF","Compress Image to 50 KB","Compress Image to 100 KB","PNG to WebP","QR Code Generator","JSON Formatter"];
      const toolIndex = Object.keys(copy).indexOf(slug);
      const toolTitle = (locale === "ar" ? toolNamesAr : locale === "es" ? toolNamesEs : toolNamesEn)[toolIndex] || "Open tool";
      const openText = locale === "ar" ? "افتح الأداة الآن" : locale === "es" ? "Abrir herramienta" : "Open the tool";
      const toolIcon = (sourceRegistry.tools.find(item => item.id === toolId) || {}).icon || "✦";
      const articleVisual = '<div class="article-detail-art" aria-hidden="true"><span>' + esc(toolIcon) + '</span></div>';
      const mainStart = '<main class="article-detail" dir="' + (locale === "ar" ? "rtl" : "ltr") + '"><p><a href="' + esc(hubHref) + '">' + crumb + '</a></p><p class="article-label">Quicktoolls · ' + label + '</p>' + articleVisual;
      const articleText = value => locale === "ar" ? esc(value).replace(/([A-Za-z][A-Za-z0-9_./:+%-]*(?:\\s+[A-Za-z][A-Za-z0-9_./:+%-]*)*)/g, '<bdi dir="ltr">$1</bdi>') : esc(value);
      let articleBody = "";
      if (localized) {
        const title = localized[0], description = localized[1];
        const docTitle = title + " | Quicktoolls";
        const docTitleStart = out.indexOf("<title>");
        const docTitleEnd = out.indexOf("</title>", docTitleStart);
        if (docTitleStart >= 0 && docTitleEnd > docTitleStart) {
          out = out.slice(0, docTitleStart) + "<title>" + esc(docTitle) + "</title>" + out.slice(docTitleEnd + 8);
        }
        out = out.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(description) + '">');
        const ldOpen = '<script type="application/ld+json">';
        const ldStart = out.indexOf(ldOpen);
        const ldContentStart = ldStart >= 0 ? ldStart + ldOpen.length : -1;
        const ldEnd = ldContentStart >= 0 ? out.indexOf("</script>", ldContentStart) : -1;
        if (ldEnd > ldContentStart) {
          try {
            const schema = JSON.parse(out.slice(ldContentStart, ldEnd));
            schema.headline = title;
            schema.description = description;
            schema.mainEntityOfPage = urlFor(locale, rel);
            out = out.slice(0, ldContentStart) + JSON.stringify(schema) + out.slice(ldEnd);
          } catch (error) {
            /* Keep the original structured data if it cannot be parsed. */
          }
        }
        const paragraphs = Array.from({ length: 10 }, (_, index) => {
          const value = localized[index + 2];
          if (typeof value === "string" && value.trim()) return value;
          if (locale === "ar") return [
            "ابدأ دائمًا بنسخة من الملف الأصلي، ولا تعتمد على نتيجة الضغط أو التحويل قبل فتح الملف الناتج وفحصه.",
            "تحقق من نوع الملف وحجمه وأبعاده قبل البدء، واقرأ متطلبات الموقع أو الجهة التي ستستقبل الملف.",
            "استخدم الأداة وفق الخطوات الظاهرة، وانتظر اكتمال المعالجة قبل تنزيل النتيجة.",
            "افتح الملف الناتج وتأكد من أن المحتوى كامل وواضح وأن الصفحات أو الصور لم تتغير بطريقة غير مقصودة.",
            "إذا لم تحصل على النتيجة المطلوبة، غيّر إعدادًا واحدًا في كل مرة وجرّب مجددًا انطلاقًا من النسخة الأصلية.",
            "قارن الجودة والحجم والتوافق مع الجهاز أو الموقع الذي ستستخدم فيه الملف.",
            "احتفظ بالنسخة الأصلية حتى تتأكد من نجاح النتيجة وقبولها في المكان المقصود.",
            "مثال عملي: جرّب الأداة على نسخة صغيرة أولًا، ثم افحص الناتج قبل معالجة ملفات أخرى.",
            "لا تفترض أن نجاح المعالجة يعني أن الملف مناسب لكل استخدام؛ راجع متطلبات الجهة المستقبلة.",
            "تجنب حذف الأصل أو مشاركة ملفات تحتوي على معلومات خاصة قبل التأكد من سلامة النتيجة وملاءمة طريقة المشاركة."
          ][index];
          return [
            "Conserva siempre una copia del archivo original y revisa el resultado antes de utilizarlo.",
            "Comprueba el formato, el tamaño y las dimensiones requeridas por el sitio o servicio de destino.",
            "Sigue los pasos de la herramienta y espera a que el procesamiento termine antes de descargar.",
            "Abre el archivo resultante y confirma que el contenido está completo y se ve correctamente.",
            "Si el resultado no es adecuado, cambia un ajuste cada vez y vuelve a empezar desde el original.",
            "Compara la calidad, el tamaño y la compatibilidad con el dispositivo o servicio donde usarás el archivo.",
            "Guarda el original hasta confirmar que el resultado funciona y ha sido aceptado.",
            "Ejemplo: prueba primero con una copia pequeña y revisa el resultado antes de procesar más archivos.",
            "No supongas que un procesamiento correcto garantiza que el archivo cumpla todos los requisitos de destino.",
            "Evita borrar el original o compartir archivos privados antes de comprobar el resultado y el método de envío."
          ][index];
        });
        const stepTitle = locale === "ar" ? "خطوات العمل" : "Pasos de trabajo";
        const introTitle = locale === "ar" ? "متى تحتاج إلى هذه الطريقة؟" : "¿Cuándo necesitas este método?";
        const detailTitle = locale === "ar" ? "إرشادات للحصول على نتيجة أفضل" : "Consejos para obtener un mejor resultado";
        const exampleTitle = locale === "ar" ? "مثال عملي ومراجعة أخيرة" : "Ejemplo práctico y revisión final";
        const warningTitle = locale === "ar" ? "أخطاء يجب تجنبها" : "Errores que debes evitar";
        articleBody = '<h1>' + esc(title) + '</h1><p class="article-intro">' + articleText(description) + '</p><h2>' + introTitle + '</h2><p>' + articleText(paragraphs[0]) + '</p><h2>' + stepTitle + '</h2><ol>' + paragraphs.slice(1,5).map(p => '<li>' + articleText(p) + '</li>').join("") + '</ol><h2>' + detailTitle + '</h2>' + paragraphs.slice(5,8).map(p => '<p>' + articleText(p) + '</p>').join("") + '<h2>' + exampleTitle + '</h2><p>' + articleText(paragraphs[8]) + '</p><h2>' + warningTitle + '</h2><p>' + articleText(paragraphs[9]) + '</p>';
      } else {
        const originalMain = (sourceHtml.get(rel).match(/<main class="article-detail">([\s\S]*?)<\/main>/) || [,""])[1];
        articleBody = originalMain
          .replace(/<p><a href="\.\.\/">Articles<\/a>[^<]*<\/p>/, "")
          .replace(/<p class="article-label">[^<]*<\/p>/, "")
          .replace(/<p><a class="article-tool-link"[\s\S]*?<\/p>/, "");
      }
      const englishLastChecks = {
        "compress-pdf-to-100kb": "Before submitting, compare the compressed document with the instructions from the receiving organization. Some services accept one PDF per field, while others expect a single combined file; follow the stated process rather than guessing. If the file contains confidential information, use the intended secure portal and avoid sending it through an unapproved public channel. Confirm that the final file opens from the exact folder you plan to upload, then keep the source copy until the submission status is confirmed. A careful hand-off is part of document quality, not an optional extra step.",
        "compress-pdf-to-200kb": "A helpful final habit is to record the file size and page count after each successful export. This makes it easier to identify which version meets the portal requirements and prevents accidental submission of an earlier draft. If several people review the document, share the final copy with a clear version name and ask them to check the same critical fields. Do not overwrite the only original. Once the receiving service confirms acceptance, store the accepted version with the rest of the application records so it can be retrieved later.",
        "merge-pdf-files-in-order": "For a document that will be reviewed by someone else, make navigation easy. Put the most important identifying page first, use a consistent order for evidence and avoid inserting unrelated material. If a recipient provides a checklist, mirror its sequence where practical. A clear file name and a quick page-count note can also help the reviewer understand what to expect. Keep a separate copy of the individual sources so that you can correct one attachment without having to recreate or search for every document again.",
        "convert-pdf-pages-to-jpg": "Think about the people who will receive the exported images. A sequence of numbered filenames is easier to follow than a folder containing unrelated automatic names. If an image will be displayed in a presentation or on a website, preview it against the final background and at the intended dimensions. If the image will be printed, check that the resolution is adequate for the paper size. Keep the original PDF available for anyone who needs to search, copy text or access document links.",
        "turn-images-into-one-pdf": "A finished image-based PDF should be easy for another person to follow. Use a sensible file name, check that the first page explains the document when needed and avoid including unrelated photographs. If the recipient needs to search for words, tell them that the pages are images or prepare an OCR version and review it. Store the original photos separately so that you can replace a single unclear page later without losing the source material.",
        "make-image-50kb": "Treat the upload preview as the final quality test whenever the form provides one. It may display the picture smaller than your image viewer, or crop it according to a fixed frame. Check that the important content remains inside that frame and that no required edge has disappeared. If the form rejects a technically small image, record the exact message and review the accepted dimensions and extension. A disciplined check is safer than repeatedly lowering quality and hoping the next attempt works.",
        "reduce-photo-to-100kb": "Once you have a suitable result, avoid making extra edits to the reduced file. Repeated saving can introduce more compression artifacts and can make colors or fine textures look unnatural. Keep the source photo, the upload-ready copy and a note of the target dimensions in separate places. If a future platform asks for another size, create a new export from the source rather than stretching or recompressing the previous upload copy.",
        "png-vs-webp-convert": "When a site contains many images, test the conversion on a representative group rather than changing the whole library at once. Include a photograph, a transparent logo and a text-heavy graphic because each reveals different weaknesses. Check loading and appearance after the files are published, not only in the converter preview. Keep stable source filenames or update references carefully so that the page does not point to an asset that was renamed or removed.",
        "create-qr-code-that-scans": "Think about how a person will encounter the code. A poster viewed from several steps away needs a larger pattern than a code on a business card, and a code behind glass may reflect room lighting. Test the finished design in the actual environment and ask another person to scan it without explaining where the camera should point. Confirm the destination screen is readable on a phone. These simple tests are more valuable than adding decorative effects that have not been checked.",
        "fix-common-json-errors": "After syntax validation, run the smallest meaningful test in the application that consumes the data. Confirm required fields, accepted values and the expected behavior when optional values are missing. Review the final diff against the source so that an attempted syntax fix has not removed a needed property or changed a value accidentally. For configuration files, keep a known-good backup and apply changes in a controlled environment before updating production. This separates a parser success from a reliable application change."
      };
      const extension = articleExtensions[slug];
      if (extension) {
        if ((locale === "ar" || locale === "es") && extension[locale]) {
          const extraTitle = locale === "ar" ? "مراجعة إضافية قبل الاعتماد" : "Comprobaciones adicionales antes de usar el resultado";
          articleBody += '<h2>' + extraTitle + '</h2><p>' + esc(extension[locale]) + '</p>';
        } else if (locale === "en" && Array.isArray(extension.en)) {
          const extraTitles = ["Planning the task","A practical working method","Quality and compatibility checks","Common issues and decisions","Final review before sharing"];
          articleBody += extension.en.map((paragraph, index) => '<h2>' + extraTitles[index] + '</h2><p>' + esc(paragraph) + '</p>').join("");
        }
      }
      if (locale === "en" && englishLastChecks[slug]) {
        articleBody += '<h2>Before the final hand-off</h2><p>' + esc(englishLastChecks[slug]) + '</p>';
      }
      const ad = '<section class="article-support-ad" aria-label="' + esc(adLabel) + '"><strong>' + esc(adLabel) + '</strong>' + esc(adText) + '</section>';
      out = out.replace(/<main class="article-detail">[\s\S]*?<\/main>/, mainStart + articleBody + ad + '</main>');
      if (localized && locale === "es") {
        out = out.replace(/<main class="article-detail"[\s\S]*?<h1>[^<]*<\/h1>/, match => match.replace(/<h1>[^<]*<\/h1>/, '<h1>' + esc(localized[0]) + '</h1>'));
      }
      if (!localized && locale !== "en") {
        out = out.replace(/<h1>[^<]*<\/h1>/, '<h1>' + esc((sourceHtml.get(rel).match(/<h1>(.*?)<\/h1>/) || [,""])[1]) + '</h1>');
      }
    }
  }

  /* Keep the existing picker design and expose real route links without JavaScript. */
  const arabicLanguageNames = {
    en: "الإنجليزية", ar: "العربية", fr: "الفرنسية", es: "الإسبانية", de: "الألمانية",
    pt: "البرتغالية", tr: "التركية", hi: "الهندية", zh: "الصينية المبسطة", ja: "اليابانية",
    ko: "الكورية", ru: "الروسية", id: "الإندونيسية", bn: "البنغالية", ur: "الأردية"
  };
  const pickerLabel = code => locale === "ar" ? (arabicLanguageNames[code] || QT_LOCALES[code].native) : QT_LOCALES[code].native;
  const languageLinks = QT_LOCALE_ORDER.filter(code => sourceHtml.has(rel)).map(code =>
    '<a href="' + esc(urlFor(code, rel)) + '" lang="' + esc(code) + '"' + (code === locale ? ' aria-current="page"' : '') + '>' + esc(pickerLabel(code)) + '</a>'
  ).join(' · ');
  /* Keep the visible picker aligned with the reviewed locale catalog. Older
   * generated pages may still contain the retired 15-language picker. */
  const pickerOptions = QT_LOCALE_ORDER.filter(code => sourceHtml.has(rel)).map(code =>
    '<option value="' + esc(code) + '">' + esc(pickerLabel(code)) + '</option>'
  ).join('');
  out = out.replace(/(<select\b[^>]*(?:id=["']locale-select["']|data-locale-select)[^>]*>)[\s\S]*?(<\/select>)/i, '$1' + pickerOptions + '$2');
  out = out.replace(/(<label class="language-picker">[\s\S]*?<\/label>)/, '$1<noscript><span class="language-picker">' + languageLinks + '</span></noscript>');
  if (locale === "en") {
    /* build.js owns English metadata, including curated static and tool descriptions. */
    for (const pattern of [/<title>[\s\S]*?<\/title>/, /<meta name="description" content="[^"]*">/, /<meta property="og:title" content="[^"]*">/, /<meta property="og:description" content="[^"]*">/, /<meta name="twitter:title" content="[^"]*">/, /<meta name="twitter:description" content="[^"]*">/]) {
      const original = html.match(pattern);
      if (original) out = out.replace(pattern, () => original[0]);
    }
  }
  if (locale !== "en") {
    /* US Real Estate Tools is strictly English-only; strip English-only promo blocks
       and point nav/footer links cleanly up to the canonical English /real-estate-tools/. */
    out = out.replace(/<section[^>]*data-en-only-block="true"[\s\S]*?<\/section>/gi, "");
    out = out.replace(/href="((?:\.\.\/)*)real-estate-tools\/"/g, 'href="../$1real-estate-tools/"');
  }
  out = alignVisibleSchema(out, locale, rel);
  const ogLocale = OG_LOCALE[locale] || locale;
  const ogAlternates = QT_SEO_LOCALE_ORDER.filter(code => code !== locale)
    .map(code => '<meta property="og:locale:alternate" content="' + (OG_LOCALE[code] || code) + '">').join("\n");
  out = out.replace(
    /<meta property="og:locale" content="[^"]*">\n(?:<meta property="og:locale:alternate" content="[^"]*">\n)*/,
    '<meta property="og:locale" content="' + ogLocale + '">\n' + ogAlternates + "\n"
  );
  return out;
}

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

/* Remove only the obsolete locale-local vendor subtree. Older checked-in locale
 * trees contain copies from before vendor assets became shared at the root.
 * Avoid recursive tree deletion: remove files and directories bottom-up. */
function removeObsoleteVendorTree(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const child = path.join(dir, entry.name);
    if (entry.isDirectory()) removeObsoleteVendorTree(child);
    else fs.unlinkSync(child);
  }
  fs.rmdirSync(dir);
}

for (const locale of QT_LOCALE_ORDER) {
  const dir = path.join(ROOT, locale);
  const preservedTranslatedArticleLocales = new Set(["fr", "de", "pt", "tr", "zh", "ja", "ko", "ru", "id", "bn", "ur", "hi"]);

  if (locale === "en") {
    /* Localize English in place at the canonical root URLs. */
    for (const rel of htmlFiles) {
      fs.writeFileSync(path.join(ROOT, rel), localize(sourceHtml.get(rel), locale, rel), "utf8");
    }
    continue;
  }

  for (const file of runtime) {
    if (fs.existsSync(path.join(ROOT, file))) {
      copyFile(path.join(ROOT, file), path.join(dir, file));
    }
  }

  for (const folder of roots) {
    const source = path.join(ROOT, folder);
    const destination = path.join(dir, folder);
    if (!fs.existsSync(source)) continue;

    if (folder === "assets") {
      /* Heavy engines are shared from the canonical root assets directory.
         Prune only the obsolete locale-local vendor subtree before copying. */
      removeObsoleteVendorTree(path.join(destination, "vendor"));
      fs.cpSync(source, destination, {
        recursive: true,
        filter: (entry) => {
          const relative = path.relative(source, entry).split(path.sep).join("/");
          return relative !== "vendor" && !relative.startsWith("vendor/") && !relative.startsWith("real-estate");
        }
      });
    } else {
      fs.cpSync(source, destination, {
        recursive: true,
        filter: (entry) => {
          const relative = path.relative(source, entry).split(path.sep).join("/");
          // The Text Redactor has separately authored EN/AR/ES pages. Do not
          // overwrite the translated AR/ES files with the English source copy.
          if (folder === "tools" && (relative === "text-redactor" || relative.startsWith("text-redactor/"))) return false;
          return true;
        }
      });
    }
  }

  for (const rel of htmlFiles) {
    const dest = path.join(dir, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    // These locale article files are editorially translated and committed as the
    // source of truth. Do not replace them with the English source during build;
    // this keeps future builds from silently regressing article copy.
    if ((preservedTranslatedArticleLocales.has(locale) && rel.includes("articles/") && fs.existsSync(dest)) || (["ar", "es"].includes(locale) && rel === "whatsapp-chat-analyzer/index.html" && fs.existsSync(dest)) || (["ar", "es"].includes(locale) && rel === "tools/text-redactor/index.html" && fs.existsSync(dest))) continue;
    fs.writeFileSync(dest, localize(sourceHtml.get(rel), locale, rel), "utf8");
  }
}

/* Preserve legacy URLs from language trees that are no longer published.
   Each old path gets a lightweight client redirect and a canonical destination. */
/* Redirect every retired locale URL to its current canonical-language page.
   Only create a redirect when the destination page is generated in this build. */
const legacyRedirects = [
  ["en/", ""],
  ["en/categories/design/", "categories/design/"],
  ["bn/tools/word-counter/", "tools/word-counter/"],
  ["zh/tools/word-counter/", "tools/word-counter/"],
  ["ru/categories/pdf/", "categories/pdf/"],
  ["ko/tools/palette-generator/", "tools/palette-generator/"],
  ["fr/tools/pdf-extract-pages/", "tools/pdf-extract-pages/"],
  ["ko/tools/image-tool/", "tools/image-tool/"],
  ["fr/tools/word-counter/", "tools/word-counter/"],
  ["ko/tools/stopwatch-timer/", "tools/stopwatch-timer/"],
  ["zh/categories/text/", "categories/text/"],
  ["tr/tools/timestamp-converter/", "tools/timestamp-converter/"],
  ["pt/tools/age-calculator/", "tools/age-calculator/"],
  ["zh/categories/calc/", "categories/calc/"],
  ["zh/categories/conv/", "categories/conv/"],
  ["ru/categories/life/", "categories/life/"],
  ["bn/tools/base64/", "tools/base64/"],
  ["ja/tools/color-converter/", "tools/color-converter/"]
];

const redirectBase = base;
const availableRoutes = new Set(
  htmlFiles
    .filter(rel => rel !== "404.html" && rel.endsWith("index.html"))
    .map(rel => rel.replace(/index\.html$/, ""))
);

/* Build redirects for all routes in languages that are no longer published. */
const redirectsToWrite = new Map();
for (const locale of Object.keys(QT_LOCALES)) {
  if (locale !== "en" && QT_LOCALE_ORDER.includes(locale)) continue;
  for (const targetPath of availableRoutes) {
    redirectsToWrite.set(locale + "/" + targetPath, targetPath);
  }
}

/* Keep explicit historical slug mappings, but never point to a missing page. */
for (const [legacyPath, targetPath] of legacyRedirects) {
  const legacyLocale = legacyPath.split("/")[0];
  if (!QT_LOCALE_ORDER.includes(legacyLocale) && availableRoutes.has(targetPath)) {
    redirectsToWrite.set(legacyPath, targetPath);
  }
}

for (const [legacyPath, targetPath] of redirectsToWrite) {
  const legacyFile = path.join(ROOT, legacyPath, "index.html");
  const targetUrl = redirectBase + "/" + targetPath;
  fs.mkdirSync(path.dirname(legacyFile), { recursive: true });
  fs.writeFileSync(
    legacyFile,
    "<!doctype html>\n" +
      '<html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow">' +
      (base ? '<link rel="canonical" href="' + esc(targetUrl) + '">' : '') +
      '<meta http-equiv="refresh" content="0;url=' + esc(targetUrl) + '">' +
      '<title>Page moved | Quicktoolls</title></head>' +
      '<body><p>This page has moved. <a href="' + esc(targetUrl) + '">Continue to Quicktoolls</a>.</p>' +
      '<script>location.replace(' + JSON.stringify(targetUrl) + ');</script></body></html>\n',
    "utf8"
  );
}


/* Add every translated HTML route to the sitemap generated by build.js. */
if (base) {
  const sitemapPath = path.join(ROOT, "sitemap.xml");
  const existing = fs.existsSync(sitemapPath)
    ? fs.readFileSync(sitemapPath, "utf8")
    : "";
  const retiredLocalePath = /^\/(?:bn|de|fr|hi|id|ja|ko|pt|ru|tr|ur|zh)\//;
  const existingBlocks = (existing.match(/<url>[\s\S]*?<\/url>/g) || []).filter(block => {
    const match = block.match(/<loc>([\s\S]*?)<\/loc>/);
    if (!match) return false;
    try { return !retiredLocalePath.test(new URL(match[1]).pathname); }
    catch (_) { return false; }
  });
  const existingLocs = new Set(
    existingBlocks.map(block => {
      const match = block.match(/<loc>([\s\S]*?)<\/loc>/);
      return match ? match[1] : "";
    })
  );

  /* Translate only routes already approved in the primary sitemap. This prevents
     source-only HTML files from silently expanding the indexable URL set. */
  const approvedRoutes = new Set(Array.from(existingLocs).map(loc => {
    const route = base ? loc.slice(base.length + 1) : loc;
    return route.replace(/^\/+/, "");
  }));
  const pageFiles = htmlFiles.filter(rel =>
    rel !== "404.html" && rel.endsWith("index.html") &&
    approvedRoutes.has(rel.replace(/index\.html$/, ""))
  );
  const lastmodByUrl = new Map(existingBlocks.map(block => [
    visibleText((block.match(/<loc>(.*?)<\/loc>/) || [, ""])[1]),
    (block.match(/<lastmod>(.*?)<\/lastmod>/) || [, ""])[1]
  ]));
  const lastmodXml = rel => {
    const value = lastmodByUrl.get(urlFor("en", rel));
    return value ? "<lastmod>" + esc(value) + "</lastmod>" : "";
  };
  const translatedBlocks = [];

  for (const locale of QT_SEO_LOCALE_ORDER) {
    for (const rel of pageFiles) {
      const loc = urlFor(locale, rel);
      if (existingLocs.has(loc)) continue;
      existingLocs.add(loc);
      translatedBlocks.push(
        "<url><loc>" + esc(loc) + "</loc>" + lastmodXml(rel) +
        "<changefreq>monthly</changefreq><priority>0.5</priority></url>"
      );
    }
  }
  
  const header = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  fs.writeFileSync(
    sitemapPath,
    header + existingBlocks.concat(translatedBlocks).join("\n") +
    "\n</urlset>\n",
    "utf8"
  );
}
console.log(
  "Generated " + (QT_LOCALE_ORDER.length - 1) +
  " localized language trees; indexable languages: " + QT_SEO_LOCALE_ORDER.join(", ") + "."
);
