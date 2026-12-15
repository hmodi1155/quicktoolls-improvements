(function () {
  "use strict";
  const input = document.getElementById("chkNewItem");
  const btnAdd = document.getElementById("chkAddBtn");
  const listEl = document.getElementById("chkList");
  const statTotal = document.getElementById("chkTotal");
  const statDone = document.getElementById("chkDone");
  const statPct = document.getElementById("chkPct");
  const btnExport = document.getElementById("chkExport");
  const btnClearDone = document.getElementById("chkClearDone");
  if (!input || !listEl) return;

  const KEY = "qt_checklist_items_v1";
  const lang = (document.documentElement.lang || "en").slice(0, 2);
  const DEFAULTS = lang === "ar"
    ? [{ text: "مراجعة خطة المهام اليومية", done: true }, { text: "تجهيز الملفات والمستندات المطلوبة", done: false }, { text: "تصدير القائمة أو طباعتها", done: false }]
    : [{ text: "Review project milestones", done: true }, { text: "Prepare documents and exports", done: false }, { text: "Share or print completed checklist", done: false }];

  let items = [];
  try {
    items = JSON.parse(localStorage.getItem(KEY) || "null") || DEFAULTS;
  } catch (_) { items = DEFAULTS; }

  function save() { localStorage.setItem(KEY, JSON.stringify(items)); }
  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function render() {
    const done = items.filter(i => i.done).length;
    const pct = items.length ? Math.round((done / items.length) * 100) : 0;
    if (statTotal) statTotal.textContent = items.length;
    if (statDone) statDone.textContent = done;
    if (statPct) statPct.textContent = pct + "%";

    listEl.innerHTML = items.map((item, idx) =>
      `<li style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border:1px solid var(--border);border-radius:12px;background:var(--bg-page);">` +
        `<label style="display:flex;align-items:center;gap:10px;cursor:pointer;flex:1;${item.done ? 'text-decoration:line-through;opacity:0.6;' : ''}">` +
          `<input type="checkbox" data-idx="${idx}" ${item.done ? "checked" : ""}>` +
          `<span>${escapeHtml(item.text)}</span>` +
        `</label>` +
        `<button type="button" data-del="${idx}" class="btn btn-outline btn-sm" style="padding:4px 10px;">&times;</button>` +
      `</li>`
    ).join("");

    listEl.querySelectorAll("input[type='checkbox']").forEach(cb => {
      cb.addEventListener("change", () => {
        items[Number(cb.getAttribute("data-idx"))].done = cb.checked;
        save(); render();
      });
    });
    listEl.querySelectorAll("[data-del]").forEach(btn => {
      btn.addEventListener("click", () => {
        items.splice(Number(btn.getAttribute("data-del")), 1);
        save(); render();
      });
    });
  }

  function addItem() {
    const val = input.value.trim();
    if (!val) return;
    items.push({ text: val, done: false });
    input.value = "";
    save(); render();
  }

  btnAdd.addEventListener("click", addItem);
  input.addEventListener("keydown", e => { if (e.key === "Enter") addItem(); });
  if (btnClearDone) btnClearDone.addEventListener("click", () => { items = items.filter(i => !i.done); save(); render(); });
  if (btnExport) btnExport.addEventListener("click", () => {
    const txt = items.map(i => (i.done ? "[x] " : "[ ] ") + i.text).join("\n");
    const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "quicktoolls-checklist.txt"; a.click();
    URL.revokeObjectURL(url);
  });

  render();
})();
