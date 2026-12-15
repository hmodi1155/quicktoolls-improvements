#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const loadRegistry = require("./load.js");
const TOOL_TRANSLATIONS = require("../tool-translations.js");
const ARTICLES = require("../seo/magazine/index.js");

const ROOT = path.resolve(__dirname, "..");
const BASE = "https://quicktoolls.com";
const PUB_DATE = "2026-12-10";
const LOCALES = ["en", "ar", "es"];
const RTL = new Set(["ar", "ur"]);
const LOCALE_NAMES = {
  en: "English", ar: "العربية", fr: "Français", es: "Español", de: "Deutsch",
  pt: "Português", tr: "Türkçe", hi: "हिन्दी", zh: "中文", ja: "日本語",
  ko: "한국어", ru: "Русский", id: "Bahasa Indonesia", bn: "বাংলা", ur: "اردو"
};

const UI = {
  en: { hubTitle: "Practical Guides & Tutorials", hubIntro: "In-depth, practical guides to solving everyday PDF, image, developer, writing, finance, and data tasks privately in your browser.", featured: "In-Depth Practical Guides", crumb: "Articles", all: "All tools", label: "Practical Guide", open: "Try the free tool", relatedTools: "Related tools", relatedArticles: "Related guides", faq: "Frequently asked questions", sources: "References & standards", read: "Read guide →", lang: "Language", theme: "Toggle theme", privacy: "Privacy", terms: "Terms", about: "About", contact: "Contact" },
  ar: { hubTitle: "أدلة ومقالات عملية", hubIntro: "شروحات عملية متعمقة لحل مشكلات ملفات PDF والصور والبرمجة والكتابة والمال والبيانات بخصوصية كاملة داخل متصفحك.", featured: "أدلة عملية متعمقة", crumb: "المقالات", all: "جميع الأدوات", label: "دليل عملي", open: "جرّب الأداة المجانية", relatedTools: "أدوات ذات صلة", relatedArticles: "مقالات ذات صلة", faq: "الأسئلة الشائعة", sources: "مصادر ومعايير موثوقة", read: "اقرأ الدليل ←", lang: "اللغة", theme: "تبديل المظهر", privacy: "الخصوصية", terms: "الشروط", about: "عن الموقع", contact: "اتصل بنا" },
  fr: { hubTitle: "Guides pratiques et tutoriels", hubIntro: "Guides pratiques détaillés pour résoudre vos tâches PDF, image, développement, rédaction et finance localement dans votre navigateur.", featured: "Guides pratiques détaillés", crumb: "Articles", all: "Tous les outils", label: "Guide pratique", open: "Ouvrir l’outil gratuit", relatedTools: "Outils associés", relatedArticles: "Guides associés", faq: "Questions fréquentes", sources: "Références et normes", read: "Lire le guide →", lang: "Langue", theme: "Changer de thème", privacy: "Confidentialité", terms: "Conditions", about: "À propos", contact: "Contact" },
  es: { hubTitle: "Guías prácticas y tutoriales", hubIntro: "Guías prácticas detalladas para resolver tareas de PDF, imágenes, desarrollo, redacción, finanzas y datos en tu navegador.", featured: "Guías prácticas detalladas", crumb: "Artículos", all: "Todas las herramientas", label: "Guía práctica", open: "Abrir herramienta gratis", relatedTools: "Herramientas relacionadas", relatedArticles: "Guías relacionadas", faq: "Preguntas frecuentes", sources: "Referencias y estándares", read: "Leer guía →", lang: "Idioma", theme: "Cambiar tema", privacy: "Privacidad", terms: "Términos", about: "Acerca de", contact: "Contacto" },
  de: { hubTitle: "Praxisanleitungen & Ratgeber", hubIntro: "Fundierte Praxisanleitungen für PDF-, Bild-, Entwickler-, Text-, Finanz- und Datenaufgaben – lokal und privat im Browser.", featured: "Vertiefende Praxisanleitungen", crumb: "Artikel", all: "Alle Tools", label: "Praxisleitfaden", open: "Kostenloses Tool öffnen", relatedTools: "Verwandte Tools", relatedArticles: "Verwandte Artikel", faq: "Häufig gestellte Fragen", sources: "Quellen & Standards", read: "Anleitung lesen →", lang: "Sprache", theme: "Design wechseln", privacy: "Datenschutz", terms: "Nutzungsbedingungen", about: "Über uns", contact: "Kontakt" },
  pt: { hubTitle: "Guias práticos e tutoriais", hubIntro: "Guias práticos detalhados para resolver tarefas de PDF, imagem, desenvolvimento, texto, finanças e dados no seu navegador.", featured: "Guias práticos detalhados", crumb: "Artigos", all: "Todas as ferramentas", label: "Guia prático", open: "Abrir ferramenta grátis", relatedTools: "Ferramentas relacionadas", relatedArticles: "Guias relacionados", faq: "Perguntas frequentes", sources: "Referências e padrões", read: "Ler guia →", lang: "Idioma", theme: "Alternar tema", privacy: "Privacidade", terms: "Termos", about: "Sobre", contact: "Contato" },
  tr: { hubTitle: "Pratik Rehberler ve Eğitimler", hubIntro: "PDF, görsel, yazılım, metin, finans ve veri görevlerini tarayıcınızda güvenle çözmeniz için kapsamlı pratik rehberler.", featured: "Kapsamlı Pratik Rehberler", crumb: "Makaleler", all: "Tüm araçlar", label: "Pratik Rehber", open: "Ücretsiz aracı aç", relatedTools: "İlgili araçlar", relatedArticles: "İlgili rehberler", faq: "Sık sorulan sorular", sources: "Kaynaklar ve standartlar", read: "Rehberi oku →", lang: "Dil", theme: "Temayı değiştir", privacy: "Gizlilik", terms: "Şartlar", about: "Hakkında", contact: "İletişim" },
  hi: { hubTitle: "व्यावहारिक गाइड और ट्यूटोरियल", hubIntro: "अपने ब्राउज़र में निजी रूप से PDF, इमेज, डेवलपर, लेखन, वित्त और डेटा कार्यों को हल करने के लिए विस्तृत व्यावहारिक गाइड।", featured: "विस्तृत व्यावहारिक गाइड", crumb: "लेख", all: "सभी टूल", label: "व्यावहारिक गाइड", open: "मुफ़्त टूल खोलें", relatedTools: "संबंधित टूल", relatedArticles: "संबंधित लेख", faq: "अक्सर पूछे जाने वाले प्रश्न", sources: "संदर्भ और मानक", read: "गाइड पढ़ें →", lang: "भाषा", theme: "थीम बदलें", privacy: "गोपनीयता", terms: "शर्तें", about: "परिचय", contact: "संपर्क" },
  zh: { hubTitle: "实用指南与教程", hubIntro: "深入实用的指南，帮助您在浏览器中私密高效地完成 PDF、图片、开发、写作、财务和数据处理任务。", featured: "深度实用指南", crumb: "文章", all: "全部工具", label: "实用指南", open: "打开免费工具", relatedTools: "相关工具", relatedArticles: "相关文章", faq: "常见问题", sources: "参考与标准", read: "阅读指南 →", lang: "语言", theme: "切换主题", privacy: "隐私政策", terms: "使用条款", about: "关于", contact: "联系我们" },
  ja: { hubTitle: "実践ガイドとチュートリアル", hubIntro: "PDF、画像、開発、文章、金融、データ処理の課題をブラウザ内で安全に解決するための実践ガイド。", featured: "実践ガイド一覧", crumb: "記事", all: "すべてのツール", label: "実践ガイド", open: "無料ツールを開く", relatedTools: "関連ツール", relatedArticles: "関連記事", faq: "よくある質問", sources: "参考資料・標準", read: "ガイドを読む →", lang: "言語", theme: "テーマ切替", privacy: "プライバシー", terms: "利用規約", about: "サイトについて", contact: "お問い合わせ" },
  ko: { hubTitle: "실용 가이드 및 튜토리얼", hubIntro: "브라우저에서 개인정보를 지키며 PDF, 이미지, 개발, 글쓰기, 금융 및 데이터 작업을 해결하는 심층 실용 가이드.", featured: "심층 실용 가이드", crumb: "아티클", all: "모든 도구", label: "실용 가이드", open: "무료 도구 열기", relatedTools: "관련 도구", relatedArticles: "관련 가이드", faq: "자주 묻는 질문", sources: "참고 자료 및 표준", read: "가이드 읽기 →", lang: "언어", theme: "테마 전환", privacy: "개인정보처리방침", terms: "이용약관", about: "소개", contact: "문의" },
  ru: { hubTitle: "Практические руководства", hubIntro: "Подробные практические статьи по работе с PDF, изображениями, кодом, текстами, финансами и данными прямо в браузере.", featured: "Подробные руководства", crumb: "Статьи", all: "Все инструменты", label: "Практическое руководство", open: "Открыть бесплатный инструмент", relatedTools: "Похожие инструменты", relatedArticles: "Похожие статьи", faq: "Частые вопросы", sources: "Источники и стандарты", read: "Читать руководство →", lang: "Язык", theme: "Сменить тему", privacy: "Конфиденциальность", terms: "Условия", about: "О сайте", contact: "Контакты" },
  id: { hubTitle: "Panduan Praktis & Tutorial", hubIntro: "Panduan praktis mendalam untuk menyelesaikan tugas PDF, gambar, developer, penulisan, keuangan, dan data secara privat di browser.", featured: "Panduan Praktis Mendalam", crumb: "Artikel", all: "Semua alat", label: "Panduan Praktis", open: "Buka alat gratis", relatedTools: "Alat terkait", relatedArticles: "Panduan terkait", faq: "Pertanyaan umum", sources: "Referensi & standar", read: "Baca panduan →", lang: "Bahasa", theme: "Ganti tema", privacy: "Privasi", terms: "Ketentuan", about: "Tentang", contact: "Kontak" },
  bn: { hubTitle: "ব্যবহারিক গাইড ও টিউটোরিয়াল", hubIntro: "ব্রাউজারে গোপনীয়তা বজায় রেখে PDF, ছবি, ডেভেলপার, লেখালেখি, অর্থনীতি ও ডেটা কাজ সমাধানের বিস্তারিত গাইড।", featured: "বিস্তারিত ব্যবহারিক গাইড", crumb: "নিবন্ধ", all: "সব টুল", label: "ব্যবহারিক গাইড", open: "বিনামূল্যে টুল খুলুন", relatedTools: "সম্পর্কিত টুল", relatedArticles: "সম্পর্কিত গাইড", faq: "সাধারণ জিজ্ঞাসা", sources: "তথ্যসূত্র ও মানদণ্ড", read: "গাইড পড়ুন →", lang: "ভাষা", theme: "থিম পরিবর্তন", privacy: "গোপনীয়তা", terms: "শর্তাবলি", about: "পরিচিতি", contact: "যোগাযোগ" },
  ur: { hubTitle: "عملی رہنما اور مضامین", hubIntro: "اپنے براؤزر میں مکمل رازداری کے ساتھ PDF، تصاویر، ڈیولپمنٹ، تحریر، مالیات اور ڈیٹا کے مسائل حل کرنے کے تفصیلی رہنما۔", featured: "تفصیلی عملی رہنما", crumb: "مضامین", all: "تمام ٹولز", label: "عملی رہنما", open: "مفت ٹول کھولیں", relatedTools: "متعلقہ ٹولز", relatedArticles: "متعلقہ مضامین", faq: "عمومی سوالات", sources: "مستند حوالہ جات", read: "مضمون پڑھیں ←", lang: "زبان", theme: "تھیم بدلیں", privacy: "رازداری", terms: "شرائط", about: "تعارف", contact: "رابطہ" }
};

