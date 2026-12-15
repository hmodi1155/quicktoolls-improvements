(function () {
  "use strict";
  var result = document.getElementById("business-days-today-result");
  var detail = document.getElementById("business-days-today-detail");
  if (!result) return;

  var match = window.location.pathname.match(/\/(5|10|14|20|30)-business-days-from-today\//);
  var fallback = match ? Number(match[1]) : 5;
  var requested = Number(new URLSearchParams(window.location.search).get("days"));
  var days = [5, 10, 14, 20, 30, 45, 60, 90].indexOf(requested) >= 0 ? requested : fallback;

  function addBusinessDays(start, count) {
    var date = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    var added = 0;
    while (added < count) {
      date.setDate(date.getDate() + 1);
      var weekday = date.getDay();
      if (weekday !== 0 && weekday !== 6) added++;
    }
    return date;
  }

  var today = new Date();
  var target = addBusinessDays(today, days);
  var format = new Intl.DateTimeFormat(document.documentElement.lang || "en", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });
  result.textContent = format.format(target);
  if (detail) {
    detail.textContent = days + " business days after " + format.format(today) +
      ". Saturdays and Sundays are excluded; public holidays are not included.";
  }
  var heading = document.getElementById("result-heading");
  if (heading) heading.textContent = days + " business days from today";
  var title = document.querySelector(".tool-panel h2");
  if (title) title.textContent = days + " business days from today";
  document.querySelectorAll(".quick-links a").forEach(function (link) {
    var href = link.getAttribute("href") || "";
    var linkDays = Number((link.textContent.match(/\d+/) || [])[0]);
    if (linkDays === days) link.setAttribute("aria-current", "page");
  });
})();