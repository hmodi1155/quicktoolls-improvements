(function () {
  "use strict";

  const leftArea = document.getElementById("diffLeft");
  const rightArea = document.getElementById("diffRight");
  const btnCompare = document.getElementById("btnCompareDiff");
  const btnClear = document.getElementById("btnClearDiff");
  const ignoreCaseCheck = document.getElementById("diffIgnoreCase");
  const trimLinesCheck = document.getElementById("diffTrimLines");
  const outputBox = document.getElementById("diffOutput");
  const summaryEl = document.getElementById("diffSummary");

  if (!leftArea || !rightArea || !btnCompare) return;

  const lang = (document.documentElement.lang || "en").slice(0, 2);
  const LABELS = {
    en: { same: "Identical", diff: "Changed / Missing", line: "Line" },
    ar: { same: "متطابق", diff: "مختلف / محذوف", line: "سطر" },
    es: { same: "Idéntico", diff: "Diferente", line: "Línea" }
  }[lang] || { same: "Identical", diff: "Changed", line: "Line" };

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function runDiff() {
    const rawA = leftArea.value.split(/\r?\n/);
    const rawB = rightArea.value.split(/\r?\n/);
    const maxLen = Math.max(rawA.length, rawB.length);
    const ignoreCase = ignoreCaseCheck && ignoreCaseCheck.checked;
    const trimLines = trimLinesCheck && trimLinesCheck.checked;

    let sameCount = 0;
    let diffCount = 0;
    const rows = [];

    for (let i = 0; i < maxLen; i++) {
      const a = rawA[i] !== undefined ? rawA[i] : "";
      const b = rawB[i] !== undefined ? rawB[i] : "";

      let normA = trimLines ? a.trim() : a;
      let normB = trimLines ? b.trim() : b;
      if (ignoreCase) {
        normA = normA.toLowerCase();
        normB = normB.toLowerCase();
      }

      const isEqual = normA === normB && (rawA[i] !== undefined && rawB[i] !== undefined);
      if (isEqual) {
        sameCount++;
      } else {
        diffCount++;
      }

      const bg = isEqual
        ? "transparent"
        : "rgba(244, 63, 94, 0.12)";
      const badgeColor = isEqual ? "var(--success)" : "var(--danger)";

      rows.push(
        `<tr style="background:${bg};">` +
          `<td style="width:72px;font-family:var(--font-mono);color:var(--text-muted);">${i + 1}</td>` +
          `<td style="font-family:var(--font-mono);white-space:pre-wrap;">${escapeHtml(a)}</td>` +
          `<td style="font-family:var(--font-mono);white-space:pre-wrap;">${escapeHtml(b)}</td>` +
          `<td style="width:120px;font-weight:700;color:${badgeColor};">${isEqual ? LABELS.same : LABELS.diff}</td>` +
        `</tr>`
      );
    }

    if (summaryEl) {
      summaryEl.textContent = `${LABELS.same}: ${sameCount} | ${LABELS.diff}: ${diffCount}`;
    }
    if (outputBox) {
      outputBox.innerHTML =
        `<div class="data-table-wrap"><table class="data-table"><thead><tr><th>#</th><th>Original</th><th>Modified</th><th>Status</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>`;
    }
  }

  btnCompare.addEventListener("click", runDiff);
  if (btnClear) {
    btnClear.addEventListener("click", function () {
      leftArea.value = "";
      rightArea.value = "";
      if (outputBox) outputBox.innerHTML = "";
      if (summaryEl) summaryEl.textContent = "";
    });
  }
})();