const registry = loadRegistry(ROOT);
const toolById = new Map((registry.tools || []).map(t => [t.id, t]));
const articleBySlug = new Map(ARTICLES.map(a => [a.slug, a]));

function esc(v) {
  return String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function prefix(loc) { return loc === "en" ? "" : "/" + loc; }
function articleUrl(slug, loc) { return prefix(loc) + "/articles/" + slug + "/"; }
function hubUrl(loc) { return prefix(loc) + "/articles/"; }
function toolName(toolId, loc) {
  const t = toolById.get(toolId);
  if (!t) return toolId;
  if (loc === "en") return t.name;
  return TOOL_TRANSLATIONS[loc]?.tools?.[toolId]?.[0] || t.name;
}
function toolDesc(toolId, loc) {
  const t = toolById.get(toolId);
  if (!t) return "";
  if (loc === "en") return t.desc;
  return TOOL_TRANSLATIONS[loc]?.tools?.[toolId]?.[1] || t.desc;
}

const i18nCache = {};
function loadLocaleMap(loc) {
  if (loc === "en") return null;
  if (!i18nCache[loc]) {
    const file = path.join(ROOT, "seo", "magazine", "i18n", loc + ".js");
    if (!fs.existsSync(file)) throw new Error("Missing magazine locale file: " + file);
    i18nCache[loc] = require(file);
  }
  return i18nCache[loc];
}

function getLocalizedArticle(base, loc) {
  if (loc === "en") return base;
  const map = loadLocaleMap(loc);
  const locData = map[base.slug];
  if (!locData) throw new Error("Missing translation for " + loc + "/" + base.slug);
  return Object.assign({}, base, locData);
}

const MAG_STYLE = [
  ".mag{max-width:860px;margin:0 auto;padding:32px 20px 72px}",
  ".mag-hub{max-width:1100px;margin:0 auto;padding:32px 20px 72px}",
  ".mag h1,.mag-hub h1{font-size:clamp(1.85rem,4.5vw,2.65rem);line-height:1.2;letter-spacing:-.025em;margin:10px 0 16px}",
  ".mag h2{margin:30px 0 12px;font-size:clamp(1.25rem,2.6vw,1.55rem);line-height:1.3}",
  ".mag p,.mag li{line-height:1.85;font-size:1.02rem}",
  ".mag p{color:var(--muted);margin:0 0 14px}",
  ".mag .intro{font-size:1.12rem;color:var(--text)}",
  ".mag ol,.mag ul{padding-inline-start:22px;margin:12px 0 18px}",
  ".mag li{margin:8px 0;color:var(--text)}",
  ".mag-crumb{font-size:.9rem;color:var(--muted);margin:0 0 8px}",
  ".mag-crumb a{color:var(--primary);text-decoration:none}",
  ".mag-label{display:inline-block;padding:4px 12px;border-radius:999px;background:var(--primary-soft);color:var(--primary);font-size:.82rem;font-weight:700;margin:0 0 10px}",
  ".mag-cta{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:22px;margin:26px 0;border:1px solid var(--border);border-radius:18px;background:var(--surface);box-shadow:var(--shadow-sm)}",
  ".mag-cta-copy{flex:1 1 260px;min-width:0}",
  ".mag-cta h2{margin:0 0 6px;font-size:1.18rem}",
  ".mag-cta p{margin:0}",
  ".mag-cta .btn-go{display:inline-flex;align-items:center;justify-content:center;padding:12px 20px;border-radius:12px;background:var(--primary);color:#fff;font-weight:700;text-decoration:none;white-space:nowrap}",
  ".mag-cta .btn-go:hover{filter:brightness(.94)}",
  ".mag .table-wrap{overflow-x:auto;margin:16px 0 22px;border:1px solid var(--border);border-radius:12px}",
  ".mag table{width:100%;border-collapse:collapse;font-size:.95rem}",
  ".mag th,.mag td{padding:11px 14px;border-bottom:1px solid var(--border);text-align:start}",
  ".mag th{background:var(--surface-2,var(--surface));font-weight:700;color:var(--text)}",
  ".mag tr:last-child td{border-bottom:0}",
  ".mag .faq details{padding:14px 0;border-bottom:1px solid var(--border)}",
  ".mag .faq summary{cursor:pointer;font-weight:700;line-height:1.5;color:var(--text)}",
  ".mag .faq details p{margin:10px 0 0}",
  ".mag-sources{font-size:.92rem}",
  ".mag-sources a{color:var(--primary);word-break:break-word}",
  ".mag-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:16px;margin-top:24px}",
  ".mag-card{display:flex;flex-direction:column;gap:8px;padding:18px;border:1px solid var(--border);border-radius:16px;background:var(--surface);color:var(--text);text-decoration:none;transition:border-color .18s,transform .18s}",
  ".mag-card:hover{border-color:var(--primary);transform:translateY(-2px)}",
  ".mag-card strong{font-size:1.05rem;line-height:1.35}",
  ".mag-card span{color:var(--muted);font-size:.92rem;line-height:1.55}",
  ".mag-card em{margin-top:auto;font-style:normal;color:var(--primary);font-weight:700;font-size:.9rem;padding-top:6px}",
  ".mag-hero{padding:28px;border:1px solid var(--border);border-radius:20px;background:var(--surface)}",
  ".mag-footer{border-top:1px solid var(--border);background:var(--surface);padding:24px 0;margin-top:40px}",
  ".mag-footer .w{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}",
  ".mag-footer-links{display:flex;gap:16px;flex-wrap:wrap}",
  ".mag-footer-links a{color:var(--muted);text-decoration:none;font-size:.9rem}",
  ".mag-footer-links a:hover{color:var(--primary)}",
  "@media(max-width:650px){.mag-cta .btn-go{width:100%}}"
].join("");

const EN_EXTRA_STYLE = [
  ".mag h3{margin:20px 0 8px;font-size:clamp(1.06rem,2vw,1.22rem);line-height:1.35;color:var(--text)}",
  ".mag-meta-row{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;font-size:.88rem;color:var(--muted);margin:0 0 18px}",
  ".mag-meta-row span{display:inline-flex;align-items:center;gap:6px}",
  ".mag-quick{margin:18px 0 22px;padding:18px 20px;border-inline-start:4px solid var(--primary);border-radius:12px;background:var(--surface);border-top:1px solid var(--border);border-right:1px solid var(--border);border-bottom:1px solid var(--border)}",
  ".mag-quick strong{display:block;font-size:.88rem;text-transform:uppercase;letter-spacing:.04em;color:var(--primary);margin:0 0 6px}",
  ".mag-quick p{margin:0;color:var(--text);font-size:.98rem;line-height:1.7}",
  ".mag-toc{margin:20px 0 26px;padding:18px 20px;border:1px solid var(--border);border-radius:14px;background:var(--surface)}",
  ".mag-toc strong{display:block;font-size:.92rem;margin:0 0 10px;color:var(--text)}",
  ".mag-toc ol{margin:0;padding-inline-start:20px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:6px 20px}",
  ".mag-toc li{margin:0;font-size:.93rem;line-height:1.5}",
  ".mag-toc a{color:var(--primary);text-decoration:none}",
  ".mag-toc a:hover{text-decoration:underline}",
  ".mag-callout{margin:16px 0 20px;padding:14px 18px;border:1px solid var(--border);border-radius:12px;background:var(--primary-soft)}",
  ".mag-callout strong{display:block;font-size:.9rem;color:var(--primary);margin:0 0 4px}",
  ".mag-callout p{margin:0;color:var(--text);font-size:.95rem;line-height:1.65}",
  ".mag-ilink{color:var(--primary);text-decoration:underline;text-underline-offset:2px}",
  ".mag-ilink:hover{text-decoration-thickness:2px}"
].join("");

const EN_CATEGORY_NAMES = {
  pdf: "PDF Tools", image: "Image Tools", dev: "Developer Tools", text: "Text & Writing",
  calc: "Calculators", finance: "Finance", stats: "Statistics", data: "Data Conversion",
  design: "Web Design", time: "Date & Time", security: "Security & Privacy", unit: "Unit Conversion"
};

function renderRichText(text) {
  return esc(text).replace(/\[([^\]]+)\]\((\/(?:tools|articles)\/[a-z0-9\-/]+)\)/g,
    (_, label, href) => '<a class="mag-ilink" href="' + href + '">' + label + "</a>");
}

