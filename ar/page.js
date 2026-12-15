/* Mount the tool named by <body data-tool="…"> into #tool-mount. */
(function () {
  "use strict";

  var mount = document.getElementById("tool-mount");
  if (!mount) return;

  var docEl = document.documentElement;
  var langAttr = (docEl.getAttribute("data-locale") || docEl.getAttribute("lang") || "en").toLowerCase();
  var locale = langAttr.split("-")[0];
  var MESSAGES = {
    en:{notFound:"This tool could not be found. Reload the page, or return to the tool directory.",failedPrefix:"This tool failed to start: ",unknownError:"unknown error",failedSuffix:". Reload the page and try again."},
    ar:{notFound:"تعذر العثور على هذه الأداة. أعد تحميل الصفحة أو ارجع إلى دليل الأدوات.",failedPrefix:"تعذر تشغيل هذه الأداة: ",unknownError:"خطأ غير معروف",failedSuffix:". أعد تحميل الصفحة وحاول مرة أخرى."},
    fr:{notFound:"Outil introuvable. Rechargez la page ou revenez au répertoire.",failedPrefix:"Échec du démarrage de l’outil : ",unknownError:"erreur inconnue",failedSuffix:". Rechargez la page et réessayez."},
    es:{notFound:"No se encontró esta herramienta. Recarga la página o vuelve al directorio.",failedPrefix:"No se pudo iniciar la herramienta: ",unknownError:"error desconocido",failedSuffix:". Recarga la página e inténtalo de nuevo."},
    de:{notFound:"Dieses Tool wurde nicht gefunden. Lade die Seite neu oder kehre zum Verzeichnis zurück.",failedPrefix:"Dieses Tool konnte nicht gestartet werden: ",unknownError:"unbekannter Fehler",failedSuffix:". Lade die Seite neu und versuche es erneut."},
    pt:{notFound:"Esta ferramenta não foi encontrada. Recarregue a página ou volte ao diretório.",failedPrefix:"Não foi possível iniciar a ferramenta: ",unknownError:"erro desconhecido",failedSuffix:". Recarregue a página e tente novamente."},
    tr:{notFound:"Bu araç bulunamadı. Sayfayı yenileyin veya araç listesine dönün.",failedPrefix:"Araç başlatılamadı: ",unknownError:"bilinmeyen hata",failedSuffix:". Sayfayı yenileyip tekrar deneyin."},
    hi:{notFound:"यह टूल नहीं मिला। पेज फिर से लोड करें या टूल सूची पर लौटें।",failedPrefix:"टूल शुरू नहीं हो सका: ",unknownError:"अज्ञात त्रुटि",failedSuffix:"। पेज फिर से लोड करके प्रयास करें।"},
    zh:{notFound:"找不到此工具。请重新加载页面或返回工具目录。",failedPrefix:"此工具无法启动：",unknownError:"未知错误",failedSuffix:"。请重新加载页面后重试。"},
    ja:{notFound:"このツールが見つかりません。ページを再読み込みするか、一覧に戻ってください。",failedPrefix:"ツールを起動できませんでした：",unknownError:"不明なエラー",failedSuffix:"。ページを再読み込みして再試行してください。"},
    ko:{notFound:"도구를 찾을 수 없습니다. 페이지를 새로 고치거나 도구 목록으로 돌아가세요.",failedPrefix:"도구를 시작하지 못했습니다: ",unknownError:"알 수 없는 오류",failedSuffix:". 페이지를 새로 고친 후 다시 시도하세요."},
    ru:{notFound:"Инструмент не найден. Перезагрузите страницу или вернитесь к списку.",failedPrefix:"Не удалось запустить инструмент: ",unknownError:"неизвестная ошибка",failedSuffix:". Перезагрузите страницу и попробуйте снова."},
    id:{notFound:"Alat ini tidak ditemukan. Muat ulang halaman atau kembali ke direktori.",failedPrefix:"Alat gagal dijalankan: ",unknownError:"kesalahan tidak diketahui",failedSuffix:". Muat ulang halaman dan coba lagi."},
    bn:{notFound:"এই টুলটি পাওয়া যায়নি। পৃষ্ঠা পুনরায় লোড করুন বা তালিকায় ফিরে যান।",failedPrefix:"টুলটি চালু করা যায়নি: ",unknownError:"অজানা ত্রুটি",failedSuffix:"। পৃষ্ঠা পুনরায় লোড করে আবার চেষ্টা করুন।"},
    ur:{notFound:"یہ ٹول نہیں ملا۔ صفحہ دوبارہ لوڈ کریں یا ٹولز کی فہرست پر واپس جائیں۔",failedPrefix:"یہ ٹول شروع نہیں ہو سکا: ",unknownError:"نامعلوم خرابی",failedSuffix:"۔ صفحہ دوبارہ لوڈ کرکے کوشش کریں۔"}
  }[locale] || {
    notFound:"This tool could not be found. Reload the page, or return to the tool directory.",
    failedPrefix:"This tool failed to start: ",unknownError:"unknown error",failedSuffix:". Reload the page and try again."
  };

  var id = document.body.getAttribute("data-tool");
  var tools = (window.QT && window.QT.tools) || [];
  var tool = tools.filter(function (item) { return item.id === id; })[0];

  function fail(message) {
    mount.textContent = "";
    var box = document.createElement("div");
    box.className = "msg er";
    box.textContent = message;
    mount.appendChild(box);
  }

  if (!tool) {
    fail(MESSAGES.notFound);
    return;
  }

  /* Apply localized tool metadata before rendering the interactive controls. */
  var translations = window.QT_TOOL_TRANSLATIONS || {};
  var localizedLocale = translations[locale] || {};
  var localizedTool = (localizedLocale.tools || {})[id];
  if (Array.isArray(localizedTool)) {
    if (localizedTool[0]) tool.name = localizedTool[0];
    if (localizedTool[1]) {
      tool.desc = localizedTool[1];
      tool.intro = localizedTool[1];
    }
  } else if (localizedTool) {
    if (localizedTool.name) tool.name = localizedTool.name;
    if (localizedTool.desc) tool.desc = localizedTool.desc;
    if (localizedTool.intro) tool.intro = localizedTool.intro;
    else if (localizedTool.desc) tool.intro = localizedTool.desc;
  }

  mount.textContent = "";
  try {
    tool.render(mount);
    if (window.QT && typeof window.QT.decorateFileInputs === "function") {
      window.QT.decorateFileInputs(mount);
    }
    mount.setAttribute("data-ready", "true");
  } catch (err) {
    var reason = err && err.message ? err.message : MESSAGES.unknownError;
    fail(MESSAGES.failedPrefix + reason + MESSAGES.failedSuffix);
    if (window.console && console.error) console.error(err);
  }
})();
