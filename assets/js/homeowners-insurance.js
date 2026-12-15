(function () {
  "use strict";
  const valEl = document.getElementById("hiHomeValue");
  const rateEl = document.getElementById("hiRate");
  const dedEl = document.getElementById("hiDeductible");
  const riskEl = document.getElementById("hiRisk");
  const outAnnual = document.getElementById("hiAnnual");
  const outMonthly = document.getElementById("hiMonthly");
  const outCoverage = document.getElementById("hiCoverage");
  if (!valEl) return;

  function calc() {
    const homeVal = Math.max(50000, parseFloat(valEl.value) || 350000);
    const baseRatePct = Math.max(0.1, parseFloat(rateEl.value) || 0.55);
    const ded = parseFloat(dedEl.value) || 1000;
    const riskMult = parseFloat(riskEl.value) || 1.0;

    // Deductible adjustment factor
    const dedMult = ded >= 2500 ? 0.88 : ded >= 1500 ? 0.94 : ded <= 500 ? 1.12 : 1.0;
    const annual = homeVal * (baseRatePct / 100) * riskMult * dedMult;
    const monthly = annual / 12;

    if (outAnnual) outAnnual.textContent = "$" + Math.round(annual).toLocaleString();
    if (outMonthly) outMonthly.textContent = "$" + Math.round(monthly).toLocaleString();
    if (outCoverage) outCoverage.textContent = "$" + Math.round(homeVal * 0.8).toLocaleString();
  }

  [valEl, rateEl, dedEl, riskEl].forEach(el => el && el.addEventListener("input", calc));
  calc();
})();
