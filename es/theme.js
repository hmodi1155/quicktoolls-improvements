/* Apply the saved theme before first paint to avoid a flash of the wrong colours. */
(function () {
  "use strict";
  var theme = "light";
  try {
    var forced = new URLSearchParams(window.location.search).get("theme");
    var saved = forced === "dark" || forced === "light" ? forced : localStorage.getItem("qt-theme");
    if (saved) theme = saved.replace(/"/g, "");
    if (theme !== "light" && theme !== "dark") {
      theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
  } catch (err) {
    theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.classList.remove("no-js");
})();