function stripLinksForCount(text) {
  return String(text || "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

function countWordsEn(art) {
  const parts = [art.title, art.intro, art.quickAnswer, art.conclusion];
  for (const sec of art.sections || []) {
    parts.push(sec.h2);
    if (Array.isArray(sec.p)) parts.push(...sec.p);
    if (Array.isArray(sec.steps)) parts.push(...sec.steps);
    if (Array.isArray(sec.bullets)) parts.push(...sec.bullets);
    if (sec.callout) parts.push(sec.callout.label, sec.callout.text);
    if (sec.table) {
      if (Array.isArray(sec.table.headers)) parts.push(...sec.table.headers);
      if (Array.isArray(sec.table.rows)) sec.table.rows.forEach(r => parts.push(...r));
    }
    if (Array.isArray(sec.sub)) {
      for (const s of sec.sub) {
        parts.push(s.h3);
        if (Array.isArray(s.p)) parts.push(...s.p);
        if (Array.isArray(s.bullets)) parts.push(...s.bullets);
        if (Array.isArray(s.steps)) parts.push(...s.steps);
      }
    }
  }
  for (const pair of art.faq || []) {
    if (Array.isArray(pair)) parts.push(pair[0], pair[1]);
  }
  const text = parts.map(stripLinksForCount).join(" ").trim();
  return text ? text.split(/\s+/).length : 0;
}

function alternateTags(pathForLocale) {
  let out = LOCALES.map(l => '<link rel="alternate" hreflang="' + l + '" href="' + BASE + pathForLocale(l) + '">').join("");
  out += '<link rel="alternate" hreflang="x-default" href="' + BASE + pathForLocale("en") + '">';
  return out;
}

function langOptions(currentLoc) {
  return LOCALES.map(l => '<option value="' + l + '"' + (l === currentLoc ? " selected" : "") + '>' + esc(LOCALE_NAMES[l]) + '</option>').join("");
}

function renderShell(loc, route, metaTitle, metaDesc, bodyHtml, alternatesHtml, schemas, ogType, extraHead) {
  const ui = UI[loc] || UI.en;
  const dir = RTL.has(loc) ? "rtl" : "ltr";
  const depth = route.split("/").filter(Boolean).length;
  const assets = "../".repeat(depth);
  const canonical = BASE + route;
  const schemaTags = schemas.map(s => '<script type="application/ld+json">' + JSON.stringify(s).replace(/</g, "\\u003c") + '</script>').join("");
  const isEnArticle = loc === "en" && ogType === "article";
  const styleBlock = isEnArticle ? MAG_STYLE + EN_EXTRA_STYLE : MAG_STYLE;
  const enHead = extraHead || "";
  return '<!doctype html><html lang="' + loc + '" dir="' + dir + '" data-locale="' + loc + '"><head>'
    + '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">'
    + '<title>' + esc(metaTitle) + '</title>'
    + '<meta name="description" content="' + esc(metaDesc) + '">'
    + '<link rel="canonical" href="' + canonical + '">'
    + alternatesHtml
    + '<meta property="og:type" content="' + ogType + '">'
    + '<meta property="og:title" content="' + esc(metaTitle) + '">'
    + '<meta property="og:description" content="' + esc(metaDesc) + '">'
    + '<meta property="og:url" content="' + canonical + '">'
    + enHead
    + '<link rel="stylesheet" href="' + assets + 'style.css">'
    + '<style>' + styleBlock + '</style>'
    + schemaTags
    + '<script src="' + assets + 'theme.js"></script>'
    + '</head><body>'
    + '<header class="site"><div class="w nav">'
    + '<a class="logo" href="' + prefix(loc) + '/"><span>Quick<b>toolls</b></span></a>'
    + '<nav class="nav-links"><a href="' + prefix(loc) + '/">' + esc(ui.all) + '</a><a href="' + hubUrl(loc) + '">' + esc(ui.crumb) + '</a></nav>'
    + '<div class="nav-tools"><label class="language-picker"><span class="sr-only">' + esc(ui.lang) + '</span>'
    + '<select id="locale-select" data-locale-select aria-label="' + esc(ui.lang) + '">' + langOptions(loc) + '</select></label>'
    + '<button type="button" class="icon-btn" id="theme-toggle" aria-label="' + esc(ui.theme) + '">◐</button></div>'
    + '</div></header>'
    + bodyHtml
    + '<footer class="mag-footer"><div class="w"><p>Quicktoolls · ' + esc(ui.crumb) + '</p>'
    + '<div class="mag-footer-links">'
    + '<a href="' + prefix(loc) + '/pages/privacy/">' + esc(ui.privacy) + '</a>'
    + '<a href="' + prefix(loc) + '/pages/terms/">' + esc(ui.terms) + '</a>'
    + '<a href="' + prefix(loc) + '/pages/about/">' + esc(ui.about) + '</a>'
    + '<a href="' + prefix(loc) + '/pages/contact/">' + esc(ui.contact) + '</a>'
    + '</div></div></footer>'
    + '<script src="' + assets + 'locales.js"></script>'
    + '<script src="' + assets + 'ui.js"></script>'
    + '<script src="' + assets + 'consent.js"></script>'
    + '</body></html>';
}

function renderArticlePage(baseArticle, loc) {
  const isEn = loc === "en";
  const art = getLocalizedArticle(baseArticle, loc);
  const ui = UI[loc] || UI.en;
  const route = articleUrl(baseArticle.slug, loc);
  const canonical = BASE + route;
  const tName = toolName(baseArticle.toolId, loc);
  const tDesc = toolDesc(baseArticle.toolId, loc);
  const tHref = prefix(loc) + "/tools/" + baseArticle.toolId + "/";

  const rawTitle = String(art.title || "").trim();
  const metaTitle = (isEn && art.metaTitle)
    ? String(art.metaTitle).trim()
    : ((rawTitle + " | Quicktoolls").length <= 68 ? rawTitle + " | Quicktoolls" : rawTitle);
  const metaDesc = String(art.meta || "").trim();
  const renderText = isEn ? renderRichText : esc;

  const sectionsHtml = (art.sections || []).map((sec, idx) => {
    let inner = "";
    if (Array.isArray(sec.p)) inner += sec.p.map(para => "<p>" + renderText(para) + "</p>").join("");
    if (Array.isArray(sec.steps)) inner += "<ol>" + sec.steps.map(st => "<li>" + renderText(st) + "</li>").join("") + "</ol>";
    if (isEn && Array.isArray(sec.bullets)) inner += "<ul>" + sec.bullets.map(b => "<li>" + renderText(b) + "</li>").join("") + "</ul>";
    if (sec.table && Array.isArray(sec.table.headers) && Array.isArray(sec.table.rows)) {
      inner += '<div class="table-wrap"><table><thead><tr>'
        + sec.table.headers.map(h => "<th>" + esc(h) + "</th>").join("")
        + "</tr></thead><tbody>"
        + sec.table.rows.map(r => "<tr>" + r.map(c => "<td>" + esc(c) + "</td>").join("") + "</tr>").join("")
        + "</tbody></table></div>";
    }
    if (isEn && Array.isArray(sec.sub)) {
      inner += sec.sub.map(sub => {
        let sHtml = "<h3>" + esc(sub.h3) + "</h3>";
        if (Array.isArray(sub.p)) sHtml += sub.p.map(para => "<p>" + renderText(para) + "</p>").join("");
        if (Array.isArray(sub.bullets)) sHtml += "<ul>" + sub.bullets.map(b => "<li>" + renderText(b) + "</li>").join("") + "</ul>";
        if (Array.isArray(sub.steps)) sHtml += "<ol>" + sub.steps.map(st => "<li>" + renderText(st) + "</li>").join("") + "</ol>";
        return sHtml;
      }).join("");
    }
    if (isEn && sec.callout && sec.callout.text) {
      inner += '<aside class="mag-callout"><strong>' + esc(sec.callout.label || "Practical tip") + "</strong><p>" + renderText(sec.callout.text) + "</p></aside>";
    }
    const h2Tag = isEn ? '<h2 id="sec-' + (idx + 1) + '">' + esc(sec.h2) + "</h2>" : "<h2>" + esc(sec.h2) + "</h2>";
    return "<section>" + h2Tag + inner + "</section>";
  }).join("");

  const faqPairs = Array.isArray(art.faq) ? art.faq.filter(p => Array.isArray(p) && p[0] && p[1]) : [];
  const faqHtml = faqPairs.length
    ? '<section><h2' + (isEn ? ' id="faq"' : "") + '>' + esc(ui.faq) + '</h2><div class="faq">'
      + faqPairs.map(([q, a]) => "<details><summary>" + esc(q) + "</summary><p>" + esc(a) + "</p></details>").join("")
      + "</div></section>"
    : "";

  const relToolsHtml = (baseArticle.relatedTools || []).filter(id => toolById.has(id)).map(id =>
    '<li><a href="' + prefix(loc) + "/tools/" + esc(id) + '/">' + esc(toolName(id, loc)) + "</a></li>"
  ).join("");

  const relArtHtml = (baseArticle.relatedArticles || []).filter(s => articleBySlug.has(s)).map(slug => {
    const target = getLocalizedArticle(articleBySlug.get(slug), loc);
    return '<li><a href="' + articleUrl(slug, loc) + '">' + esc(target.title) + "</a></li>";
  }).join("");

  const sourcesHtml = (baseArticle.sources || []).length
    ? '<section class="mag-sources"><h2>' + esc(ui.sources) + "</h2><ul>"
      + baseArticle.sources.map(s => '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + "</a></li>").join("")
      + "</ul></section>"
    : "";

  const ctaCard = '<aside class="mag-cta"><div class="mag-cta-copy"><h2>' + esc(tName) + "</h2><p>" + esc(tDesc) + '</p></div><a class="btn-go" href="' + tHref + '">' + esc(ui.open) + "</a></aside>";

  let enMetaRow = "";
  let enQuickHtml = "";
  let enTocHtml = "";
  let wordCount = 0;
  let extraHead = "";
  if (isEn) {
    wordCount = countWordsEn(art);
    const readMins = Math.max(3, Math.ceil(wordCount / 210));
    const catName = EN_CATEGORY_NAMES[baseArticle.category] || "Practical Guide";
    enMetaRow = '<div class="mag-meta-row"><span>' + esc(catName) + "</span><span>·</span><span>" + readMins + ' min read</span><span>·</span><span>Updated <time datetime="' + PUB_DATE + '">Dec 10, 2026</time></span><span>·</span><span>100% browser-based</span></div>';
    if (art.quickAnswer) {
      enQuickHtml = '<div class="mag-quick"><strong>Quick answer</strong><p>' + renderRichText(art.quickAnswer) + "</p></div>";
    }
    const tocItems = (art.sections || []).map((sec, idx) => '<li><a href="#sec-' + (idx + 1) + '">' + esc(sec.h2) + "</a></li>");
    if (faqPairs.length) tocItems.push('<li><a href="#faq">' + esc(ui.faq) + "</a></li>");
    if (tocItems.length >= 3) {
      enTocHtml = '<nav class="mag-toc" aria-label="Table of contents"><strong>In this guide</strong><ol>' + tocItems.join("") + "</ol></nav>";
    }
    const ogImg = BASE + "/assets/og.png";
    const depth = route.split("/").filter(Boolean).length;
    const assets = "../".repeat(depth);
    extraHead = '<link rel="icon" href="' + assets + 'assets/favicon.svg" type="image/svg+xml">'
      + '<meta property="og:site_name" content="Quicktoolls">'
      + '<meta property="og:locale" content="en_US">'
      + '<meta property="og:image" content="' + ogImg + '">'
      + '<meta property="og:image:alt" content="' + esc(rawTitle) + '">'
      + '<meta property="article:published_time" content="' + PUB_DATE + '">'
      + '<meta property="article:modified_time" content="' + PUB_DATE + '">'
      + '<meta name="twitter:card" content="summary_large_image">'
      + '<meta name="twitter:title" content="' + esc(metaTitle) + '">'
      + '<meta name="twitter:description" content="' + esc(metaDesc) + '">'
      + '<meta name="twitter:image" content="' + ogImg + '">';
  }

  const body = '<main class="mag">'
    + '<p class="mag-crumb"><a href="' + prefix(loc) + '/">Quicktoolls</a> / <a href="' + hubUrl(loc) + '">' + esc(ui.crumb) + "</a></p>"
    + '<span class="mag-label">' + esc(ui.label) + "</span>"
    + "<h1>" + esc(rawTitle) + "</h1>"
    + enMetaRow
    + '<p class="intro">' + renderText(art.intro) + "</p>"
    + enQuickHtml
    + ctaCard
    + enTocHtml
    + sectionsHtml
    + faqHtml
    + '<section><h2>' + esc(ui.open) + "</h2><p>" + renderText(art.conclusion) + "</p>" + ctaCard + "</section>"
    + (relToolsHtml ? "<section><h2>" + esc(ui.relatedTools) + "</h2><ul>" + relToolsHtml + "</ul></section>" : "")
    + (relArtHtml ? "<section><h2>" + esc(ui.relatedArticles) + "</h2><ul>" + relArtHtml + "</ul></section>" : "")
    + sourcesHtml
    + "</main>";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: rawTitle,
    description: metaDesc,
    inLanguage: loc,
    datePublished: PUB_DATE,
    dateModified: PUB_DATE,
    mainEntityOfPage: canonical,
    author: { "@type": "Organization", name: "Quicktoolls" },
    publisher: isEn
      ? { "@type": "Organization", name: "Quicktoolls", logo: { "@type": "ImageObject", url: BASE + "/assets/icon.svg" } }
      : { "@type": "Organization", name: "Quicktoolls" }
  };
  if (isEn) {
    articleSchema.image = BASE + "/assets/og.png";
    articleSchema.wordCount = wordCount;
    articleSchema.articleSection = EN_CATEGORY_NAMES[baseArticle.category] || "Practical Guide";
    if (baseArticle.keyword) articleSchema.keywords = baseArticle.keyword;
  }

  const schemas = [
    articleSchema,
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Quicktoolls", item: BASE + prefix(loc) + "/" },
        { "@type": "ListItem", position: 2, name: ui.crumb, item: BASE + hubUrl(loc) },
        { "@type": "ListItem", position: 3, name: rawTitle, item: canonical }
      ]
    }
  ];
  if (faqPairs.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: loc,
      mainEntity: faqPairs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a }
      }))
    });
  }

  return renderShell(loc, route, metaTitle, metaDesc, body, alternateTags(l => articleUrl(baseArticle.slug, l)), schemas, "article", extraHead);
}

