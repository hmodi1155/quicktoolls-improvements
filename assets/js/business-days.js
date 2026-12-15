(function () {
  "use strict";

  const startInput = document.getElementById("bdStartDate");
  const daysInput = document.getElementById("bdDaysCount");
  const dirSelect = document.getElementById("bdDirection");
  const weekendSelect = document.getElementById("bdWeekend");
  const presetBtns = document.querySelectorAll("[data-bd-preset]");

  const elResultDate = document.getElementById("bdResultDate");
  const elDayName = document.getElementById("bdDayName");
  const elCalendarDays = document.getElementById("bdCalendarDays");
  const elSkippedDays = document.getElementById("bdSkippedDays");

  if (!startInput || !daysInput) return;

  const lang = (document.documentElement.lang || "en").slice(0, 2);
  const locale = lang === "ar" ? "ar-SA" : lang === "es" ? "es-ES" : "en-US";

  // Set default date to today (YYYY-MM-DD local)
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  startInput.value = `${yyyy}-${mm}-${dd}`;

  function isWeekend(dateObj, mode) {
    const day = dateObj.getDay(); // 0 = Sun, 5 = Fri, 6 = Sat
    if (mode === "fri-sat") return day === 5 || day === 6;
    return day === 0 || day === 6; // sat-sun default
  }

  function calculate() {
    if (!startInput.value) return;
    const parts = startInput.value.split("-").map(Number);
    const start = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
    const targetBizDays = Math.max(0, Math.min(3650, parseInt(daysInput.value, 10) || 0));
    const step = dirSelect.value === "sub" ? -1 : 1;
    const weekendMode = weekendSelect.value;

    const current = new Date(start);
    let counted = 0;
    let calendarDays = 0;
    let skipped = 0;

    while (counted < targetBizDays) {
      current.setDate(current.getDate() + step);
      calendarDays++;
      if (isWeekend(current, weekendMode)) {
        skipped++;
      } else {
        counted++;
      }
    }

    const formattedDate = current.toLocaleDateString(locale, {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    const weekdayName = current.toLocaleDateString(locale, { weekday: "long" });

    if (elResultDate) elResultDate.textContent = formattedDate;
    if (elDayName) elDayName.textContent = weekdayName;
    if (elCalendarDays) elCalendarDays.textContent = calendarDays.toLocaleString();
    if (elSkippedDays) elSkippedDays.textContent = skipped.toLocaleString();
  }

  presetBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      daysInput.value = btn.getAttribute("data-bd-preset");
      dirSelect.value = "add";
      calculate();
    });
  });

  startInput.addEventListener("change", calculate);
  daysInput.addEventListener("input", calculate);
  dirSelect.addEventListener("change", calculate);
  weekendSelect.addEventListener("change", calculate);

  calculate();
})();
