/* Mount the tool named by <body data-tool="…"> into #tool-mount. */
(function () {
  "use strict";

  var mount = document.getElementById("tool-mount");
  if (!mount) return;

  var locale = String(
    document.documentElement.getAttribute("data-locale") ||
    document.documentElement.getAttribute("lang") || "en"
  ).toLowerCase().split("-")[0];

  var MESSAGES = {
    en: {
      unavailable: "The interactive controls could not start. The instructions and example below are still available.",
      failedPrefix: "This tool failed to start: ",
      unknownError: "unknown error",
      failedSuffix: ". Reload the page and try again."
    },
    ar: {
      unavailable: "تعذر تشغيل عناصر الأداة التفاعلية. ما زالت التعليمات والمثال أدناه متاحين.",
      failedPrefix: "تعذر تشغيل هذه الأداة: ",
      unknownError: "خطأ غير معروف",
      failedSuffix: ". أعد تحميل الصفحة وحاول مرة أخرى."
    },
    es: {
      unavailable: "No se pudieron iniciar los controles interactivos. Las instrucciones y el ejemplo siguen disponibles abajo.",
      failedPrefix: "No se pudo iniciar la herramienta: ",
      unknownError: "error desconocido",
      failedSuffix: ". Recarga la página e inténtalo de nuevo."
    }
  }[locale] || {
    unavailable: "The interactive controls could not start. The instructions and example below are still available.",
    failedPrefix: "This tool failed to start: ",
    unknownError: "unknown error",
    failedSuffix: ". Reload the page and try again."
  };

  var id = document.body.getAttribute("data-tool");
  var tools = (window.QT && Array.isArray(window.QT.tools)) ? window.QT.tools : [];
  var tool = tools.find(function (item) { return item && item.id === id; });

  function showNotice(message) {
    mount.textContent = "";
    var box = document.createElement("p");
    box.className = "msg warn";
    box.textContent = message;
    mount.appendChild(box);
  }

  if (!tool) {
    showNotice(MESSAGES.unavailable);
    mount.setAttribute("data-tool-state", "unavailable");
    if (window.console && console.error) {
      console.error("Quicktoolls tool registration missing:", id, "Registered tools:", tools.length);
    }
    return;
  }

  var translations = window.QT_TOOL_TRANSLATIONS || {};
  var localized = (translations[locale] || {}).tools || {};
  var localizedTool = localized[id];
  if (Array.isArray(localizedTool)) {
    if (localizedTool[0]) tool.name = localizedTool[0];
    if (localizedTool[1]) {
      tool.desc = localizedTool[1];
      tool.intro = localizedTool[1];
    }
  } else if (localizedTool && typeof localizedTool === "object") {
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
    mount.setAttribute("data-tool-state", "ready");
  } catch (err) {
    var reason = err && err.message ? err.message : MESSAGES.unknownError;
    showNotice(MESSAGES.failedPrefix + reason + MESSAGES.failedSuffix);
    mount.setAttribute("data-tool-state", "error");
    if (window.console && console.error) console.error(err);
  }
})();
