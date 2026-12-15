/*!
 * Quicktoolls — US Real Estate Calculators (All 51 Calculators)
 * Established US financial, mortgage, investment, renting, valuation & area formulas.
 * All defaults are clearly illustrative examples; users control every input.
 */
(function () {
  "use strict";

  var RE = window.QT_RE;
  var CALCS = window.QT_RE_CALCS = window.QT_RE_CALCS || {};

  function num(v, d) { return RE.safeNum(v, d); }
  function clamp(v, lo, hi) { return RE.clampNum(v, lo, hi); }
  function usd(v) { return RE.fmtUSD(v, 2); }
  function usd2(v) { return RE.fmtUSD(v, 2); }
  function pct(v, d) { return RE.fmtPct(v, d == null || d < 2 ? 2 : d); }
  function fmt(v, d) { return RE.fmtNum(v, d == null ? 2 : d); }
  function mos(m) { return RE.fmtMonths(m); }

  /* =====================================================================
   * CATEGORY A: MORTGAGE & HOME BUYING (1–12)
   * ===================================================================== */

  // 1. Mortgage Calculator
  CALCS["mortgage-calculator"] = {
    name: "Mortgage Calculator",
    fields: [
      { id: "price", label: "Home Price", prefix: "$", default: 425000, min: 0, step: 1000 },
      { id: "downPct", label: "Down Payment (%)", suffix: "%", default: 20, min: 0, max: 100, step: 0.5 },
      { id: "rate", label: "Interest Rate (APR)", suffix: "%", default: 6.5, min: 0, max: 30, step: 0.125 },
      { id: "term", label: "Loan Term", suffix: "yrs", default: 30, min: 1, max: 50, step: 1 },
      { id: "taxAnnual", label: "Annual Property Tax", prefix: "$", default: 4675, min: 0, step: 100, hint: "Enter your local county/city estimate." },
      { id: "insAnnual", label: "Annual Homeowners Insurance", prefix: "$", default: 1800, min: 0, step: 50 },
      { id: "hoaMonthly", label: "Monthly HOA Dues", prefix: "$", default: 0, min: 0, step: 25 },
      { id: "pmiRate", label: "Annual PMI Rate (if <20% down)", suffix: "%", default: 0.65, min: 0, max: 5, step: 0.05 }
    ],
    compute: function (s) {
      var price = Math.max(0, num(s.price, 0));
      var downPct = clamp(num(s.downPct, 0), 0, 100);
      var downAmt = price * (downPct / 100);
      var loan = Math.max(0, price - downAmt);
      var rate = clamp(num(s.rate, 0), 0, 50);
      var term = clamp(num(s.term, 30), 1, 50);
      var ltv = price > 0 ? (loan / price) * 100 : 0;

      var pi = RE.monthlyPI(loan, rate, term);
      var taxMo = Math.max(0, num(s.taxAnnual, 0)) / 12;
      var insMo = Math.max(0, num(s.insAnnual, 0)) / 12;
      var hoaMo = Math.max(0, num(s.hoaMonthly, 0));
      var pmiMo = ltv > 80.001 && loan > 0 ? (loan * (Math.max(0, num(s.pmiRate, 0)) / 100)) / 12 : 0;
      var totalMo = pi + taxMo + insMo + hoaMo + pmiMo;

      var sched = RE.buildAmortization(loan, rate, term, 0, 0, 0);
      var totalCost = sched.totalPaid + (taxMo + insMo + hoaMo) * term * 12;

      return {
        hero: {
          label: "Estimated Total Monthly Payment",
          value: usd2(totalMo),
          sub: "Principal & Interest: " + usd2(pi) + " / month"
        },
        kpis: [
          { label: "Loan Amount", value: usd(loan) },
          { label: "Down Payment", value: usd(downAmt) + " (" + pct(downPct, 1) + ")" },
          { label: "Total Loan Interest", value: usd(sched.totalInterest) },
          { label: "Loan-to-Value (LTV)", value: pct(ltv, 1) }
        ],
        breakdown: [
          { label: "Monthly Principal & Interest (P&I)", value: usd2(pi) },
          { label: "Monthly Property Tax", value: usd2(taxMo) },
          { label: "Monthly Homeowners Insurance", value: usd2(insMo) },
          { label: "Monthly PMI" + (ltv <= 80.001 ? " (Not required at ≥20% down)" : ""), value: usd2(pmiMo) },
          { label: "Monthly HOA Dues", value: usd2(hoaMo) },
          { label: "Total Monthly Housing Payment", value: usd2(totalMo), total: true },
          { label: "Total of All P&I Payments (" + term + " yrs)", value: usd(sched.totalPaid) },
          { label: "Estimated Total Housing Outlay (incl. Tax/Ins/HOA)", value: usd(totalCost) }
        ],
        chart: {
          type: "stacked",
          title: "Monthly Payment Breakdown",
          segments: [
            { label: "Principal & Interest", value: pi, display: usd2(pi), color: "#4f46e5" },
            { label: "Property Tax", value: taxMo, display: usd2(taxMo), color: "#0891b2" },
            { label: "Insurance", value: insMo, display: usd2(insMo), color: "#047857" },
            { label: "PMI", value: pmiMo, display: usd2(pmiMo), color: "#d97706" },
            { label: "HOA", value: hoaMo, display: usd2(hoaMo), color: "#7c3aed" }
          ]
        },
        table: sched.years.length ? {
          title: "Annual Amortization Summary",
          headers: ["Year", "Annual P&I", "Principal Paid", "Interest Paid", "Ending Balance"],
          rows: sched.years.map(function (y) {
            return ["Year " + y.year, usd(y.payment), usd(y.principal), usd(y.interest), usd(y.balance)];
          })
        } : null
      };
    }
  };

  // 2. Home Affordability Calculator
  CALCS["home-affordability-calculator"] = {
    name: "Home Affordability Calculator",
    fields: [
      { id: "income", label: "Annual Gross Household Income", prefix: "$", default: 110000, min: 0, step: 1000 },
      { id: "debts", label: "Monthly Debt Payments", prefix: "$", default: 550, min: 0, step: 50, hint: "Auto loans, student loans, credit card minimums." },
      { id: "down", label: "Available Down Payment", prefix: "$", default: 60000, min: 0, step: 1000 },
      { id: "rate", label: "Mortgage Interest Rate", suffix: "%", default: 6.5, min: 0, max: 30, step: 0.125 },
      { id: "term", label: "Loan Term", suffix: "yrs", default: 30, min: 1, max: 50, step: 1 },
      { id: "taxRate", label: "Annual Property Tax Rate", suffix: "%", default: 1.15, min: 0, max: 10, step: 0.05 },
      { id: "insAnnual", label: "Annual Homeowners Insurance", prefix: "$", default: 1800, min: 0, step: 50 },
      { id: "hoaMonthly", label: "Monthly HOA Dues", prefix: "$", default: 0, min: 0, step: 25 },
      { id: "frontDti", label: "Front-End DTI Limit", suffix: "%", default: 28, min: 10, max: 50, step: 1, hint: "Traditional US guideline is 28%." },
      { id: "backDti", label: "Back-End DTI Limit", suffix: "%", default: 36, min: 15, max: 55, step: 1, hint: "Traditional US guideline is 36% (some loans allow higher)." }
    ],
    compute: function (s) {
      var incomeMo = Math.max(0, num(s.income, 0)) / 12;
      var debts = Math.max(0, num(s.debts, 0));
      var down = Math.max(0, num(s.down, 0));
      var rate = clamp(num(s.rate, 0), 0, 50);
      var term = clamp(num(s.term, 30), 1, 50);
      var taxRate = Math.max(0, num(s.taxRate, 0)) / 100;
      var insMo = Math.max(0, num(s.insAnnual, 0)) / 12;
      var hoaMo = Math.max(0, num(s.hoaMonthly, 0));
      var frontCap = incomeMo * (clamp(num(s.frontDti, 28), 1, 80) / 100);
      var backCap = Math.max(0, incomeMo * (clamp(num(s.backDti, 36), 1, 80) / 100) - debts);
      var maxHousing = Math.max(0, Math.min(frontCap, backCap));
      var limitingRule = frontCap <= backCap ? "Front-End DTI (" + fmt(s.frontDti, 0) + "% of income)" : "Back-End DTI (" + fmt(s.backDti, 0) + "% incl. debts)";

      function costAtPrice(P) {
        var loan = Math.max(0, P - down);
        var pi = RE.monthlyPI(loan, rate, term);
        var tax = (P * taxRate) / 12;
        var pmi = (P > 0 && loan / P > 0.80001) ? (loan * 0.0065) / 12 : 0;
        return pi + tax + insMo + hoaMo + pmi;
      }

      var maxPrice = 0;
      if (maxHousing > insMo + hoaMo) {
        var lo = 0, hi = Math.max(down + 100000, maxHousing * 400);
        for (var i = 0; i < 60; i++) {
          var mid = (lo + hi) / 2;
          if (costAtPrice(mid) <= maxHousing) lo = mid;
          else hi = mid;
        }
        maxPrice = lo;
      } else {
        maxPrice = down;
      }

      var loan = Math.max(0, maxPrice - down);
      var pi = RE.monthlyPI(loan, rate, term);
      var taxMo = (maxPrice * taxRate) / 12;
      var pmiMo = (maxPrice > 0 && loan / maxPrice > 0.80001) ? (loan * 0.0065) / 12 : 0;
      var totalMo = pi + taxMo + insMo + hoaMo + pmiMo;
      var downPct = maxPrice > 0 ? (down / maxPrice) * 100 : 0;
      var actualFront = incomeMo > 0 ? (totalMo / incomeMo) * 100 : 0;
      var actualBack = incomeMo > 0 ? ((totalMo + debts) / incomeMo) * 100 : 0;

      return {
        hero: {
          label: "Estimated Maximum Home Price",
          value: usd(maxPrice),
          sub: "Estimated Monthly Housing Budget: " + usd2(totalMo) + " · Limited by " + limitingRule
        },
        kpis: [
          { label: "Estimated Loan Amount", value: usd(loan) },
          { label: "Down Payment Share", value: pct(downPct, 1) },
          { label: "Front-End Housing Ratio", value: pct(actualFront, 1) },
          { label: "Back-End Total DTI", value: pct(actualBack, 1) }
        ],
        breakdown: [
          { label: "Monthly Gross Income", value: usd2(incomeMo) },
          { label: "Max Housing via Front-End Rule", value: usd2(frontCap) },
          { label: "Max Housing via Back-End Rule (after debts)", value: usd2(backCap) },
          { label: "Estimated Monthly P&I", value: usd2(pi) },
          { label: "Estimated Monthly Property Tax", value: usd2(taxMo) },
          { label: "Monthly Insurance + HOA", value: usd2(insMo + hoaMo) },
          { label: "Estimated Monthly PMI (0.65% est. if <20% down)", value: usd2(pmiMo) },
          { label: "Total Monthly Housing Payment", value: usd2(totalMo), total: true }
        ],
        note: "This estimate uses your entered DTI guidelines and is not a lender pre-approval. Lenders also review credit score, cash reserves, loan program rules, and local taxes.",
        chart: {
          type: "stacked",
          title: "Monthly Gross Income Allocation",
          segments: [
            { label: "Housing Payment", value: totalMo, display: usd2(totalMo), color: "#4f46e5" },
            { label: "Existing Debts", value: debts, display: usd2(debts), color: "#d97706" },
            { label: "Remaining Pre-Tax Income", value: Math.max(0, incomeMo - totalMo - debts), display: usd2(Math.max(0, incomeMo - totalMo - debts)), color: "#047857" }
          ]
        }
      };
    }
  };

  // 3. Monthly Mortgage Payment Calculator
  CALCS["monthly-mortgage-payment-calculator"] = {
    name: "Monthly Mortgage Payment Calculator",
    fields: [
      { id: "loan", label: "Mortgage Loan Amount", prefix: "$", default: 340000, min: 0, step: 1000 },
      { id: "rate", label: "Annual Interest Rate", suffix: "%", default: 6.375, min: 0, max: 30, step: 0.125 },
      { id: "term", label: "Loan Term", suffix: "yrs", default: 30, min: 1, max: 50, step: 1 },
      { id: "taxMo", label: "Monthly Property Tax", prefix: "$", default: 360, min: 0, step: 10 },
      { id: "insMo", label: "Monthly Homeowners Insurance", prefix: "$", default: 150, min: 0, step: 10 },
      { id: "pmiMo", label: "Monthly PMI (optional)", prefix: "$", default: 0, min: 0, step: 10 },
      { id: "hoaMo", label: "Monthly HOA Fee (optional)", prefix: "$", default: 0, min: 0, step: 10 }
    ],
    compute: function (s) {
      var loan = Math.max(0, num(s.loan, 0));
      var rate = clamp(num(s.rate, 0), 0, 50);
      var term = clamp(num(s.term, 30), 1, 50);
      var pi = RE.monthlyPI(loan, rate, term);
      var m1Int = loan * (rate / 100 / 12);
      var m1Prin = Math.max(0, pi - m1Int);
      var tax = Math.max(0, num(s.taxMo, 0));
      var ins = Math.max(0, num(s.insMo, 0));
      var pmi = Math.max(0, num(s.pmiMo, 0));
      var hoa = Math.max(0, num(s.hoaMo, 0));
      var total = pi + tax + ins + pmi + hoa;
      var totalPI = pi * term * 12;
      var totalInt = Math.max(0, totalPI - loan);

      return {
        hero: {
          label: "Total Monthly Mortgage Payment",
          value: usd2(total),
          sub: "Annual Total: " + usd(total * 12) + " · Bi-Weekly P&I Equivalent: " + usd2(pi / 2)
        },
        kpis: [
          { label: "Monthly P&I Only", value: usd2(pi) },
          { label: "Month 1 Principal", value: usd2(m1Prin) },
          { label: "Month 1 Interest", value: usd2(m1Int) },
          { label: "Lifetime Loan Interest", value: usd(totalInt) }
        ],
        breakdown: [
          { label: "Monthly Principal & Interest", value: usd2(pi) },
          { label: "Monthly Property Tax", value: usd2(tax) },
          { label: "Monthly Homeowners Insurance", value: usd2(ins) },
          { label: "Monthly PMI", value: usd2(pmi) },
          { label: "Monthly HOA Fee", value: usd2(hoa) },
          { label: "Total Monthly Payment", value: usd2(total), total: true }
        ],
        chart: {
          type: "stacked",
          title: "Monthly Payment Composition",
          segments: [
            { label: "Month 1 Principal", value: m1Prin, display: usd2(m1Prin), color: "#047857" },
            { label: "Month 1 Interest", value: m1Int, display: usd2(m1Int), color: "#4f46e5" },
            { label: "Tax", value: tax, display: usd2(tax), color: "#0891b2" },
            { label: "Insurance", value: ins, display: usd2(ins), color: "#7c3aed" },
            { label: "PMI + HOA", value: pmi + hoa, display: usd2(pmi + hoa), color: "#d97706" }
          ]
        }
      };
    }
  };

  // 4. Mortgage Amortization Calculator
  CALCS["mortgage-amortization-calculator"] = {
    name: "Mortgage Amortization Calculator",
    fields: [
      { id: "loan", label: "Loan Amount", prefix: "$", default: 360000, min: 0, step: 1000 },
      { id: "rate", label: "Annual Interest Rate", suffix: "%", default: 6.5, min: 0, max: 30, step: 0.125 },
      { id: "term", label: "Loan Term", suffix: "yrs", default: 30, min: 1, max: 50, step: 1 },
      { id: "extraMo", label: "Optional Extra Monthly Payment", prefix: "$", default: 0, min: 0, step: 25 }
    ],
    compute: function (s, opts) {
      var loan = Math.max(0, num(s.loan, 0));
      var rate = clamp(num(s.rate, 0), 0, 50);
      var term = clamp(num(s.term, 30), 1, 50);
      var extra = Math.max(0, num(s.extraMo, 0));

      var base = RE.buildAmortization(loan, rate, term, 0, 0, 0);
      var sched = extra > 0 ? RE.buildAmortization(loan, rate, term, extra, 0, 0) : base;
      var intSaved = Math.max(0, base.totalInterest - sched.totalInterest);
      var monthsSaved = Math.max(0, base.monthsCount - sched.monthsCount);

      var view = (opts && opts.scheduleView) || "annual";
      var table = view === "monthly" ? {
        title: "Monthly Amortization Schedule (" + sched.monthsCount + " Payments)",
        headers: ["Month", "Payment", "Principal", "Interest", "Remaining Balance"],
        rows: sched.months.map(function (m) {
          return ["Mo " + m.month, usd2(m.payment), usd2(m.principal), usd2(m.interest), usd2(m.balance)];
        })
      } : {
        title: "Annual Amortization Schedule",
        headers: ["Year", "Total Payments", "Principal Paid", "Interest Paid", "Ending Balance"],
        rows: sched.years.map(function (y) {
          return ["Year " + y.year, usd(y.payment), usd(y.principal), usd(y.interest), usd(y.balance)];
        })
      };

      var balPts = [{ x: "Yr 0", y: loan }];
      var cumIntPts = [{ x: "Yr 0", y: 0 }];
      var runningInt = 0;
      sched.years.forEach(function (y) {
        runningInt += y.interest;
        balPts.push({ x: "Yr " + y.year, y: y.balance });
        cumIntPts.push({ x: "Yr " + y.year, y: runningInt });
      });

      return {
        hero: {
          label: "Monthly Principal & Interest",
          value: usd2(sched.basePayment + extra),
          sub: extra > 0
            ? "Base P&I: " + usd2(sched.basePayment) + " + Extra: " + usd2(extra) + " · Payoff in " + mos(sched.monthsCount)
            : "Payoff in " + mos(sched.monthsCount) + " (" + sched.monthsCount + " payments)"
        },
        kpis: [
          { label: "Total Interest Paid", value: usd(sched.totalInterest) },
          { label: "Total Amount Paid", value: usd(sched.totalPaid) },
          { label: "Interest Saved", value: usd(intSaved), tone: intSaved > 0 ? "positive" : "" },
          { label: "Time Saved", value: mos(monthsSaved), tone: monthsSaved > 0 ? "positive" : "" }
        ],
        breakdown: [
          { label: "Original Principal", value: usd(loan) },
          { label: "Total Scheduled Interest", value: usd(sched.totalInterest) },
          { label: "Interest-to-Principal Ratio", value: loan > 0 ? pct((sched.totalInterest / loan) * 100, 1) : "0.0%" },
          { label: "Total Payments Over Life of Loan", value: usd(sched.totalPaid), total: true }
        ],
        chart: {
          type: "line",
          title: "Remaining Loan Balance vs. Cumulative Interest",
          series: [
            { label: "Remaining Balance", points: balPts, color: "#4f46e5" },
            { label: "Cumulative Interest", points: cumIntPts, color: "#d97706" }
          ]
        },
        scheduleToggle: true,
        table: table
      };
    }
  };

  // 5. Down Payment Calculator
  CALCS["down-payment-calculator"] = {
    name: "Down Payment Calculator",
    fields: [
      { id: "price", label: "Target Home Price", prefix: "$", default: 400000, min: 0, step: 1000 },
      { id: "downPct", label: "Down Payment Percentage", suffix: "%", default: 10, min: 0, max: 100, step: 0.5 },
      { id: "closingPct", label: "Estimated Buyer Closing Costs", suffix: "%", default: 3, min: 0, max: 15, step: 0.25, hint: "Often 2%–5% of home price depending on state and lender." },
      { id: "currentSavings", label: "Current Home Savings", prefix: "$", default: 25000, min: 0, step: 500 },
      { id: "monthlySave", label: "Monthly Savings Contribution", prefix: "$", default: 1200, min: 0, step: 50 }
    ],
    compute: function (s) {
      var price = Math.max(0, num(s.price, 0));
      var downPct = clamp(num(s.downPct, 0), 0, 100);
      var closingPct = clamp(num(s.closingPct, 0), 0, 25);
      var savings = Math.max(0, num(s.currentSavings, 0));
      var monthlySave = Math.max(0, num(s.monthlySave, 0));

      var downAmt = price * (downPct / 100);
      var closingAmt = price * (closingPct / 100);
      var totalCashNeeded = downAmt + closingAmt;
      var loan = Math.max(0, price - downAmt);
      var ltv = price > 0 ? (loan / price) * 100 : 0;
      var gap = Math.max(0, totalCashNeeded - savings);
      var monthsToSave = gap <= 0 ? 0 : (monthlySave > 0 ? Math.ceil(gap / monthlySave) : Infinity);

      var tiers = [3, 3.5, 5, 10, 15, 20];
      return {
        hero: {
          label: "Total Cash Needed at Closing",
          value: usd(totalCashNeeded),
          sub: "Down Payment: " + usd(downAmt) + " (" + pct(downPct, 1) + ") + Est. Closing Costs: " + usd(closingAmt)
        },
        kpis: [
          { label: "Down Payment Amount", value: usd(downAmt) },
          { label: "Estimated Loan Amount", value: usd(loan) },
          { label: "Remaining Savings Needed", value: usd(gap), tone: gap === 0 ? "positive" : "" },
          { label: "Time to Reach Goal", value: gap === 0 ? "Goal met!" : (Number.isFinite(monthsToSave) ? mos(monthsToSave) : "Enter monthly savings") }
        ],
        breakdown: [
          { label: "Down Payment (" + pct(downPct, 1) + ")", value: usd(downAmt) },
          { label: "Estimated Buyer Closing Costs (" + pct(closingPct, 1) + ")", value: usd(closingAmt) },
          { label: "Total Cash to Close", value: usd(totalCashNeeded), total: true },
          { label: "Current Savings Available", value: usd(savings) },
          { label: "Loan-to-Value (LTV)", value: pct(ltv, 1) + (ltv > 80 ? " (PMI typically applies on conventional loans)" : " (No conventional PMI)") }
        ],
        chart: {
          type: "stacked",
          title: "Savings Progress Toward Cash to Close",
          segments: [
            { label: "Saved So Far", value: Math.min(savings, totalCashNeeded), display: usd(Math.min(savings, totalCashNeeded)), color: "#047857" },
            { label: "Still Needed", value: gap, display: usd(gap), color: "#4f46e5" }
          ]
        },
        table: {
          title: "Down Payment Comparison by Percentage",
          headers: ["Down %", "Down Payment", "Loan Amount", "Est. Closing Costs", "Total Cash Needed", "PMI Likely?"],
          rows: tiers.map(function (t) {
            var d = price * (t / 100);
            return [t + "%", usd(d), usd(price - d), usd(closingAmt), usd(d + closingAmt), t < 20 ? "Yes (Conv./FHA)" : "No"];
          })
        }
      };
    }
  };

  // 6. Mortgage Refinance Calculator
  CALCS["mortgage-refinance-calculator"] = {
    name: "Mortgage Refinance Calculator",
    fields: [
      { id: "balance", label: "Current Loan Balance", prefix: "$", default: 310000, min: 0, step: 1000 },
      { id: "curRate", label: "Current Interest Rate", suffix: "%", default: 7.25, min: 0, max: 30, step: 0.125 },
      { id: "remYears", label: "Remaining Loan Term", suffix: "yrs", default: 26, min: 1, max: 50, step: 1 },
      { id: "newRate", label: "New Refinance Rate", suffix: "%", default: 5.875, min: 0, max: 30, step: 0.125 },
      { id: "newTerm", label: "New Loan Term", suffix: "yrs", default: 30, min: 1, max: 50, step: 1 },
      { id: "closingCosts", label: "Refinance Closing Costs", prefix: "$", default: 5500, min: 0, step: 250 },
      { id: "rollIn", label: "Roll closing costs into new loan balance", type: "checkbox", default: false, full: true }
    ],
    compute: function (s) {
      var bal = Math.max(0, num(s.balance, 0));
      var curRate = clamp(num(s.curRate, 0), 0, 50);
      var remYrs = clamp(num(s.remYears, 25), 1, 50);
      var newRate = clamp(num(s.newRate, 0), 0, 50);
      var newTerm = clamp(num(s.newTerm, 30), 1, 50);
      var costs = Math.max(0, num(s.closingCosts, 0));
      var newPrincipal = s.rollIn ? bal + costs : bal;

      var curPI = RE.monthlyPI(bal, curRate, remYrs);
      var newPI = RE.monthlyPI(newPrincipal, newRate, newTerm);
      var moSavings = curPI - newPI;

      var curTotal = curPI * remYrs * 12;
      var curInt = Math.max(0, curTotal - bal);
      var newTotal = newPI * newTerm * 12 + (s.rollIn ? 0 : costs);
      var newInt = Math.max(0, newPI * newTerm * 12 - newPrincipal);
      var lifetimeSavings = curTotal - newTotal;
      var breakEvenMo = moSavings > 0 ? Math.ceil(costs / moSavings) : Infinity;

      return {
        hero: {
          label: moSavings >= 0 ? "Estimated Monthly Payment Savings" : "Monthly Payment Change",
          value: (moSavings >= 0 ? usd2(moSavings) + "/mo" : "+" + usd2(Math.abs(moSavings)) + "/mo"),
          sub: moSavings > 0
            ? "Break-Even Point: " + (costs === 0 ? "Immediate" : mos(breakEvenMo))
            : "New payment is higher (may still save lifetime interest if shortening term)."
        },
        kpis: [
          { label: "Current Monthly P&I", value: usd2(curPI) },
          { label: "New Monthly P&I", value: usd2(newPI) },
          { label: "Break-Even Period", value: moSavings > 0 ? (costs === 0 ? "Immediate" : mos(breakEvenMo)) : "N/A" },
          { label: "Net Lifetime Savings", value: usd(lifetimeSavings), tone: lifetimeSavings >= 0 ? "positive" : "negative" }
        ],
        breakdown: [
          { label: "New Financed Loan Amount", value: usd(newPrincipal) },
          { label: "Remaining Cost on Current Loan", value: usd(curTotal) },
          { label: "Remaining Interest on Current Loan", value: usd(curInt) },
          { label: "Total Cost on New Loan (incl. closing costs)", value: usd(newTotal) },
          { label: "Total Interest on New Loan", value: usd(newInt) },
          { label: "Net Lifetime Cost Difference", value: usd(lifetimeSavings), total: true }
        ],
        note: "Extending your loan term back to 30 years can reduce monthly payments while increasing total lifetime interest. Check both monthly cash flow and total lifetime cost.",
        chart: {
          type: "bars",
          title: "Total Remaining Cost Comparison",
          bars: [
            { label: "Keep Current Loan", value: curTotal, display: usd(curTotal), color: "#d97706" },
            { label: "Refinance (incl. Closing Costs)", value: newTotal, display: usd(newTotal), color: "#047857" }
          ]
        }
      };
    }
  };

  // 7. FHA Loan Calculator
  CALCS["fha-loan-calculator"] = {
    name: "FHA Loan Calculator",
    fields: [
      { id: "price", label: "Home Price", prefix: "$", default: 350000, min: 0, step: 1000 },
      { id: "downPct", label: "Down Payment (%)", suffix: "%", default: 3.5, min: 0, max: 100, step: 0.5, hint: "FHA minimum is typically 3.5% (580+ credit) or 10% (500–579 credit)." },
      { id: "rate", label: "FHA Interest Rate", suffix: "%", default: 6.25, min: 0, max: 30, step: 0.125 },
      { id: "term", label: "Loan Term", type: "select", default: "30", options: [{ value: "30", label: "30 Years" }, { value: "15", label: "15 Years" }] },
      { id: "ufmipPct", label: "Upfront MIP Rate (UFMIP)", suffix: "%", default: 1.75, min: 0, max: 5, step: 0.05, hint: "Standard FHA Upfront MIP is commonly 1.75% of base loan." },
      { id: "annualMipPct", label: "Annual MIP Rate", suffix: "%", default: 0.55, min: 0, max: 2, step: 0.05, hint: "Varies by LTV, term, and loan size (commonly 0.55% for 30-yr >95% LTV)." },
      { id: "taxAnnual", label: "Annual Property Tax", prefix: "$", default: 3850, min: 0, step: 100 },
      { id: "insAnnual", label: "Annual Homeowners Insurance", prefix: "$", default: 1650, min: 0, step: 50 },
      { id: "hoaMonthly", label: "Monthly HOA Dues", prefix: "$", default: 0, min: 0, step: 25 },
      { id: "financeUfmip", label: "Finance Upfront MIP into the loan amount", type: "checkbox", default: true, full: true }
    ],
    compute: function (s) {
      var price = Math.max(0, num(s.price, 0));
      var downPct = clamp(num(s.downPct, 3.5), 0, 100);
      var downAmt = price * (downPct / 100);
      var baseLoan = Math.max(0, price - downAmt);
      var ufmip = baseLoan * (clamp(num(s.ufmipPct, 1.75), 0, 10) / 100);
      var totalLoan = s.financeUfmip ? baseLoan + ufmip : baseLoan;
      var term = clamp(num(s.term, 30), 1, 40);
      var rate = clamp(num(s.rate, 0), 0, 50);

      var pi = RE.monthlyPI(totalLoan, rate, term);
      var annualMip = baseLoan * (clamp(num(s.annualMipPct, 0.55), 0, 5) / 100);
      var moMip = annualMip / 12;
      var taxMo = Math.max(0, num(s.taxAnnual, 0)) / 12;
      var insMo = Math.max(0, num(s.insAnnual, 0)) / 12;
      var hoaMo = Math.max(0, num(s.hoaMonthly, 0));
      var totalMo = pi + moMip + taxMo + insMo + hoaMo;
      var mipRule = downPct >= 10 ? "11 years (with ≥10% down)" : "Life of the FHA loan (with <10% down)";

      return {
        hero: {
          label: "Estimated Total Monthly FHA Payment",
          value: usd2(totalMo),
          sub: "Includes P&I (" + usd2(pi) + ") + Monthly MIP (" + usd2(moMip) + ") + Tax/Ins/HOA"
        },
        kpis: [
          { label: "Base FHA Loan", value: usd(baseLoan) },
          { label: "Upfront MIP (" + pct(s.ufmipPct, 2) + ")", value: usd(ufmip) },
          { label: "Total Financed Loan", value: usd(totalLoan) },
          { label: "Monthly FHA MIP", value: usd2(moMip) }
        ],
        breakdown: [
          { label: "Down Payment (" + pct(downPct, 1) + ")", value: usd(downAmt) },
          { label: "Monthly Principal & Interest", value: usd2(pi) },
          { label: "Monthly FHA Mortgage Insurance (MIP)", value: usd2(moMip) },
          { label: "Monthly Property Tax", value: usd2(taxMo) },
          { label: "Monthly Homeowners Insurance", value: usd2(insMo) },
          { label: "Monthly HOA Dues", value: usd2(hoaMo) },
          { label: "Total Monthly Payment", value: usd2(totalMo), total: true },
          { label: "Typical FHA MIP Duration", value: mipRule }
        ],
        note: "FHA loans are subject to county-level FHA loan limits, primary residence occupancy, and HUD MIP schedules. Verify current FHA guidelines and county limits with an FHA-approved lender.",
        chart: {
          type: "stacked",
          title: "Monthly FHA Payment Breakdown",
          segments: [
            { label: "Principal & Interest", value: pi, display: usd2(pi), color: "#4f46e5" },
            { label: "Monthly MIP", value: moMip, display: usd2(moMip), color: "#d97706" },
            { label: "Property Tax", value: taxMo, display: usd2(taxMo), color: "#0891b2" },
            { label: "Insurance & HOA", value: insMo + hoaMo, display: usd2(insMo + hoaMo), color: "#047857" }
          ]
        }
      };
    }
  };

  // 8. VA Loan Calculator
  CALCS["va-loan-calculator"] = {
    name: "VA Loan Calculator",
    fields: [
      { id: "price", label: "Home Price", prefix: "$", default: 420000, min: 0, step: 1000 },
      { id: "downPct", label: "Down Payment (%)", suffix: "%", default: 0, min: 0, max: 100, step: 1, hint: "Eligible VA borrowers can often finance up to 100% (0% down)." },
      { id: "rate", label: "VA Interest Rate", suffix: "%", default: 6.0, min: 0, max: 30, step: 0.125 },
      { id: "term", label: "Loan Term", type: "select", default: "30", options: [{ value: "30", label: "30 Years" }, { value: "15", label: "15 Years" }] },
      { id: "usage", label: "VA Loan Usage & Fee Status", type: "select", default: "first", options: [
        { value: "first", label: "First-Time VA Use" },
        { value: "subsequent", label: "Subsequent VA Use" },
        { value: "exempt", label: "Funding Fee Exempt (e.g., VA Disability)" }
      ]},
      { id: "fundingFeePct", label: "VA Funding Fee Rate", suffix: "%", default: 2.15, min: 0, max: 5, step: 0.05, hint: "Auto-updates by tier/down payment; edit to match your lender quote." },
      { id: "taxAnnual", label: "Annual Property Tax", prefix: "$", default: 4400, min: 0, step: 100 },
      { id: "insAnnual", label: "Annual Homeowners Insurance", prefix: "$", default: 1750, min: 0, step: 50 },
      { id: "hoaMonthly", label: "Monthly HOA Dues", prefix: "$", default: 0, min: 0, step: 25 },
      { id: "financeFee", label: "Finance VA Funding Fee into loan", type: "checkbox", default: true, full: true }
    ],
    onFieldChange: function (fieldId, state, rerender, mountEl) {
      if (fieldId === "usage" || fieldId === "downPct") {
        var dp = clamp(num(state.downPct, 0), 0, 100);
        var suggested = 0;
        if (state.usage === "exempt") suggested = 0;
        else if (dp >= 10) suggested = 1.25;
        else if (dp >= 5) suggested = 1.5;
        else suggested = state.usage === "subsequent" ? 3.3 : 2.15;
        state.fundingFeePct = suggested;
        if (rerender) rerender();
        else if (mountEl) {
          var feeIn = mountEl.querySelector("#re-in-fundingFeePct");
          if (feeIn) feeIn.value = RE.fmtFixed(suggested, 2);
        }
      }
    },
    compute: function (s) {
      var price = Math.max(0, num(s.price, 0));
      var downPct = clamp(num(s.downPct, 0), 0, 100);
      var downAmt = price * (downPct / 100);
      var baseLoan = Math.max(0, price - downAmt);
      var feePct = clamp(num(s.fundingFeePct, 0), 0, 10);
      var fundingFee = baseLoan * (feePct / 100);
      var totalLoan = s.financeFee ? baseLoan + fundingFee : baseLoan;
      var term = clamp(num(s.term, 30), 1, 40);
      var rate = clamp(num(s.rate, 0), 0, 50);

      var pi = RE.monthlyPI(totalLoan, rate, term);
      var taxMo = Math.max(0, num(s.taxAnnual, 0)) / 12;
      var insMo = Math.max(0, num(s.insAnnual, 0)) / 12;
      var hoaMo = Math.max(0, num(s.hoaMonthly, 0));
      var totalMo = pi + taxMo + insMo + hoaMo;
      var totalInt = Math.max(0, pi * term * 12 - totalLoan);

      return {
        hero: {
          label: "Estimated Total Monthly VA Payment",
          value: usd2(totalMo),
          sub: "Monthly P&I: " + usd2(pi) + " · $0 Monthly PMI (VA Benefit)"
        },
        kpis: [
          { label: "Base VA Loan", value: usd(baseLoan) },
          { label: "VA Funding Fee (" + pct(feePct, 2) + ")", value: usd(fundingFee) },
          { label: "Total Financed Loan", value: usd(totalLoan) },
          { label: "Monthly PMI", value: "$0.00", tone: "positive" }
        ],
        breakdown: [
          { label: "Down Payment (" + pct(downPct, 1) + ")", value: usd(downAmt) },
          { label: "VA Funding Fee (" + (s.financeFee ? "Financed" : "Paid at closing") + ")", value: usd(fundingFee) },
          { label: "Monthly Principal & Interest", value: usd2(pi) },
          { label: "Monthly Property Tax", value: usd2(taxMo) },
          { label: "Monthly Homeowners Insurance", value: usd2(insMo) },
          { label: "Monthly HOA Dues", value: usd2(hoaMo) },
          { label: "Total Monthly Payment", value: usd2(totalMo), total: true },
          { label: "Estimated Lifetime Loan Interest", value: usd(totalInt) }
        ],
        note: "VA-backed mortgages require a Certificate of Eligibility (COE) and primary residence occupancy. VA loans do not charge monthly PMI, and eligible disabled veterans or Purple Heart recipients may be exempt from the VA Funding Fee.",
        chart: {
          type: "stacked",
          title: "Monthly VA Payment Breakdown",
          segments: [
            { label: "Principal & Interest", value: pi, display: usd2(pi), color: "#4f46e5" },
            { label: "Property Tax", value: taxMo, display: usd2(taxMo), color: "#0891b2" },
            { label: "Insurance", value: insMo, display: usd2(insMo), color: "#047857" },
            { label: "HOA", value: hoaMo, display: usd2(hoaMo), color: "#7c3aed" }
          ]
        }
      };
    }
  };

  // 9. USDA Loan Calculator
  CALCS["usda-loan-calculator"] = {
    name: "USDA Loan Calculator",
    fields: [
      { id: "price", label: "Home Price", prefix: "$", default: 285000, min: 0, step: 1000 },
      { id: "downPct", label: "Down Payment (%)", suffix: "%", default: 0, min: 0, max: 100, step: 1, hint: "USDA Guaranteed Loans allow 0% down for eligible rural properties." },
      { id: "rate", label: "USDA Interest Rate", suffix: "%", default: 6.125, min: 0, max: 30, step: 0.125 },
      { id: "term", label: "Loan Term", suffix: "yrs", default: 30, min: 10, max: 38, step: 1 },
      { id: "upfrontFeePct", label: "Upfront Guarantee Fee", suffix: "%", default: 1.0, min: 0, max: 5, step: 0.05, hint: "Common USDA upfront guarantee fee is 1.0% (editable)." },
      { id: "annualFeePct", label: "Annual Guarantee Fee", suffix: "%", default: 0.35, min: 0, max: 2, step: 0.05, hint: "Common USDA annual fee is 0.35% of unpaid principal (editable)." },
      { id: "taxAnnual", label: "Annual Property Tax", prefix: "$", default: 2850, min: 0, step: 100 },
      { id: "insAnnual", label: "Annual Homeowners Insurance", prefix: "$", default: 1500, min: 0, step: 50 },
      { id: "hoaMonthly", label: "Monthly HOA Dues", prefix: "$", default: 0, min: 0, step: 25 },
      { id: "financeFee", label: "Finance Upfront Guarantee Fee into loan", type: "checkbox", default: true, full: true }
    ],
    compute: function (s) {
      var price = Math.max(0, num(s.price, 0));
      var downPct = clamp(num(s.downPct, 0), 0, 100);
      var downAmt = price * (downPct / 100);
      var baseLoan = Math.max(0, price - downAmt);
      var upfrontFee = baseLoan * (clamp(num(s.upfrontFeePct, 1.0), 0, 10) / 100);
      var totalLoan = s.financeFee ? baseLoan + upfrontFee : baseLoan;
      var rate = clamp(num(s.rate, 0), 0, 50);
      var term = clamp(num(s.term, 30), 1, 40);

      var pi = RE.monthlyPI(totalLoan, rate, term);
      var moGuaranteeFee = (totalLoan * (clamp(num(s.annualFeePct, 0.35), 0, 5) / 100)) / 12;
      var taxMo = Math.max(0, num(s.taxAnnual, 0)) / 12;
      var insMo = Math.max(0, num(s.insAnnual, 0)) / 12;
      var hoaMo = Math.max(0, num(s.hoaMonthly, 0));
      var totalMo = pi + moGuaranteeFee + taxMo + insMo + hoaMo;

      return {
        hero: {
          label: "Estimated Total Monthly USDA Payment",
          value: usd2(totalMo),
          sub: "Includes P&I (" + usd2(pi) + ") + Year-1 Monthly Guarantee Fee (" + usd2(moGuaranteeFee) + ")"
        },
        kpis: [
          { label: "Base Loan Amount", value: usd(baseLoan) },
          { label: "Upfront Guarantee Fee", value: usd(upfrontFee) },
          { label: "Total Financed Loan", value: usd(totalLoan) },
          { label: "Yr-1 Monthly Guarantee Fee", value: usd2(moGuaranteeFee) }
        ],
        breakdown: [
          { label: "Down Payment (" + pct(downPct, 1) + ")", value: usd(downAmt) },
          { label: "Monthly Principal & Interest", value: usd2(pi) },
          { label: "Monthly USDA Annual Fee (Yr-1 est., declines yearly)", value: usd2(moGuaranteeFee) },
          { label: "Monthly Property Tax", value: usd2(taxMo) },
          { label: "Monthly Homeowners Insurance", value: usd2(insMo) },
          { label: "Monthly HOA Dues", value: usd2(hoaMo) },
          { label: "Total Monthly Payment", value: usd2(totalMo), total: true }
        ],
        note: "USDA Single Family Housing Guaranteed Loans require the property to be in a USDA-eligible rural area, household income within local USDA limits, and primary residence occupancy.",
        chart: {
          type: "stacked",
          title: "Monthly USDA Payment Breakdown",
          segments: [
            { label: "Principal & Interest", value: pi, display: usd2(pi), color: "#4f46e5" },
            { label: "USDA Guarantee Fee", value: moGuaranteeFee, display: usd2(moGuaranteeFee), color: "#d97706" },
            { label: "Property Tax", value: taxMo, display: usd2(taxMo), color: "#0891b2" },
            { label: "Insurance & HOA", value: insMo + hoaMo, display: usd2(insMo + hoaMo), color: "#047857" }
          ]
        }
      };
    }
  };

  // 10. Fixed vs. Adjustable Mortgage Calculator
  CALCS["fixed-vs-adjustable-mortgage-calculator"] = {
    name: "Fixed vs. Adjustable Mortgage Calculator",
    fields: [
      { id: "loan", label: "Loan Amount", prefix: "$", default: 400000, min: 0, step: 1000 },
      { id: "term", label: "Loan Term", suffix: "yrs", default: 30, min: 5, max: 40, step: 1 },
      { id: "fixedRate", label: "Fixed Mortgage Rate", suffix: "%", default: 6.625, min: 0, max: 30, step: 0.125 },
      { id: "armInitRate", label: "ARM Initial Rate", suffix: "%", default: 5.75, min: 0, max: 30, step: 0.125 },
      { id: "armFixedYrs", label: "ARM Intro Fixed Period", suffix: "yrs", default: 5, min: 1, max: 15, step: 1, hint: "e.g., 5 for a 5/1 ARM, 7 for a 7/1 ARM." },
      { id: "armStep", label: "Expected Annual Rate Change After Intro", suffix: "%", default: 0.5, min: -3, max: 5, step: 0.125 },
      { id: "periodicCap", label: "Annual Adjustment Cap", suffix: "%", default: 2.0, min: 0.25, max: 5, step: 0.25 },
      { id: "lifeCap", label: "Lifetime Cap Above Initial Rate", suffix: "%", default: 5.0, min: 0.5, max: 12, step: 0.5 }
    ],
    compute: function (s) {
      var loan = Math.max(0, num(s.loan, 0));
      var term = clamp(num(s.term, 30), 1, 40);
      var totalMo = term * 12;
      var fixedRate = clamp(num(s.fixedRate, 6.625), 0, 30);
      var armInit = clamp(num(s.armInitRate, 5.75), 0, 30);
      var introYrs = clamp(num(s.armFixedYrs, 5), 1, term);
      var step = num(s.armStep, 0.5);
      var pCap = Math.max(0, num(s.periodicCap, 2));
      var lCap = Math.max(0, num(s.lifeCap, 5));
      var maxArmRate = armInit + lCap;
      var minArmRate = Math.max(0, armInit - lCap);

      var fixedPI = RE.monthlyPI(loan, fixedRate, term);
      var fixedTotal = fixedPI * totalMo;
      var fixedInt = Math.max(0, fixedTotal - loan);

      function simulateArm(mode) {
        var bal = loan;
        var curRate = armInit;
        var totalPaid = 0;
        var firstPI = RE.monthlyPI(loan, armInit, term);
        var maxPI = firstPI;
        var introPaid = 0;
        for (var yr = 1; yr <= term && bal > 0.01; yr++) {
          if (yr > introYrs) {
            if (mode === "worst") {
              curRate = Math.min(maxArmRate, curRate + pCap);
            } else {
              var delta = clamp(step, -pCap, pCap);
              curRate = clamp(curRate + delta, minArmRate, maxArmRate);
            }
          }
          var remYrs = term - yr + 1;
          var pmt = RE.monthlyPI(bal, curRate, remYrs);
          if (pmt > maxPI) maxPI = pmt;
          var r = curRate / 100 / 12;
          for (var m = 1; m <= 12 && bal > 0.01; m++) {
            var interest = bal * r;
            var prin = Math.min(bal, Math.max(0, pmt - interest));
            var actual = prin + interest;
            bal = Math.max(0, bal - prin);
            totalPaid += actual;
            if (yr <= introYrs) introPaid += actual;
          }
        }
        return { firstPI: firstPI, maxPI: maxPI, totalPaid: totalPaid, totalInt: Math.max(0, totalPaid - loan), introPaid: introPaid };
      }

      var projArm = simulateArm("proj");
      var worstArm = simulateArm("worst");
      var initMoSavings = fixedPI - projArm.firstPI;
      var introSavings = (fixedPI * introYrs * 12) - projArm.introPaid;
      var projDiff = fixedTotal - projArm.totalPaid;

      return {
        hero: {
          label: "Initial Monthly Payment Comparison",
          value: usd2(fixedPI) + " Fixed vs. " + usd2(projArm.firstPI) + " ARM",
          sub: initMoSavings >= 0
            ? "ARM starts " + usd2(initMoSavings) + "/mo lower (" + usd(introSavings) + " over first " + introYrs + " yrs)"
            : "Fixed starts " + usd2(Math.abs(initMoSavings)) + "/mo lower"
        },
        kpis: [
          { label: "Fixed Total Interest", value: usd(fixedInt) },
          { label: "Projected ARM Interest", value: usd(projArm.totalInt) },
          { label: "ARM Peak Payment (Projected)", value: usd2(projArm.maxPI) },
          { label: "Worst-Case ARM Peak Payment", value: usd2(worstArm.maxPI), tone: "warn" }
        ],
        breakdown: [
          { label: "Fixed-Rate Monthly P&I (" + pct(fixedRate, 3) + ")", value: usd2(fixedPI) },
          { label: "ARM Initial Monthly P&I (" + pct(armInit, 3) + " for " + introYrs + " yrs)", value: usd2(projArm.firstPI) },
          { label: "ARM Lifetime Rate Ceiling", value: pct(maxArmRate, 3) },
          { label: "Fixed Total Payments (" + term + " yrs)", value: usd(fixedTotal) },
          { label: "Projected ARM Total Payments", value: usd(projArm.totalPaid) },
          { label: "Worst-Case Capped ARM Total Payments", value: usd(worstArm.totalPaid) },
          { label: "Projected Lifetime Savings (+ favors ARM / - favors Fixed)", value: usd(projDiff), total: true }
        ],
        chart: {
          type: "bars",
          title: "Total Lifetime Cost Comparison",
          bars: [
            { label: "Fixed-Rate Mortgage", value: fixedTotal, display: usd(fixedTotal), color: "#4f46e5" },
            { label: "Projected ARM", value: projArm.totalPaid, display: usd(projArm.totalPaid), color: "#047857" },
            { label: "Worst-Case Capped ARM", value: worstArm.totalPaid, display: usd(worstArm.totalPaid), color: "#d97706" }
          ]
        }
      };
    }
  };

  // 11. Mortgage Points Calculator
  CALCS["mortgage-points-calculator"] = {
    name: "Mortgage Points Calculator",
    fields: [
      { id: "loan", label: "Loan Amount", prefix: "$", default: 375000, min: 0, step: 1000 },
      { id: "term", label: "Loan Term", suffix: "yrs", default: 30, min: 1, max: 50, step: 1 },
      { id: "baseRate", label: "Base Interest Rate (0 Points)", suffix: "%", default: 6.75, min: 0, max: 30, step: 0.125 },
      { id: "points", label: "Discount Points Purchased", suffix: "pts", default: 1.5, min: 0, max: 6, step: 0.25, hint: "1 point = 1% of the loan amount paid upfront." },
      { id: "rateDrop", label: "Rate Reduction Per Point", suffix: "%", default: 0.25, min: 0, max: 1, step: 0.025, hint: "Common lender quotes are around 0.125%–0.25% per point." },
      { id: "holdYears", label: "Expected Time Keeping Loan", suffix: "yrs", default: 7, min: 1, max: 40, step: 1 }
    ],
    compute: function (s) {
      var loan = Math.max(0, num(s.loan, 0));
      var term = clamp(num(s.term, 30), 1, 50);
      var baseRate = clamp(num(s.baseRate, 6.75), 0, 30);
      var points = clamp(num(s.points, 0), 0, 10);
      var dropPerPt = clamp(num(s.rateDrop, 0.25), 0, 2);
      var holdYrs = clamp(num(s.holdYears, 7), 1, term);

      var pointsCost = loan * (points / 100);
      var newRate = Math.max(0, baseRate - points * dropPerPt);
      var basePI = RE.monthlyPI(loan, baseRate, term);
      var newPI = RE.monthlyPI(loan, newRate, term);
      var moSavings = Math.max(0, basePI - newPI);
      var breakEvenMo = moSavings > 0 ? Math.ceil(pointsCost / moSavings) : Infinity;

      var holdMonths = holdYrs * 12;
      var holdSavings = (moSavings * holdMonths) - pointsCost;
      var lifeSavings = (moSavings * term * 12) - pointsCost;

      return {
        hero: {
          label: "Points Break-Even Period",
          value: pointsCost === 0 ? "0 months" : (Number.isFinite(breakEvenMo) ? mos(breakEvenMo) : "No savings"),
          sub: "Upfront Cost: " + usd(pointsCost) + " · Monthly Savings: " + usd2(moSavings) + "/mo"
        },
        kpis: [
          { label: "New Interest Rate", value: pct(newRate, 3) },
          { label: "Monthly Payment Savings", value: usd2(moSavings) },
          { label: "Net Savings (" + holdYrs + " Yrs)", value: usd(holdSavings), tone: holdSavings >= 0 ? "positive" : "negative" },
          { label: "Full-Term Net Savings", value: usd(lifeSavings), tone: lifeSavings >= 0 ? "positive" : "negative" }
        ],
        breakdown: [
          { label: "Upfront Cost of " + fmt(points, 2) + " Points", value: usd(pointsCost) },
          { label: "Base Monthly P&I (" + pct(baseRate, 3) + ")", value: usd2(basePI) },
          { label: "Reduced Monthly P&I (" + pct(newRate, 3) + ")", value: usd2(newPI) },
          { label: "Cumulative Payment Savings Over " + holdYrs + " Years", value: usd(moSavings * holdMonths) },
          { label: "Net Gain / Loss Over " + holdYrs + " Years", value: usd(holdSavings), total: true }
        ],
        note: holdSavings >= 0
          ? "Based on your entered holding period of " + holdYrs + " years, you pass the break-even point before selling or refinancing."
          : "If you sell or refinance within " + holdYrs + " years, you may not recover the upfront cost of buying points.",
        noteTone: holdSavings >= 0 ? "good" : "warn",
        chart: {
          type: "bars",
          title: "Points Cost vs. Savings Over " + holdYrs + "-Year Holding Period",
          bars: [
            { label: "Upfront Cost of Points", value: pointsCost, display: usd(pointsCost), color: "#d97706" },
            { label: "Gross Payment Savings (" + holdYrs + " Yrs)", value: moSavings * holdMonths, display: usd(moSavings * holdMonths), color: "#047857" }
          ]
        }
      };
    }
  };

  // 12. Extra Mortgage Payment Calculator
  CALCS["extra-mortgage-payment-calculator"] = {
    name: "Extra Mortgage Payment Calculator",
    fields: [
      { id: "loan", label: "Loan Amount / Current Balance", prefix: "$", default: 350000, min: 0, step: 1000 },
      { id: "rate", label: "Annual Interest Rate", suffix: "%", default: 6.5, min: 0, max: 30, step: 0.125 },
      { id: "term", label: "Remaining Loan Term", suffix: "yrs", default: 30, min: 1, max: 50, step: 1 },
      { id: "extraMo", label: "Extra Monthly Payment", prefix: "$", default: 250, min: 0, step: 25 },
      { id: "extraAnnual", label: "Extra Annual Lump Sum", prefix: "$", default: 1000, min: 0, step: 250 },
      { id: "extraOnce", label: "One-Time Extra Payment (Month 1)", prefix: "$", default: 0, min: 0, step: 500 }
    ],
    compute: function (s) {
      var loan = Math.max(0, num(s.loan, 0));
      var rate = clamp(num(s.rate, 6.5), 0, 30);
      var term = clamp(num(s.term, 30), 1, 50);
      var eMo = Math.max(0, num(s.extraMo, 0));
      var eYr = Math.max(0, num(s.extraAnnual, 0));
      var e1 = Math.max(0, num(s.extraOnce, 0));

      var base = RE.buildAmortization(loan, rate, term, 0, 0, 0);
      var accel = RE.buildAmortization(loan, rate, term, eMo, eYr, e1);
      var intSaved = Math.max(0, base.totalInterest - accel.totalInterest);
      var mosSaved = Math.max(0, base.monthsCount - accel.monthsCount);

      var stdPts = [{ x: "Yr 0", y: loan }];
      var accPts = [{ x: "Yr 0", y: loan }];
      base.years.forEach(function (y, i) {
        stdPts.push({ x: "Yr " + y.year, y: y.balance });
        var ay = accel.years[i];
        accPts.push({ x: "Yr " + y.year, y: ay ? ay.balance : 0 });
      });

      return {
        hero: {
          label: "Estimated Total Interest Saved",
          value: usd(intSaved),
          sub: "Pay off " + mos(mosSaved) + " earlier (in " + mos(accel.monthsCount) + " instead of " + mos(base.monthsCount) + ")"
        },
        kpis: [
          { label: "Standard Monthly P&I", value: usd2(base.basePayment) },
          { label: "New Monthly Payment", value: usd2(base.basePayment + eMo) },
          { label: "Standard Total Interest", value: usd(base.totalInterest) },
          { label: "Accelerated Total Interest", value: usd(accel.totalInterest), tone: "positive" }
        ],
        breakdown: [
          { label: "Standard Payoff Duration", value: mos(base.monthsCount) },
          { label: "Accelerated Payoff Duration", value: mos(accel.monthsCount) },
          { label: "Time Shaved Off Mortgage", value: mos(mosSaved) },
          { label: "Total Paid (Standard)", value: usd(base.totalPaid) },
          { label: "Total Paid (With Extra Payments)", value: usd(accel.totalPaid) },
          { label: "Total Interest Saved", value: usd(intSaved), total: true }
        ],
        note: "Confirm with your mortgage servicer that extra payments are applied directly to loan principal and that your loan has no prepayment penalty.",
        chart: {
          type: "line",
          title: "Loan Balance Paydown: Standard vs. Extra Payments",
          series: [
            { label: "Standard Balance", points: stdPts, color: "#d97706" },
            { label: "With Extra Payments", points: accPts, color: "#047857" }
          ]
        }
      };
    }
  };

  /* =====================================================================
   * CATEGORY B: HOMEOWNERSHIP COSTS (13–20)
   * ===================================================================== */

  // 13. Property Tax Calculator
  CALCS["property-tax-calculator"] = {
    name: "Property Tax Calculator",
    fields: [
      { id: "homeValue", label: "Property Market Value", prefix: "$", default: 400000, min: 0, step: 1000 },
      { id: "taxRate", label: "Local Annual Property Tax Rate", suffix: "%", default: 1.15, min: 0, max: 15, step: 0.05, hint: "Enter your county/municipal tax rate (varies widely across US states)." },
      { id: "assessRatio", label: "Assessment Ratio (% of Value)", suffix: "%", default: 100, min: 1, max: 100, step: 1, hint: "Some states/counties assess at 100%; others use a fractional assessment ratio." },
      { id: "exemption", label: "Homestead / Tax Exemption Amount", prefix: "$", default: 0, min: 0, step: 1000, hint: "Optional assessed-value deduction (e.g., primary residence homestead exemption)." }
    ],
    compute: function (s) {
      var val = Math.max(0, num(s.homeValue, 0));
      var rate = Math.max(0, num(s.taxRate, 0));
      var ratio = clamp(num(s.assessRatio, 100), 0, 100);
      var ex = Math.max(0, num(s.exemption, 0));

      var assessed = val * (ratio / 100);
      var taxable = Math.max(0, assessed - ex);
      var annualTax = taxable * (rate / 100);
      var monthlyTax = annualTax / 12;
      var effectiveRate = val > 0 ? (annualTax / val) * 100 : 0;
      var mills = rate * 10;

      return {
        hero: {
          label: "Estimated Annual Property Tax",
          value: usd2(annualTax),
          sub: "Monthly Escrow Cost: " + usd2(monthlyTax) + " / month"
        },
        kpis: [
          { label: "Monthly Property Tax", value: usd2(monthlyTax) },
          { label: "Effective Tax Rate", value: pct(effectiveRate, 2) },
          { label: "Taxable Assessed Value", value: usd(taxable) },
          { label: "Equivalent Millage Rate", value: fmt(mills, 2) + " mills" }
        ],
        breakdown: [
          { label: "Estimated Market Value", value: usd(val) },
          { label: "Assessed Value (" + pct(ratio, 0) + ")", value: usd(assessed) },
          { label: "Less Homestead / Exemptions", value: "-" + usd(Math.min(assessed, ex)) },
          { label: "Net Taxable Value", value: usd(taxable) },
          { label: "Annual Property Tax", value: usd2(annualTax), total: true },
          { label: "Semi-Annual Installment", value: usd2(annualTax / 2) },
          { label: "Daily Property Tax Cost", value: usd2(annualTax / 365) }
        ],
        note: "US property taxes are set at the county, municipal, and school-district level. Assessment caps, homestead exemptions, and reassessment triggers vary significantly by state."
      };
    }
  };

  // 14. Homeowners Insurance Calculator
  CALCS["homeowners-insurance-calculator"] = {
    name: "Homeowners Insurance Calculator",
    fields: [
      { id: "dwelling", label: "Dwelling Coverage / Replacement Value", prefix: "$", default: 375000, min: 0, step: 5000, hint: "Cost to rebuild the home (excludes land value)." },
      { id: "ratePer1k", label: "Annual Rate per $1,000 Coverage", prefix: "$", default: 4.5, min: 0, max: 50, step: 0.25, hint: "Enter a local quote rate; varies sharply by state, roof age, and disaster risk." },
      { id: "riders", label: "Optional Flood / Wind / Rider Annual Cost", prefix: "$", default: 0, min: 0, step: 50 },
      { id: "discountPct", label: "Bundle / Security / Claims-Free Discount", suffix: "%", default: 10, min: 0, max: 60, step: 1 }
    ],
    compute: function (s) {
      var dwelling = Math.max(0, num(s.dwelling, 0));
      var rate1k = Math.max(0, num(s.ratePer1k, 0));
      var riders = Math.max(0, num(s.riders, 0));
      var discPct = clamp(num(s.discountPct, 0), 0, 80);

      var baseAnnual = (dwelling / 1000) * rate1k;
      var discAmt = baseAnnual * (discPct / 100);
      var netAnnual = Math.max(0, baseAnnual - discAmt) + riders;
      var monthly = netAnnual / 12;
      var pctOfDwelling = dwelling > 0 ? (netAnnual / dwelling) * 100 : 0;

      return {
        hero: {
          label: "Estimated Annual Homeowners Insurance",
          value: usd2(netAnnual),
          sub: "Monthly Escrow Cost: " + usd2(monthly) + " / month"
        },
        kpis: [
          { label: "Monthly Premium", value: usd2(monthly) },
          { label: "Base Policy Before Discounts", value: usd2(baseAnnual) },
          { label: "Discount Savings", value: usd2(discAmt), tone: discAmt > 0 ? "positive" : "" },
          { label: "Cost as % of Coverage", value: pct(pctOfDwelling, 2) }
        ],
        breakdown: [
          { label: "Dwelling Coverage Amount", value: usd(dwelling) },
          { label: "Base Annual Premium ($" + fmt(rate1k, 2) + " per $1,000)", value: usd2(baseAnnual) },
          { label: "Policy Discounts (" + pct(discPct, 0) + ")", value: "-" + usd2(discAmt) },
          { label: "Additional Riders / Endorsements", value: usd2(riders) },
          { label: "Estimated Total Annual Premium", value: usd2(netAnnual), total: true },
          { label: "Estimated Monthly Escrow Portion", value: usd2(monthly) }
        ],
        note: "Actual US homeowners insurance quotes depend on state insurance regulations, wildfire/hurricane/hail risk, deductible selection, roof age, and claims history."
      };
    }
  };

  // 15. PMI Calculator
  CALCS["pmi-calculator"] = {
    name: "PMI Calculator",
    fields: [
      { id: "price", label: "Home Purchase Price", prefix: "$", default: 400000, min: 0, step: 1000 },
      { id: "downPct", label: "Down Payment (%)", suffix: "%", default: 10, min: 0, max: 100, step: 0.5 },
      { id: "rate", label: "Mortgage Interest Rate", suffix: "%", default: 6.5, min: 0, max: 30, step: 0.125 },
      { id: "term", label: "Loan Term", suffix: "yrs", default: 30, min: 5, max: 40, step: 1 },
      { id: "pmiRate", label: "Annual PMI Rate", suffix: "%", default: 0.75, min: 0, max: 4, step: 0.05, hint: "Typically ranges from ~0.3% to 1.5%+ based on credit score and LTV." }
    ],
    compute: function (s) {
      var price = Math.max(0, num(s.price, 0));
      var downPct = clamp(num(s.downPct, 10), 0, 100);
      var downAmt = price * (downPct / 100);
      var loan = Math.max(0, price - downAmt);
      var ltv = price > 0 ? (loan / price) * 100 : 0;
      var needsPmi = ltv > 80.001 && loan > 0;
      var pmiRate = Math.max(0, num(s.pmiRate, 0.75));
      var annualPmi = needsPmi ? loan * (pmiRate / 100) : 0;
      var monthlyPmi = annualPmi / 12;

      var target80 = price * 0.8;
      var target78 = price * 0.78;
      var cashToAvoid = Math.max(0, price * 0.2 - downAmt);
      var mosTo80 = 0, mosTo78 = 0;

      if (needsPmi) {
        var sched = RE.buildAmortization(loan, num(s.rate, 6.5), clamp(num(s.term, 30), 1, 40), 0, 0, 0);
        for (var i = 0; i < sched.months.length; i++) {
          if (!mosTo80 && sched.months[i].balance <= target80) mosTo80 = sched.months[i].month;
          if (!mosTo78 && sched.months[i].balance <= target78) { mosTo78 = sched.months[i].month; break; }
        }
      }
      var totalPmi80 = monthlyPmi * mosTo80;

      return {
        hero: {
          label: "Estimated Monthly PMI Cost",
          value: usd2(monthlyPmi),
          sub: needsPmi
            ? "Annual PMI: " + usd2(annualPmi) + " · Reaches 80% LTV in ~" + mos(mosTo80)
            : "No PMI required — your down payment is 20% or more."
        },
        kpis: [
          { label: "Current LTV Ratio", value: pct(ltv, 1) },
          { label: "Months to 80% LTV (Request)", value: needsPmi ? mos(mosTo80) : "0 months" },
          { label: "Months to 78% LTV (Auto-Drop)", value: needsPmi ? mos(mosTo78) : "0 months" },
          { label: "Est. Total PMI Until 80% LTV", value: usd(totalPmi80) }
        ],
        breakdown: [
          { label: "Loan Amount", value: usd(loan) },
          { label: "80% LTV Balance Threshold", value: usd(target80) },
          { label: "78% LTV Auto-Termination Threshold", value: usd(target78) },
          { label: "Extra Down Payment to Avoid PMI Today", value: usd(cashToAvoid) },
          { label: "Monthly PMI (" + pct(pmiRate, 2) + "/yr)", value: usd2(monthlyPmi), total: true }
        ],
        note: "Under the federal Homeowners Protection Act (HPA), conventional borrowers can typically request PMI cancellation at 80% LTV and lenders must automatically terminate it at 78% LTV of the original value (assuming payments are current).",
        noteTone: needsPmi ? "" : "good"
      };
    }
  };

  // 16. Closing Costs Calculator
  CALCS["closing-costs-calculator"] = {
    name: "Closing Costs Calculator",
    modes: [
      { id: "buyer", label: "Home Buyer" },
      { id: "seller", label: "Home Seller" }
    ],
    fields: [
      { id: "price", label: "Home Purchase / Sale Price", prefix: "$", default: 425000, min: 0, step: 1000 },
      { id: "downPct", label: "Down Payment (%)", suffix: "%", default: 15, min: 0, max: 100, step: 0.5, whenMode: "buyer" },
      { id: "origPct", label: "Loan Origination & Lender Fees", suffix: "%", default: 1.0, min: 0, max: 5, step: 0.1, whenMode: "buyer", hint: "% of loan amount." },
      { id: "appraisalInspect", label: "Appraisal, Credit & Inspection", prefix: "$", default: 1200, min: 0, step: 100, whenMode: "buyer" },
      { id: "titleEscrow", label: "Title Insurance, Attorney & Settlement", prefix: "$", default: 2800, min: 0, step: 100 },
      { id: "prepaids", label: "Prepaid Taxes, Insurance & Escrow", prefix: "$", default: 3400, min: 0, step: 100, whenMode: "buyer" },
      { id: "transferTax", label: "Recording & State/Local Transfer Taxes", prefix: "$", default: 1500, min: 0, step: 100 },
      { id: "commissionPct", label: "Real Estate Agent Commission (%)", suffix: "%", default: 5.5, min: 0, max: 10, step: 0.25, whenMode: "seller", hint: "Commissions are negotiable in the US." },
      { id: "credits", label: "Seller Concessions / Credits", prefix: "$", default: 0, min: 0, step: 500, hint: "Reduces buyer cash needed; increases seller closing costs." }
    ],
    compute: function (s) {
      var price = Math.max(0, num(s.price, 0));
      var title = Math.max(0, num(s.titleEscrow, 0));
      var transfer = Math.max(0, num(s.transferTax, 0));
      var credits = Math.max(0, num(s.credits, 0));

      if (s.mode === "seller") {
        var comm = price * (clamp(num(s.commissionPct, 5.5), 0, 15) / 100);
        var totalSeller = comm + title + transfer + credits;
        var pctOfPrice = price > 0 ? (totalSeller / price) * 100 : 0;
        return {
          hero: {
            label: "Estimated Seller Closing Costs",
            value: usd(totalSeller),
            sub: pct(pctOfPrice, 2) + " of sale price (before mortgage payoff)"
          },
          kpis: [
            { label: "Agent Commission", value: usd(comm) },
            { label: "Title & Settlement", value: usd(title) },
            { label: "Transfer & Recording Taxes", value: usd(transfer) },
            { label: "Seller Credits", value: usd(credits) }
          ],
          breakdown: [
            { label: "Real Estate Commission", value: usd(comm) },
            { label: "Title, Attorney & Settlement", value: usd(title) },
            { label: "State/County Transfer & Recording Fees", value: usd(transfer) },
            { label: "Buyer Closing Credits / Concessions", value: usd(credits) },
            { label: "Total Estimated Seller Closing Costs", value: usd(totalSeller), total: true }
          ],
          chart: {
            type: "stacked",
            title: "Seller Closing Cost Breakdown",
            segments: [
              { label: "Commission", value: comm, display: usd(comm), color: "#4f46e5" },
              { label: "Title & Settlement", value: title, display: usd(title), color: "#0891b2" },
              { label: "Transfer Taxes", value: transfer, display: usd(transfer), color: "#d97706" },
              { label: "Credits", value: credits, display: usd(credits), color: "#7c3aed" }
            ]
          }
        };
      }

      var downPct = clamp(num(s.downPct, 15), 0, 100);
      var downAmt = price * (downPct / 100);
      var loan = Math.max(0, price - downAmt);
      var lender = loan * (clamp(num(s.origPct, 1.0), 0, 10) / 100);
      var appraisal = Math.max(0, num(s.appraisalInspect, 0));
      var prepaids = Math.max(0, num(s.prepaids, 0));
      var grossClosing = lender + appraisal + title + prepaids + transfer;
      var netClosing = Math.max(0, grossClosing - credits);
      var cashToClose = downAmt + netClosing;
      var pctPrice = price > 0 ? (netClosing / price) * 100 : 0;

      return {
        hero: {
          label: "Estimated Buyer Closing Costs",
          value: usd(netClosing),
          sub: pct(pctPrice, 2) + " of purchase price · Total Cash to Close: " + usd(cashToClose)
        },
        kpis: [
          { label: "Total Cash to Close", value: usd(cashToClose) },
          { label: "Down Payment", value: usd(downAmt) },
          { label: "Lender & Third-Party Fees", value: usd(lender + appraisal + title + transfer) },
          { label: "Prepaids & Escrow", value: usd(prepaids) }
        ],
        breakdown: [
          { label: "Loan Origination & Lender Fees", value: usd(lender) },
          { label: "Appraisal, Credit & Inspection", value: usd(appraisal) },
          { label: "Title Insurance, Attorney & Settlement", value: usd(title) },
          { label: "Prepaid Taxes, Insurance & Escrow", value: usd(prepaids) },
          { label: "Recording & Transfer Taxes", value: usd(transfer) },
          { label: "Less Seller Credits", value: "-" + usd(credits) },
          { label: "Net Estimated Closing Costs", value: usd(netClosing), total: true },
          { label: "Plus Down Payment = Cash to Close", value: usd(cashToClose), total: true }
        ],
        chart: {
          type: "stacked",
          title: "Buyer Closing Cost Breakdown",
          segments: [
            { label: "Lender Fees", value: lender, display: usd(lender), color: "#4f46e5" },
            { label: "Title & Settlement", value: title, display: usd(title), color: "#0891b2" },
            { label: "Prepaids & Escrow", value: prepaids, display: usd(prepaids), color: "#047857" },
            { label: "Appraisal/Inspect", value: appraisal, display: usd(appraisal), color: "#d97706" },
            { label: "Transfer/Recording", value: transfer, display: usd(transfer), color: "#7c3aed" }
          ]
        }
      };
    }
  };

  // 17. Home Maintenance Cost Calculator
  CALCS["home-maintenance-cost-calculator"] = {
    name: "Home Maintenance Cost Calculator",
    fields: [
      { id: "homeValue", label: "Current Home Value", prefix: "$", default: 400000, min: 0, step: 5000 },
      { id: "sqft", label: "Home Living Area", suffix: "sq ft", default: 2100, min: 0, step: 50 },
      { id: "pctRule", label: "Annual % of Value Guideline", suffix: "%", default: 1.5, min: 0, max: 10, step: 0.25, hint: "Common US rules range from 1% (newer homes) to 2%–4% (older homes)." },
      { id: "perSqft", label: "Annual $/Sq Ft Benchmark", prefix: "$", default: 1.25, min: 0, max: 20, step: 0.25 },
      { id: "capexMo", label: "Extra Monthly Major CapEx Reserve", prefix: "$", default: 150, min: 0, step: 25, hint: "For future roof, HVAC, water heater, or appliance replacement." }
    ],
    compute: function (s) {
      var val = Math.max(0, num(s.homeValue, 0));
      var sqft = Math.max(0, num(s.sqft, 0));
      var pctRule = Math.max(0, num(s.pctRule, 1.5));
      var perSqft = Math.max(0, num(s.perSqft, 1.25));
      var capexAnnual = Math.max(0, num(s.capexMo, 0)) * 12;

      var valEst = val * (pctRule / 100);
      var sqftEst = sqft * perSqft;
      var avgRoutine = (valEst + sqftEst) / 2;
      var combinedAnnual = valEst + capexAnnual;
      var combinedMo = combinedAnnual / 12;

      return {
        hero: {
          label: "Recommended Annual Maintenance & CapEx Budget",
          value: usd(combinedAnnual) + "/yr",
          sub: "Monthly Reserve Target: " + usd2(combinedMo) + " / month"
        },
        kpis: [
          { label: pct(pctRule, 2) + " Home-Value Method", value: usd(valEst) + "/yr" },
          { label: "Square-Foot Method", value: usd(sqftEst) + "/yr" },
          { label: "5-Year Projected Reserve", value: usd(combinedAnnual * 5) },
          { label: "10-Year Projected Reserve", value: usd(combinedAnnual * 10) }
        ],
        breakdown: [
          { label: "Routine Maintenance (% of Value Method)", value: usd(valEst) + " / yr (" + usd2(valEst / 12) + "/mo)" },
          { label: "Routine Maintenance (Sq Ft Method)", value: usd(sqftEst) + " / yr (" + usd2(sqftEst / 12) + "/mo)" },
          { label: "Blended Routine Benchmark (Average)", value: usd(avgRoutine) + " / yr" },
          { label: "Major CapEx Reserve", value: usd(capexAnnual) + " / yr (" + usd2(capexAnnual / 12) + "/mo)" },
          { label: "Total Annual Budget (% Method + CapEx)", value: usd(combinedAnnual) + " / yr", total: true }
        ],
        chart: {
          type: "bars",
          title: "Annual Home Maintenance Budget Comparison",
          bars: [
            { label: "% of Home Value Method", value: valEst, display: usd(valEst), color: "#4f46e5" },
            { label: "Square-Foot Benchmark", value: sqftEst, display: usd(sqftEst), color: "#0891b2" },
            { label: "% Method + CapEx Reserve", value: combinedAnnual, display: usd(combinedAnnual), color: "#047857" }
          ]
        }
      };
    }
  };

  // 18. HOA Fees Calculator
  CALCS["hoa-fees-calculator"] = {
    name: "HOA Fees Calculator",
    fields: [
      { id: "monthlyHoa", label: "Current Monthly HOA Dues", prefix: "$", default: 325, min: 0, step: 10 },
      { id: "increasePct", label: "Expected Annual HOA Increase", suffix: "%", default: 4.0, min: 0, max: 25, step: 0.5 },
      { id: "years", label: "Planned Ownership Horizon", suffix: "yrs", default: 10, min: 1, max: 40, step: 1 },
      { id: "assessment", label: "Estimated Special Assessments (Total)", prefix: "$", default: 1500, min: 0, step: 250 },
      { id: "includedUtil", label: "Monthly Utilities/Services Included", prefix: "$", default: 75, min: 0, step: 10, hint: "e.g., water, trash, lawn care, exterior insurance included in dues." }
    ],
    compute: function (s) {
      var mo = Math.max(0, num(s.monthlyHoa, 0));
      var inc = clamp(num(s.increasePct, 0), 0, 30) / 100;
      var yrs = clamp(Math.round(num(s.years, 10)), 1, 40);
      var assess = Math.max(0, num(s.assessment, 0));
      var utilOffset = Math.max(0, num(s.includedUtil, 0));

      var totalDues = 0;
      var curMo = mo;
      var rows = [];
      var chartPts = [];
      for (var y = 1; y <= yrs; y++) {
        var yrCost = curMo * 12;
        totalDues += yrCost;
        rows.push(["Year " + y, usd2(curMo), usd(yrCost), usd(totalDues)]);
        chartPts.push({ x: "Yr " + y, y: totalDues });
        curMo = curMo * (1 + inc);
      }
      var finalMo = mo * Math.pow(1 + inc, Math.max(0, yrs - 1));
      var grandTotal = totalDues + assess;
      var netMoYr1 = Math.max(0, mo - utilOffset);
      var netGrandTotal = Math.max(0, grandTotal - utilOffset * 12 * yrs);

      return {
        hero: {
          label: "Total HOA Cost Over " + yrs + " Years",
          value: usd(grandTotal),
          sub: "Year 1: " + usd2(mo) + "/mo · Year " + yrs + ": " + usd2(finalMo) + "/mo"
        },
        kpis: [
          { label: "Year-1 Annual HOA", value: usd(mo * 12) },
          { label: "Year-" + yrs + " Monthly HOA", value: usd2(finalMo) },
          { label: "Year-1 Net HOA (After Utilities)", value: usd2(netMoYr1) + "/mo" },
          { label: "Net " + yrs + "-Year HOA Cost", value: usd(netGrandTotal) }
        ],
        breakdown: [
          { label: "Cumulative Regular HOA Dues (" + yrs + " yrs)", value: usd(totalDues) },
          { label: "Estimated Special Assessments", value: usd(assess) },
          { label: "Gross Total HOA Outlay", value: usd(grandTotal), total: true },
          { label: "Offset Value of Included Utilities/Services", value: "-" + usd(utilOffset * 12 * yrs) },
          { label: "Estimated Net HOA Cost", value: usd(netGrandTotal), total: true }
        ],
        chart: {
          type: "line",
          title: "Cumulative HOA Dues Over Time",
          series: [{ label: "Cumulative Regular Dues", points: chartPts, color: "#4f46e5" }]
        },
        table: {
          title: "Year-by-Year HOA Projection",
          headers: ["Year", "Monthly Dues", "Annual Dues", "Cumulative Dues"],
          rows: rows
        }
      };
    }
  };

  // 19. Total Cost of Homeownership Calculator
  CALCS["total-cost-of-homeownership-calculator"] = {
    name: "Total Cost of Homeownership Calculator",
    fields: [
      { id: "price", label: "Home Price", prefix: "$", default: 425000, min: 0, step: 1000 },
      { id: "downPct", label: "Down Payment (%)", suffix: "%", default: 15, min: 0, max: 100, step: 1 },
      { id: "rate", label: "Mortgage Rate", suffix: "%", default: 6.5, min: 0, max: 30, step: 0.125 },
      { id: "term", label: "Loan Term", suffix: "yrs", default: 30, min: 1, max: 40, step: 1 },
      { id: "taxAnnual", label: "Annual Property Tax", prefix: "$", default: 4700, min: 0, step: 100 },
      { id: "insAnnual", label: "Annual Homeowners Insurance", prefix: "$", default: 1850, min: 0, step: 50 },
      { id: "pmiMo", label: "Monthly PMI", prefix: "$", default: 180, min: 0, step: 10 },
      { id: "hoaMo", label: "Monthly HOA Dues", prefix: "$", default: 75, min: 0, step: 25 },
      { id: "maintAnnual", label: "Annual Maintenance & Repairs", prefix: "$", default: 4250, min: 0, step: 100 },
      { id: "utilMo", label: "Monthly Utilities", prefix: "$", default: 280, min: 0, step: 20 },
      { id: "horizon", label: "Ownership Horizon", suffix: "yrs", default: 5, min: 1, max: 30, step: 1 }
    ],
    compute: function (s) {
      var price = Math.max(0, num(s.price, 0));
      var downAmt = price * (clamp(num(s.downPct, 15), 0, 100) / 100);
      var loan = Math.max(0, price - downAmt);
      var pi = RE.monthlyPI(loan, clamp(num(s.rate, 6.5), 0, 30), clamp(num(s.term, 30), 1, 40));
      var taxMo = Math.max(0, num(s.taxAnnual, 0)) / 12;
      var insMo = Math.max(0, num(s.insAnnual, 0)) / 12;
      var pmiMo = Math.max(0, num(s.pmiMo, 0));
      var hoaMo = Math.max(0, num(s.hoaMo, 0));
      var maintMo = Math.max(0, num(s.maintAnnual, 0)) / 12;
      var utilMo = Math.max(0, num(s.utilMo, 0));
      var yrs = clamp(Math.round(num(s.horizon, 5)), 1, 30);

      var nonMortgage = taxMo + insMo + pmiMo + hoaMo + maintMo + utilMo;
      var totalMo = pi + nonMortgage;
      var totalYr = totalMo * 12;
      var horizonTotal = totalYr * yrs;

      return {
        hero: {
          label: "Total Monthly Cost of Homeownership",
          value: usd2(totalMo),
          sub: "Annual Total: " + usd(totalYr) + " · " + yrs + "-Year Total Outlay: " + usd(horizonTotal)
        },
        kpis: [
          { label: "Monthly Mortgage P&I", value: usd2(pi) },
          { label: "Non-Mortgage Monthly Costs", value: usd2(nonMortgage) },
          { label: "Daily Ownership Cost", value: usd2(totalYr / 365) },
          { label: "Non-Mortgage Share", value: totalMo > 0 ? pct((nonMortgage / totalMo) * 100, 1) : "0.0%" }
        ],
        breakdown: [
          { label: "Mortgage Principal & Interest", value: usd2(pi) + "/mo" },
          { label: "Property Taxes", value: usd2(taxMo) + "/mo" },
          { label: "Homeowners Insurance", value: usd2(insMo) + "/mo" },
          { label: "Private Mortgage Insurance (PMI)", value: usd2(pmiMo) + "/mo" },
          { label: "HOA Dues", value: usd2(hoaMo) + "/mo" },
          { label: "Maintenance & Repairs Reserve", value: usd2(maintMo) + "/mo" },
          { label: "Utilities (Electric, Gas, Water, Trash)", value: usd2(utilMo) + "/mo" },
          { label: "Total Monthly Ownership Cost", value: usd2(totalMo) + "/mo", total: true }
        ],
        chart: {
          type: "stacked",
          title: "Monthly Cost of Homeownership Breakdown",
          segments: [
            { label: "Mortgage P&I", value: pi, display: usd2(pi), color: "#4f46e5" },
            { label: "Property Tax", value: taxMo, display: usd2(taxMo), color: "#0891b2" },
            { label: "Maintenance", value: maintMo, display: usd2(maintMo), color: "#d97706" },
            { label: "Utilities", value: utilMo, display: usd2(utilMo), color: "#047857" },
            { label: "Ins / PMI / HOA", value: insMo + pmiMo + hoaMo, display: usd2(insMo + pmiMo + hoaMo), color: "#7c3aed" }
          ]
        }
      };
    }
  };

  // 20. Escrow Calculator
  CALCS["escrow-calculator"] = {
    name: "Escrow Calculator",
    fields: [
      { id: "taxAnnual", label: "Annual Property Tax", prefix: "$", default: 4800, min: 0, step: 100 },
      { id: "insAnnual", label: "Annual Homeowners Insurance", prefix: "$", default: 1800, min: 0, step: 50 },
      { id: "floodAnnual", label: "Annual Flood / Hazard Insurance (optional)", prefix: "$", default: 0, min: 0, step: 50 },
      { id: "pmiAnnual", label: "Annual PMI / MIP Escrowed (optional)", prefix: "$", default: 0, min: 0, step: 50 },
      { id: "cushionMos", label: "Lender Escrow Cushion (Months)", suffix: "mos", default: 2, min: 0, max: 2, step: 1, hint: "Federal RESPA rules cap the escrow cushion at 2 months (1/6 of annual)." },
      { id: "prepaidTaxMos", label: "Prepaid Property Tax Months at Closing", suffix: "mos", default: 3, min: 0, max: 12, step: 1 },
      { id: "prepaidInsMos", label: "Prepaid Insurance Months at Closing", suffix: "mos", default: 2, min: 0, max: 12, step: 1, hint: "Often 2–3 months of reserves plus Year-1 policy paid separately." }
    ],
    compute: function (s) {
      var tax = Math.max(0, num(s.taxAnnual, 0));
      var ins = Math.max(0, num(s.insAnnual, 0));
      var flood = Math.max(0, num(s.floodAnnual, 0));
      var pmi = Math.max(0, num(s.pmiAnnual, 0));
      var cushionMos = clamp(num(s.cushionMos, 2), 0, 2);
      var preTaxMos = clamp(num(s.prepaidTaxMos, 3), 0, 12);
      var preInsMos = clamp(num(s.prepaidInsMos, 2), 0, 12);

      var annualTotal = tax + ins + flood + pmi;
      var monthlyTotal = annualTotal / 12;
      var cushionAmt = monthlyTotal * cushionMos;
      var initialReserves = (tax / 12) * preTaxMos + ((ins + flood) / 12) * preInsMos;
      var closingEscrow = initialReserves + cushionAmt;

      return {
        hero: {
          label: "Estimated Monthly Escrow Deposit",
          value: usd2(monthlyTotal),
          sub: "Annual Escrowed Items: " + usd(annualTotal) + " · Est. Initial Closing Escrow: " + usd(closingEscrow)
        },
        kpis: [
          { label: "Monthly Tax Escrow", value: usd2(tax / 12) },
          { label: "Monthly Insurance Escrow", value: usd2((ins + flood) / 12) },
          { label: "RESPA Cushion (" + cushionMos + " mos)", value: usd2(cushionAmt) },
          { label: "Est. Initial Closing Escrow", value: usd2(closingEscrow) }
        ],
        breakdown: [
          { label: "Monthly Property Tax Portion", value: usd2(tax / 12) },
          { label: "Monthly Homeowners Insurance Portion", value: usd2(ins / 12) },
          { label: "Monthly Flood / Hazard Insurance", value: usd2(flood / 12) },
          { label: "Monthly Escrowed PMI / MIP", value: usd2(pmi / 12) },
          { label: "Total Monthly Escrow Payment", value: usd2(monthlyTotal), total: true },
          { label: "Initial Prepaid Reserves at Closing", value: usd2(initialReserves) },
          { label: "Lender Cushion (" + cushionMos + " months)", value: usd2(cushionAmt) },
          { label: "Estimated Upfront Escrow Deposit", value: usd2(closingEscrow), total: true }
        ],
        note: "Actual closing escrow deposits depend on your exact closing month and local tax bill due dates. Under RESPA, lenders perform an annual escrow analysis and adjust payments if taxes or insurance change.",
        chart: {
          type: "stacked",
          title: "Monthly Escrow Allocation",
          segments: [
            { label: "Property Tax", value: tax / 12, display: usd2(tax / 12), color: "#0891b2" },
            { label: "Homeowners Ins.", value: ins / 12, display: usd2(ins / 12), color: "#047857" },
            { label: "Flood / Hazard", value: flood / 12, display: usd2(flood / 12), color: "#4f46e5" },
            { label: "PMI / MIP", value: pmi / 12, display: usd2(pmi / 12), color: "#d97706" }
          ]
        }
      };
    }
  };

  /* =====================================================================
   * CATEGORY C: REAL ESTATE INVESTMENT (21–32)
   * ===================================================================== */

  // 21. Rental Property ROI Calculator
  CALCS["rental-property-roi-calculator"] = {
    name: "Rental Property ROI Calculator",
    fields: [
      { id: "price", label: "Purchase Price", prefix: "$", default: 320000, min: 0, step: 1000 },
      { id: "down", label: "Down Payment", prefix: "$", default: 64000, min: 0, step: 1000 },
      { id: "closing", label: "Closing Costs", prefix: "$", default: 8000, min: 0, step: 250 },
      { id: "rehab", label: "Initial Repair / Rehab Costs", prefix: "$", default: 10000, min: 0, step: 500 },
      { id: "rentMo", label: "Monthly Gross Rent", prefix: "$", default: 2650, min: 0, step: 50 },
      { id: "vacancyPct", label: "Vacancy Allowance", suffix: "%", default: 6, min: 0, max: 50, step: 0.5 },
      { id: "opexMo", label: "Monthly Operating Expenses (Excl. Mortgage)", prefix: "$", default: 750, min: 0, step: 25, hint: "Tax, insurance, maintenance, management, HOA, landlord utilities." },
      { id: "rate", label: "Mortgage Rate (if financed)", suffix: "%", default: 7.0, min: 0, max: 25, step: 0.125 },
      { id: "term", label: "Loan Term", suffix: "yrs", default: 30, min: 1, max: 40, step: 1 },
      { id: "apprecPct", label: "Optional Annual Appreciation", suffix: "%", default: 3.0, min: -10, max: 20, step: 0.5 }
    ],
    compute: function (s) {
      var price = Math.max(0, num(s.price, 0));
      var down = Math.max(0, num(s.down, 0));
      var closing = Math.max(0, num(s.closing, 0));
      var rehab = Math.max(0, num(s.rehab, 0));
      var totalCash = down + closing + rehab;
      var loan = Math.max(0, price - down);
      var rate = clamp(num(s.rate, 7), 0, 30);
      var term = clamp(num(s.term, 30), 1, 40);

      var annualGross = Math.max(0, num(s.rentMo, 0)) * 12;
      var vacLoss = annualGross * (clamp(num(s.vacancyPct, 6), 0, 100) / 100);
      var egi = annualGross - vacLoss;
      var annualOpex = Math.max(0, num(s.opexMo, 0)) * 12;
      var noi = egi - annualOpex;
      var piMo = RE.monthlyPI(loan, rate, term);
      var annualDebt = piMo * 12;
      var annualCF = noi - annualDebt;
      var moCF = annualCF / 12;

      var balYr1 = RE.remainingBalance(loan, rate, term, 12);
      var prinPaydownYr1 = Math.max(0, loan - balYr1);
      var apprecYr1 = price * (num(s.apprecPct, 0) / 100);
      var coc = totalCash > 0 ? (annualCF / totalCash) * 100 : 0;
      var totalReturnYr1 = annualCF + prinPaydownYr1 + apprecYr1;
      var totalRoi = totalCash > 0 ? (totalReturnYr1 / totalCash) * 100 : 0;
      var capRate = price > 0 ? (noi / price) * 100 : 0;

      return {
        hero: {
          label: "Estimated Year-1 Total ROI",
          value: pct(totalRoi, 2),
          sub: "Cash-on-Cash Return: " + pct(coc, 2) + " · Monthly Cash Flow: " + usd2(moCF)
        },
        kpis: [
          { label: "Total Cash Invested", value: usd(totalCash) },
          { label: "Annual Cash Flow", value: usd(annualCF), tone: annualCF >= 0 ? "positive" : "negative" },
          { label: "Annual NOI", value: usd(noi) },
          { label: "Cap Rate", value: pct(capRate, 2) }
        ],
        breakdown: [
          { label: "Effective Gross Annual Rent (after vacancy)", value: usd(egi) },
          { label: "Annual Operating Expenses", value: "-" + usd(annualOpex) },
          { label: "Net Operating Income (NOI)", value: usd(noi) },
          { label: "Annual Mortgage Debt Service (P&I)", value: "-" + usd(annualDebt) },
          { label: "Annual Pre-Tax Cash Flow", value: usd(annualCF), total: true },
          { label: "Year-1 Mortgage Principal Paydown", value: usd(prinPaydownYr1) },
          { label: "Estimated Year-1 Appreciation (" + pct(s.apprecPct, 1) + ")", value: usd(apprecYr1) },
          { label: "Combined Year-1 Total Return", value: usd(totalReturnYr1), total: true }
        ],
        chart: {
          type: "bars",
          title: "Year-1 Return Components",
          bars: [
            { label: "Annual Cash Flow", value: annualCF, display: usd(annualCF), color: annualCF >= 0 ? "#047857" : "#dc2626" },
            { label: "Principal Paydown", value: prinPaydownYr1, display: usd(prinPaydownYr1), color: "#4f46e5" },
            { label: "Est. Appreciation", value: apprecYr1, display: usd(apprecYr1), color: "#0891b2" }
          ]
        }
      };
    }
  };

  // 22. Cap Rate Calculator
  CALCS["cap-rate-calculator"] = {
    name: "Cap Rate Calculator",
    fields: [
      { id: "price", label: "Property Value / Purchase Price", prefix: "$", default: 500000, min: 0, step: 5000 },
      { id: "grossRent", label: "Annual Gross Rental Income", prefix: "$", default: 54000, min: 0, step: 500 },
      { id: "vacancyPct", label: "Vacancy & Credit Loss", suffix: "%", default: 5, min: 0, max: 50, step: 0.5 },
      { id: "opex", label: "Annual Operating Expenses", prefix: "$", default: 18500, min: 0, step: 250, hint: "Property taxes, insurance, maintenance, management, utilities, HOA. Exclude mortgage payments." }
    ],
    compute: function (s) {
      var price = Math.max(0, num(s.price, 0));
      var gross = Math.max(0, num(s.grossRent, 0));
      var vacPct = clamp(num(s.vacancyPct, 5), 0, 100);
      var vacLoss = gross * (vacPct / 100);
      var egi = gross - vacLoss;
      var opex = Math.max(0, num(s.opex, 0));
      var noi = egi - opex;
      var capRate = price > 0 ? (noi / price) * 100 : 0;
      var oer = egi > 0 ? (opex / egi) * 100 : 0;

      var targets = [4, 5, 6, 7, 8, 9, 10];
      return {
        hero: {
          label: "Capitalization Rate (Cap Rate)",
          value: pct(capRate, 2),
          sub: "Annual NOI: " + usd(noi) + " ÷ Property Value: " + usd(price)
        },
        kpis: [
          { label: "Net Operating Income (NOI)", value: usd(noi), tone: noi >= 0 ? "positive" : "negative" },
          { label: "Effective Gross Income", value: usd(egi) },
          { label: "Operating Expense Ratio", value: pct(oer, 1) },
          { label: "Monthly NOI", value: usd2(noi / 12) }
        ],
        breakdown: [
          { label: "Potential Gross Annual Income", value: usd(gross) },
          { label: "Vacancy & Credit Loss (" + pct(vacPct, 1) + ")", value: "-" + usd(vacLoss) },
          { label: "Effective Gross Income (EGI)", value: usd(egi) },
          { label: "Annual Operating Expenses (Excl. Debt)", value: "-" + usd(opex) },
          { label: "Net Operating Income (NOI)", value: usd(noi), total: true },
          { label: "Cap Rate (NOI ÷ Property Value)", value: pct(capRate, 2), total: true }
        ],
        table: noi > 0 ? {
          title: "Implied Property Valuation at Different Target Cap Rates",
          headers: ["Target Cap Rate", "Implied Property Value (NOI ÷ Cap Rate)", "Difference vs. Current Price"],
          rows: targets.map(function (t) {
            var val = noi / (t / 100);
            var diff = val - price;
            return [t + ".00%", usd(val), (diff >= 0 ? "+" : "") + usd(diff)];
          })
        } : null
      };
    }
  };

  // 23. Cash-on-Cash Return Calculator
  CALCS["cash-on-cash-return-calculator"] = {
    name: "Cash-on-Cash Return Calculator",
    fields: [
      { id: "down", label: "Down Payment", prefix: "$", default: 70000, min: 0, step: 1000 },
      { id: "closing", label: "Closing Costs", prefix: "$", default: 8500, min: 0, step: 250 },
      { id: "rehab", label: "Rehab / Make-Ready Costs", prefix: "$", default: 11500, min: 0, step: 500 },
      { id: "grossRent", label: "Annual Gross Rent", prefix: "$", default: 33600, min: 0, step: 500 },
      { id: "vacancyPct", label: "Vacancy Allowance", suffix: "%", default: 5, min: 0, max: 50, step: 0.5 },
      { id: "opex", label: "Annual Operating Expenses", prefix: "$", default: 10200, min: 0, step: 250 },
      { id: "debt", label: "Annual Mortgage Payments (P&I)", prefix: "$", default: 16200, min: 0, step: 250 }
    ],
    compute: function (s) {
      var down = Math.max(0, num(s.down, 0));
      var closing = Math.max(0, num(s.closing, 0));
      var rehab = Math.max(0, num(s.rehab, 0));
      var cashIn = down + closing + rehab;
      var gross = Math.max(0, num(s.grossRent, 0));
      var vacLoss = gross * (clamp(num(s.vacancyPct, 5), 0, 100) / 100);
      var egi = gross - vacLoss;
      var opex = Math.max(0, num(s.opex, 0));
      var debt = Math.max(0, num(s.debt, 0));
      var noi = egi - opex;
      var annualCF = noi - debt;
      var coc = cashIn > 0 ? (annualCF / cashIn) * 100 : 0;
      var payback = annualCF > 0 ? cashIn / annualCF : Infinity;

      return {
        hero: {
          label: "Cash-on-Cash Return",
          value: pct(coc, 2),
          sub: "Annual Pre-Tax Cash Flow: " + usd(annualCF) + " ÷ Total Cash Invested: " + usd(cashIn)
        },
        kpis: [
          { label: "Total Cash Invested", value: usd(cashIn) },
          { label: "Monthly Cash Flow", value: usd2(annualCF / 12), tone: annualCF >= 0 ? "positive" : "negative" },
          { label: "Annual NOI", value: usd(noi) },
          { label: "Cash Recovery Period", value: Number.isFinite(payback) ? fmt(payback, 1) + " yrs" : "N/A" }
        ],
        breakdown: [
          { label: "Down Payment + Closing + Rehab", value: usd(cashIn) },
          { label: "Effective Gross Annual Income", value: usd(egi) },
          { label: "Annual Operating Expenses", value: "-" + usd(opex) },
          { label: "Annual Debt Service (Mortgage P&I)", value: "-" + usd(debt) },
          { label: "Annual Pre-Tax Cash Flow", value: usd(annualCF), total: true }
        ],
        chart: {
          type: "stacked",
          title: "How Effective Rental Income Is Allocated",
          segments: [
            { label: "Operating Expenses", value: opex, display: usd(opex), color: "#d97706" },
            { label: "Debt Service", value: debt, display: usd(debt), color: "#4f46e5" },
            { label: "Pre-Tax Cash Flow", value: Math.max(0, annualCF), display: usd(Math.max(0, annualCF)), color: "#047857" }
          ]
        }
      };
    }
  };

  // 24. Rental Cash Flow Calculator
  CALCS["rental-cash-flow-calculator"] = {
    name: "Rental Cash Flow Calculator",
    fields: [
      { id: "rentMo", label: "Monthly Gross Rent", prefix: "$", default: 2400, min: 0, step: 50 },
      { id: "otherMo", label: "Other Monthly Income (Parking/Laundry)", prefix: "$", default: 75, min: 0, step: 25 },
      { id: "vacancyPct", label: "Vacancy Reserve (%)", suffix: "%", default: 5, min: 0, max: 50, step: 0.5 },
      { id: "mortgageMo", label: "Monthly Mortgage Payment (P&I)", prefix: "$", default: 1250, min: 0, step: 25 },
      { id: "taxMo", label: "Monthly Property Tax", prefix: "$", default: 280, min: 0, step: 10 },
      { id: "insMo", label: "Monthly Landlord Insurance", prefix: "$", default: 135, min: 0, step: 10 },
      { id: "mgmtPct", label: "Property Management (% of Rent)", suffix: "%", default: 8, min: 0, max: 25, step: 0.5 },
      { id: "maintPct", label: "Maintenance & CapEx Reserve (% of Rent)", suffix: "%", default: 10, min: 0, max: 30, step: 0.5 },
      { id: "hoaUtilMo", label: "Monthly HOA & Landlord Utilities", prefix: "$", default: 60, min: 0, step: 10 }
    ],
    compute: function (s) {
      var rent = Math.max(0, num(s.rentMo, 0));
      var other = Math.max(0, num(s.otherMo, 0));
      var gross = rent + other;
      var vac = gross * (clamp(num(s.vacancyPct, 5), 0, 100) / 100);
      var eff = gross - vac;
      var mgmt = rent * (clamp(num(s.mgmtPct, 8), 0, 50) / 100);
      var maint = rent * (clamp(num(s.maintPct, 10), 0, 50) / 100);
      var tax = Math.max(0, num(s.taxMo, 0));
      var ins = Math.max(0, num(s.insMo, 0));
      var hoa = Math.max(0, num(s.hoaUtilMo, 0));
      var opex = tax + ins + mgmt + maint + hoa;
      var mort = Math.max(0, num(s.mortgageMo, 0));
      var noiMo = eff - opex;
      var cfMo = noiMo - mort;
      var oer = eff > 0 ? (opex / eff) * 100 : 0;

      return {
        hero: {
          label: "Estimated Monthly Net Cash Flow",
          value: usd2(cfMo),
          sub: "Annual Net Cash Flow: " + usd(cfMo * 12)
        },
        kpis: [
          { label: "Effective Monthly Income", value: usd2(eff) },
          { label: "Monthly Operating Expenses", value: usd2(opex) },
          { label: "Monthly NOI (Before Mortgage)", value: usd2(noiMo) },
          { label: "Operating Expense Ratio", value: pct(oer, 1) }
        ],
        breakdown: [
          { label: "Gross Monthly Income (Rent + Other)", value: usd2(gross) },
          { label: "Vacancy Allowance", value: "-" + usd2(vac) },
          { label: "Property Tax & Insurance", value: "-" + usd2(tax + ins) },
          { label: "Property Management (" + pct(s.mgmtPct, 1) + ")", value: "-" + usd2(mgmt) },
          { label: "Maintenance & CapEx (" + pct(s.maintPct, 1) + ")", value: "-" + usd2(maint) },
          { label: "HOA & Landlord Utilities", value: "-" + usd2(hoa) },
          { label: "Monthly Mortgage Payment (P&I)", value: "-" + usd2(mort) },
          { label: "Net Monthly Cash Flow", value: usd2(cfMo), total: true }
        ],
        chart: {
          type: "stacked",
          title: "Monthly Income Breakdown",
          segments: [
            { label: "Mortgage P&I", value: mort, display: usd2(mort), color: "#4f46e5" },
            { label: "Operating Expenses", value: opex, display: usd2(opex), color: "#d97706" },
            { label: "Vacancy Reserve", value: vac, display: usd2(vac), color: "#dc2626" },
            { label: "Net Cash Flow", value: Math.max(0, cfMo), display: usd2(Math.max(0, cfMo)), color: "#047857" }
          ]
        }
      };
    }
  };

  // 25. Gross Rental Yield Calculator
  CALCS["gross-rental-yield-calculator"] = {
    name: "Gross Rental Yield Calculator",
    fields: [
      { id: "price", label: "Property Purchase Price", prefix: "$", default: 300000, min: 0, step: 1000 },
      { id: "extraBasis", label: "Optional Closing & Rehab Costs", prefix: "$", default: 12000, min: 0, step: 500 },
      { id: "rentMo", label: "Monthly Gross Rent", prefix: "$", default: 2500, min: 0, step: 50 },
      { id: "annualOpex", label: "Optional Annual Operating Expenses (for Net Yield)", prefix: "$", default: 9000, min: 0, step: 250 }
    ],
    compute: function (s) {
      var price = Math.max(0, num(s.price, 0));
      var basis = price + Math.max(0, num(s.extraBasis, 0));
      var rentMo = Math.max(0, num(s.rentMo, 0));
      var annualRent = rentMo * 12;
      var opex = Math.max(0, num(s.annualOpex, 0));

      var grossYieldPrice = price > 0 ? (annualRent / price) * 100 : 0;
      var grossYieldBasis = basis > 0 ? (annualRent / basis) * 100 : 0;
      var netYield = basis > 0 ? ((annualRent - opex) / basis) * 100 : 0;
      var grm = annualRent > 0 ? price / annualRent : 0;
      var onePctRatio = price > 0 ? (rentMo / price) * 100 : 0;

      return {
        hero: {
          label: "Gross Rental Yield (Purchase Price)",
          value: pct(grossYieldPrice, 2),
          sub: "Annual Gross Rent: " + usd(annualRent) + " · Gross Rent Multiplier (GRM): " + fmt(grm, 2) + "x"
        },
        kpis: [
          { label: "Gross Yield (All-In Cost)", value: pct(grossYieldBasis, 2) },
          { label: "Estimated Net Rental Yield", value: pct(netYield, 2) },
          { label: "Gross Rent Multiplier", value: fmt(grm, 2) + "x" },
          { label: "Monthly Rent-to-Price Ratio", value: pct(onePctRatio, 2), tone: onePctRatio >= 1 ? "positive" : "" }
        ],
        breakdown: [
          { label: "Purchase Price", value: usd(price) },
          { label: "All-In Property Basis (Price + Closing/Rehab)", value: usd(basis) },
          { label: "Annual Gross Rent (Monthly × 12)", value: usd(annualRent) },
          { label: "Gross Rental Yield (on Purchase Price)", value: pct(grossYieldPrice, 2), total: true },
          { label: "Net Rental Yield (after entered expenses)", value: pct(netYield, 2) }
        ],
        note: "Gross rental yield is a quick screening metric because it ignores vacancies, taxes, insurance, and repairs. Always compare it against Net Rental Yield and Cap Rate."
      };
    }
  };

  // 26. Net Operating Income (NOI) Calculator
  CALCS["net-operating-income-calculator"] = {
    name: "Net Operating Income (NOI) Calculator",
    fields: [
      { id: "grossRent", label: "Annual Potential Gross Rent", prefix: "$", default: 60000, min: 0, step: 500 },
      { id: "otherIncome", label: "Other Annual Property Income", prefix: "$", default: 1800, min: 0, step: 100, hint: "Parking, laundry, pet fees, storage." },
      { id: "vacancyPct", label: "Vacancy & Credit Loss", suffix: "%", default: 6, min: 0, max: 50, step: 0.5 },
      { id: "tax", label: "Annual Property Taxes", prefix: "$", default: 7200, min: 0, step: 100 },
      { id: "ins", label: "Annual Property Insurance", prefix: "$", default: 2800, min: 0, step: 100 },
      { id: "maint", label: "Annual Repairs & Maintenance", prefix: "$", default: 4200, min: 0, step: 100 },
      { id: "mgmt", label: "Annual Property Management", prefix: "$", default: 4800, min: 0, step: 100 },
      { id: "utilOther", label: "Owner-Paid Utilities, HOA & Admin", prefix: "$", default: 2400, min: 0, step: 100 }
    ],
    compute: function (s) {
      var pgi = Math.max(0, num(s.grossRent, 0)) + Math.max(0, num(s.otherIncome, 0));
      var vacLoss = pgi * (clamp(num(s.vacancyPct, 6), 0, 100) / 100);
      var egi = pgi - vacLoss;
      var tax = Math.max(0, num(s.tax, 0));
      var ins = Math.max(0, num(s.ins, 0));
      var maint = Math.max(0, num(s.maint, 0));
      var mgmt = Math.max(0, num(s.mgmt, 0));
      var util = Math.max(0, num(s.utilOther, 0));
      var opex = tax + ins + maint + mgmt + util;
      var noi = egi - opex;
      var oer = egi > 0 ? (opex / egi) * 100 : 0;

      return {
        hero: {
          label: "Annual Net Operating Income (NOI)",
          value: usd(noi),
          sub: "Monthly NOI: " + usd2(noi / 12) + " · Operating Expense Ratio: " + pct(oer, 1)
        },
        kpis: [
          { label: "Gross Potential Income", value: usd(pgi) },
          { label: "Effective Gross Income", value: usd(egi) },
          { label: "Total Operating Expenses", value: usd(opex) },
          { label: "NOI Margin", value: egi > 0 ? pct((noi / egi) * 100, 1) : "0.0%" }
        ],
        breakdown: [
          { label: "Potential Gross Income (Rent + Other)", value: usd(pgi) },
          { label: "Less Vacancy & Credit Loss", value: "-" + usd(vacLoss) },
          { label: "Effective Gross Income (EGI)", value: usd(egi) },
          { label: "Property Taxes", value: "-" + usd(tax) },
          { label: "Property Insurance", value: "-" + usd(ins) },
          { label: "Repairs & Maintenance", value: "-" + usd(maint) },
          { label: "Property Management", value: "-" + usd(mgmt) },
          { label: "Utilities, HOA & Other Operating Costs", value: "-" + usd(util) },
          { label: "Annual Net Operating Income (NOI)", value: usd(noi), total: true }
        ],
        note: "By US real estate convention, NOI excludes mortgage principal & interest, depreciation, income taxes, and major non-operating capital expenditures.",
        chart: {
          type: "stacked",
          title: "Operating Expense Breakdown",
          segments: [
            { label: "Taxes", value: tax, display: usd(tax), color: "#0891b2" },
            { label: "Management", value: mgmt, display: usd(mgmt), color: "#4f46e5" },
            { label: "Maintenance", value: maint, display: usd(maint), color: "#d97706" },
            { label: "Insurance", value: ins, display: usd(ins), color: "#047857" },
            { label: "Utilities/Other", value: util, display: usd(util), color: "#7c3aed" }
          ]
        }
      };
    }
  };

  // 27. DSCR Calculator
  CALCS["dscr-calculator"] = {
    name: "DSCR Calculator",
    modes: [
      { id: "residential", label: "Residential DSCR (Rent ÷ PITIA)" },
      { id: "commercial", label: "Commercial DSCR (NOI ÷ Debt)" }
    ],
    fields: [
      { id: "rentMo", label: "Monthly Gross Market Rent", prefix: "$", default: 3200, min: 0, step: 50, whenMode: "residential" },
      { id: "piMo", label: "Monthly Mortgage P&I", prefix: "$", default: 1950, min: 0, step: 25, whenMode: "residential" },
      { id: "taxMo", label: "Monthly Property Tax", prefix: "$", default: 350, min: 0, step: 10, whenMode: "residential" },
      { id: "insMo", label: "Monthly Insurance", prefix: "$", default: 160, min: 0, step: 10, whenMode: "residential" },
      { id: "hoaMo", label: "Monthly HOA Dues", prefix: "$", default: 50, min: 0, step: 10, whenMode: "residential" },
      { id: "annualNoi", label: "Annual Net Operating Income (NOI)", prefix: "$", default: 85000, min: 0, step: 1000, whenMode: "commercial" },
      { id: "annualDebt", label: "Annual Total Debt Service (P&I)", prefix: "$", default: 65000, min: 0, step: 1000, whenMode: "commercial" }
    ],
    compute: function (s) {
      var income, obligation, labelIn, labelOut, unit;
      if (s.mode === "commercial") {
        income = Math.max(0, num(s.annualNoi, 0));
        obligation = Math.max(0, num(s.annualDebt, 0));
        labelIn = "Annual NOI";
        labelOut = "Annual Debt Service";
        unit = "/yr";
      } else {
        income = Math.max(0, num(s.rentMo, 0));
        obligation = Math.max(0, num(s.piMo, 0)) + Math.max(0, num(s.taxMo, 0)) + Math.max(0, num(s.insMo, 0)) + Math.max(0, num(s.hoaMo, 0));
        labelIn = "Monthly Gross Rent";
        labelOut = "Monthly PITIA";
        unit = "/mo";
      }

      var dscr = obligation > 0 ? income / obligation : 0;
      var surplus = income - obligation;
      var maxDebt125 = income / 1.25;
      var maxDebt120 = income / 1.2;
      var tone = dscr >= 1.25 ? "positive" : (dscr >= 1.0 ? "warn" : "negative");
      var statusText = dscr >= 1.25
        ? "Strong coverage (≥1.25x is a common lender benchmark)."
        : (dscr >= 1.0 ? "Break-even to moderate coverage (1.00x–1.24x; lender requirements vary)." : "Below 1.00x — income does not fully cover debt obligations.");

      return {
        hero: {
          label: "Debt Service Coverage Ratio (DSCR)",
          value: obligation > 0 ? fmt(dscr, 2) + "x" : "N/A",
          sub: statusText
        },
        kpis: [
          { label: labelIn, value: usd2(income) },
          { label: labelOut, value: usd2(obligation) },
          { label: "Net Cushion / Shortfall", value: usd2(surplus) + unit, tone: surplus >= 0 ? "positive" : "negative" },
          { label: "Max Debt at 1.25x DSCR", value: usd2(maxDebt125) + unit, tone: tone }
        ],
        breakdown: [
          { label: labelIn, value: usd2(income) },
          { label: labelOut, value: usd2(obligation) },
          { label: "Calculated DSCR Ratio", value: obligation > 0 ? fmt(dscr, 3) + "x" : "N/A", total: true },
          { label: "Max Obligation at 1.20x DSCR", value: usd2(maxDebt120) + unit },
          { label: "Max Obligation at 1.25x DSCR", value: usd2(maxDebt125) + unit }
        ],
        note: "Residential DSCR investor loans commonly calculate Gross Rent ÷ PITIA, while commercial lenders calculate NOI ÷ Total Annual Debt Service. Minimum DSCR thresholds vary by lender.",
        noteTone: dscr >= 1.25 ? "good" : (dscr < 1.0 ? "warn" : "")
      };
    }
  };

  // 28. BRRRR Calculator
  CALCS["brrrr-calculator"] = {
    name: "BRRRR Calculator",
    fields: [
      { id: "purchase", label: "Purchase Price", prefix: "$", default: 180000, min: 0, step: 1000 },
      { id: "buyClosing", label: "Purchase Closing Costs", prefix: "$", default: 5000, min: 0, step: 250 },
      { id: "rehab", label: "Rehab Budget", prefix: "$", default: 45000, min: 0, step: 1000 },
      { id: "holdCosts", label: "Total Holding Costs During Rehab", prefix: "$", default: 7500, min: 0, step: 250 },
      { id: "arv", label: "After Repair Value (ARV)", prefix: "$", default: 310000, min: 0, step: 1000 },
      { id: "refiLtv", label: "Refinance LTV (%)", suffix: "%", default: 75, min: 0, max: 100, step: 1 },
      { id: "refiRate", label: "Refinance Interest Rate", suffix: "%", default: 7.0, min: 0, max: 25, step: 0.125 },
      { id: "refiTerm", label: "Refinance Loan Term", suffix: "yrs", default: 30, min: 5, max: 40, step: 1 },
      { id: "refiClosing", label: "Refinance Closing Costs", prefix: "$", default: 5500, min: 0, step: 250 },
      { id: "rentMo", label: "Monthly Market Rent", prefix: "$", default: 2500, min: 0, step: 50 },
      { id: "opexMo", label: "Monthly Operating Costs & Vacancy", prefix: "$", default: 800, min: 0, step: 25 }
    ],
    compute: function (s) {
      var allIn = Math.max(0, num(s.purchase, 0)) + Math.max(0, num(s.buyClosing, 0)) + Math.max(0, num(s.rehab, 0)) + Math.max(0, num(s.holdCosts, 0));
      var arv = Math.max(0, num(s.arv, 0));
      var refiLoan = arv * (clamp(num(s.refiLtv, 75), 0, 100) / 100);
      var refiClose = Math.max(0, num(s.refiClosing, 0));
      var netRefiProceeds = Math.max(0, refiLoan - refiClose);
      var cashLeft = allIn - netRefiProceeds;
      var equity = arv - refiLoan;

      var piMo = RE.monthlyPI(refiLoan, clamp(num(s.refiRate, 7), 0, 30), clamp(num(s.refiTerm, 30), 1, 40));
      var rent = Math.max(0, num(s.rentMo, 0));
      var opex = Math.max(0, num(s.opexMo, 0));
      var cfMo = rent - opex - piMo;
      var cfYr = cfMo * 12;
      var cocLabel = cashLeft <= 0
        ? (cfYr > 0 ? "Infinite (100%+ cash recovered)" : "All cash recovered")
        : pct((cfYr / cashLeft) * 100, 2);

      return {
        hero: {
          label: cashLeft <= 0 ? "Cash Recovered at Refinance" : "Cash Left in Deal After Refinance",
          value: cashLeft <= 0 ? "+" + usd(Math.abs(cashLeft)) + " surplus" : usd(cashLeft),
          sub: "Post-Refi Monthly Cash Flow: " + usd2(cfMo) + " · Cash-on-Cash: " + cocLabel
        },
        kpis: [
          { label: "Total All-In Project Cost", value: usd(allIn) },
          { label: "New Refinance Loan", value: usd(refiLoan) },
          { label: "Instant Equity Captured", value: usd(equity), tone: equity >= 0 ? "positive" : "negative" },
          { label: "Post-Refi Cash-on-Cash", value: cocLabel, tone: cfMo >= 0 ? "positive" : "negative" }
        ],
        breakdown: [
          { label: "Purchase + Closing + Rehab + Holding", value: usd(allIn) },
          { label: "After Repair Value (ARV)", value: usd(arv) },
          { label: "Refinance Loan (" + pct(s.refiLtv, 0) + " of ARV)", value: usd(refiLoan) },
          { label: "Less Refinance Closing Costs", value: "-" + usd(refiClose) },
          { label: "Net Refinance Cash Out", value: usd(netRefiProceeds) },
          { label: "Cash Remaining Tied Up in Deal", value: usd(Math.max(0, cashLeft)), total: true },
          { label: "Post-Refi Monthly P&I Payment", value: usd2(piMo) },
          { label: "Post-Refi Monthly Cash Flow", value: usd2(cfMo), total: true }
        ],
        chart: {
          type: "bars",
          title: "BRRRR Capital Recovery Overview",
          bars: [
            { label: "After Repair Value (ARV)", value: arv, display: usd(arv), color: "#047857" },
            { label: "All-In Project Cost", value: allIn, display: usd(allIn), color: "#d97706" },
            { label: "Net Refinance Proceeds", value: netRefiProceeds, display: usd(netRefiProceeds), color: "#4f46e5" }
          ]
        }
      };
    }
  };

  // 29. House Flipping Profit Calculator
  CALCS["house-flipping-profit-calculator"] = {
    name: "House Flipping Profit Calculator",
    fields: [
      { id: "purchase", label: "Purchase Price", prefix: "$", default: 215000, min: 0, step: 1000 },
      { id: "buyClosing", label: "Purchase Closing Costs", prefix: "$", default: 6000, min: 0, step: 250 },
      { id: "rehab", label: "Renovation / Rehab Budget", prefix: "$", default: 55000, min: 0, step: 1000 },
      { id: "holdMonths", label: "Estimated Holding Period", suffix: "mos", default: 5, min: 1, max: 36, step: 1 },
      { id: "holdMoCost", label: "Monthly Holding Costs", prefix: "$", default: 2400, min: 0, step: 100, hint: "Hard money/loan interest, property tax, insurance, utilities." },
      { id: "arv", label: "Estimated Resale Price (ARV)", prefix: "$", default: 365000, min: 0, step: 1000 },
      { id: "sellCommPct", label: "Selling Agent Commission", suffix: "%", default: 5.0, min: 0, max: 10, step: 0.25 },
      { id: "sellClosePct", label: "Seller Closing Costs", suffix: "%", default: 1.5, min: 0, max: 8, step: 0.25 }
    ],
    compute: function (s) {
      var buy = Math.max(0, num(s.purchase, 0));
      var buyClose = Math.max(0, num(s.buyClosing, 0));
      var rehab = Math.max(0, num(s.rehab, 0));
      var holdMos = clamp(num(s.holdMonths, 5), 1, 60);
      var holdTotal = holdMos * Math.max(0, num(s.holdMoCost, 0));
      var arv = Math.max(0, num(s.arv, 0));
      var sellComm = arv * (clamp(num(s.sellCommPct, 5), 0, 15) / 100);
      var sellClose = arv * (clamp(num(s.sellClosePct, 1.5), 0, 15) / 100);
      var sellTotal = sellComm + sellClose;

      var cashCost = buy + buyClose + rehab + holdTotal;
      var totalCost = cashCost + sellTotal;
      var profit = arv - totalCost;
      var roi = cashCost > 0 ? (profit / cashCost) * 100 : 0;
      var annRoi = roi * (12 / holdMos);
      var margin = arv > 0 ? (profit / arv) * 100 : 0;
      var mao70 = Math.max(0, arv * 0.7 - rehab);

      return {
        hero: {
          label: "Estimated Net Flip Profit (Before Income Tax)",
          value: usd(profit),
          sub: "Project ROI: " + pct(roi, 1) + " · Annualized ROI: " + pct(annRoi, 1)
        },
        kpis: [
          { label: "Total Project Cost", value: usd(totalCost) },
          { label: "Profit Margin (% of ARV)", value: pct(margin, 1), tone: profit >= 0 ? "positive" : "negative" },
          { label: "70% Rule Max Offer (MAO)", value: usd(mao70) },
          { label: "Purchase vs. 70% MAO", value: (buy <= mao70 ? "Under by " : "Over by ") + usd(Math.abs(mao70 - buy)), tone: buy <= mao70 ? "positive" : "warn" }
        ],
        breakdown: [
          { label: "Expected Resale Price (ARV)", value: usd(arv) },
          { label: "Purchase Price + Buy Closing", value: "-" + usd(buy + buyClose) },
          { label: "Renovation / Rehab Budget", value: "-" + usd(rehab) },
          { label: "Holding Costs (" + holdMos + " months)", value: "-" + usd(holdTotal) },
          { label: "Selling Commission & Closing Costs", value: "-" + usd(sellTotal) },
          { label: "Estimated Pre-Tax Net Profit", value: usd(profit), total: true }
        ],
        note: "Flip profits held under one year are typically taxed as ordinary income (and potentially self-employment tax). Consider adding a 10%–20% rehab contingency buffer.",
        chart: {
          type: "stacked",
          title: "ARV Proceeds Allocation",
          segments: [
            { label: "Acquisition", value: buy + buyClose, display: usd(buy + buyClose), color: "#4f46e5" },
            { label: "Rehab", value: rehab, display: usd(rehab), color: "#0891b2" },
            { label: "Holding & Selling", value: holdTotal + sellTotal, display: usd(holdTotal + sellTotal), color: "#d97706" },
            { label: "Net Profit", value: Math.max(0, profit), display: usd(Math.max(0, profit)), color: "#047857" }
          ]
        }
      };
    }
  };

  // 30. Real Estate Investment Analyzer
  CALCS["real-estate-investment-analyzer"] = {
    name: "Real Estate Investment Analyzer",
    fields: [
      { id: "price", label: "Purchase Price", prefix: "$", default: 360000, min: 0, step: 1000 },
      { id: "downPct", label: "Down Payment (%)", suffix: "%", default: 25, min: 0, max: 100, step: 1 },
      { id: "closingRehab", label: "Closing + Initial Rehab Costs", prefix: "$", default: 14000, min: 0, step: 500 },
      { id: "rate", label: "Mortgage Interest Rate", suffix: "%", default: 7.0, min: 0, max: 25, step: 0.125 },
      { id: "term", label: "Loan Term", suffix: "yrs", default: 30, min: 5, max: 40, step: 1 },
      { id: "rentMo", label: "Monthly Gross Rent (Year 1)", prefix: "$", default: 2950, min: 0, step: 50 },
      { id: "vacancyPct", label: "Vacancy Rate", suffix: "%", default: 5, min: 0, max: 40, step: 0.5 },
      { id: "opexPct", label: "Operating Expenses (% of EGI)", suffix: "%", default: 35, min: 0, max: 80, step: 1, hint: "Covers property tax, insurance, maintenance, CapEx, management, HOA." },
      { id: "rentGrowth", label: "Annual Rent Growth", suffix: "%", default: 3.0, min: -5, max: 15, step: 0.5 },
      { id: "apprec", label: "Annual Property Appreciation", suffix: "%", default: 3.5, min: -5, max: 15, step: 0.5 },
      { id: "holdYrs", label: "Projection Horizon", suffix: "yrs", default: 10, min: 1, max: 30, step: 1 }
    ],
    compute: function (s) {
      var price = Math.max(0, num(s.price, 0));
      var down = price * (clamp(num(s.downPct, 25), 0, 100) / 100);
      var cashIn = down + Math.max(0, num(s.closingRehab, 0));
      var loan = Math.max(0, price - down);
      var rate = clamp(num(s.rate, 7), 0, 30);
      var term = clamp(num(s.term, 30), 1, 40);
      var piMo = RE.monthlyPI(loan, rate, term);
      var debtYr = piMo * 12;
      var rentMo1 = Math.max(0, num(s.rentMo, 0));
      var vacPct = clamp(num(s.vacancyPct, 5), 0, 100) / 100;
      var opexPct = clamp(num(s.opexPct, 35), 0, 100) / 100;
      var rGrow = num(s.rentGrowth, 3) / 100;
      var appr = num(s.apprec, 3.5) / 100;
      var hold = clamp(Math.round(num(s.holdYrs, 10)), 1, 30);

      var yr1Egi = rentMo1 * 12 * (1 - vacPct);
      var yr1Noi = yr1Egi * (1 - opexPct);
      var yr1CF = yr1Noi - debtYr;
      var capRate = price > 0 ? (yr1Noi / price) * 100 : 0;
      var coc1 = cashIn > 0 ? (yr1CF / cashIn) * 100 : 0;
      var dscr = debtYr > 0 ? yr1Noi / debtYr : 0;
      var grm = rentMo1 > 0 ? price / (rentMo1 * 12) : 0;

      var rows = [];
      var eqPts = [{ x: "Yr 0", y: down }];
      var cfPts = [{ x: "Yr 0", y: 0 }];
      var cumCF = 0;
      var finalVal = price, finalBal = loan, finalEq = down;

      for (var y = 1; y <= hold; y++) {
        var val = price * Math.pow(1 + appr, y);
        var bal = RE.remainingBalance(loan, rate, term, y * 12);
        var eq = val - bal;
        var egi = (rentMo1 * 12 * Math.pow(1 + rGrow, y - 1)) * (1 - vacPct);
        var noi = egi * (1 - opexPct);
        var cf = noi - (y <= term ? debtYr : 0);
        cumCF += cf;
        finalVal = val; finalBal = bal; finalEq = eq;
        rows.push(["Year " + y, usd(val), usd(bal), usd(eq), usd(noi), usd(cf), usd(cumCF)]);
        eqPts.push({ x: "Yr " + y, y: eq });
        cfPts.push({ x: "Yr " + y, y: Math.max(0, cumCF) });
      }
      var netWealthGain = (finalEq + cumCF) - cashIn;
      var totalMultiple = cashIn > 0 ? (finalEq + cumCF) / cashIn : 0;

      return {
        hero: {
          label: "Year-1 Cash Flow & " + hold + "-Year Wealth Projection",
          value: usd2(yr1CF / 12) + "/mo",
          sub: hold + "-Year Projected Equity + Cash Flow: " + usd(finalEq + cumCF) + " (" + fmt(totalMultiple, 2) + "x equity multiple)"
        },
        kpis: [
          { label: "Year-1 Cap Rate", value: pct(capRate, 2) },
          { label: "Year-1 Cash-on-Cash", value: pct(coc1, 2), tone: coc1 >= 0 ? "positive" : "negative" },
          { label: "Year-1 DSCR", value: debtYr > 0 ? fmt(dscr, 2) + "x" : "All Cash" },
          { label: "Net Wealth Gain (" + hold + " Yrs)", value: usd(netWealthGain), tone: netWealthGain >= 0 ? "positive" : "negative" }
        ],
        breakdown: [
          { label: "Total Initial Cash Invested", value: usd(cashIn) },
          { label: "Year-1 Net Operating Income (NOI)", value: usd(yr1Noi) },
          { label: "Year-1 Annual Cash Flow", value: usd(yr1CF) },
          { label: "Gross Rent Multiplier (GRM)", value: fmt(grm, 2) + "x" },
          { label: "Year-" + hold + " Projected Property Value", value: usd(finalVal) },
          { label: "Year-" + hold + " Projected Equity", value: usd(finalEq) },
          { label: "Cumulative " + hold + "-Year Cash Flow", value: usd(cumCF), total: true }
        ],
        chart: {
          type: "line",
          title: hold + "-Year Equity & Cumulative Cash Flow Growth",
          series: [
            { label: "Projected Equity", points: eqPts, color: "#4f46e5" },
            { label: "Cumulative Cash Flow", points: cfPts, color: "#047857" }
          ]
        },
        table: {
          title: hold + "-Year Investment Pro Forma",
          headers: ["Year", "Property Value", "Loan Balance", "Equity", "NOI", "Annual CF", "Cum. CF"],
          rows: rows
        }
      };
    }
  };

  // 31. Vacancy Rate Calculator
  CALCS["vacancy-rate-calculator"] = {
    name: "Vacancy Rate Calculator",
    modes: [
      { id: "single", label: "Single Property (Days Vacant)" },
      { id: "portfolio", label: "Multi-Unit Portfolio" }
    ],
    fields: [
      { id: "vacantDays", label: "Vacant Days Per Year", suffix: "days", default: 21, min: 0, max: 365, step: 1, whenMode: "single" },
      { id: "monthlyRent", label: "Monthly Rent Per Unit", prefix: "$", default: 2200, min: 0, step: 50 },
      { id: "totalUnits", label: "Total Rental Units", suffix: "units", default: 12, min: 1, max: 10000, step: 1, whenMode: "portfolio" },
      { id: "vacantUnits", label: "Currently Vacant Units", suffix: "units", default: 1, min: 0, max: 10000, step: 1, whenMode: "portfolio" }
    ],
    compute: function (s) {
      var rentMo = Math.max(0, num(s.monthlyRent, 0));
      var vacRate, occRate, potentialAnnual, lostAnnual;

      if (s.mode === "portfolio") {
        var units = Math.max(1, Math.round(num(s.totalUnits, 1)));
        var vacant = clamp(num(s.vacantUnits, 0), 0, units);
        vacRate = (vacant / units) * 100;
        occRate = 100 - vacRate;
        potentialAnnual = units * rentMo * 12;
        lostAnnual = vacant * rentMo * 12;
      } else {
        var days = clamp(num(s.vacantDays, 0), 0, 365);
        vacRate = (days / 365) * 100;
        occRate = 100 - vacRate;
        potentialAnnual = rentMo * 12;
        lostAnnual = (rentMo * 12) * (days / 365);
      }

      var effectiveAnnual = Math.max(0, potentialAnnual - lostAnnual);
      var monthlyReserve = lostAnnual / 12;

      return {
        hero: {
          label: "Estimated Vacancy Rate",
          value: pct(vacRate, 2),
          sub: "Occupancy Rate: " + pct(occRate, 2) + " · Estimated Annual Revenue Loss: " + usd(lostAnnual)
        },
        kpis: [
          { label: "Occupancy Rate", value: pct(occRate, 2), tone: occRate >= 92 ? "positive" : "warn" },
          { label: "Annual Revenue Lost", value: usd(lostAnnual), tone: lostAnnual > 0 ? "negative" : "positive" },
          { label: "Monthly Vacancy Reserve", value: usd2(monthlyReserve) },
          { label: "Effective Annual Rent", value: usd(effectiveAnnual) }
        ],
        breakdown: [
          { label: "Potential Annual Gross Rent (100% Occupied)", value: usd(potentialAnnual) },
          { label: "Estimated Annual Vacancy Loss", value: "-" + usd(lostAnnual) },
          { label: "Effective Annual Rental Income", value: usd(effectiveAnnual), total: true },
          { label: "Recommended Monthly Vacancy Reserve", value: usd2(monthlyReserve) }
        ]
      };
    }
  };

  // 32. Rental Property Expense Calculator
  CALCS["rental-property-expense-calculator"] = {
    name: "Rental Property Expense Calculator",
    fields: [
      { id: "rentMo", label: "Monthly Gross Rent", prefix: "$", default: 2600, min: 0, step: 50 },
      { id: "taxMo", label: "Monthly Property Tax", prefix: "$", default: 320, min: 0, step: 10 },
      { id: "insMo", label: "Monthly Landlord Insurance", prefix: "$", default: 145, min: 0, step: 10 },
      { id: "mgmtPct", label: "Property Management (% of Rent)", suffix: "%", default: 8, min: 0, max: 25, step: 0.5 },
      { id: "maintPct", label: "Repairs & Maintenance (% of Rent)", suffix: "%", default: 6, min: 0, max: 25, step: 0.5 },
      { id: "capexPct", label: "CapEx Reserve (% of Rent)", suffix: "%", default: 6, min: 0, max: 25, step: 0.5 },
      { id: "vacPct", label: "Vacancy Reserve (% of Rent)", suffix: "%", default: 5, min: 0, max: 25, step: 0.5 },
      { id: "hoaUtilMo", label: "Monthly HOA, Utilities & Lawn/Pest", prefix: "$", default: 110, min: 0, step: 10 }
    ],
    compute: function (s) {
      var rent = Math.max(0, num(s.rentMo, 0));
      var tax = Math.max(0, num(s.taxMo, 0));
      var ins = Math.max(0, num(s.insMo, 0));
      var mgmt = rent * (clamp(num(s.mgmtPct, 8), 0, 50) / 100);
      var maint = rent * (clamp(num(s.maintPct, 6), 0, 50) / 100);
      var capex = rent * (clamp(num(s.capexPct, 6), 0, 50) / 100);
      var vac = rent * (clamp(num(s.vacPct, 5), 0, 50) / 100);
      var hoaUtil = Math.max(0, num(s.hoaUtilMo, 0));

      var totalMo = tax + ins + mgmt + maint + capex + vac + hoaUtil;
      var totalYr = totalMo * 12;
      var ratio = rent > 0 ? (totalMo / rent) * 100 : 0;
      var rule50 = rent * 0.5;
      var noiMo = rent - totalMo;

      return {
        hero: {
          label: "Total Monthly Operating Expenses (Excl. Mortgage)",
          value: usd2(totalMo),
          sub: pct(ratio, 1) + " of Gross Rent · Annual Total: " + usd(totalYr)
        },
        kpis: [
          { label: "Expense Ratio (% of Rent)", value: pct(ratio, 1) },
          { label: "50% Rule Benchmark", value: usd2(rule50) + "/mo" },
          { label: "Est. Monthly NOI", value: usd2(noiMo), tone: noiMo >= 0 ? "positive" : "negative" },
          { label: "Est. Annual NOI", value: usd(noiMo * 12) }
        ],
        breakdown: [
          { label: "Property Taxes", value: usd2(tax) + "/mo" },
          { label: "Landlord Insurance", value: usd2(ins) + "/mo" },
          { label: "Property Management (" + pct(s.mgmtPct, 1) + ")", value: usd2(mgmt) + "/mo" },
          { label: "Repairs & Maintenance (" + pct(s.maintPct, 1) + ")", value: usd2(maint) + "/mo" },
          { label: "Capital Expenditures Reserve (" + pct(s.capexPct, 1) + ")", value: usd2(capex) + "/mo" },
          { label: "Vacancy Reserve (" + pct(s.vacPct, 1) + ")", value: usd2(vac) + "/mo" },
          { label: "HOA, Utilities & Services", value: usd2(hoaUtil) + "/mo" },
          { label: "Total Monthly Operating Expenses", value: usd2(totalMo) + "/mo", total: true }
        ],
        chart: {
          type: "stacked",
          title: "Monthly Rental Expense Breakdown",
          segments: [
            { label: "Tax & Insurance", value: tax + ins, display: usd2(tax + ins), color: "#0891b2" },
            { label: "Management", value: mgmt, display: usd2(mgmt), color: "#4f46e5" },
            { label: "Maint. & CapEx", value: maint + capex, display: usd2(maint + capex), color: "#d97706" },
            { label: "Vacancy", value: vac, display: usd2(vac), color: "#dc2626" },
            { label: "HOA/Utilities", value: hoaUtil, display: usd2(hoaUtil), color: "#7c3aed" }
          ]
        }
      };
    }
  };

  /* =====================================================================
   * CATEGORY D: RENTING TOOLS (33–38)
   * ===================================================================== */

  // 33. Rent vs. Buy Calculator
  CALCS["rent-vs-buy-calculator"] = {
    name: "Rent vs. Buy Calculator",
    fields: [
      { id: "price", label: "Home Purchase Price", prefix: "$", default: 420000, min: 0, step: 5000 },
      { id: "downPct", label: "Down Payment (%)", suffix: "%", default: 20, min: 0, max: 100, step: 1 },
      { id: "rate", label: "Mortgage Interest Rate", suffix: "%", default: 6.5, min: 0, max: 25, step: 0.125 },
      { id: "term", label: "Mortgage Term", suffix: "yrs", default: 30, min: 5, max: 40, step: 1 },
      { id: "taxRate", label: "Annual Property Tax Rate", suffix: "%", default: 1.15, min: 0, max: 10, step: 0.05 },
      { id: "maintRate", label: "Annual Maintenance & Ins. (% of Value)", suffix: "%", default: 1.4, min: 0, max: 6, step: 0.1 },
      { id: "apprec", label: "Annual Home Appreciation", suffix: "%", default: 3.5, min: -5, max: 15, step: 0.5 },
      { id: "rentMo", label: "Monthly Rent (Year 1)", prefix: "$", default: 2400, min: 0, step: 50 },
      { id: "rentInc", label: "Annual Rent Increase", suffix: "%", default: 3.0, min: 0, max: 15, step: 0.5 },
      { id: "invReturn", label: "Investment Return on Saved Cash", suffix: "%", default: 6.0, min: 0, max: 20, step: 0.5, hint: "Opportunity cost of down payment & monthly savings." },
      { id: "years", label: "Planned Years in Home", suffix: "yrs", default: 7, min: 1, max: 30, step: 1 }
    ],
    compute: function (s) {
      var price = Math.max(0, num(s.price, 0));
      var down = price * (clamp(num(s.downPct, 20), 0, 100) / 100);
      var buyClose = price * 0.03;
      var loan = Math.max(0, price - down);
      var rate = clamp(num(s.rate, 6.5), 0, 30);
      var term = clamp(num(s.term, 30), 1, 40);
      var piMo = RE.monthlyPI(loan, rate, term);
      var taxRate = Math.max(0, num(s.taxRate, 1.15)) / 100;
      var maintRate = Math.max(0, num(s.maintRate, 1.4)) / 100;
      var appr = num(s.apprec, 3.5) / 100;
      var rentMo0 = Math.max(0, num(s.rentMo, 0));
      var rentInc = num(s.rentInc, 3) / 100;
      var invR = Math.max(0, num(s.invReturn, 6)) / 100;
      var horizon = clamp(Math.round(num(s.years, 7)), 1, 30);

      function evaluate(maxYrs) {
        var buyOut = down + buyClose;
        var rentOut = 0;
        var renterPortfolio = down + buyClose;
        var buyPts = [];
        var rentPts = [];
        var breakEven = null;
        var finalBuyNet = 0, finalRentNet = 0, finalHomeVal = price, finalBal = loan;

        for (var y = 1; y <= maxYrs; y++) {
          var homeVal = price * Math.pow(1 + appr, y);
          var yrBuy = (y <= term ? piMo * 12 : 0) + homeVal * (taxRate + maintRate);
          var yrRent = (rentMo0 * Math.pow(1 + rentInc, y - 1) + 25) * 12; // includes ~$25/mo renter ins.
          buyOut += yrBuy;
          rentOut += yrRent;

          // Renter invests initial upfront cash + monthly difference when buying costs more (or withdraws if rent costs more)
          renterPortfolio = renterPortfolio * (1 + invR) + (yrBuy - yrRent);

          var bal = RE.remainingBalance(loan, rate, term, y * 12);
          var sellCosts = homeVal * 0.06;
          var netHomeEquity = homeVal - bal - sellCosts;
          var buyNetCost = buyOut - netHomeEquity;
          // Net wealth comparison: owner wealth = netHomeEquity; renter wealth = renterPortfolio
          var rentNetCost = buyOut - renterPortfolio; // equivalent cost basis against same cash flow
          var advantageBuy = netHomeEquity - renterPortfolio;

          if (breakEven === null && advantageBuy >= 0) breakEven = y;
          if (y <= horizon) {
            buyPts.push({ x: "Yr " + y, y: Math.max(0, netHomeEquity) });
            rentPts.push({ x: "Yr " + y, y: Math.max(0, renterPortfolio) });
          }
          if (y === horizon) {
            finalBuyNet = buyNetCost;
            finalRentNet = rentOut - Math.max(0, renterPortfolio - (down + buyClose));
            finalHomeVal = homeVal;
            finalBal = bal;
            var horizonAdv = advantageBuy;
            var hBuyEq = netHomeEquity;
            var hRentPort = renterPortfolio;
          }
        }
        return {
          breakEven: breakEven,
          buyPts: buyPts,
          rentPts: rentPts,
          horizonAdv: horizonAdv,
          hBuyEq: hBuyEq,
          hRentPort: hRentPort,
          finalHomeVal: finalHomeVal,
          finalBal: finalBal,
          buyOut: buyOut,
          rentOut: rentOut
        };
      }

      var ev = evaluate(Math.max(horizon, 30));
      var favorsBuy = ev.horizonAdv >= 0;

      return {
        hero: {
          label: favorsBuy ? "Buying Wins Over " + horizon + " Years By" : "Renting & Investing Wins Over " + horizon + " Years By",
          value: usd(Math.abs(ev.horizonAdv)),
          sub: ev.breakEven ? "Estimated Buy Break-Even Year: Year " + ev.breakEven : "Renting stays ahead across a 30-year horizon under these inputs"
        },
        kpis: [
          { label: "Yr-" + horizon + " Net Home Equity", value: usd(ev.hBuyEq) },
          { label: "Yr-" + horizon + " Renter Investment Value", value: usd(ev.hRentPort) },
          { label: "Year-1 Monthly Buy Cost", value: usd2(piMo + (price * (taxRate + maintRate)) / 12) },
          { label: "Year-1 Monthly Rent", value: usd2(rentMo0) }
        ],
        breakdown: [
          { label: "Upfront Cash to Buy (Down + Est. 3% Closing)", value: usd(down + buyClose) },
          { label: "Projected Home Value (Year " + horizon + ")", value: usd(ev.finalHomeVal) },
          { label: "Remaining Mortgage Balance (Year " + horizon + ")", value: "-" + usd(ev.finalBal) },
          { label: "Estimated Selling Costs (6% of Sale Price)", value: "-" + usd(ev.finalHomeVal * 0.06) },
          { label: "Owner Net Equity After Sale", value: usd(ev.hBuyEq), total: true },
          { label: "Renter Invested Portfolio (Same Cash Outflow)", value: usd(ev.hRentPort), total: true }
        ],
        note: "Assumes ~3% buyer closing costs, ~6% future selling costs, ~$25/mo renters insurance, and that a renter invests the upfront down payment plus any monthly cash-flow difference at your chosen return rate. Excludes individual income tax deductions.",
        chart: {
          type: "line",
          title: "Projected Net Wealth: Home Equity vs. Renter Portfolio",
          series: [
            { label: "Homeowner Net Equity", points: ev.buyPts, color: "#4f46e5" },
            { label: "Renter Portfolio", points: ev.rentPts, color: "#047857" }
          ]
        }
      };
    }
  };

  // 34. Rent Affordability Calculator
  CALCS["rent-affordability-calculator"] = {
    name: "Rent Affordability Calculator",
    fields: [
      { id: "annualIncome", label: "Annual Gross Income", prefix: "$", default: 78000, min: 0, step: 1000 },
      { id: "debts", label: "Monthly Debt Payments", prefix: "$", default: 400, min: 0, step: 50 },
      { id: "targetPct", label: "Target Rent-to-Income Guideline", suffix: "%", default: 30, min: 10, max: 60, step: 1, hint: "The classic US rule of thumb is 30% of gross monthly income." },
      { id: "utilities", label: "Estimated Monthly Utilities", prefix: "$", default: 160, min: 0, step: 20 }
    ],
    compute: function (s) {
      var ann = Math.max(0, num(s.annualIncome, 0));
      var mo = ann / 12;
      var debts = Math.max(0, num(s.debts, 0));
      var target = clamp(num(s.targetPct, 30), 5, 80);
      var util = Math.max(0, num(s.utilities, 0));

      var recRent = mo * (target / 100);
      var rentExUtil = Math.max(0, recRent - util);
      var conservative = mo * 0.25;
      var standard30 = mo * 0.30;
      var stretch35 = mo * 0.35;
      var rule40x = ann / 40;
      var remaining = Math.max(0, mo - recRent - debts);

      return {
        hero: {
          label: "Estimated Affordable Monthly Rent (" + fmt(target, 0) + "% Rule)",
          value: usd(recRent) + "/mo",
          sub: "Rent Only (if budgeting " + usd(util) + "/mo for utilities inside housing): " + usd(rentExUtil) + "/mo"
        },
        kpis: [
          { label: "Conservative (25%)", value: usd(conservative) + "/mo" },
          { label: "Standard (30%)", value: usd(standard30) + "/mo" },
          { label: "Stretch (35%)", value: usd(stretch35) + "/mo" },
          { label: "40x Annual Income Rule", value: usd(rule40x) + "/mo" }
        ],
        breakdown: [
          { label: "Gross Monthly Income", value: usd2(mo) },
          { label: "Target Monthly Housing Budget (" + fmt(target, 0) + "%)", value: usd2(recRent), total: true },
          { label: "Less Estimated Monthly Utilities", value: "-" + usd2(util) },
          { label: "Net Rent Budget (Excluding Utilities)", value: usd2(rentExUtil) },
          { label: "Monthly Debt Payments", value: usd2(debts) },
          { label: "Remaining Pre-Tax Income (After Rent & Debts)", value: usd2(remaining) }
        ],
        note: "Many US landlords require gross income of 3x monthly rent (33.3%) or 40x monthly rent annually in major metros like New York City. Adjust the percentage based on your local cost of living and taxes."
      };
    }
  };

  // 35. Security Deposit Calculator
  CALCS["security-deposit-calculator"] = {
    name: "Security Deposit Calculator",
    fields: [
      { id: "rentMo", label: "Monthly Rent", prefix: "$", default: 2100, min: 0, step: 50 },
      { id: "multiplier", label: "Deposit Multiplier (Months of Rent)", suffix: "mos", default: 1.5, min: 0, max: 6, step: 0.25, hint: "Many US states cap deposits at 1 to 2 months' rent." },
      { id: "petDeposit", label: "Refundable Pet Deposit (optional)", prefix: "$", default: 300, min: 0, step: 50 },
      { id: "nonRefFees", label: "Non-Refundable Move-In / App Fees", prefix: "$", default: 150, min: 0, step: 25 },
      { id: "includeFirst", label: "Include First Month's Rent in Move-In Total", type: "checkbox", default: true },
      { id: "includeLast", label: "Include Last Month's Rent Upfront", type: "checkbox", default: false },
      { id: "interestRate", label: "Annual Deposit Interest Rate (if state-mandated)", suffix: "%", default: 0, min: 0, max: 10, step: 0.25 },
      { id: "leaseMos", label: "Lease Duration", suffix: "mos", default: 12, min: 1, max: 60, step: 1 }
    ],
    compute: function (s) {
      var rent = Math.max(0, num(s.rentMo, 0));
      var mult = Math.max(0, num(s.multiplier, 1));
      var baseDep = rent * mult;
      var pet = Math.max(0, num(s.petDeposit, 0));
      var refundable = baseDep + pet;
      var fees = Math.max(0, num(s.nonRefFees, 0));
      var first = s.includeFirst ? rent : 0;
      var last = s.includeLast ? rent : 0;
      var totalMoveIn = refundable + fees + first + last;
      var intRate = Math.max(0, num(s.interestRate, 0)) / 100;
      var leaseYrs = Math.max(1, num(s.leaseMos, 12)) / 12;
      var estInterest = refundable * intRate * leaseYrs;

      return {
        hero: {
          label: "Estimated Total Cash Needed to Move In",
          value: usd2(totalMoveIn),
          sub: "Base Security Deposit: " + usd2(baseDep) + " · Total Refundable Deposits: " + usd2(refundable)
        },
        kpis: [
          { label: "Base Security Deposit", value: usd2(baseDep) },
          { label: "Total Refundable Deposits", value: usd2(refundable) },
          { label: "Non-Refundable Fees", value: usd2(fees) },
          { label: "Est. Deposit Interest", value: usd2(estInterest) }
        ],
        breakdown: [
          { label: "Base Security Deposit (" + fmt(mult, 2) + "× rent)", value: usd2(baseDep) },
          { label: "Refundable Pet Deposit", value: usd2(pet) },
          { label: "First Month's Rent", value: usd2(first) },
          { label: "Last Month's Rent", value: usd2(last) },
          { label: "Non-Refundable Application / Move-In Fees", value: usd2(fees) },
          { label: "Total Upfront Move-In Cost", value: usd2(totalMoveIn), total: true }
        ],
        note: "Security deposit caps, return deadlines, and interest requirements vary widely by US state and city (for example, California, New York, and Massachusetts enforce strict statutory limits)."
      };
    }
  };

  // 36. Rent Increase Calculator
  CALCS["rent-increase-calculator"] = {
    name: "Rent Increase Calculator",
    modes: [
      { id: "percent", label: "Percentage Increase (%)" },
      { id: "dollar", label: "Fixed Dollar Increase ($)" }
    ],
    fields: [
      { id: "currentRent", label: "Current Monthly Rent", prefix: "$", default: 2000, min: 0, step: 50 },
      { id: "incPct", label: "Rent Increase Percentage", suffix: "%", default: 5.0, min: -50, max: 100, step: 0.5, whenMode: "percent" },
      { id: "incDollar", label: "Monthly Dollar Increase", prefix: "$", default: 125, min: -5000, max: 10000, step: 25, whenMode: "dollar" },
      { id: "years", label: "Multi-Year Projection Horizon", suffix: "yrs", default: 5, min: 1, max: 15, step: 1 }
    ],
    compute: function (s) {
      var cur = Math.max(0, num(s.currentRent, 0));
      var newRent, dollarDiff, pctDiff;
      if (s.mode === "dollar") {
        dollarDiff = num(s.incDollar, 0);
        newRent = Math.max(0, cur + dollarDiff);
        pctDiff = cur > 0 ? (dollarDiff / cur) * 100 : 0;
      } else {
        pctDiff = num(s.incPct, 0);
        dollarDiff = cur * (pctDiff / 100);
        newRent = Math.max(0, cur + dollarDiff);
      }

      var yrs = clamp(Math.round(num(s.years, 5)), 1, 15);
      var rows = [];
      var r = cur;
      var rate = pctDiff / 100;
      for (var y = 1; y <= yrs; y++) {
        var next = s.mode === "dollar" ? Math.max(0, r + dollarDiff) : Math.max(0, r * (1 + rate));
        rows.push(["Year " + y, usd2(next), usd(next * 12), usd((next - cur) * 12)]);
        r = next;
      }

      return {
        hero: {
          label: "New Monthly Rent",
          value: usd2(newRent),
          sub: (dollarDiff >= 0 ? "+" : "") + usd2(dollarDiff) + "/mo (" + (pctDiff >= 0 ? "+" : "") + pct(pctDiff, 2) + ")"
        },
        kpis: [
          { label: "Monthly Change", value: (dollarDiff >= 0 ? "+" : "") + usd2(dollarDiff) },
          { label: "Percentage Change", value: (pctDiff >= 0 ? "+" : "") + pct(pctDiff, 2) },
          { label: "Annual Extra Rent", value: (dollarDiff >= 0 ? "+" : "") + usd(dollarDiff * 12) },
          { label: "New Annual Rent Total", value: usd(newRent * 12) }
        ],
        breakdown: [
          { label: "Current Monthly Rent", value: usd2(cur) },
          { label: "Monthly Increase / Decrease", value: (dollarDiff >= 0 ? "+" : "") + usd2(dollarDiff) },
          { label: "New Monthly Rent", value: usd2(newRent), total: true },
          { label: "Current Annual Rent", value: usd(cur * 12) },
          { label: "New Annual Rent", value: usd(newRent * 12), total: true }
        ],
        note: "Rent-control caps and advance written notice rules (commonly 30, 60, or 90 days) vary by US state and municipality.",
        table: {
          title: "Compounding " + yrs + "-Year Rent Projection (If Repeated Annually)",
          headers: ["Year", "Projected Monthly Rent", "Projected Annual Rent", "Annual Increase vs. Today"],
          rows: rows
        }
      };
    }
  };

  // 37. Rental Yield Calculator
  CALCS["rental-yield-calculator"] = {
    name: "Rental Yield Calculator",
    fields: [
      { id: "value", label: "Property Value / Purchase Price", prefix: "$", default: 340000, min: 0, step: 1000 },
      { id: "acqCosts", label: "Acquisition & Closing Costs", prefix: "$", default: 10000, min: 0, step: 500 },
      { id: "rentMo", label: "Monthly Rent", prefix: "$", default: 2700, min: 0, step: 50 },
      { id: "vacPct", label: "Vacancy Rate", suffix: "%", default: 5, min: 0, max: 50, step: 0.5 },
      { id: "taxYr", label: "Annual Property Tax", prefix: "$", default: 4100, min: 0, step: 100 },
      { id: "insYr", label: "Annual Landlord Insurance", prefix: "$", default: 1700, min: 0, step: 50 },
      { id: "maintMgmtYr", label: "Annual Maintenance & Management", prefix: "$", default: 4400, min: 0, step: 100 },
      { id: "hoaOtherYr", label: "Annual HOA & Other Operating Costs", prefix: "$", default: 600, min: 0, step: 100 }
    ],
    compute: function (s) {
      var val = Math.max(0, num(s.value, 0));
      var totalBasis = val + Math.max(0, num(s.acqCosts, 0));
      var grossRent = Math.max(0, num(s.rentMo, 0)) * 12;
      var vacLoss = grossRent * (clamp(num(s.vacPct, 5), 0, 100) / 100);
      var egi = grossRent - vacLoss;
      var opex = Math.max(0, num(s.taxYr, 0)) + Math.max(0, num(s.insYr, 0)) + Math.max(0, num(s.maintMgmtYr, 0)) + Math.max(0, num(s.hoaOtherYr, 0));
      var noi = egi - opex;

      var grossYield = val > 0 ? (grossRent / val) * 100 : 0;
      var netYield = totalBasis > 0 ? (noi / totalBasis) * 100 : 0;
      var drag = grossYield - netYield;

      return {
        hero: {
          label: "Estimated Net Rental Yield",
          value: pct(netYield, 2),
          sub: "Gross Rental Yield: " + pct(grossYield, 2) + " · Annual NOI: " + usd(noi)
        },
        kpis: [
          { label: "Gross Rental Yield", value: pct(grossYield, 2) },
          { label: "Net Rental Yield", value: pct(netYield, 2), tone: netYield > 0 ? "positive" : "negative" },
          { label: "Expense & Vacancy Drag", value: pct(drag, 2) },
          { label: "Annual Net Operating Income", value: usd(noi) }
        ],
        breakdown: [
          { label: "Annual Gross Rent", value: usd(grossRent) },
          { label: "Less Vacancy Allowance", value: "-" + usd(vacLoss) },
          { label: "Less Total Annual Operating Costs", value: "-" + usd(opex) },
          { label: "Net Operating Income (NOI)", value: usd(noi), total: true },
          { label: "Total Acquisition Basis", value: usd(totalBasis) },
          { label: "Net Rental Yield (NOI ÷ Total Basis)", value: pct(netYield, 2), total: true }
        ],
        chart: {
          type: "bars",
          title: "Gross vs. Net Rental Yield",
          bars: [
            { label: "Gross Rental Yield", value: grossYield, display: pct(grossYield, 2), color: "#4f46e5" },
            { label: "Net Rental Yield", value: Math.max(0, netYield), display: pct(netYield, 2), color: "#047857" }
          ]
        }
      };
    }
  };

  // 38. Monthly Rent Calculator
  CALCS["monthly-rent-calculator"] = {
    name: "Monthly Rent Calculator",
    fields: [
      { id: "rentMo", label: "Total Monthly Rent", prefix: "$", default: 2400, min: 0, step: 50 },
      { id: "utilitiesMo", label: "Shared Monthly Utilities", prefix: "$", default: 240, min: 0, step: 10 },
      { id: "roommates", label: "Number of People Splitting Rent", suffix: "ppl", default: 2, min: 1, max: 20, step: 1 },
      { id: "daysInMonth", label: "Days in Move-In Month", type: "select", default: "30", options: [
        { value: "28", label: "28 Days (Feb)" },
        { value: "29", label: "29 Days (Leap Feb)" },
        { value: "30", label: "30 Days" },
        { value: "31", label: "31 Days" }
      ]},
      { id: "daysOccupied", label: "Days Occupied in Prorated Month", suffix: "days", default: 18, min: 1, max: 31, step: 1 }
    ],
    compute: function (s) {
      var rent = Math.max(0, num(s.rentMo, 0));
      var util = Math.max(0, num(s.utilitiesMo, 0));
      var ppl = Math.max(1, Math.round(num(s.roommates, 1)));
      var dim = clamp(Math.round(num(s.daysInMonth, 30)), 28, 31);
      var occ = clamp(Math.round(num(s.daysOccupied, dim)), 1, dim);

      var totalMo = rent + util;
      var perPersonRent = rent / ppl;
      var perPersonAll = totalMo / ppl;
      var dailyRent = rent / dim;
      var proratedTotal = dailyRent * occ;
      var proratedPerPerson = proratedTotal / ppl;
      var annualTotal = totalMo * 12;
      var weeklyEquiv = (rent * 12) / 52;
      var biweeklyEquiv = (rent * 12) / 26;

      return {
        hero: {
          label: "Monthly Cost Per Person (Rent + Utilities)",
          value: usd2(perPersonAll),
          sub: "Base Rent Per Person: " + usd2(perPersonRent) + " · Prorated First Month (" + occ + " days): " + usd2(proratedPerPerson) + " each"
        },
        kpis: [
          { label: "Total Prorated Rent (" + occ + "/" + dim + " days)", value: usd2(proratedTotal) },
          { label: "Daily Rent Rate", value: usd2(dailyRent) + "/day" },
          { label: "Weekly Equivalent (Total)", value: usd2(weeklyEquiv) + "/wk" },
          { label: "Annual Total (Rent + Util.)", value: usd(annualTotal) }
        ],
        breakdown: [
          { label: "Total Monthly Base Rent", value: usd2(rent) },
          { label: "Total Monthly Shared Utilities", value: usd2(util) },
          { label: "Total Monthly Housing Cost", value: usd2(totalMo), total: true },
          { label: "Split Equally (" + ppl + (ppl === 1 ? " person)" : " people)"), value: usd2(perPersonAll) + "/person" },
          { label: "Bi-Weekly Equivalent Rent (Total)", value: usd2(biweeklyEquiv) },
          { label: "Prorated Total Rent (" + occ + " of " + dim + " days)", value: usd2(proratedTotal), total: true }
        ]
      };
    }
  };

  /* =====================================================================
   * CATEGORY E: SELLING & PROPERTY VALUATION (39–45)
   * ===================================================================== */

  // 39. Home Sale Net Proceeds Calculator
  CALCS["home-sale-net-proceeds-calculator"] = {
    name: "Home Sale Net Proceeds Calculator",
    fields: [
      { id: "salePrice", label: "Expected Home Sale Price", prefix: "$", default: 475000, min: 0, step: 1000 },
      { id: "mortgage1", label: "Primary Mortgage Payoff Balance", prefix: "$", default: 265000, min: 0, step: 1000 },
      { id: "mortgage2", label: "Second Mortgage / HELOC / Liens", prefix: "$", default: 0, min: 0, step: 1000 },
      { id: "commPct", label: "Total Real Estate Commission (%)", suffix: "%", default: 5.5, min: 0, max: 12, step: 0.25, hint: "Negotiable between seller and brokerages." },
      { id: "closePct", label: "Seller Closing Costs & Transfer Taxes (%)", suffix: "%", default: 1.5, min: 0, max: 10, step: 0.25 },
      { id: "repairs", label: "Pre-Sale Repairs, Staging & Prep", prefix: "$", default: 3500, min: 0, step: 250 },
      { id: "concessions", label: "Buyer Closing Cost Credits / Concessions", prefix: "$", default: 2500, min: 0, step: 250 },
      { id: "prorations", label: "Prorated Property Tax / HOA Settlement", prefix: "$", default: 800, min: 0, step: 100 }
    ],
    compute: function (s) {
      var sale = Math.max(0, num(s.salePrice, 0));
      var m1 = Math.max(0, num(s.mortgage1, 0));
      var m2 = Math.max(0, num(s.mortgage2, 0));
      var payoffs = m1 + m2;
      var comm = sale * (clamp(num(s.commPct, 5.5), 0, 20) / 100);
      var close = sale * (clamp(num(s.closePct, 1.5), 0, 20) / 100);
      var repairs = Math.max(0, num(s.repairs, 0));
      var conc = Math.max(0, num(s.concessions, 0));
      var pro = Math.max(0, num(s.prorations, 0));
      var sellingCosts = comm + close + repairs + conc + pro;
      var netProceeds = sale - payoffs - sellingCosts;
      var netPct = sale > 0 ? (netProceeds / sale) * 100 : 0;

      return {
        hero: {
          label: "Estimated Net Proceeds at Closing",
          value: usd(netProceeds),
          sub: pct(netPct, 1) + " of Sale Price · Before Any Applicable Capital Gains Tax"
        },
        kpis: [
          { label: "Total Loan Payoffs", value: usd(payoffs) },
          { label: "Agent Commission", value: usd(comm) },
          { label: "Other Selling & Closing Costs", value: usd(close + repairs + conc + pro) },
          { label: "Total Deductions", value: usd(payoffs + sellingCosts) }
        ],
        breakdown: [
          { label: "Expected Sale Price", value: usd(sale) },
          { label: "Mortgage & Lien Payoffs", value: "-" + usd(payoffs) },
          { label: "Real Estate Commission (" + pct(s.commPct, 2) + ")", value: "-" + usd(comm) },
          { label: "Seller Closing & Transfer Costs (" + pct(s.closePct, 2) + ")", value: "-" + usd(close) },
          { label: "Pre-Sale Repairs & Staging", value: "-" + usd(repairs) },
          { label: "Buyer Credits / Concessions", value: "-" + usd(conc) },
          { label: "Prorated Tax / HOA Adjustments", value: "-" + usd(pro) },
          { label: "Estimated Net Cash to Seller", value: usd(netProceeds), total: true }
        ],
        chart: {
          type: "stacked",
          title: "Where Your Sale Price Goes",
          segments: [
            { label: "Net Proceeds", value: Math.max(0, netProceeds), display: usd(Math.max(0, netProceeds)), color: "#047857" },
            { label: "Mortgage Payoffs", value: payoffs, display: usd(payoffs), color: "#4f46e5" },
            { label: "Commission", value: comm, display: usd(comm), color: "#d97706" },
            { label: "Closing & Prep", value: close + repairs + conc + pro, display: usd(close + repairs + conc + pro), color: "#0891b2" }
          ]
        }
      };
    }
  };

  // 40. Real Estate Commission Calculator
  CALCS["real-estate-commission-calculator"] = {
    name: "Real Estate Commission Calculator",
    fields: [
      { id: "salePrice", label: "Property Sale Price", prefix: "$", default: 450000, min: 0, step: 1000 },
      { id: "totalPct", label: "Total Commission Rate (%)", suffix: "%", default: 5.5, min: 0, max: 15, step: 0.25, hint: "US real estate commissions are always negotiable and not fixed by law." },
      { id: "listingSharePct", label: "Listing Brokerage Share of Commission", suffix: "%", default: 50, min: 0, max: 100, step: 5 },
      { id: "adminFee", label: "Optional Broker Admin / Transaction Fee", prefix: "$", default: 0, min: 0, step: 50 }
    ],
    compute: function (s) {
      var price = Math.max(0, num(s.salePrice, 0));
      var totalPct = clamp(num(s.totalPct, 5.5), 0, 20);
      var listShare = clamp(num(s.listingSharePct, 50), 0, 100);
      var buyShare = 100 - listShare;
      var admin = Math.max(0, num(s.adminFee, 0));

      var grossComm = price * (totalPct / 100);
      var totalComm = grossComm + admin;
      var listAmt = grossComm * (listShare / 100);
      var buyAmt = grossComm * (buyShare / 100);
      var netAfterComm = Math.max(0, price - totalComm);
      var rates = [3.5, 4.0, 4.5, 5.0, 5.5, 6.0];

      return {
        hero: {
          label: "Estimated Total Commission",
          value: usd2(totalComm),
          sub: "Proceeds After Commission: " + usd(netAfterComm)
        },
        kpis: [
          { label: "Listing Side (" + pct(listShare, 0) + ")", value: usd2(listAmt) },
          { label: "Buyer Side (" + pct(buyShare, 0) + ")", value: usd2(buyAmt) },
          { label: "Effective Rate on Price", value: price > 0 ? pct((totalComm / price) * 100, 2) : "0.00%" },
          { label: "Net Before Other Costs", value: usd(netAfterComm) }
        ],
        breakdown: [
          { label: "Property Sale Price", value: usd(price) },
          { label: "Listing Agent / Brokerage Share", value: usd2(listAmt) },
          { label: "Buyer's Agent / Brokerage Share", value: usd2(buyAmt) },
          { label: "Broker Transaction / Admin Fee", value: usd2(admin) },
          { label: "Total Commission & Broker Fees", value: usd2(totalComm), total: true }
        ],
        table: {
          title: "Commission Rate Comparison for " + usd(price) + " Sale",
          headers: ["Total Rate", "Total Commission", "50% Side Split", "Net After Commission"],
          rows: rates.map(function (r) {
            var c = price * (r / 100);
            return [pct(r, 2), usd(c), usd(c / 2), usd(price - c)];
          })
        }
      };
    }
  };

  // 41. Home Equity Calculator
  CALCS["home-equity-calculator"] = {
    name: "Home Equity Calculator",
    fields: [
      { id: "homeValue", label: "Current Estimated Home Value", prefix: "$", default: 500000, min: 0, step: 5000 },
      { id: "mortgage1", label: "Primary Mortgage Balance", prefix: "$", default: 285000, min: 0, step: 1000 },
      { id: "otherLiens", label: "Second Mortgage / HELOC Balance", prefix: "$", default: 15000, min: 0, step: 1000 },
      { id: "maxCltv", label: "Lender Max Combined LTV (for Tappable Equity)", suffix: "%", default: 80, min: 50, max: 95, step: 5, hint: "Many US HELOC/home equity lenders cap CLTV at 80%–85%." }
    ],
    compute: function (s) {
      var val = Math.max(0, num(s.homeValue, 0));
      var m1 = Math.max(0, num(s.mortgage1, 0));
      var m2 = Math.max(0, num(s.otherLiens, 0));
      var debt = m1 + m2;
      var equity = val - debt;
      var eqPct = val > 0 ? (equity / val) * 100 : 0;
      var cltv = val > 0 ? (debt / val) * 100 : 0;
      var maxCltv = clamp(num(s.maxCltv, 80), 10, 100);
      var maxTotalDebt = val * (maxCltv / 100);
      var tappable = Math.max(0, maxTotalDebt - debt);

      return {
        hero: {
          label: "Estimated Total Home Equity",
          value: usd(equity),
          sub: pct(eqPct, 1) + " Ownership Stake · Current Combined LTV: " + pct(cltv, 1)
        },
        kpis: [
          { label: "Estimated Tappable Equity (at " + maxCltv + "% CLTV)", value: usd(tappable), tone: tappable > 0 ? "positive" : "" },
          { label: "Total Mortgage Debt", value: usd(debt) },
          { label: "Equity Percentage", value: pct(eqPct, 1) },
          { label: "Combined LTV (CLTV)", value: pct(cltv, 1) }
        ],
        breakdown: [
          { label: "Estimated Current Home Value", value: usd(val) },
          { label: "Primary Mortgage Balance", value: "-" + usd(m1) },
          { label: "Second Mortgage / HELOC / Liens", value: "-" + usd(m2) },
          { label: "Total Home Equity", value: usd(equity), total: true },
          { label: "Maximum Debt Allowed at " + maxCltv + "% CLTV", value: usd(maxTotalDebt) },
          { label: "Estimated Borrowable / Tappable Equity", value: usd(tappable), total: true }
        ],
        note: "Tappable equity is an estimate only. Actual HELOC or cash-out refinance approval depends on a formal appraisal, credit score, DTI ratio, and lender CLTV caps.",
        chart: {
          type: "stacked",
          title: "Home Value Split: Debt vs. Equity",
          segments: [
            { label: "Home Equity", value: Math.max(0, equity), display: usd(Math.max(0, equity)), color: "#047857" },
            { label: "Total Mortgages/Liens", value: Math.min(debt, val || debt), display: usd(debt), color: "#4f46e5" }
          ]
        }
      };
    }
  };

  // 42. Capital Gains Tax Estimator
  CALCS["capital-gains-tax-estimator"] = {
    name: "Capital Gains Tax Estimator",
    fields: [
      { id: "salePrice", label: "Home Sale Price", prefix: "$", default: 650000, min: 0, step: 5000 },
      { id: "purchasePrice", label: "Original Purchase Price", prefix: "$", default: 320000, min: 0, step: 5000 },
      { id: "improvements", label: "Documented Capital Improvements", prefix: "$", default: 35000, min: 0, step: 1000, hint: "Additions, roof replacement, kitchen remodel (not routine repairs)." },
      { id: "sellingCosts", label: "Buying & Selling Closing Costs / Commissions", prefix: "$", default: 38000, min: 0, step: 1000 },
      { id: "filing", label: "Filing Status", type: "select", default: "married", options: [
        { value: "single", label: "Single ($250,000 Sec. 121 Exclusion)" },
        { value: "married", label: "Married Filing Jointly ($500,000 Sec. 121 Exclusion)" }
      ]},
      { id: "primaryEligible", label: "Eligible for IRS Primary Residence 2-of-5-Year Exclusion", type: "checkbox", default: true, full: true },
      { id: "fedRate", label: "Federal Long-Term Capital Gains Rate", type: "select", default: "15", options: [
        { value: "0", label: "0% Federal LTCG Bracket" },
        { value: "15", label: "15% Federal LTCG Bracket" },
        { value: "20", label: "20% Federal LTCG Bracket" }
      ]},
      { id: "stateRate", label: "State Capital Gains / Income Tax Rate", suffix: "%", default: 5.0, min: 0, max: 15, step: 0.25, hint: "Enter 0% for states with no state income tax; rules differ by state." },
      { id: "niit", label: "Apply 3.8% Net Investment Income Tax (NIIT)", type: "checkbox", default: false },
      { id: "depreciation", label: "Prior Depreciation Claimed (Rental/Investment)", prefix: "$", default: 0, min: 0, step: 1000, hint: "Subject to unrecaptured Section 1250 tax (up to 25% federal)." }
    ],
    compute: function (s) {
      var sale = Math.max(0, num(s.salePrice, 0));
      var buy = Math.max(0, num(s.purchasePrice, 0));
      var imp = Math.max(0, num(s.improvements, 0));
      var costs = Math.max(0, num(s.sellingCosts, 0));
      var depr = Math.max(0, num(s.depreciation, 0));

      var adjustedBasis = Math.max(0, buy + imp - depr);
      var amountRealized = Math.max(0, sale - costs);
      var totalGain = Math.max(0, amountRealized - adjustedBasis);

      var recaptureGain = Math.min(totalGain, depr);
      var capitalGainBeforeExcl = Math.max(0, totalGain - recaptureGain);
      var maxExcl = s.primaryEligible ? (s.filing === "married" ? 500000 : 250000) : 0;
      var exclApplied = Math.min(capitalGainBeforeExcl, maxExcl);
      var taxableCapGain = Math.max(0, capitalGainBeforeExcl - exclApplied);

      var fedRate = clamp(num(s.fedRate, 15), 0, 40) / 100;
      var stateRate = clamp(num(s.stateRate, 0), 0, 20) / 100;
      var fedCapTax = taxableCapGain * fedRate;
      var recaptureTax = recaptureGain * 0.25;
      var niitTax = s.niit ? (taxableCapGain + recaptureGain) * 0.038 : 0;
      var stateTax = (taxableCapGain + recaptureGain) * stateRate;
      var totalTax = fedCapTax + recaptureTax + niitTax + stateTax;
      var afterTaxGain = totalGain - totalTax;

      return {
        hero: {
          label: "Estimated Total Capital Gains Tax",
          value: usd(totalTax),
          sub: "Taxable Gain: " + usd(taxableCapGain + recaptureGain) + " · Estimated After-Tax Gain: " + usd(afterTaxGain)
        },
        kpis: [
          { label: "Adjusted Cost Basis", value: usd(adjustedBasis) },
          { label: "Total Realized Gain", value: usd(totalGain) },
          { label: "Sec. 121 Exclusion Applied", value: usd(exclApplied), tone: exclApplied > 0 ? "positive" : "" },
          { label: "Estimated State Tax", value: usd(stateTax) }
        ],
        breakdown: [
          { label: "Net Sale Amount (Sale Price − Selling Costs)", value: usd(amountRealized) },
          { label: "Adjusted Cost Basis (Purchase + Improvements − Depr.)", value: "-" + usd(adjustedBasis) },
          { label: "Total Realized Gain", value: usd(totalGain) },
          { label: "Primary Residence Exclusion Applied", value: "-" + usd(exclApplied) },
          { label: "Federal Capital Gains Tax (" + fmt(s.fedRate, 0) + "%)", value: usd(fedCapTax) },
          { label: "Depreciation Recapture Tax (up to 25% est.)", value: usd(recaptureTax) },
          { label: "Net Investment Income Tax (3.8% NIIT)", value: usd(niitTax) },
          { label: "Estimated State Tax (" + pct(s.stateRate, 2) + ")", value: usd(stateTax) },
          { label: "Estimated Combined Federal + State Tax", value: usd(totalTax), total: true }
        ],
        note: "Federal and state capital gains rules differ significantly across the US. Short-term gains (owned ≤1 year) are generally taxed at ordinary income rates, and states vary on conforming to IRS Section 121 exclusions. Consult a CPA or tax advisor."
      };
    }
  };

  // 43. Home Appreciation Calculator
  CALCS["home-appreciation-calculator"] = {
    name: "Home Appreciation Calculator",
    fields: [
      { id: "currentVal", label: "Current / Starting Home Value", prefix: "$", default: 400000, min: 0, step: 5000 },
      { id: "rate", label: "Expected Annual Appreciation Rate", suffix: "%", default: 3.8, min: -15, max: 25, step: 0.1 },
      { id: "years", label: "Time Horizon", suffix: "yrs", default: 10, min: 1, max: 40, step: 1 }
    ],
    compute: function (s) {
      var start = Math.max(0, num(s.currentVal, 0));
      var rate = num(s.rate, 3.8) / 100;
      var yrs = clamp(Math.round(num(s.years, 10)), 1, 40);

      var future = start * Math.pow(1 + rate, yrs);
      var gain = future - start;
      var pctGain = start > 0 ? (gain / start) * 100 : 0;
      var avgYrGain = gain / yrs;

      var pts = [{ x: "Now", y: start }];
      var rows = [];
      for (var y = 1; y <= yrs; y++) {
        var val = start * Math.pow(1 + rate, y);
        var prev = start * Math.pow(1 + rate, y - 1);
        pts.push({ x: "Yr " + y, y: val });
        rows.push(["Year " + y, usd(val), (val - prev >= 0 ? "+" : "") + usd(val - prev), (val - start >= 0 ? "+" : "") + usd(val - start)]);
      }

      return {
        hero: {
          label: "Projected Home Value in " + yrs + " Years",
          value: usd(future),
          sub: "Total Appreciation: " + (gain >= 0 ? "+" : "") + usd(gain) + " (" + (pctGain >= 0 ? "+" : "") + pct(pctGain, 1) + ")"
        },
        kpis: [
          { label: "Starting Home Value", value: usd(start) },
          { label: "Total Value Gain", value: (gain >= 0 ? "+" : "") + usd(gain), tone: gain >= 0 ? "positive" : "negative" },
          { label: "Average Annual Gain", value: usd(avgYrGain) + "/yr" },
          { label: "Cumulative Growth", value: pct(pctGain, 1) }
        ],
        breakdown: [
          { label: "Starting Value", value: usd(start) },
          { label: "Assumed Annual Compound Growth Rate", value: pct(rate * 100, 2) },
          { label: "Projected Value After " + yrs + " Years", value: usd(future), total: true }
        ],
        chart: {
          type: "line",
          title: "Projected Home Value Appreciation",
          series: [{ label: "Projected Value", points: pts, color: "#047857" }]
        },
        table: {
          title: "Year-by-Year Appreciation Schedule",
          headers: ["Year", "Projected Value", "Annual Gain", "Cumulative Gain"],
          rows: rows
        }
      };
    }
  };

  // 44. Price Per Square Foot Calculator
  CALCS["price-per-square-foot-calculator"] = {
    name: "Price Per Square Foot Calculator",
    modes: [
      { id: "findPpsf", label: "Find Price Per Sq Ft" },
      { id: "estimatePrice", label: "Estimate Home Price" }
    ],
    fields: [
      { id: "price", label: "Property Price", prefix: "$", default: 465000, min: 0, step: 1000, whenMode: "findPpsf" },
      { id: "sqft", label: "Living Area (Square Feet)", suffix: "sq ft", default: 2150, min: 1, step: 25 },
      { id: "targetPpsf", label: "Comparable Price Per Sq Ft", prefix: "$", default: 225, min: 0, step: 5, whenMode: "estimatePrice" },
      { id: "compPpsf", label: "Neighborhood Avg $/Sq Ft (Optional Benchmark)", prefix: "$", default: 220, min: 0, step: 5, whenMode: "findPpsf" }
    ],
    compute: function (s) {
      var sqft = Math.max(1, num(s.sqft, 1));
      var sqm = sqft * 0.09290304;
      if (s.mode === "estimatePrice") {
        var tp = Math.max(0, num(s.targetPpsf, 0));
        var estPrice = tp * sqft;
        return {
          hero: {
            label: "Estimated Property Value",
            value: usd(estPrice),
            sub: fmt(sqft, 0) + " sq ft × " + usd2(tp) + "/sq ft"
          },
          kpis: [
            { label: "Input $/Sq Ft", value: usd2(tp) },
            { label: "Equivalent $/Sq Meter", value: usd2(tp / 0.09290304) },
            { label: "Living Area (sq m)", value: fmt(sqm, 1) + " m²" },
            { label: "Cost per 100 Sq Ft", value: usd(tp * 100) }
          ],
          breakdown: [
            { label: "Living Area", value: fmt(sqft, 0) + " sq ft (" + fmt(sqm, 1) + " sq m)" },
            { label: "Target Price Per Square Foot", value: usd2(tp) + " / sq ft" },
            { label: "Estimated Property Price", value: usd(estPrice), total: true }
          ],
          note: "Price per square foot is a starting benchmark, not a formal appraisal. Lot size, condition, renovations, school district, and layout also heavily influence US market value."
        };
      }

      var price = Math.max(0, num(s.price, 0));
      var ppsf = price / sqft;
      var ppsm = price / sqm;
      var comp = Math.max(0, num(s.compPpsf, 0));
      var diffPct = comp > 0 ? ((ppsf - comp) / comp) * 100 : 0;

      return {
        hero: {
          label: "Price Per Square Foot",
          value: usd2(ppsf) + " / sq ft",
          sub: comp > 0
            ? (diffPct >= 0 ? "+" : "") + pct(diffPct, 1) + " vs. entered neighborhood average (" + usd2(comp) + "/sq ft)"
            : "Equivalent to " + usd2(ppsm) + " per square meter"
        },
        kpis: [
          { label: "Price Per Sq Meter", value: usd2(ppsm) + "/m²" },
          { label: "Price Per 100 Sq Ft", value: usd(ppsf * 100) },
          { label: "Implied Value at Comp $/Sq Ft", value: comp > 0 ? usd(comp * sqft) : "N/A" },
          { label: "Living Area (Sq Meters)", value: fmt(sqm, 1) + " m²" }
        ],
        breakdown: [
          { label: "Property Price", value: usd(price) },
          { label: "Living Area", value: fmt(sqft, 0) + " sq ft" },
          { label: "Price Per Square Foot", value: usd2(ppsf) + " / sq ft", total: true },
          { label: "Difference vs. Comp Implied Price", value: comp > 0 ? ((price - comp * sqft >= 0 ? "+" : "") + usd(price - comp * sqft)) : "Enter benchmark" }
        ]
      };
    }
  };

  // 45. Property Value Growth Calculator
  CALCS["property-value-growth-calculator"] = {
    name: "Property Value Growth Calculator",
    fields: [
      { id: "startVal", label: "Initial Property Value", prefix: "$", default: 380000, min: 0, step: 5000 },
      { id: "annualGrowth", label: "Annual Market Growth Rate", suffix: "%", default: 4.0, min: -15, max: 25, step: 0.1 },
      { id: "renoAddedVal", label: "Value-Add Renovation Lift (Year 1)", prefix: "$", default: 25000, min: 0, step: 1000, hint: "Estimated immediate market value added by upgrades." },
      { id: "renoCost", label: "Out-of-Pocket Renovation Cost", prefix: "$", default: 20000, min: 0, step: 1000 },
      { id: "inflation", label: "Expected Annual Inflation (for Real Value)", suffix: "%", default: 2.5, min: 0, max: 15, step: 0.1 },
      { id: "years", label: "Holding Period", suffix: "yrs", default: 10, min: 1, max: 40, step: 1 }
    ],
    compute: function (s) {
      var start = Math.max(0, num(s.startVal, 0));
      var g = num(s.annualGrowth, 4) / 100;
      var lift = Math.max(0, num(s.renoAddedVal, 0));
      var renoCost = Math.max(0, num(s.renoCost, 0));
      var inf = Math.max(0, num(s.inflation, 2.5)) / 100;
      var yrs = clamp(Math.round(num(s.years, 10)), 1, 40);

      var baseAfterReno = start + lift;
      var nomEnd = baseAfterReno * Math.pow(1 + g, yrs);
      var realEnd = nomEnd / Math.pow(1 + inf, yrs);
      var totalBasis = start + renoCost;
      var netNominalGain = nomEnd - totalBasis;
      var cagr = totalBasis > 0 ? (Math.pow(nomEnd / totalBasis, 1 / yrs) - 1) * 100 : 0;

      var nomPts = [{ x: "Yr 0", y: start }];
      var realPts = [{ x: "Yr 0", y: start }];
      for (var y = 1; y <= yrs; y++) {
        var nv = baseAfterReno * Math.pow(1 + g, y);
        nomPts.push({ x: "Yr " + y, y: nv });
        realPts.push({ x: "Yr " + y, y: nv / Math.pow(1 + inf, y) });
      }

      return {
        hero: {
          label: "Projected Property Value (Nominal, Year " + yrs + ")",
          value: usd(nomEnd),
          sub: "Inflation-Adjusted Real Value (Today's Dollars): " + usd(realEnd)
        },
        kpis: [
          { label: "Net Gain Over Total Basis", value: (netNominalGain >= 0 ? "+" : "") + usd(netNominalGain), tone: netNominalGain >= 0 ? "positive" : "negative" },
          { label: "Effective CAGR", value: pct(cagr, 2) },
          { label: "Real Purchasing Power Gain", value: usd(realEnd - totalBasis) },
          { label: "Immediate Renovation Spread", value: (lift - renoCost >= 0 ? "+" : "") + usd(lift - renoCost) }
        ],
        breakdown: [
          { label: "Initial Property Value", value: usd(start) },
          { label: "Value-Add Renovation Lift", value: "+" + usd(lift) },
          { label: "Total Capital Basis (Start + Renovation Cost)", value: usd(totalBasis) },
          { label: "Projected Nominal Value (Year " + yrs + ")", value: usd(nomEnd), total: true },
          { label: "Inflation-Adjusted Value (" + pct(inf * 100, 1) + "/yr inflation)", value: usd(realEnd) }
        ],
        chart: {
          type: "line",
          title: "Nominal vs. Inflation-Adjusted Property Value",
          series: [
            { label: "Nominal Value", points: nomPts, color: "#4f46e5" },
            { label: "Real Value (Today's $)", points: realPts, color: "#047857" }
          ]
        }
      };
    }
  };

  /* =====================================================================
   * CATEGORY F: PROPERTY CONVERTERS (46–51)
   * ===================================================================== */

  // 46. Square Feet to Square Meters Converter
  CALCS["square-feet-to-square-meters-converter"] = {
    name: "Square Feet to Square Meters Converter",
    modes: [
      { id: "sqftToSqm", label: "Square Feet → Square Meters" },
      { id: "sqmToSqft", label: "Square Meters → Square Feet" }
    ],
    fields: [
      { id: "sqft", label: "Area in Square Feet", suffix: "sq ft", default: 2000, min: 0, step: 10, whenMode: "sqftToSqm" },
      { id: "sqm", label: "Area in Square Meters", suffix: "sq m", default: 185.8, min: 0, step: 1, whenMode: "sqmToSqft" }
    ],
    compute: function (s) {
      var SQFT_TO_SQM = 0.09290304;
      var sqft, sqm;
      if (s.mode === "sqmToSqft") {
        sqm = Math.max(0, num(s.sqm, 0));
        sqft = sqm / SQFT_TO_SQM;
      } else {
        sqft = Math.max(0, num(s.sqft, 0));
        sqm = sqft * SQFT_TO_SQM;
      }
      var sqyd = sqft / 9;
      var acres = sqft / 43560;
      var hectares = sqm / 10000;
      var refs = [500, 1000, 1500, 2000, 2500, 3000, 4000, 5000];

      return {
        hero: s.mode === "sqmToSqft"
          ? { label: "Converted Area in Square Feet", value: fmt(sqft, 2) + " sq ft", sub: fmt(sqm, 2) + " m² = " + fmt(sqft, 2) + " sq ft" }
          : { label: "Converted Area in Square Meters", value: fmt(sqm, 2) + " m²", sub: fmt(sqft, 2) + " sq ft = " + fmt(sqm, 2) + " sq m" },
        kpis: [
          { label: "Square Feet (sq ft)", value: fmt(sqft, 2) },
          { label: "Square Meters (m²)", value: fmt(sqm, 2) },
          { label: "Square Yards (sq yd)", value: fmt(sqyd, 2) },
          { label: "Acres", value: fmt(acres, 5) }
        ],
        breakdown: [
          { label: "Exact Conversion Factor", value: "1 sq ft = 0.09290304 m²" },
          { label: "Square Feet", value: fmt(sqft, 4) + " sq ft" },
          { label: "Square Meters", value: fmt(sqm, 4) + " m²" },
          { label: "Hectares", value: fmt(hectares, 5) + " ha" }
        ],
        table: {
          title: "Common US Home Sizes: Sq Ft to Sq Meters",
          headers: ["Square Feet", "Square Meters", "Square Yards", "Acres"],
          rows: refs.map(function (r) {
            return [fmt(r, 0) + " sq ft", fmt(r * SQFT_TO_SQM, 2) + " m²", fmt(r / 9, 1) + " sq yd", fmt(r / 43560, 4) + " ac"];
          })
        }
      };
    }
  };

  // 47. Acres to Square Feet Converter
  CALCS["acres-to-square-feet-converter"] = {
    name: "Acres to Square Feet Converter",
    fields: [
      { id: "acres", label: "Land Area in Acres", suffix: "acres", default: 0.25, min: 0, step: 0.05 }
    ],
    compute: function (s) {
      var acres = Math.max(0, num(s.acres, 0));
      var sqft = acres * 43560;
      var sqm = sqft * 0.09290304;
      var hectares = sqm / 10000;
      var sqyd = sqft / 9;
      var sqmi = acres / 640;
      var sideFt = Math.sqrt(sqft);
      var refs = [0.1, 0.25, 0.5, 0.75, 1, 2, 5, 10];

      return {
        hero: {
          label: "Area in Square Feet",
          value: fmt(sqft, 2) + " sq ft",
          sub: fmt(acres, 4) + " acres × 43,560 sq ft/acre"
        },
        kpis: [
          { label: "Square Meters", value: fmt(sqm, 2) + " m²" },
          { label: "Hectares", value: fmt(hectares, 4) + " ha" },
          { label: "Square Yards", value: fmt(sqyd, 1) + " sq yd" },
          { label: "Equivalent Square Lot", value: fmt(sideFt, 1) + " × " + fmt(sideFt, 1) + " ft" }
        ],
        breakdown: [
          { label: "Exact US Survey Definition", value: "1 acre = 43,560 sq ft" },
          { label: "Square Feet", value: fmt(sqft, 2) + " sq ft", total: true },
          { label: "Square Miles", value: fmt(sqmi, 6) + " sq mi" },
          { label: "Square Meters", value: fmt(sqm, 2) + " m²" }
        ],
        table: {
          title: "Quick Reference: Common US Acreages",
          headers: ["Acres", "Square Feet", "Square Meters", "Square Lot Side (ft)"],
          rows: refs.map(function (a) {
            var sf = a * 43560;
            return [fmt(a, 2) + " ac", fmt(sf, 0) + " sq ft", fmt(sf * 0.09290304, 1) + " m²", fmt(Math.sqrt(sf), 1) + " ft"];
          })
        }
      };
    }
  };

  // 48. Square Feet to Acres Converter
  CALCS["square-feet-to-acres-converter"] = {
    name: "Square Feet to Acres Converter",
    fields: [
      { id: "sqft", label: "Lot Area in Square Feet", suffix: "sq ft", default: 10890, min: 0, step: 100 }
    ],
    compute: function (s) {
      var sqft = Math.max(0, num(s.sqft, 0));
      var acres = sqft / 43560;
      var sqm = sqft * 0.09290304;
      var hectares = sqm / 10000;
      var sqyd = sqft / 9;
      var sideFt = Math.sqrt(sqft);
      var refs = [5000, 7500, 10000, 10890, 21780, 32670, 43560, 87120];

      return {
        hero: {
          label: "Area in Acres",
          value: fmt(acres, 4) + " acres",
          sub: fmt(sqft, 0) + " sq ft ÷ 43,560 sq ft/acre"
        },
        kpis: [
          { label: "Acres (High Precision)", value: fmt(acres, 6) + " ac" },
          { label: "Square Meters", value: fmt(sqm, 2) + " m²" },
          { label: "Hectares", value: fmt(hectares, 4) + " ha" },
          { label: "Equivalent Square Lot", value: fmt(sideFt, 1) + " × " + fmt(sideFt, 1) + " ft" }
        ],
        breakdown: [
          { label: "Input Area", value: fmt(sqft, 2) + " sq ft" },
          { label: "Converted Acres", value: fmt(acres, 6) + " acres", total: true },
          { label: "Square Yards", value: fmt(sqyd, 2) + " sq yd" },
          { label: "Percent of One Full Acre", value: pct(acres * 100, 2) }
        ],
        table: {
          title: "Common US Residential Lot Sizes",
          headers: ["Square Feet", "Acres", "Hectares", "Approx. Fraction"],
          rows: refs.map(function (sf) {
            var ac = sf / 43560;
            var frac = sf === 10890 ? "1/4 acre" : (sf === 21780 ? "1/2 acre" : (sf === 32670 ? "3/4 acre" : (sf === 43560 ? "1 full acre" : (sf === 87120 ? "2 acres" : "~" + fmt(ac, 2) + " ac"))));
            return [fmt(sf, 0) + " sq ft", fmt(ac, 4) + " ac", fmt(sf * 0.09290304 / 10000, 4) + " ha", frac];
          })
        }
      };
    }
  };

  // 49. Lot Size Calculator
  CALCS["lot-size-calculator"] = {
    name: "Lot Size Calculator",
    modes: [
      { id: "rect", label: "Rectangular Lot" },
      { id: "quad", label: "4-Sided Irregular Lot (Avg Sides)" }
    ],
    fields: [
      { id: "width", label: "Lot Frontage / Width (ft)", suffix: "ft", default: 75, min: 0, step: 1, whenMode: "rect" },
      { id: "depth", label: "Lot Depth (ft)", suffix: "ft", default: 135, min: 0, step: 1, whenMode: "rect" },
      { id: "front", label: "Front Width (ft)", suffix: "ft", default: 70, min: 0, step: 1, whenMode: "quad" },
      { id: "back", label: "Back Width (ft)", suffix: "ft", default: 85, min: 0, step: 1, whenMode: "quad" },
      { id: "left", label: "Left Side Depth (ft)", suffix: "ft", default: 130, min: 0, step: 1, whenMode: "quad" },
      { id: "right", label: "Right Side Depth (ft)", suffix: "ft", default: 140, min: 0, step: 1, whenMode: "quad" },
      { id: "footprint", label: "Optional Building Footprint (for Lot Coverage)", suffix: "sq ft", default: 1850, min: 0, step: 50 }
    ],
    compute: function (s) {
      var sqft, perim;
      if (s.mode === "quad") {
        var f = Math.max(0, num(s.front, 0));
        var b = Math.max(0, num(s.back, 0));
        var l = Math.max(0, num(s.left, 0));
        var r = Math.max(0, num(s.right, 0));
        sqft = ((f + b) / 2) * ((l + r) / 2);
        perim = f + b + l + r;
      } else {
        var w = Math.max(0, num(s.width, 0));
        var d = Math.max(0, num(s.depth, 0));
        sqft = w * d;
        perim = 2 * (w + d);
      }

      var acres = sqft / 43560;
      var sqm = sqft * 0.09290304;
      var fp = Math.max(0, num(s.footprint, 0));
      var coverage = sqft > 0 ? (fp / sqft) * 100 : 0;
      var openYard = Math.max(0, sqft - fp);

      return {
        hero: {
          label: "Estimated Total Lot Size",
          value: fmt(sqft, 0) + " sq ft",
          sub: fmt(acres, 4) + " acres · " + fmt(sqm, 1) + " sq meters"
        },
        kpis: [
          { label: "Lot Size in Acres", value: fmt(acres, 4) + " ac" },
          { label: "Lot Perimeter", value: fmt(perim, 1) + " ft" },
          { label: "Building Lot Coverage", value: pct(coverage, 1) },
          { label: "Remaining Open Yard", value: fmt(openYard, 0) + " sq ft" }
        ],
        breakdown: [
          { label: "Total Lot Area (Square Feet)", value: fmt(sqft, 1) + " sq ft", total: true },
          { label: "Total Lot Area (Acres)", value: fmt(acres, 5) + " acres" },
          { label: "Total Lot Area (Square Meters)", value: fmt(sqm, 2) + " m²" },
          { label: "Total Lot Area (Square Yards)", value: fmt(sqft / 9, 1) + " sq yd" },
          { label: "Estimated Perimeter (Fencing Length)", value: fmt(perim, 1) + " linear ft" }
        ],
        note: s.mode === "quad"
          ? "The average-sides method ((Front+Back)/2 × (Left+Right)/2) is a planning approximation for slightly irregular parcels. Always consult a licensed land surveyor for legal boundaries and zoning setbacks."
          : "Verify local municipal zoning ordinances for maximum lot coverage, setbacks, and impervious-surface limits."
      };
    }
  };

  // 50. Property Area Calculator
  CALCS["property-area-calculator"] = {
    name: "Property Area Calculator",
    defaultRooms: [
      { name: "Living Room", length: 20, width: 16, living: true },
      { name: "Kitchen & Dining", length: 18, width: 14, living: true },
      { name: "Primary Bedroom", length: 16, width: 14, living: true },
      { name: "Bedroom 2", length: 13, width: 12, living: true },
      { name: "Bathrooms & Hallway", length: 22, width: 10, living: true },
      { name: "Attached 2-Car Garage", length: 22, width: 20, living: false }
    ],
    fields: [],
    compute: function (s) {
      var list = Array.isArray(s.rooms) ? s.rooms : [];
      var gla = 0;
      var aux = 0;
      var rows = [];

      list.forEach(function (rm) {
        var len = Math.max(0, num(rm.length, 0));
        var wid = Math.max(0, num(rm.width, 0));
        var area = len * wid;
        if (rm.living) gla += area;
        else aux += area;
        rows.push([
          rm.name || "Zone",
          fmt(len, 1) + " × " + fmt(wid, 1) + " ft",
          rm.living ? "Heated GLA" : "Non-Living",
          fmt(area, 1) + " sq ft",
          fmt(area * 0.09290304, 1) + " m²"
        ]);
      });

      var grand = gla + aux;
      return {
        hero: {
          label: "Estimated Heated Gross Living Area (GLA)",
          value: fmt(gla, 0) + " sq ft",
          sub: "Grand Total (incl. Garage/Patio/Aux): " + fmt(grand, 0) + " sq ft (" + fmt(grand * 0.09290304, 1) + " m²)"
        },
        kpis: [
          { label: "Heated Living Area (GLA)", value: fmt(gla, 0) + " sq ft" },
          { label: "GLA in Square Meters", value: fmt(gla * 0.09290304, 1) + " m²" },
          { label: "Non-Living / Aux Area", value: fmt(aux, 0) + " sq ft" },
          { label: "Grand Total Area", value: fmt(grand, 0) + " sq ft" }
        ],
        breakdown: [
          { label: "Total Rooms / Zones Entered", value: String(list.length) },
          { label: "Gross Living Area (GLA)", value: fmt(gla, 1) + " sq ft", total: true },
          { label: "Auxiliary / Unfinished / Garage Area", value: fmt(aux, 1) + " sq ft" },
          { label: "Combined Total Property Footprint", value: fmt(grand, 1) + " sq ft", total: true }
        ],
        note: "US appraisers follow ANSI Z765 standards, measuring Gross Living Area from exterior walls for finished, heated, above-grade spaces—excluding garages, unfinished basements, and open porches.",
        table: {
          title: "Room-by-Room Area Breakdown",
          headers: ["Room / Zone", "Dimensions", "Type", "Area (sq ft)", "Area (m²)"],
          rows: rows
        }
      };
    }
  };

  // 51. Annual Property Tax to Monthly Cost Calculator
  CALCS["annual-property-tax-to-monthly-cost-calculator"] = {
    name: "Annual Property Tax to Monthly Cost Calculator",
    modes: [
      { id: "annualToMonthly", label: "Annual Tax → Monthly Cost" },
      { id: "monthlyToAnnual", label: "Monthly Tax → Annual Total" }
    ],
    fields: [
      { id: "annualTax", label: "Annual Property Tax Bill", prefix: "$", default: 5400, min: 0, step: 100, whenMode: "annualToMonthly" },
      { id: "monthlyTax", label: "Monthly Property Tax Escrow", prefix: "$", default: 450, min: 0, step: 25, whenMode: "monthlyToAnnual" },
      { id: "homeValue", label: "Optional Home Value (for Effective Tax Rate)", prefix: "$", default: 425000, min: 0, step: 5000 }
    ],
    compute: function (s) {
      var annual, monthly;
      if (s.mode === "monthlyToAnnual") {
        monthly = Math.max(0, num(s.monthlyTax, 0));
        annual = monthly * 12;
      } else {
        annual = Math.max(0, num(s.annualTax, 0));
        monthly = annual / 12;
      }
      var semi = annual / 2;
      var quarterly = annual / 4;
      var biweekly = annual / 26;
      var weekly = annual / 52;
      var daily = annual / 365;
      var val = Math.max(0, num(s.homeValue, 0));
      var effRate = val > 0 ? (annual / val) * 100 : 0;

      return {
        hero: s.mode === "monthlyToAnnual"
          ? { label: "Annual Property Tax Total", value: usd2(annual) + " / yr", sub: "Monthly Escrow Equivalent: " + usd2(monthly) + "/mo" }
          : { label: "Monthly Property Tax Cost", value: usd2(monthly) + " / mo", sub: "Annual Tax Bill: " + usd2(annual) + "/yr" },
        kpis: [
          { label: "Semi-Annual Installment", value: usd2(semi) },
          { label: "Quarterly Installment", value: usd2(quarterly) },
          { label: "Daily Property Tax", value: usd2(daily) },
          { label: "Effective Tax Rate", value: val > 0 ? pct(effRate, 2) : "Enter home value" }
        ],
        breakdown: [
          { label: "Annual Property Tax", value: usd2(annual), total: true },
          { label: "Monthly Escrow Cost (÷ 12)", value: usd2(monthly), total: true },
          { label: "Semi-Annual Payment (÷ 2)", value: usd2(semi) },
          { label: "Quarterly Payment (÷ 4)", value: usd2(quarterly) },
          { label: "Bi-Weekly Equivalent (÷ 26)", value: usd2(biweekly) },
          { label: "Weekly Equivalent (÷ 52)", value: usd2(weekly) },
          { label: "Daily Cost (÷ 365)", value: usd2(daily) }
        ]
      };
    }
  };

  if (RE && typeof RE.boot === "function") {
    RE.boot();
  }
})();
