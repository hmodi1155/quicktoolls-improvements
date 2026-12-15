#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const loadRegistry = require("./load.js");
const TOOL_TRANSLATIONS = require("../tool-translations.js");
const CONTENT_TRANSLATIONS = require("../content-translations.js");
const publishedRoutes = require("../seo/published-article-routes.json");
// Every article lastmod in the saved live snapshot is 2026-12-04, not a build/publication date.
const published = { origin: "https://quicktoolls.com", routes: publishedRoutes, lastmod: Object.fromEntries(publishedRoutes.map(route => [route, "2026-12-04"])) };
const ROOT = path.resolve(__dirname, "..");
const BASE = "https://quicktoolls.com";
const registry = loadRegistry(ROOT);
const tools = registry.tools || [];
const sourceContent = registry.content || {};

// This snapshot is a preservation boundary, NOT permission to expand from the registry.
// Add a route only through an explicit editorial/publication review, never automatically.
if (published.origin !== BASE || !Array.isArray(published.routes)) throw new Error("Invalid published article allowlist");
const routes = new Set(published.routes);
if (routes.size !== published.routes.length) throw new Error("Duplicate published article routes");
const routePattern = /^\/(?:([a-z]{2})\/)?articles\/(?:([a-z0-9-]+)\/)?$/;
for (const route of routes) {
  const match = route.match(routePattern);
  if (!match || !["en", "ar", "es"].includes(match[1] || "en")) throw new Error("Unsupported published article route: " + route);
}
const existing = {
  "compress-pdf-to-100kb": "compress-pdf-to-100kb",
  "compress-pdf-to-200kb": "compress-pdf-to-200kb",
  "merge-pdf-files-in-order": "pdf-merge",
  "convert-pdf-pages-to-jpg": "pdf-to-jpg",
  "turn-images-into-one-pdf": "images-to-pdf",
  "make-image-50kb": "compress-image-to-50kb",
  "reduce-photo-to-100kb": "compress-image-to-100kb",
  "png-vs-webp-convert": "png-to-webp",
  "create-qr-code-that-scans": "qr-code-generator",
  "fix-common-json-errors": "json-formatter"
};
const slugByTool = Object.fromEntries(Object.entries(existing).map(([slug, id]) => [id, slug]));
const articleSlug = id => slugByTool[id] || id;
const prefix = locale => locale === "en" ? "" : "/" + locale;
const articleRoute = (id, locale) => prefix(locale) + "/articles/" + articleSlug(id) + "/";
const hubRoute = locale => routes.has(prefix(locale) + "/articles/") ? prefix(locale) + "/articles/" : "/articles/";
const locales = ["en", "es", "ar"];
const localeLabels = { en: "English", ar: "العربية", es: "Español" };
const copy = {
  en: { hubTitle: "Tools & How-to Guides", hubIntro: "Practical guides to selected Quicktoolls tools, with instructions, examples and limitations.", crumb: "Articles", label: "Practical tool guide", steps: "How to use this tool", audience: "Who this tool helps", example: "A practical example", limits: "Limitations and things to check", related: "Related tools", faq: "Frequently asked questions", open: "Open the free tool", all: "All tools", language: "Language", theme: "Toggle theme", what: "What does this tool do?", support: "Thanks for your support! This ad helps us keep this tool free to use.", ad: "Ad supporting the free service" },
  ar: { hubTitle: "مقالات وأدلة استخدام الأدوات", hubIntro: "أدلة عملية لأدوات مختارة من Quicktoolls، مع خطوات الاستخدام والأمثلة والقيود.", crumb: "المقالات", label: "دليل استخدام الأداة", steps: "طريقة استخدام الأداة", audience: "لمن تفيد هذه الأداة", example: "مثال عملي", limits: "القيود والنقاط التي يجب مراجعتها", related: "أدوات ذات صلة", faq: "الأسئلة الشائعة", open: "افتح الأداة المجانية", all: "جميع الأدوات", language: "اللغة", theme: "تبديل المظهر", what: "ما الذي تفعله الأداة؟", support: "نشكر دعمك! هذا الإعلان يساعدنا على إبقاء هذه الأداة مجانية.", ad: "إعلان يدعم الخدمة المجانية" },
  es: { hubTitle: "Artículos y guías de herramientas", hubIntro: "Guías prácticas de herramientas seleccionadas de Quicktoolls, con instrucciones, ejemplos y limitaciones.", crumb: "Artículos", label: "Guía práctica de la herramienta", steps: "Cómo utilizar la herramienta", audience: "A quién puede ayudar", example: "Ejemplo práctico", limits: "Limitaciones y comprobaciones", related: "Herramientas relacionadas", faq: "Preguntas frecuentes", open: "Abrir la herramienta gratis", all: "Todas las herramientas", language: "Idioma", theme: "Cambiar tema", what: "¿Qué hace esta herramienta?", support: "¡Gracias por apoyar! Este anuncio nos ayuda a mantener esta herramienta gratis.", ad: "Anuncio que apoya el servicio gratuito" },
  hi: { hubTitle: "टूल और उपयोग गाइड", hubIntro: "चुने हुए Quicktoolls टूल की उपयोग गाइड, उदाहरण और सीमाएँ।", crumb: "लेख", label: "टूल उपयोग गाइड", steps: "इस टूल का उपयोग कैसे करें", audience: "यह टूल किसके लिए उपयोगी है", example: "एक व्यावहारिक उदाहरण", limits: "सीमाएँ और जाँचने योग्य बातें", related: "संबंधित टूल", faq: "अक्सर पूछे जाने वाले प्रश्न", open: "मुफ़्त टूल खोलें", all: "सभी टूल", language: "भाषा", theme: "थीम बदलें", what: "यह टूल क्या करता है?", support: "आपके सहयोग के लिए धन्यवाद! यह विज्ञापन सेवा को मुफ़्त रखने में मदद करता है।", ad: "मुफ़्त सेवा के समर्थन में विज्ञापन" }
};
function esc(value) { return String(value == null ? "" : value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function text(value) { return String(value || "").replace(/<[^>]*>/g, " ").replace(/&#(x[0-9a-f]+|\d+);/gi, (_, n) => String.fromCodePoint(n[0].toLowerCase() === "x" ? parseInt(n.slice(1), 16) : Number(n))).replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim(); }
function list(value) { return (Array.isArray(value) ? value : String(value || "").split("|")).filter(x => typeof x === "string" && x.trim()); }
function toolMetadata(tool, locale) {
  if (locale === "en") return { name: tool.name, desc: tool.desc };
  const pair = TOOL_TRANSLATIONS[locale]?.tools?.[tool.id];
  if (!pair?.[0] || !pair?.[1]) throw new Error("Missing localized article metadata: " + locale + "/" + tool.id);
  return { name: pair[0], desc: pair[1] };
}
function editorial(tool, locale) { return locale === "en" ? sourceContent[tool.id] || {} : CONTENT_TRANSLATIONS[locale]?.[tool.id] || {}; }
function articleLocales(id) { return locales.filter(locale => routes.has(articleRoute(id, locale))); }
function alternateLinks(id) {
  const available = id ? articleLocales(id).map(locale => [locale, articleRoute(id, locale)]) : locales.filter(locale => routes.has(prefix(locale) + "/articles/")).map(locale => [locale, prefix(locale) + "/articles/"]);
  let html = available.map(([locale, route]) => '<link rel="alternate" hreflang="' + locale + '" href="' + BASE + route + '">').join("");
  const english = available.find(([locale]) => locale === "en");
  if (english) html += '<link rel="alternate" hreflang="x-default" href="' + BASE + english[1] + '">';
  return html;
}
function languageOptions(id) { return (id ? articleLocales(id) : locales.filter(locale => routes.has(prefix(locale) + "/articles/"))).map(locale => '<option value="' + locale + '">' + localeLabels[locale] + '</option>').join(""); }
const style = '.guide,.article-hub{max-width:1000px;margin:auto;padding:36px 20px 72px}.guide{max-width:900px}.guide h1,.article-hub h1{font-size:clamp(2rem,5vw,2.8rem);line-height:1.2}.guide p,.guide li{line-height:1.85}.guide p,.article-card-desc{color:var(--muted)}.guide section{margin:28px 0}.guide .intro{font-size:1.12rem}.guide details{padding:14px 0;border-bottom:1px solid var(--border)}.guide summary{cursor:pointer;font-weight:700}.support{padding:16px;border:1px dashed var(--border);border-radius:14px;text-align:center}.article-tool-launch{padding:24px;border:1px solid var(--border);border-radius:18px;background:var(--surface)}.article-tool-icon{display:inline-flex;padding:12px 18px;border-radius:12px;background:var(--primary);color:#fff;text-decoration:none;font-weight:700}.article-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:16px;margin-top:26px}.article-card{padding:18px;border:1px solid var(--border);border-radius:18px;background:var(--surface)}.article-card-main{display:flex;flex-direction:column;gap:12px;color:inherit;text-decoration:none}.article-art{width:88px;height:76px}.article-hero{padding:24px;border:1px solid var(--border);border-radius:20px;background:var(--surface)}';
function articleIllustration(tool,locale){
  const id=String(tool.id||"tool"), hash=Array.from(id).reduce((n,ch)=>((n*31)+ch.charCodeAt(0))>>>0,7);
  const hue=hash%360, hue2=(hue+52)%360, cat=tool.cat||"text";
  let glyph="";
  if(cat==="pdf") glyph='<path d="M31 15h25l12 12v34H31z" fill="#fff" stroke="#64748b" stroke-width="2"/><path d="M56 15v13h12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><path d="M39 38h21M39 46h21M39 54h14" stroke="#64748b" stroke-width="3" stroke-linecap="round"/><rect x="8" y="42" width="28" height="20" rx="6" fill="#ef4444"/><text x="22" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">PDF</text>';
  else if(cat==="image") glyph='<rect x="24" y="14" width="48" height="48" rx="8" fill="#fff" stroke="#64748b" stroke-width="2"/><circle cx="58" cy="28" r="5" fill="#f59e0b"/><path d="M28 54 42 38l9 9 8-8 9 15z" fill="#22c55e"/><path d="M13 24h17M13 31h11" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>';
  else if(cat==="dev") glyph='<rect x="18" y="16" width="60" height="46" rx="9" fill="#0f172a"/><path d="m39 30-9 9 9 9M57 30l9 9-9 9M52 27l-8 24" stroke="#67e8f9" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  else if(cat==="calc") glyph='<rect x="23" y="10" width="50" height="58" rx="9" fill="#fff" stroke="#64748b" stroke-width="2"/><rect x="31" y="18" width="34" height="11" rx="3" fill="#dbeafe"/><g fill="#6366f1"><rect x="31" y="36" width="8" height="8" rx="2"/><rect x="45" y="36" width="8" height="8" rx="2"/><rect x="59" y="36" width="8" height="8" rx="2"/><rect x="31" y="50" width="8" height="8" rx="2"/><rect x="45" y="50" width="8" height="8" rx="2"/><rect x="59" y="50" width="8" height="8" rx="2"/></g>';
  else if(cat==="time") glyph='<circle cx="48" cy="39" r="27" fill="#fff" stroke="#64748b" stroke-width="2.5"/><path d="M48 23v17l12 8" stroke="#0ea5e9" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M38 8h20" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>';
  else if(cat==="design") glyph='<path d="M48 12c-19 0-34 13-34 30 0 13 9 23 22 23h6c5 0 8-5 5-9-3-4 0-8 5-8h8c11 0 18-8 18-18 0-10-13-18-30-18z" fill="#fff" stroke="#64748b" stroke-width="2"/><circle cx="32" cy="32" r="4" fill="#ef4444"/><circle cx="47" cy="24" r="4" fill="#f59e0b"/><circle cx="63" cy="32" r="4" fill="#22c55e"/>';
  else if(cat==="conv") glyph='<path d="M20 25h48M59 16l9 9-9 9M76 52H28M37 43l-9 9 9 9" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="48" cy="39" r="29" fill="none" stroke="#64748b" stroke-width="2"/>';
  else if(cat==="data") glyph='<rect x="17" y="17" width="62" height="45" rx="7" fill="#fff" stroke="#64748b" stroke-width="2"/><path d="M17 31h62M37 31v31M58 31v31M17 46h62" stroke="#94a3b8" stroke-width="2"/><rect x="21" y="21" width="54" height="6" rx="2" fill="#22c55e"/>';
  else glyph='<rect x="20" y="14" width="56" height="50" rx="9" fill="#fff" stroke="#64748b" stroke-width="2"/><path d="M31 28h34M31 38h34M31 48h23" stroke="#6366f1" stroke-width="3" stroke-linecap="round"/><circle cx="66" cy="56" r="9" fill="#22c55e"/><path d="m62 56 3 3 5-6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>';
  const labels={"compress-image-to-50kb":"50KB","compress-image-to-100kb":"100KB","word-counter":"123","case-converter":"Aa","text-diff":"±","json-formatter":"{}","base64":"64","url-codec":"URL","password-generator":"•••","pdf-merge":"PDF+","pdf-page-numbers":"1 2 3","pdf-watermark":"WM","pdf-to-jpg":"JPG","images-to-pdf":"IMG","qr-code-generator":"QR","png-to-webp":"WEBP","sql-formatter":"SQL","xml-formatter":"XML","html-minifier":"HTML","css-minifier":"CSS","image-resizer":"↔","image-crop-rotate":"↻","image-watermark":"WM","sign-pdf":"✎","ocr-pdf":"OCR"}; const label=labels[id]||String(id).replace(/[^a-z0-9]/gi,"").slice(0,5).toUpperCase();
  return '<svg class="article-art" viewBox="0 0 96 76" role="img" aria-label="'+esc(toolMetadata(tool,locale||"en").name)+'" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g-'+esc(id)+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl('+hue+' 85% 94%)"/><stop offset="1" stop-color="hsl('+hue2+' 85% 88%)"/></linearGradient></defs><rect x="1" y="1" width="94" height="74" rx="16" fill="url(#g-'+esc(id)+')"/><circle cx="79" cy="15" r="7" fill="hsl('+hue+' 78% 70%)" opacity=".55"/><circle cx="13" cy="63" r="5" fill="hsl('+hue2+' 78% 62%)" opacity=".45"/>'+glyph+'<rect x="58" y="55" width="32" height="15" rx="5" fill="#fff" stroke="hsl('+hue+' 55% 65%)"/><text x="74" y="65.5" text-anchor="middle" font-size="7" font-weight="800" fill="#334155">'+esc(label)+'</text></svg>';
}
function illustration(tool, locale = "en") { return articleIllustration(tool, locale); }
const hindiArticleExtras = {
  "compress-image-to-50kb": {
    tips: "50 KB की सीमा वाले ऑनलाइन फ़ॉर्म के लिए पहले फोटो को सही अनुपात में क्रॉप करें। चेहरे या दस्तावेज़ का ज़रूरी हिस्सा बीच में रखें और डाउनलोड के बाद फ़ाइल का वास्तविक आकार जाँचें।",
    workflow: "अगर पोर्टल 50 KB से बड़ी फ़ाइल अस्वीकार करता है, तो पहले 50 KB वाला परिणाम आज़माएँ। अक्षर या चेहरा धुंधला दिखे तो मूल फोटो से दोबारा शुरू करें; बार-बार संपीड़ित की गई कॉपी इस्तेमाल न करें।",
    privacy: "यह टूल इमेज को ब्राउज़र में प्रोसेस करता है। पहचान-पत्र या निजी फोटो चुनते समय डाउनलोड की गई कॉपी सही फ़ोल्डर में रखें और सार्वजनिक या साझा कंप्यूटर पर फ़ाइल खुली न छोड़ें।"
  },
  "compress-image-to-100kb": {
    tips: "100 KB की सीमा के लिए फोटो का विषय और पढ़ने योग्य विवरण बनाए रखें। अनावश्यक खाली किनारे हटाने से गुणवत्ता बहुत कम किए बिना फ़ाइल छोटी हो सकती है।",
    workflow: "पहले 100 KB वाला परिणाम डाउनलोड करें और उसे उसी फ़ॉर्म या वेबसाइट पर जाँचें जहाँ भेजना है। यदि पोर्टल फिर भी मना करे, तो उसकी बताई गई अधिकतम चौड़ाई, ऊँचाई और फ़ॉर्मैट की शर्तें देखें।",
    privacy: "इमेज ब्राउज़र में प्रोसेस होती है। निजी तस्वीरों को डाउनलोड करने के बाद सुरक्षित रखें और साझा डिवाइस पर काम पूरा होने पर स्थानीय डाउनलोड की गई कॉपी भी हटा दें।"
  },
  "compress-pdf-to-100kb": {
    tips: "100 KB का PDF लक्ष्य बहुत छोटा है, खासकर स्कैन किए गए दस्तावेज़ों के लिए। अनावश्यक पेज हटाएँ और परिणाम में नाम, तारीख, मुहर तथा छोटे अक्षर पढ़े जा सकते हैं या नहीं, यह ज़रूर देखें।",
    workflow: "डाउनलोड की गई PDF को खोलकर हर पेज की जाँच करें, केवल फ़ाइल का आकार न देखें। यदि पाठ पढ़ना मुश्किल हो जाए, तो मूल PDF रखें और अधिक उपयुक्त आकार सीमा या साफ़ स्कैन का उपयोग करें।",
    privacy: "दस्तावेज़ ब्राउज़र में प्रोसेस होता है। आधार, पासपोर्ट, बैंक या अन्य निजी दस्तावेज़ों की मूल और संपीड़ित कॉपी सुरक्षित रखें; सार्वजनिक कंप्यूटर पर उन्हें खुला न छोड़ें।"
  },
  "compress-pdf-to-200kb": {
    tips: "200 KB की सीमा वाले आवेदन के लिए पहले अनावश्यक पेज हटाएँ और फिर संपीड़न करें। दस्तावेज़ के छोटे अक्षर, हस्ताक्षर और मुहर स्पष्ट रहने चाहिए।",
    workflow: "तैयार PDF खोलकर पेजों की संख्या और पढ़ने की स्पष्टता जाँचें। जिस सरकारी, शैक्षणिक या नौकरी पोर्टल पर फ़ाइल भेजनी है, उसकी आकार सीमा और PDF संबंधी शर्तें अलग से देखें।",
    privacy: "PDF ब्राउज़र में प्रोसेस होती है। पहचान और वित्तीय दस्तावेज़ों को सुरक्षित स्थान पर रखें और साझा डिवाइस पर डाउनलोड की गई फ़ाइल हटाना न भूलें।"
  },
  "pdf-merge": {
    tips: "PDF जोड़ने से पहले फ़ाइलों को सही क्रम में नाम दें या सूची में उनका क्रम जाँचें। अलग-अलग दस्तावेज़ों को मिलाने पर पेज आकार और दिशा में अंतर हो सकता है।",
    workflow: "मर्ज की गई PDF खोलें, पहले और आख़िरी पेज सहित बीच के पेज भी देखें। सुनिश्चित करें कि कोई पेज छूटा, दोहराया या गलत क्रम में शामिल नहीं हुआ।",
    privacy: "मर्ज की जाने वाली PDF ब्राउज़र में प्रोसेस होती हैं। संवेदनशील दस्तावेज़ों को केवल भरोसेमंद डिवाइस पर मिलाएँ और अंतिम फ़ाइल को सुरक्षित स्थान पर सेव करें।"
  },
  "pdf-to-jpg": {
    tips: "PDF को JPG में बदलते समय पेज की पठनीयता पर ध्यान दें। टेक्स्ट वाले पेजों को खोलकर छोटे अक्षर और तालिकाएँ स्पष्ट हैं या नहीं, यह जाँचें।",
    workflow: "बदली गई JPG इमेजों की संख्या PDF के पेजों से मिलाएँ और सही पेज की तस्वीर खोलें। यदि कई पेज हैं, तो फ़ाइलों को क्रम से रखें ताकि साझा करते समय उनका क्रम न बदले।",
    privacy: "PDF पेजों की इमेज ब्राउज़र में तैयार होती हैं। निजी दस्तावेज़ों से बनी JPG फ़ाइलें भी संवेदनशील हो सकती हैं; उन्हें सार्वजनिक लिंक या साझा फ़ोल्डर में रखने से बचें।"
  },
  "images-to-pdf": {
    tips: "इमेज से PDF बनाने से पहले तस्वीरों का क्रम तय करें और हर इमेज की दिशा जाँचें। दस्तावेज़ की फोटो लेते समय पूरा पेज फ्रेम में रखें और किनारों को न काटें।",
    workflow: "PDF बनने के बाद पेजों का क्रम, दिशा और पढ़ने योग्य आकार जाँचें। यदि रसीदें या फॉर्म जोड़ रहे हैं, तो सुनिश्चित करें कि सभी आवश्यक पेज शामिल हैं।",
    privacy: "चुनी गई इमेज ब्राउज़र में PDF में बदली जाती हैं। पहचान-पत्र, रसीदों या निजी कागज़ात से बनी PDF को सुरक्षित रखें और साझा करने से पहले प्राप्तकर्ता की पुष्टि करें।"
  },
  "heic-to-jpg": {
    tips: "iPhone से आई HEIC फोटो को JPG में बदलने के बाद रंग, क्रॉप और तस्वीर की स्पष्टता जाँचें। JPG अधिक वेबसाइटों और ऐप्स के साथ संगत हो सकता है, लेकिन यह फ़ॉर्मैट पारदर्शिता नहीं रखता।",
    workflow: "डाउनलोड की गई JPG को उस वेबसाइट या ऐप में खोलकर देखें जहाँ उसका उपयोग करना है। मूल HEIC फ़ाइल को तब तक रखें जब तक यह पुष्टि न हो जाए कि JPG सही काम कर रही है।",
    privacy: "HEIC फोटो ब्राउज़र में JPG में बदली जाती है। निजी मोबाइल तस्वीरों को सुरक्षित रखें और सार्वजनिक डिवाइस पर रूपांतरण के बाद डाउनलोड की गई कॉपी हटाएँ।"
  },
  "image-resizer": {
    tips: "इमेज का आकार बदलने से पहले तय करें कि उसे प्रोफ़ाइल फोटो, वेबसाइट बैनर या प्रिंट में इस्तेमाल करना है। चौड़ाई और ऊँचाई का अनुपात बनाए रखें ताकि चेहरा या लोगो खिंचा हुआ न दिखे।",
    workflow: "नई इमेज को डाउनलोड करके उसके पिक्सेल आयाम और फ़ाइल आकार जाँचें। वेबसाइट के लिए छोटा आकार उपयोगी हो सकता है, लेकिन प्रिंट के लिए पर्याप्त रिज़ॉल्यूशन वाली मूल कॉपी रखें।",
    privacy: "तस्वीर ब्राउज़र में आकार बदलती है। निजी फोटो और पहचान-संबंधी चित्रों की डाउनलोड कॉपी सुरक्षित रखें, खासकर साझा कंप्यूटर पर।"
  },
  "png-to-webp": {
    tips: "PNG को WebP में बदलते समय देखें कि लोगो, टेक्स्ट और पारदर्शी हिस्से सही बने रहें। यदि इमेज में पारदर्शी बैकग्राउंड है, तो आउटपुट को हल्के और गहरे दोनों बैकग्राउंड पर जाँचें।",
    workflow: "WebP फ़ाइल को उस वेबसाइट या ऐप में खोलें जहाँ अपलोड करनी है। यदि पुराना सिस्टम WebP स्वीकार नहीं करता, तो मूल PNG को वैकल्पिक फ़ॉर्मैट के रूप में सुरक्षित रखें।",
    privacy: "रूपांतरण ब्राउज़र में होता है। निजी डिज़ाइन, स्क्रीनशॉट और ब्रांड फ़ाइलों को डाउनलोड करने के बाद सुरक्षित फ़ोल्डर में रखें।"
  },
  "image-crop-rotate": {
    tips: "क्रॉप करते समय मुख्य विषय के चारों ओर थोड़ा खाली स्थान रखें और क्षितिज या दस्तावेज़ की रेखाओं को सीधा करें। सेव करने से पहले देखें कि कोई ज़रूरी किनारा कट तो नहीं गया।",
    workflow: "क्रॉप और रोटेट की गई इमेज को पूरा खोलकर चारों कोने जाँचें। यदि मूल तस्वीर बाद में फिर से संपादित करनी हो सकती है, तो उसे अलग नाम से सुरक्षित रखें।",
    privacy: "तस्वीर आपके ब्राउज़र में संपादित होती है। निजी तस्वीरों को सार्वजनिक डिवाइस पर खुला न छोड़ें और संपादित कॉपी को साझा करने से पहले जाँचें।"
  },
  "image-watermark": {
    tips: "वॉटरमार्क को इतना हल्का रखें कि फोटो का मुख्य विषय दिखाई देता रहे, लेकिन इतना स्पष्ट भी हो कि ब्रांड या मालिकाना जानकारी पढ़ी जा सके। किनारों और छोटे मोबाइल स्क्रीन पर इसकी स्थिति जाँचें।",
    workflow: "वॉटरमार्क वाली इमेज डाउनलोड करने के बाद टेक्स्ट की वर्तनी, लोगो का आकार और उसकी जगह जाँचें। मूल बिना वॉटरमार्क वाली फ़ाइल अलग रखें ताकि भविष्य में बदलाव कर सकें।",
    privacy: "वॉटरमार्क लगाने से पहले सुनिश्चित करें कि इमेज में निजी जानकारी दिखाई नहीं दे रही। ब्राउज़र में तैयार आउटपुट को साझा करने से पहले पूरा चित्र देखें।"
  },
  "pdf-extract-pages": {
    tips: "PDF से पेज निकालते समय पेज नंबर ध्यान से जाँचें। स्क्रीन पर दिखने वाला पेज क्रम और दस्तावेज़ पर छपा हुआ पेज नंबर अलग हो सकता है।",
    workflow: "निकाली गई PDF खोलकर पेजों की संख्या और क्रम की पुष्टि करें। यह भी देखें कि चुने गए पेजों के साथ आवश्यक परिशिष्ट या हस्ताक्षर वाला पेज छूटा तो नहीं।",
    privacy: "निकाले गए पेजों में मूल PDF जैसी ही गोपनीय जानकारी हो सकती है। साझा करने से पहले हर पेज देखें और फ़ाइल सुरक्षित स्थान पर रखें।"
  },
  "pdf-rotate": {
    tips: "PDF घुमाते समय केवल गलत दिशा वाले पेज चुनें। मिश्रित पोर्ट्रेट और लैंडस्केप दस्तावेज़ में सभी पेजों को एक साथ घुमाने से कुछ पेज गलत हो सकते हैं।",
    workflow: "सेव की गई PDF में हर पेज की दिशा जाँचें, विशेषकर स्कैन और हस्ताक्षर वाले पेज। मूल फ़ाइल तब तक रखें जब तक नई कॉपी सही न दिखे।",
    privacy: "PDF ब्राउज़र में संपादित होती है। संवेदनशील दस्तावेज़ों की बदली हुई कॉपी को सुरक्षित रखें और साझा करने से पहले पेजों की समीक्षा करें।"
  },
  "pdf-organize-pages": {
    tips: "पेजों का क्रम बदलने से पहले एक सूची बना लें कि कवर, मुख्य दस्तावेज़, परिशिष्ट और हस्ताक्षर किस क्रम में होने चाहिए।",
    workflow: "व्यवस्थित PDF को शुरू से अंत तक देखें। पेजों की संख्या, क्रम और किसी खाली या दोहराए गए पेज की जाँच करें, फिर ही उसे जमा करें।",
    privacy: "पेज व्यवस्थित करने से दस्तावेज़ की गोपनीयता नहीं बदलती। पहचान-पत्र, अनुबंध और वित्तीय कागज़ात की अंतिम PDF सुरक्षित रखें।"
  },
  "sign-pdf": {
    tips: "PDF पर हस्ताक्षर लगाने से पहले प्राप्तकर्ता की आवश्यकताएँ पढ़ें। कुछ संस्थाएँ केवल डिजिटल हस्ताक्षर या विशेष प्रमाणपत्र स्वीकार करती हैं, जबकि साधारण हस्ताक्षरित PDF पर्याप्त नहीं हो सकती।",
    workflow: "हस्ताक्षर जोड़ने के बाद नाम, तारीख, हस्ताक्षर की जगह और सभी पेज जाँचें। भेजने से पहले पुष्टि करें कि दस्तावेज़ अंतिम है और उसमें बदलाव की ज़रूरत नहीं।",
    privacy: "हस्ताक्षरित PDF कानूनी या व्यक्तिगत जानकारी रख सकती है। इसे केवल सही प्राप्तकर्ता को भेजें और सार्वजनिक लिंक पर अपलोड करने से बचें।"
  },
  "pdf-page-numbers": {
    tips: "पेज नंबर जोड़ते समय कवर पेज और परिशिष्ट की गिनती का नियम तय करें। नंबर को टेक्स्ट, तालिका या हस्ताक्षर के ऊपर न रखें।",
    workflow: "नंबर लगे PDF में पहले, बीच और आख़िरी पेज की जाँच करें। सुनिश्चित करें कि नंबर सही क्रम में हैं और किसी महत्वपूर्ण सामग्री को ढक नहीं रहे।",
    privacy: "पेज नंबर जोड़ने से PDF की सामग्री नहीं बदलनी चाहिए, फिर भी अंतिम फ़ाइल खोलकर सभी पेज जाँचें। निजी दस्तावेज़ सुरक्षित रखें।"
  },
  "pdf-watermark": {
    tips: "PDF वॉटरमार्क के लिए ऐसा रंग और पारदर्शिता चुनें जिससे मूल टेक्स्ट पढ़ा जा सके। 'Draft' या 'प्रति' जैसे शब्दों को मुहर, हस्ताक्षर और तालिकाओं से दूर रखें।",
    workflow: "वॉटरमार्क लगी PDF के कुछ पेज ज़ूम करके देखें। जाँचें कि टेक्स्ट पठनीय है और वॉटरमार्क किसी आवश्यक जानकारी को नहीं ढकता।",
    privacy: "वॉटरमार्क गोपनीयता सुरक्षा या पासवर्ड का विकल्प नहीं है। संवेदनशील PDF साझा करते समय सही अनुमति और सुरक्षित भेजने का तरीका अपनाएँ।"
  },
  "pdf-split-by-size": {
    tips: "PDF को आकार के अनुसार बाँटते समय यह ध्यान रखें कि अंतिम भाग छोटा हो सकता है। अपलोड पोर्टल की प्रति-फ़ाइल सीमा और कुल फ़ाइलों की संख्या भी जाँचें।",
    workflow: "बनी हुई सभी PDF फ़ाइलें खोलें और देखें कि कोई पेज छूटा या दोहराया नहीं गया। फ़ाइलों को 1, 2, 3 जैसे क्रमांक से नाम दें ताकि सही क्रम बना रहे।",
    privacy: "बँटी हुई PDF में भी मूल दस्तावेज़ की निजी जानकारी रहती है। हर भाग को अलग से सुरक्षित रखें और केवल आवश्यक भाग साझा करें।"
  },
  "pdf-metadata-remover": {
    tips: "मेटाडेटा हटाने से पहले समझें कि उसमें लेखक का नाम, शीर्षक, विषय या सॉफ़्टवेयर की जानकारी हो सकती है। यदि दस्तावेज़ में रिकॉर्ड रखने की ज़रूरत है, तो मूल कॉपी सुरक्षित रखें।",
    workflow: "मेटाडेटा हटाने के बाद PDF की सामग्री, पेज और लिंक जाँचें। फ़ाइल की Properties में उपलब्ध विवरण देखकर पुष्टि करें कि अपेक्षित जानकारी हट गई है।",
    privacy: "मेटाडेटा हटाना दस्तावेज़ के अंदर लिखे नाम, पते या दिखाई देने वाले टेक्स्ट को नहीं हटाता। साझा करने से पहले पेजों की सामग्री भी जाँचें।"
  },
  "pdf-flattener": {
    tips: "PDF फ्लैटन करने से पहले सुनिश्चित करें कि फ़ॉर्म फ़ील्ड, टिप्पणियाँ या लेयर अब संपादन योग्य नहीं रहनी चाहिए। मूल फ़ाइल की कॉपी रखें क्योंकि फ्लैटनिंग के बाद बदलाव कठिन हो सकते हैं।",
    workflow: "फ्लैटन की गई PDF खोलकर फ़ॉर्म टेक्स्ट, चेकबॉक्स, हस्ताक्षर और लिंक जाँचें। सुनिश्चित करें कि आवश्यक जानकारी दिखाई दे रही है और पेज सही हैं।",
    privacy: "फ्लैटनिंग दस्तावेज़ को संपादन से सीमित कर सकती है, लेकिन यह पासवर्ड या एन्क्रिप्शन नहीं है। संवेदनशील फ़ाइल को सुरक्षित तरीके से साझा करें।"
  }
};
function page(locale, route, title, description, body, id, schema) {
  const t = copy[locale], assets = route.split("/").filter(Boolean).map(() => "../").join("");
  return '<!doctype html><html lang="' + locale + '" dir="' + (locale === "ar" ? "rtl" : "ltr") + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="index,follow,max-image-preview:large"><title>' + esc(title) + '</title><meta name="description" content="' + esc(description) + '"><link rel="canonical" href="' + BASE + route + '">' + alternateLinks(id) + '<meta property="og:type" content="' + (id ? "article" : "website") + '"><meta property="og:title" content="' + esc(title) + '"><meta property="og:description" content="' + esc(description) + '"><meta property="og:url" content="' + BASE + route + '"><link rel="stylesheet" href="' + assets + 'style.css">' + (schema ? '<script type="application/ld+json">' + JSON.stringify(schema).replace(/</g,"\\u003c") + '</script>' : "") + '<style>' + style + '</style></head><body><header class="site"><div class="w nav"><a class="logo" href="' + prefix(locale) + '/"><span>Quick<b>toolls</b></span></a><nav class="nav-links"><a href="' + prefix(locale) + '/">' + esc(t.all) + '</a><a href="' + hubRoute(locale) + '">' + esc(t.crumb) + '</a></nav><div class="nav-tools"><label class="language-picker"><span class="sr-only">' + esc(t.language) + '</span><select id="locale-select" data-locale-select aria-label="' + esc(t.language) + '">' + languageOptions(id) + '</select></label><button type="button" class="icon-btn" id="theme-toggle" aria-label="' + esc(t.theme) + '">◐</button></div></div></header>' + body + '<footer class="site"><div class="w"><p>Quicktoolls · ' + esc(t.crumb) + '</p></div></footer><script src="' + assets + 'theme.js"></script><script src="' + assets + 'locales.js"></script><script src="' + assets + 'ui.js"></script></body></html>';
}
// These known appended site-wide questions are not tool-specific editorial.
const genericQuestions = new Set([
  "Is this tool free to use?", "Can I use this tool on a phone?", "Do I need to install an app?",
  "Is this tool free?", "Do I need to install software?", "Are results always guaranteed to be accepted by another website?", "Can I use it on a phone?",
  "هل الأداة مجانية؟", "هل أحتاج إلى تثبيت برنامج؟", "هل تضمن الأداة قبول الناتج في موقع آخر؟", "هل تعمل على الهاتف؟",
  "¿La herramienta es gratuita?", "¿Tengo que instalar algún programa?", "¿Se garantiza que otro sitio web aceptará el resultado?", "¿Funciona en un teléfono?"
]);
function articleFAQ(e) { return (Array.isArray(e.faq) ? e.faq : []).filter(pair => Array.isArray(pair) && typeof pair[0] === "string" && pair[0].trim() && typeof pair[1] === "string" && pair[1].trim() && !genericQuestions.has(pair[0])).slice(0, 6); }
function buildArticle(tool, locale) {
  const route = articleRoute(tool.id, locale);
  if (!routes.has(route)) throw new Error("Article route is not published: " + route);
  const t = copy[locale], e = editorial(tool, locale), { name, desc } = toolMetadata(tool, locale);
  const intro = text(e.intro || (locale === "en" ? tool.intro : "") || desc), how = list(e.how), who = text(e.who), example = text(e.ex), limit = text(e.lim);
  // Validate actual editorial fields; do not pad to a fabricated word-count target.
  if (!intro || !how.length || !who || !example || !limit) throw new Error("Incomplete localized published article: " + route);
  const articleSeo = locale === "en" ? ({
    "checklist": {
      headline: "How to Make a Checklist Online",
      description: "Create a checklist online, organize tasks, mark completed items and export your list. Follow this quick guide, then open the free checklist maker."
    },
    "pdf-extract-pages": {
      headline: "How to Extract Pages from a PDF",
      description: "Learn how to extract selected pages or split a PDF into smaller files. Check page ranges and download your new PDFs with the free browser tool."
    },
    "case-converter": {
      headline: "How to Change Text Case Online",
      description: "Learn how to convert text to uppercase, lowercase, title case, camelCase and snake_case. Choose the format you need and copy the result with the free text case converter."
    },
    "xml-formatter": {
      headline: "How to Format and Validate XML Online",
      description: "Format XML with readable indentation and check whether the markup is valid. Follow the steps, fix common syntax issues and copy clean XML from your browser."
    },
    "markdown-preview": {
      headline: "How to Preview Markdown Online",
      description: "Write or paste Markdown and preview headings, lists, links and code blocks as formatted content. Check the result and copy the HTML with this free browser tool."
    },
    "find-replace": {
      headline: "How to Find and Replace Text Online",
      description: "Find words or phrases in a text and replace them in seconds. Learn how to match case, use whole words or regular expressions and review changes before copying."
    },
    "stopwatch-timer": {
      headline: "How to Use an Online Stopwatch and Countdown Timer",
      description: "Learn how to start and pause a stopwatch, record lap times and set a countdown. Use the free online timer in your browser without installing an app."
    },
    "percentage-calculator": {
      headline: "How to Calculate Percentages Online",
      description: "Learn how to find a percentage of a number, calculate percentage increase or decrease and work out discounts. Follow clear examples with the free calculator."
    },
    "unit-converter": {
      headline: "How to Convert Units Online",
      description: "Learn how to convert length, weight, temperature, area, volume, speed and data units. Choose the starting and target units and get an instant result."
    },
    "password-strength": {
      headline: "How to Check Password Strength",
      description: "Learn what makes a password stronger and how length, character variety and predictable patterns affect security. Check a password locally in your browser."
    },
    "url-parser": {
      headline: "How to Parse a URL and Read Its Components",
      description: "Learn how to inspect a URL's protocol, hostname, path, port, fragment and query parameters. Paste a link to parse it without opening the destination."
    },
    "html-entities": {
      headline: "How to Encode and Decode HTML Entities",
      description: "Learn how to convert special characters to HTML entities and decode them back to readable text. Use the free browser tool for safe markup and text handling."
    },
    "pdf-rotate": {
      headline: "How to Rotate PDF Pages Online",
      description: "Learn how to rotate all or selected PDF pages by 90, 180 or 270 degrees. Check page orientation and download the corrected PDF in your browser."
    },
    "business-days": {
      headline: "How to Calculate Business Days Between Dates",
      description: "Learn how to count working days between two dates, exclude weekends and add holidays. Check whether the end date is included with the free business days calculator."
    },
    "sales-tax-calculator": {
      headline: "How to Calculate Sales Tax",
      description: "Learn how to calculate sales tax from a price and tax rate, find the tax amount and work out the final total. Includes a simple example and free calculator."
    },
    "statistics-calculator": {
      headline: "How to Calculate Statistics for a Data Set",
      description: "Learn how to find the mean, median, mode, range and other summary statistics for a list of numbers. Paste your data into the free online calculator."
    },
    "image-resizer": {
      headline: "How to Resize an Image Online",
      description: "Learn how to resize an image by pixel width and height while keeping its proportions. Choose output settings and download the resized picture in your browser."
    },
    "word-counter": {
      headline: "How to Count Words and Characters Online",
      description: "Learn how to count words, characters, sentences and reading time in a text. Paste your writing into the free word counter and see the totals update instantly."
    }
  })[tool.id] : null;
  const localizedArticleSeo = {
    es: {
      checklist: {
        headline: "Cómo Crear una Lista de Verificación Efectiva (Guía)",
        description: "Aprende a crear una checklist paso a paso para organizar tareas y proyectos sin olvidar nada. Incluye consejos prácticos y acceso a nuestra herramienta gratis."
      },
      "qr-code-generator": {
        headline: "Cómo Crear un Código QR que Escanee Bien (Guía)",
        description: "Evita errores comunes al generar códigos QR: contraste, tamaño ideal y pruebas de escaneo. Usa nuestro generador de QR gratis."
      }
    },
    ar: {
      "scientific-calculator": {
        headline: "شرح استخدام الآلة الحاسبة العلمية أونلاين خطوة بخطوة",
        description: "تعلّم كيفية استخدام الدوال العلمية والأسس واللوغاريتمات بسهولة، وجرّب الآلة الحاسبة العلمية المجانية مباشرة من متصفحك بدون تحميل."
      }
    }
  };
  const selectedArticleSeo = (localizedArticleSeo[locale] || {})[tool.id] || articleSeo;
  const headline = selectedArticleSeo?.headline || (locale === "ar" ? "كيفية استخدام " + name : locale === "es" ? "Cómo usar " + name : locale === "hi" ? name + " का उपयोग कैसे करें" : "How to Use " + name);
  const metaBase = (locale === "ar" ? "خطوات استخدام " : locale === "es" ? "Cómo utilizar " : locale === "hi" ? "उपयोग गाइड: " : "A guide to ") + name + ". " + desc;
  let meta = selectedArticleSeo?.description || (metaBase.length > 158 ? metaBase.slice(0,155).replace(/\s+\S*$/, "") + "…" : metaBase);
  if (meta.length < 70) {
    const suffix = locale === "ar" ? " أداة مجانية تعمل في المتصفح دون رفع ملفات." : locale === "es" ? " Herramienta online gratis que funciona en tu navegador." : locale === "hi" ? " मुफ़्त ऑनलाइन टूल, आपके ब्राउज़र में चलता है।" : " Free online tool that runs in your browser.";
    meta = (meta + suffix).slice(0, 158);
  }
  const metaTitle = (headline + " | Quicktoolls").length <= 60 ? headline + " | Quicktoolls" : headline;
  const section = (heading, html) => '<section><h2>' + esc(heading) + '</h2>' + html + '</section>';
  const p = value => '<p>' + esc(value) + '</p>';
  const faq = articleFAQ(e);
  const hindiExtra = locale === "hi" ? hindiArticleExtras[tool.id] || {} : {};
  const specificExtras = (hindiExtra.tips ? section("बेहतर परिणाम के लिए सुझाव",p(hindiExtra.tips) + (hindiExtra.workflow ? p(hindiExtra.workflow) : "")) : "") + (hindiExtra.privacy ? section("गोपनीयता और फ़ाइल प्रबंधन",p(hindiExtra.privacy)) : "");
  const schema = [{ "@context": "https://schema.org", "@type": "Article", headline, description: meta, inLanguage: locale, mainEntityOfPage: BASE + route, author: { "@type": "Organization", name: "Quicktoolls" }, publisher: { "@type": "Organization", name: "Quicktoolls" } }];
  // Saved sitemap lastmod is used only in the sitemap, not invented as datePublished.
  if (faq.length) schema.push({ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: locale, mainEntity: faq.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) });
  const related = (tool.related || []).map(id => tools.find(item => item.id === id)).filter(Boolean).slice(0,4).map(item => '<li><a href="' + prefix(locale) + '/tools/' + esc(item.id) + '/">' + esc(toolMetadata(item, locale).name) + '</a>' + (routes.has(articleRoute(item.id, locale)) ? ' · <a href="' + articleRoute(item.id, locale) + '">' + esc(t.crumb) + '</a>' : "") + '</li>').join("");
  const body = '<main class="guide"><p class="crumb"><a href="' + hubRoute(locale) + '">' + esc(t.crumb) + '</a></p><p class="article-label">Quicktoolls · ' + esc(t.label) + '</p>' + illustration(tool,locale) + '<h1>' + esc(headline) + '</h1><p class="intro">' + esc(desc) + '</p><aside class="article-cta" style="background:#f0f4f8;border-left:4px solid #1b365d;padding:16px 20px;margin:20px 0;border-radius:8px;color:#172033"><strong>' + esc(t.open) + ':</strong> <a href="' + prefix(locale) + '/tools/' + esc(tool.id) + '/" style="color:#1b365d;font-weight:700;text-decoration:underline">' + esc(name) + '</a></aside>' + section(t.what,p(intro)) + section(t.steps,'<ol>' + how.map(step => '<li>' + esc(step) + '</li>').join("") + '</ol>') + section(t.audience,p(who)) + section(t.example,p(example)) + section(t.limits,p(limit)) + specificExtras + (faq.length ? section(t.faq,faq.map(([question, answer]) => '<details><summary>' + esc(question) + '</summary>' + p(answer) + '</details>').join("")) : "") + '<section class="article-tool-launch"><h2>' + esc(t.open) + '</h2><a class="article-tool-icon" href="' + prefix(locale) + '/tools/' + esc(tool.id) + '/">' + esc(name) + '</a></section>' + (related ? section(t.related,'<ul>' + related + '</ul>') : "") + '<section class="support" aria-label="' + esc(t.ad) + '"><strong>' + esc(t.ad) + '</strong>' + p(t.support) + '</section></main>';
  return { html: page(locale,route,metaTitle,meta,body,tool.id,schema), title: headline, meta, canonical: BASE + route };
}
function buildHub(locale, entries) {
  const t = copy[locale], route = prefix(locale) + "/articles/";
  if (!routes.has(route)) throw new Error("Article hub is not published: " + route);
  const cards = entries.filter(entry => entry.locale === locale && entry.slug).map(entry => {
    const file = path.join(ROOT,entry.route.slice(1),"index.html");
    const html = fs.readFileSync(file,"utf8");
    const title = text(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || entry.slug);
    const desc = text(html.match(/<meta\b[^>]*name="description"[^>]*content="([^"]*)"/i)?.[1] || "");
    return '<article class="article-card"><a class="article-card-main" href="' + entry.route + '">' + (entry.tool ? illustration(entry.tool,locale) : "") + '<strong>' + esc(title) + '</strong><span class="article-card-desc">' + esc(desc) + '</span></a></article>';
  }).join("\n");
  return page(locale,route,t.hubTitle + " | Quicktoolls",t.hubIntro,'<main class="article-hub"><section class="article-hero"><h1>' + esc(t.hubTitle) + '</h1><p>' + esc(t.hubIntro) + '</p></section><section class="article-grid">' + cards + '</section></main>');
}
function articlePlan() {
  return published.routes.map(route => {
    const match = route.match(routePattern), locale = match[1] || "en", slug = match[2] || null;
    return { route, locale, slug, tool: slug ? tools.find(tool => articleSlug(tool.id) === slug) : null };
  });
}
function normalizePreservedArticle(html, entry) {
  // Preserve authored body, publication dates and tool-specific detail. Only repair route metadata.
  html = html.replace(/<link\b(?=[^>]*\brel=["']alternate["'])(?=[^>]*\bhreflang=)[^>]*>\s*/gi, "");
  html = html.replace(/<\/head>/i, alternateLinks(entry.tool?.id || existing[entry.slug] || entry.slug) + '</head>');
  const id = entry.tool?.id || existing[entry.slug] || entry.slug;
  html = html.replace(/(<select\b[^>]*(?:id=["']locale-select["']|data-locale-select)[^>]*>)[\s\S]*?(<\/select>)/gi, (_, start, end) => start + languageOptions(id) + end);
  const headline = text(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]);
  const description = text(html.match(/<meta\b[^>]*name="description"[^>]*content="([^"]*)"/i)?.[1]);
  const visibleDate = html.match(/<time\b[^>]*datetime=["'](\d{4}-\d{2}-\d{2})["']/i)?.[1];
  const canonical = BASE + entry.route;
  html = html.replace(/(<link\b[^>]*rel="canonical"[^>]*href=")[^"]*(")/i, '$1' + canonical + '$2');
  function repair(node) {
    if (Array.isArray(node)) return node.map(repair);
    if (!node || typeof node !== "object") return node;
    if (["Article", "BlogPosting"].includes(node["@type"])) {
      node.headline = headline || node.headline;
      node.description = description || node.description;
      node.inLanguage = entry.locale;
      node.mainEntityOfPage = canonical;
      if (visibleDate) node.dateModified = visibleDate;
    }
    if (node["@graph"]) node["@graph"] = repair(node["@graph"]);
    return node;
  }
  return html.replace(/(<script\b[^>]*type=["']application\/ld\+json["'][^>]*>)([\s\S]*?)(<\/script>)/gi, (_, start, json, end) => start + JSON.stringify(repair(JSON.parse(json))).replace(/</g,"\\u003c") + end);
}
function updateSitemap(xml) {
  // Other build stages may have included registry-derived articles. Replace article entries
  // with the preservation allowlist, while leaving every non-article entry untouched.
  xml = xml.replace(/<url\b[^>]*>[\s\S]*?<\/url>/g, block => {
    const loc = text(block.match(/<loc>([\s\S]*?)<\/loc>/)?.[1]);
    try { return /^\/(?:[a-z]{2}\/)?articles\/(?:[a-z0-9-]+\/)?$/.test(new URL(loc).pathname) ? "" : block; } catch { return block; }
  });
  const blocks = published.routes.map(route => '<url><loc>' + BASE + route + '</loc>' + (/^\d{4}-\d{2}-\d{2}$/.test(published.lastmod?.[route] || "") ? '<lastmod>' + published.lastmod[route] + '</lastmod>' : "") + '<changefreq>' + (route.endsWith('/articles/') ? "weekly" : "monthly") + '</changefreq><priority>' + (route.endsWith('/articles/') ? "0.7" : "0.6") + '</priority></url>').join("\n");
  if (!xml.includes("</urlset>")) throw new Error("Invalid sitemap: missing urlset closing tag");
  return xml.replace("</urlset>",blocks + "\n</urlset>");
}
function main() {
  const entries = articlePlan();
  let rendered = 0, preserved = 0;
  for (const entry of entries.filter(entry => entry.slug)) {
    const file = path.join(ROOT,entry.route.slice(1),"index.html");
    const authored = Object.hasOwn(existing, entry.slug) && entry.locale !== "hi";
    let html;
    if (authored || !entry.tool) {
      if (!fs.existsSync(file)) throw new Error("Missing preserved published article: " + entry.route);
      html = normalizePreservedArticle(fs.readFileSync(file,"utf8"),entry);
      preserved++;
    } else {
      html = buildArticle(entry.tool,entry.locale).html;
      rendered++;
    }
    fs.mkdirSync(path.dirname(file),{ recursive: true });
    fs.writeFileSync(file,html,"utf8");
  }
  for (const entry of entries.filter(entry => !entry.slug)) {
    const file = path.join(ROOT,entry.route.slice(1),"index.html");
    fs.mkdirSync(path.dirname(file),{ recursive: true });
    fs.writeFileSync(file,buildHub(entry.locale,entries),"utf8");
  }
  const sitemap = path.join(ROOT,"sitemap.xml");
  if (fs.existsSync(sitemap)) fs.writeFileSync(sitemap,updateSitemap(fs.readFileSync(sitemap,"utf8")),"utf8");
  console.log("Article preservation complete: " + preserved + " authored/retired pages preserved; " + rendered + " published guides rendered; " + entries.filter(entry => !entry.slug).length + " published hubs. No registry-derived new routes.");
}
module.exports = { published, articlePlan, articleRoute, articleLocales, alternateLinks, buildArticle, normalizePreservedArticle, updateSitemap };
if (require.main === module) main();
