(function () {
  "use strict";
  var mount = document.getElementById("text-redactor-tool");
  if (!mount) return;
  var lang = (document.documentElement.lang || "en").slice(0, 2);
  var T = {
    en: { input:"Text to redact", placeholder:"Paste or type text containing details you want to hide…", emails:"Email addresses", phones:"Phone numbers", ids:"Long ID numbers (8–18 digits)", run:"Redact text", copy:"Copy result", download:"Download", clear:"Clear", result:"Redacted text", empty:"Paste some text first.", ready:"Redaction complete. Review the result before sharing.", copied:"Copied to clipboard.", copyFail:"Copy is unavailable. Select the result and copy it manually.", noResult:"There is no result to download yet.", summary:"Masked: {emails} email(s), {phones} phone number(s), {ids} ID number(s)." },
    ar: { input:"النص المراد تنقيحه", placeholder:"الصق النص الذي يحتوي على بيانات تريد إخفاءها…", emails:"عناوين البريد الإلكتروني", phones:"أرقام الهواتف", ids:"الأرقام الطويلة (8–18 رقمًا)", run:"إخفاء البيانات", copy:"نسخ النتيجة", download:"تنزيل", clear:"مسح", result:"النص بعد الإخفاء", empty:"الصق نصًا أولًا.", ready:"اكتملت المعالجة. راجع النتيجة قبل مشاركتها.", copied:"تم نسخ النتيجة.", copyFail:"النسخ غير متاح. حدّد النتيجة وانسخها يدويًا.", noResult:"لا توجد نتيجة لتنزيلها بعد.", summary:"تم إخفاء: {emails} بريد إلكتروني، {phones} رقم هاتف، {ids} رقم تعريفي." },
    es: { input:"Texto que quieres ocultar", placeholder:"Pega o escribe el texto que contiene datos que quieres ocultar…", emails:"Direcciones de correo electrónico", phones:"Números de teléfono", ids:"Números largos (8–18 dígitos)", run:"Ocultar datos", copy:"Copiar resultado", download:"Descargar", clear:"Borrar", result:"Texto protegido", empty:"Pega primero un texto.", ready:"Proceso completado. Revisa el resultado antes de compartirlo.", copied:"Resultado copiado.", copyFail:"La copia no está disponible. Selecciona el resultado y cópialo manualmente.", noResult:"Todavía no hay ningún resultado para descargar.", summary:"Ocultados: {emails} correos, {phones} teléfonos y {ids} identificadores." }
  }[lang] || { input:"Text to redact", placeholder:"Paste text…", emails:"Email addresses", phones:"Phone numbers", ids:"Long ID numbers (8–18 digits)", run:"Redact text", copy:"Copy result", download:"Download", clear:"Clear", result:"Redacted text", empty:"Paste some text first.", ready:"Redaction complete.", copied:"Copied.", copyFail:"Copy unavailable.", noResult:"No result to download.", summary:"Masked: {emails} emails, {phones} phones, {ids} IDs." };
  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (key === "className") node.className = attrs[key];
      else if (key === "checked") node.checked = attrs[key];
      else if (key === "readOnly") node.readOnly = attrs[key];
      else node.setAttribute(key, attrs[key]);
    });
    if (text != null) node.textContent = text;
    return node;
  }
  function field(label, control) {
    var wrap = el("label", { className: "redactor-field" });
    wrap.appendChild(el("span", { className: "redactor-label" }, label));
    wrap.appendChild(control);
    return wrap;
  }
  var input = el("textarea", { className: "tool-textarea", rows: "9", placeholder: T.placeholder, "aria-label": T.input });
  var output = el("textarea", { className: "area tall", rows: "9", readOnly: true, "aria-label": T.result });
  var email = el("input", { type: "checkbox", checked: true });
  var phone = el("input", { type: "checkbox", checked: true });
  var ids = el("input", { type: "checkbox", checked: true });
  var status = el("p", { className: "redactor-status", role: "status", "aria-live": "polite" });
  var options = el("div", { className: "redactor-options" });
  [[email,T.emails],[phone,T.phones],[ids,T.ids]].forEach(function (pair) {
    var label = el("label", { className: "redactor-option" });
    label.appendChild(pair[0]); label.appendChild(document.createTextNode(" " + pair[1])); options.appendChild(label);
  });
  function redact(source) {
    var counts = { emails: 0, phones: 0, ids: 0 };
    var result = source;
    if (email.checked) result = result.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, function (m) { counts.emails++; return "[REDACTED EMAIL]"; });
    if (ids.checked) result = result.replace(/\b\d{8,18}\b/g, function (m) { counts.ids++; return "[REDACTED ID]"; });
    if (phone.checked) result = result.replace(/\+?\d[\d\s().-]{6,}\d/g, function (m) {
      var digits = m.replace(/\D/g, "");
      if (digits.length < 8 || digits.length > 15) return m;
      counts.phones++; return "[REDACTED PHONE]";
    });
    return { text: result, counts: counts };
  }
  var result = "";
  function run() {
    if (!input.value.trim()) { status.className = "msg warn"; status.textContent = T.empty; output.value = ""; result = ""; return; }
    var processed = redact(input.value); result = processed.text; output.value = result;
    var summary = T.summary.replace("{emails}", processed.counts.emails).replace("{phones}", processed.counts.phones).replace("{ids}", processed.counts.ids);
    status.className = "msg ok"; status.textContent = T.ready + " " + summary;
  }
  var actions = el("div", { className: "tool-toolbar" });
  var runBtn = el("button", { type: "button", className: "btn btn-primary" }, T.run);
  var copyBtn = el("button", { type: "button", className: "btn btn-outline" }, T.copy);
  var downloadBtn = el("button", { type: "button", className: "btn ghost" }, T.download);
  var clearBtn = el("button", { type: "button", className: "btn ghost" }, T.clear);
  runBtn.addEventListener("click", run);
  copyBtn.addEventListener("click", function () {
    if (!result) { status.className = "msg warn"; status.textContent = T.empty; return; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(result).then(function () { status.textContent = T.copied; }, function () { output.focus(); output.select(); status.textContent = T.copyFail; });
    else { output.focus(); output.select(); status.textContent = T.copyFail; }
  });
  downloadBtn.addEventListener("click", function () {
    if (!result) { status.className = "msg warn"; status.textContent = T.noResult; return; }
    var blob = new Blob([result], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob), a = el("a", { href: url, download: "redacted-text.txt" });
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  });
  clearBtn.addEventListener("click", function () { input.value = ""; output.value = ""; result = ""; status.textContent = ""; status.className = "msg"; });
  [runBtn,copyBtn,downloadBtn,clearBtn].forEach(function (button) { actions.appendChild(button); });
  mount.appendChild(field(T.input, input));
  mount.appendChild(options);
  mount.appendChild(actions);
  mount.appendChild(field(T.result, output));
  mount.appendChild(status);
})();