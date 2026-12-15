(function () {
  "use strict";

  const d1Input = document.getElementById("dcStart");
  const d2Input = document.getElementById("dcEnd");
  const includeEndCheck = document.getElementById("dcIncludeEnd");

  const elTotalDays = document.getElementById("dcTotalDays");
  const elWeeks = document.getElementById("dcWeeks");
  const elMonths = document.getElementById("dcMonths");
  const elWeekdays = document.getElementById("dcWeekdays");

  const baseDateInput = document.getElementById("dcBaseDate");
  const offsetDaysInput = document.getElementById("dcOffsetDays");
  const offsetDirSelect = document.getElementById("dcOffsetDir");
  const elOffsetResult = document.getElementById("dcOffsetResult");

  if (!d1Input || !d2Input) return;

  const lang = (document.documentElement.lang || "en").slice(0, 2);
  const locale = lang === "ar" ? "ar-SA" : lang === "es" ? "es-ES" : "en-US";

  function toYMD(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  const today = new Date();
  const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, today.getDate());
  d1Input.value = toYMD(today);
  d2Input.value = toYMD(nextMonth);
  if (baseDateInput) baseDateInput.value = toYMD(today);

  function calcDiff() {
    if (!d1Input.value || !d2Input.value) return;
    const p1 = d1Input.value.split("-").map(Number);
    const p2 = d2Input.value.split("-").map(Number);
    const a = new Date(p1[0], p1[1] - 1, p1[2], 12, 0, 0);
    const b = new Date(p2[0], p2[1] - 1, p2[2], 12, 0, 0);

    const start = a <= b ? a : b;
    const end = a <= b ? b : a;
    let diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
    if (includeEndCheck && includeEndCheck.checked) diffDays += 1;

    // Count Mon-Fri weekdays
    let weekdays = 0;
    const cursor = new Date(start);
    const steps = Math.round((end - start) / (1000 * 60 * 60 * 24));
    for (let i = 0; i < steps; i++) {
      const dow = cursor.getDay();
      if (dow !== 0 && dow !== 6) weekdays++;
      cursor.setDate(cursor.getDate() + 1);
    }
    if (includeEndCheck && includeEndCheck.checked) {
      const endDow = end.getDay();
      if (endDow !== 0 && endDow !== 6) weekdays++;
    }

    const weeks = (diffDays / 7).toFixed(1);
    const approxMonths = (diffDays / 30.4375).toFixed(1);

    if (elTotalDays) elTotalDays.textContent = diffDays.toLocaleString();
    if (elWeeks) elWeeks.textContent = weeks;
    if (elMonths) elMonths.textContent = approxMonths;
    if (elWeekdays) elWeekdays.textContent = weekdays.toLocaleString();
  }

  function calcOffset() {
    if (!baseDateInput || !baseDateInput.value || !elOffsetResult) return;
    const p = baseDateInput.value.split("-").map(Number);
    const d = new Date(p[0], p[1] - 1, p[2], 12, 0, 0);
    const n = parseInt(offsetDaysInput.value, 10) || 0;
    const mult = offsetDirSelect && offsetDirSelect.value === "sub" ? -1 : 1;
    d.setDate(d.getDate() + n * mult);
    elOffsetResult.textContent = d.toLocaleDateString(locale, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  d1Input.addEventListener("change", calcDiff);
  d2Input.addEventListener("change", calcDiff);
  if (includeEndCheck) includeEndCheck.addEventListener("change", calcDiff);

  if (baseDateInput) baseDateInput.addEventListener("change", calcOffset);
  if (offsetDaysInput) offsetDaysInput.addEventListener("input", calcOffset);
  if (offsetDirSelect) offsetDirSelect.addEventListener("change", calcOffset);

  calcDiff();
  calcOffset();
})();