function renderNewHub(loc) {
  const ui = UI[loc] || UI.en;
  const route = hubUrl(loc);
  const cards = ARTICLES.map(base => {
    const art = getLocalizedArticle(base, loc);
    return '<a class="mag-card" href="' + articleUrl(base.slug, loc) + '">'
      + "<strong>" + esc(art.title) + "</strong>"
      + "<span>" + esc(art.meta) + "</span>"
      + "<em>" + esc(ui.read) + "</em></a>";
  }).join("");
  const body = '<main class="mag-hub"><section class="mag-hero"><h1>' + esc(ui.hubTitle) + "</h1><p>" + esc(ui.hubIntro) + '</p></section><section class="mag-grid">' + cards + "</section></main>";
  const schemas = [{
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: ui.hubTitle,
    description: ui.hubIntro,
    inLanguage: loc,
    url: BASE + route
  }];
  return renderShell(loc, route, ui.hubTitle + " | Quicktoolls", ui.hubIntro, body, alternateTags(l => hubUrl(l)), schemas, "website");
}

function enhanceExistingHub(loc) {
  const file = path.join(ROOT, hubUrl(loc).slice(1), "index.html");
  if (!fs.existsSync(file)) return;
  let html = fs.readFileSync(file, "utf8");
  const ui = UI[loc] || UI.en;

  // Update hub hreflang alternates to be reciprocal across all 15 locales
  html = html.replace(/<link\b(?=[^>]*\brel=["']alternate["'])(?=[^>]*\bhreflang=)[^>]*>\s*/gi, "");
  html = html.replace(/<\/head>/i, alternateTags(l => hubUrl(l)) + "</head>");

  // Update language picker to expose all 15 localized article hubs
  html = html.replace(/(<select\b[^>]*(?:id=["']locale-select["']|data-locale-select)[^>]*>)[\s\S]*?(<\/select>)/gi,
    (_, start, end) => start + langOptions(loc) + end);

  // Inject Featured Practical Guides section cleanly (idempotent)
  html = html.replace(/<section class="mag-featured"[\s\S]*?<\/section>/g, "");
  const cards = ARTICLES.map(base => {
    const art = getLocalizedArticle(base, loc);
    return '<article class="article-card"><a class="article-card-main" href="' + articleUrl(base.slug, loc) + '">'
      + "<strong>" + esc(art.title) + "</strong>"
      + '<span class="article-card-desc">' + esc(art.meta) + "</span></a></article>";
  }).join("\n");
  const block = '<section class="mag-featured" style="margin-top:34px"><h2>' + esc(ui.featured) + '</h2><div class="article-grid">' + cards + "</div></section>";
  html = html.replace(/<\/main>/i, block + "</main>");
  fs.writeFileSync(file, html, "utf8");
}

function updateSitemap(newRoutes) {
  const sitemapPath = path.join(ROOT, "sitemap.xml");
  if (!fs.existsSync(sitemapPath)) return;
  let xml = fs.readFileSync(sitemapPath, "utf8");
  const existingLocs = new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]));
  const toAdd = [];
  for (const route of newRoutes) {
    const locUrl = BASE + route;
    if (existingLocs.has(locUrl)) continue;
    existingLocs.add(locUrl);
    const isHub = route.endsWith("/articles/");
    toAdd.push("<url><loc>" + locUrl + "</loc><lastmod>" + PUB_DATE + "</lastmod><changefreq>" + (isHub ? "weekly" : "monthly") + "</changefreq><priority>" + (isHub ? "0.7" : "0.7") + "</priority></url>");
  }
  if (toAdd.length) {
    xml = xml.replace("</urlset>", toAdd.join("\n") + "\n</urlset>");
    fs.writeFileSync(sitemapPath, xml, "utf8");
  }
}

function main() {
  const enOnly = process.argv.includes("--en-only");
  const targetLocales = enOnly ? ["en"] : LOCALES;
  const existingHubs = new Set(["en", "ar", "es"]);
  const generatedRoutes = [];
  let articlePages = 0;
  let newHubs = 0;

  for (const loc of targetLocales) {
    for (const base of ARTICLES) {
      const route = articleUrl(base.slug, loc);
      const file = path.join(ROOT, route.slice(1), "index.html");
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, renderArticlePage(base, loc), "utf8");
      generatedRoutes.push(route);
      articlePages++;
    }
    if (existingHubs.has(loc)) {
      enhanceExistingHub(loc);
    } else {
      const route = hubUrl(loc);
      const file = path.join(ROOT, route.slice(1), "index.html");
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, renderNewHub(loc), "utf8");
      generatedRoutes.push(route);
      newHubs++;
    }
  }

  if (!enOnly) updateSitemap(generatedRoutes);
  console.log("Magazine build complete (" + (enOnly ? "en-only" : "all locales") + "): " + ARTICLES.length + " articles × " + targetLocales.length + " locale(s) = " + articlePages + " pages + " + newHubs + " new locale hubs.");
}

if (require.main === module) main();
module.exports = { ARTICLES, LOCALES, articleUrl, hubUrl, renderArticlePage };
