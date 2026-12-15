/*!
 * QuickTools — new tools added in the 2026 upgrade.
 * Part 1: text and developer tools.
 */
(function () {
  "use strict";
  var QT = window.QT;
  var E = QT.E, F = QT.F, OUT = QT.OUT, M = QT.M, num = QT.num, nf = QT.nf, raw = QT.raw;
  var row = QT.row, stats = QT.stats, copyButton = QT.copyButton, dl = QT.dl;

  /* ------------------------------------------------------------------ *
   * Lorem ipsum
   * ------------------------------------------------------------------ */
  var LOREM = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    "Nisi ut aliquip ex ea commodo consequat.",
    "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
    "Eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident.",
    "Sunt in culpa qui officia deserunt mollit anim id est laborum.",
    "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    "Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
    "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.",
    "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.",
    "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam."
  ];

  QT.add({
    id: "lorem-ipsum-generator",
    name: "Lorem Ipsum Generator",
    cat: "text",
    icon: "📄",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "lorem ipsum, placeholder text, dummy text, filler text, mockup copy",
    desc: "Generate lorem ipsum paragraphs, sentences or words for mockups and layouts.",
    intro: "Placeholder text lets you judge a layout before the real copy exists. Choose how many paragraphs, sentences or words you need, optionally wrap each paragraph in HTML tags, and copy the result straight into your design tool.",
    related: ["word-counter", "case-converter", "text-cleaner"],
    render: function (el) {
      var amount = E("input", { type: "number", min: "1", max: "50", value: "3" });
      var unit = E("select", {},
        E("option", { value: "paragraphs" }, "Paragraphs"),
        E("option", { value: "sentences" }, "Sentences"),
        E("option", { value: "words" }, "Words")
      );
      var html = E("input", { type: "checkbox", class: "checkbox" });
      var classic = E("input", { type: "checkbox", class: "checkbox" });
      classic.checked = true;
      var output = E("textarea", { class: "area tall ltr", dir: "ltr", readonly: "" });

      function pick(list, avoid) {
        if (list.length <= 1) return list[0];
        var chosen = list[Math.floor(Math.random() * list.length)];
        var tries = 0;
        while (chosen === avoid && tries++ < 6) chosen = list[Math.floor(Math.random() * list.length)];
        return chosen;
      }

      function syncControls() {
        var isWords = unit.value === "words";
        amount.max = isWords ? "500" : "50";
        html.disabled = unit.value !== "paragraphs";
        if (html.disabled) html.checked = false;
      }

      function generate() {
        syncControls();
        var maxCount = unit.value === "words" ? 500 : 50;
        var count = Math.max(1, Math.min(maxCount, parseInt(amount.value, 10) || 1));
        var result = [];
        if (unit.value === "words") {
          var classicWords = ["Lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit"];
          var pool = LOREM.join(" ").replace(/[.,]/g, "").toLowerCase().split(" ");
          var prev = "";
          for (var i = 0; i < count; i++) {
            var word = classic.checked && i < classicWords.length ? classicWords[i] : pick(pool, prev);
            if (i === 0) word = word.charAt(0).toUpperCase() + word.slice(1);
            result.push(word);
            prev = word.toLowerCase();
          }
          output.value = result.join(" ") + ".";
          return;
        }
        if (unit.value === "sentences") {
          var prevS = "";
          for (var s = 0; s < count; s++) {
            var nextS = s === 0 && classic.checked ? LOREM[0] : pick(LOREM, prevS);
            result.push(nextS);
            prevS = nextS;
          }
          output.value = result.join(" ");
          return;
        }
        for (var p = 0; p < count; p++) {
          var sentences = [];
          var length = 3 + Math.floor(Math.random() * 3);
          var prevP = "";
          for (var n = 0; n < length; n++) {
            var item = p === 0 && n === 0 && classic.checked ? LOREM[0] : pick(LOREM, prevP);
            sentences.push(item);
            prevP = item;
          }
          var paragraph = sentences.join(" ");
          result.push(html.checked ? "<p>" + paragraph + "</p>" : paragraph);
        }
        output.value = result.join(html.checked ? "\n" : "\n\n");
      }

      amount.addEventListener("input", generate);
      [unit, html, classic].forEach(function (node) { node.addEventListener("change", generate); });

      el.appendChild(row(F("How many", amount), F("Unit", unit)));
      el.appendChild(E("div", { class: "check-row" },
        E("label", { class: "check" }, classic, E("span", {}, "Start with the classic “Lorem ipsum dolor sit amet”")),
        E("label", { class: "check" }, html, E("span", {}, "Wrap paragraphs in <p> tags"))
      ));
      el.appendChild(F("Generated text", output));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: generate }, "Generate"),
        copyButton(function () { return output.value; }, "Copy"),
        E("button", { type: "button", class: "btn", onclick: function () {
          if (output.value) QT.downloadText(output.value, html.checked ? "lorem-ipsum.html" : "lorem-ipsum.txt");
        } }, "Download .txt")
      ));
      generate();
    }
  });

  /* ------------------------------------------------------------------ *
   * Slug generator
   * ------------------------------------------------------------------ */
  QT.add({
    id: "slug-generator",
    name: "URL Slug Generator",
    cat: "text",
    icon: "🔗",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "slug generator, url slug, seo url, permalink, clean url",
    desc: "Turn a title into a clean, readable URL slug for blogs, pages and products.",
    intro: "A good slug is short, lowercase and uses hyphens between words. This generator removes accents and punctuation, optionally drops common filler words, and can limit the length so the URL stays readable in search results.",
    related: ["case-converter", "url-codec", "word-counter"],
    render: function (el) {
      var input = E("input", { placeholder: "e.g. 10 Ways to Speed Up Your Website" });
      var output = E("input", { class: "input code ltr", dir: "ltr", readonly: "" });
      var separator = E("select", {},
        E("option", { value: "-" }, "Hyphen ( - )"),
        E("option", { value: "_" }, "Underscore ( _ )")
      );
      var max = E("input", { type: "number", min: "0", max: "200", value: "0" });
      var stop = E("input", { type: "checkbox", class: "checkbox" });
      var ascii = E("input", { type: "checkbox", class: "checkbox" });
      var meta = E("p", { class: "hint", "aria-live": "polite" });
      var STOP = ("a an the and or but for to of in on at by with from is are was were be this that these those it its as " +
        "how what why when where who which your you my our we i").split(" ");
      var TRANSLIT = { "ß": "ss", "ø": "o", "Ø": "o", "ł": "l", "Ł": "l", "æ": "ae", "Æ": "ae", "œ": "oe", "Œ": "oe", "đ": "d", "Đ": "d", "ð": "d", "Ð": "d", "þ": "th", "Þ": "th", "ı": "i" };

      function make() {
        var value = input.value.replace(/[ßøØłŁæÆœŒđĐðÐþÞı]/g, function (ch) { return TRANSLIT[ch] || ch; });
        if (ascii.checked) {
          value = value.normalize ? value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "") : value;
          value = value.replace(/[^\x00-\x7F]/g, " ");
        }
        var words = QT.slugify(value).split("-").filter(Boolean);
        if (stop.checked) {
          var filtered = words.filter(function (word) { return STOP.indexOf(word) === -1; });
          if (filtered.length) words = filtered;
        }
        var sep = separator.value;
        var fullSlug = words.join(sep);
        var slug = fullSlug;
        var limit = parseInt(max.value, 10) || 0;
        if (limit > 0 && fullSlug.length > limit) {
          slug = fullSlug.slice(0, limit);
          if (fullSlug.charAt(limit) !== sep) {
            var cut = slug.lastIndexOf(sep);
            if (cut > 0) slug = slug.slice(0, cut);
          }
          if (slug.endsWith(sep)) slug = slug.slice(0, -1);
        }
        output.value = slug;
        meta.textContent = slug ? nf(slug.length, 0) + " " + QT.t("characters") : "";
      }

      [input, separator, max, stop, ascii].forEach(function (node) {
        node.addEventListener("input", make);
        node.addEventListener("change", make);
      });

      el.appendChild(F("Title or phrase", input));
      el.appendChild(row(F("Separator", separator), F("Maximum length (0 = no limit)", max)));
      el.appendChild(E("div", { class: "check-row" },
        E("label", { class: "check" }, stop, E("span", {}, "Remove common filler words")),
        E("label", { class: "check" }, ascii, E("span", {}, "ASCII only (transliterate accents)"))
      ));
      el.appendChild(F("Slug", output));
      el.appendChild(meta);
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { return output.value; }, "Copy slug"),
        E("button", { type: "button", class: "btn ghost", onclick: function () { input.value = ""; make(); } }, "Clear")
      ));
      make();
    }
  });

  /* ------------------------------------------------------------------ *
   * Find and replace
   * ------------------------------------------------------------------ */
  QT.add({
    id: "find-replace",
    name: "Find & Replace",
    cat: "text",
    icon: "🔍",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "find and replace, search replace text, regex replace, bulk replace",
    desc: "Find and replace text with optional regular expressions, case matching and whole words.",
    intro: "Paste your text, enter what to find and what to replace it with. Turn on regular expressions to use patterns and capture groups ($1, $2), or keep it literal for a simple bulk replacement. The match count updates as you type.",
    related: ["text-cleaner", "regex-tester", "line-tools"],
    render: function (el) {
      var text = E("textarea", { class: "area tall", placeholder: "Paste the text to edit…" });
      var find = E("input", { placeholder: "Find…" });
      var replace = E("input", { placeholder: "Replace with…" });
      var regex = E("input", { type: "checkbox", class: "checkbox" });
      var caseSensitive = E("input", { type: "checkbox", class: "checkbox" });
      var whole = E("input", { type: "checkbox", class: "checkbox" });
      var output = E("textarea", { class: "area tall", readonly: "" });
      var info = E("p", { class: "hint", "aria-live": "polite" });

      function escapeRegex(value) { return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

      function build() {
        var source = regex.checked ? find.value : escapeRegex(find.value);
        var flags = "g" + (caseSensitive.checked ? "" : "i");
        if (whole.checked && !regex.checked) {
          var isAsciiWord = /^[A-Za-z0-9_]+$/.test(find.value);
          if (isAsciiWord) {
            source = "\\b" + source + "\\b";
          } else {
            source = "(?<![\\p{L}\\p{N}_])" + source + "(?![\\p{L}\\p{N}_])";
            flags += "u";
          }
        }
        try {
          return new RegExp(source, flags);
        } catch (err) {
          output.value = "";
          info.textContent = QT.t("Invalid regular expression: ") + err.message;
          info.className = "msg er";
          return null;
        }
      }

      function run() {
        whole.disabled = regex.checked;
        if (!find.value) {
          output.value = text.value;
          info.textContent = QT.t("Enter something to find.");
          info.className = "hint";
          return;
        }
        var pattern = build();
        if (!pattern) return;
        var matches = text.value.match(pattern);
        var count = matches ? matches.length : 0;
        var replacement = regex.checked ? replace.value : function () { return replace.value; };
        output.value = text.value.replace(pattern, replacement);
        info.textContent = nf(count, 0) + QT.t(" match") + (count === 1 ? "" : QT.t("es")) + QT.t(" replaced.");
        info.className = "hint";
      }

      [text, find, replace, regex, caseSensitive, whole].forEach(function (node) {
        node.addEventListener("input", QT.debounce(run, 150));
        node.addEventListener("change", run);
      });

      el.appendChild(F("Source text", text));
      el.appendChild(E("div", { class: "row" }, F("Find", find), F("Replace with", replace)));
      el.appendChild(E("div", { class: "check-row" },
        E("label", { class: "check" }, regex, E("span", {}, "Regular expression")),
        E("label", { class: "check" }, caseSensitive, E("span", {}, "Match case")),
        E("label", { class: "check" }, whole, E("span", {}, "Whole words only"))
      ));
      el.appendChild(F("Result", output));
      el.appendChild(info);
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { return output.value; }, "Copy"),
        E("button", { type: "button", class: "btn", onclick: function () { text.value = output.value; run(); } }, "Apply to source"),
        E("button", { type: "button", class: "btn", onclick: function () { if (output.value) QT.downloadText(output.value, "replaced.txt"); } }, "Download .txt")
      ));
      run();
    }
  });

  /* ------------------------------------------------------------------ *
   * Markdown preview
   * ------------------------------------------------------------------ */
  QT.add({
    id: "markdown-preview",
    name: "Markdown Preview",
    cat: "text",
    icon: "M↓",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "markdown preview, markdown editor, md to html, markdown converter",
    desc: "Write Markdown and see a live, sanitised HTML preview you can copy.",
    intro: "A small Markdown editor with a live preview. It supports headings, bold, italic, strikethrough, inline code, fenced code blocks, lists, blockquotes, horizontal rules and links. Raw HTML in the source is shown as text, never executed, so pasted content cannot inject scripts.",
    related: ["word-counter", "html-entities", "text-cleaner"],
    render: function (el) {
      var source = E("textarea", { class: "area tall code", spellcheck: "false" });
      source.value = "# Hello, Markdown\n\nWrite **bold**, *italic* or `code`.\n\n- A list item\n- Another item\n\n> A quote\n\n[Link](https://example.com)";
      var preview = E("div", { class: "markdown-body", role: "region", "aria-label": "Preview" });
      var html = E("textarea", { class: "area code ltr", dir: "ltr", readonly: "" });
      var showHtml = E("input", { type: "checkbox", class: "checkbox" });

      function safeUrl(url) {
        var trimmed = String(url || "").trim();
        if (/^\/\//.test(trimmed)) return "#";
        return /^(https?:|mailto:|\/(?!\/)|#)/i.test(trimmed) ? trimmed : "#";
      }

      function inline(value) {
        var tokens = [];
        function stash(htmlFragment) {
          var id = "\x00T" + tokens.length + "\x00";
          tokens.push(htmlFragment);
          return id;
        }
        // Protect inline code first
        var text = value.replace(/`([^`]+)`/g, function (_, code) {
          return stash("<code>" + code + "</code>");
        });
        // Protect backslash escapes
        text = text.replace(/\\([\\`*_{}[\]()#+\-.!~|])/g, function (_, ch) {
          return stash(ch);
        });
        // Protect images before links so URLs are never mangled by emphasis rules
        text = text.replace(/!\[([^\]]*)\]\(([^)\s]+(?:\([^)\s]*\)[^)\s]*)*)\)/g, function (_, alt, url) {
          var safe = safeUrl(url);
          if (safe === "#") return stash(alt);
          return stash('<img src="' + safe.replace(/"/g, "&quot;") + '" alt="' + alt.replace(/"/g, "&quot;") + '" loading="lazy">');
        });
        // Protect links before emphasis rules
        text = text.replace(/\[([^\]]+)\]\(([^)\s]+(?:\([^)\s]*\)[^)\s]*)*)\)/g, function (_, label, url) {
          var safe = safeUrl(url);
          var inner = formatEmphasis(label);
          var target = /^https?:/i.test(safe) ? ' target="_blank"' : "";
          return stash('<a href="' + safe.replace(/"/g, "&quot;") + '"' + target + ' rel="noopener noreferrer">' + inner + "</a>");
        });
        text = formatEmphasis(text);
        return text.replace(/\x00T(\d+)\x00/g, function (_, idx) { return tokens[Number(idx)]; });
      }

      function formatEmphasis(text) {
        text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
        text = text.replace(/(^|[^\w])__([^_\n]+)__(?=$|[^\w])/g, "$1<strong>$2</strong>");
        text = text.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
        text = text.replace(/(^|[^\w])_([^_\n]+)_(?=$|[^\w])/g, "$1<em>$2</em>");
        text = text.replace(/~~([^~]+)~~/g, "<del>$1</del>");
        return text;
      }

      function splitTableRow(line) {
        return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (c) { return c.trim(); });
      }

      function parse(markdown) {
        var lines = markdown.replace(/\r\n/g, "\n").split("\n");
        var out = [];
        var i = 0;
        var inCode = false;
        var fenceChar = "";
        var code = [];
        var listStack = [];
        var paragraph = [];

        function flushParagraph() {
          if (paragraph.length) {
            out.push("<p>" + inline(paragraph.join(" ")) + "</p>");
            paragraph = [];
          }
        }
        function closeLists(targetIndent) {
          while (listStack.length && (targetIndent === undefined || listStack[listStack.length - 1].indent > targetIndent)) {
            out.push("</" + listStack.pop().type + ">");
          }
        }

        while (i < lines.length) {
          var line = lines[i];
          var fenceMatch = /^(`{3,}|~{3,})/.exec(line);
          if (fenceMatch && (!inCode || fenceMatch[1][0] === fenceChar)) {
            if (inCode) {
              out.push("<pre><code>" + QT.escapeHtml(code.join("\n")) + "</code></pre>");
              code = [];
              inCode = false;
              fenceChar = "";
            } else {
              flushParagraph(); closeLists();
              inCode = true;
              fenceChar = fenceMatch[1][0];
            }
            i += 1;
            continue;
          }
          if (inCode) { code.push(line); i += 1; continue; }
          if (!line.trim()) { flushParagraph(); closeLists(); i += 1; continue; }

          var heading = /^(#{1,6})\s+(.*)$/.exec(line);
          if (heading) {
            flushParagraph(); closeLists();
            out.push("<h" + heading[1].length + ">" + inline(QT.escapeHtml(heading[2])) + "</h" + heading[1].length + ">");
            i += 1; continue;
          }
          if (/^(-{3,}|\*{3,}|_{3,})$/.test(line.trim())) {
            flushParagraph(); closeLists(); out.push("<hr>"); i += 1; continue;
          }
          // GFM table
          if (line.indexOf("|") !== -1 && i + 1 < lines.length && /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(lines[i + 1])) {
            flushParagraph(); closeLists();
            var headers = splitTableRow(line);
            i += 2;
            var rows = [];
            while (i < lines.length && lines[i].trim() && lines[i].indexOf("|") !== -1) {
              rows.push(splitTableRow(lines[i]));
              i += 1;
            }
            var thead = "<thead><tr>" + headers.map(function (h) { return "<th>" + inline(QT.escapeHtml(h)) + "</th>"; }).join("") + "</tr></thead>";
            var tbody = "<tbody>" + rows.map(function (r) {
              return "<tr>" + headers.map(function (_, idx) { return "<td>" + inline(QT.escapeHtml(r[idx] || "")) + "</td>"; }).join("") + "</tr>";
            }).join("") + "</tbody>";
            out.push("<table>" + thead + tbody + "</table>");
            continue;
          }
          var quote = /^>\s?(.*)$/.exec(line);
          if (quote) {
            flushParagraph(); closeLists();
            var quoted = [quote[1]];
            while (i + 1 < lines.length && /^>\s?/.test(lines[i + 1])) { i += 1; quoted.push(lines[i].replace(/^>\s?/, "")); }
            out.push("<blockquote><p>" + inline(QT.escapeHtml(quoted.join(" "))) + "</p></blockquote>");
            i += 1; continue;
          }
          var ordered = /^(\s*)(\d+)[.)]\s+(.*)$/.exec(line);
          var bullet = /^(\s*)[-*+]\s+(.*)$/.exec(line);
          if (ordered || bullet) {
            flushParagraph();
            var indent = (ordered ? ordered[1] : bullet[1]).length;
            var type = ordered ? "ol" : "ul";
            var content = ordered ? ordered[3] : bullet[2];
            closeLists(indent);
            var top = listStack[listStack.length - 1];
            if (!top || indent > top.indent) {
              out.push("<" + type + ">");
              listStack.push({ type: type, indent: indent });
            } else if (top.type !== type) {
              out.push("</" + listStack.pop().type + ">");
              out.push("<" + type + ">");
              listStack.push({ type: type, indent: indent });
            }
            out.push("<li>" + inline(QT.escapeHtml(content)) + "</li>");
            i += 1; continue;
          }
          closeLists();
          paragraph.push(QT.escapeHtml(line.trim()));
          i += 1;
        }
        if (inCode && code.length) out.push("<pre><code>" + QT.escapeHtml(code.join("\n")) + "</code></pre>");
        flushParagraph(); closeLists();
        return out.join("\n");
      }

      function render() {
        var generated = parse(source.value);
        preview.innerHTML = generated;
        html.value = generated;
        html.parentNode.hidden = !showHtml.checked;
      }

      source.addEventListener("input", QT.debounce(render, 150));
      showHtml.addEventListener("change", render);

      el.appendChild(E("div", { class: "split" },
        E("div", {}, F("Markdown", source)),
        E("div", {}, E("span", { class: "field-label" }, "Preview"), preview)
      ));
      el.appendChild(E("label", { class: "check" }, showHtml, E("span", {}, "Show generated HTML")));
      el.appendChild(F("HTML", html));
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { return html.value; }, "Copy HTML"),
        copyButton(function () { return preview.textContent; }, "Copy plain text")
      ));
      render();
    }
  });

  /* ------------------------------------------------------------------ *
   * Word frequency
   * ------------------------------------------------------------------ */
  QT.add({
    id: "word-frequency",
    name: "Word Frequency Counter",
    cat: "text",
    icon: "📊",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "word frequency, keyword density, most used words, text analysis, seo keywords",
    desc: "Find the most used words and two-word phrases in a text, with counts and percentages.",
    intro: "Paste an article, a transcript or a page of copy to see which words and two-word phrases appear most often. Stop words can be hidden so the result highlights the terms that carry meaning, which is useful for editing and for checking keyword balance.",
    related: ["word-counter", "find-replace", "text-cleaner"],
    render: function (el) {
      var text = E("textarea", { class: "area tall", placeholder: "Paste text to analyse…" });
      var minLength = E("input", { type: "number", min: "1", max: "20", value: "3" });
      var top = E("input", { type: "number", min: "5", max: "100", value: "25" });
      var hideStop = E("input", { type: "checkbox", class: "checkbox" });
      hideStop.checked = true;
      var phrases = E("input", { type: "checkbox", class: "checkbox" });
      var out = E("div", { class: "frequency", "aria-live": "polite" });
      var summary = E("p", { class: "hint", "aria-live": "polite" });
      var STOP = Object.create(null);
      ("the a an and or but if in on at to of for with from by as is are was were be been being this that these those it its " +
        "i you he she we they my your our their not no so do does did have has had will would can could should than then there " +
        "here what which who whom when where why how all any both each few more most other some such only own same too very just")
        .split(" ").forEach(function (w) { STOP[w] = true; });
      var lastRows = [];

      function analyse() {
        var words = (text.value.match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}'’\-]*/gu) || []).map(function (w) { return w.toLowerCase(); });
        var min = Math.max(1, Math.min(20, parseInt(minLength.value, 10) || 1));
        var limit = Math.max(1, Math.min(100, parseInt(top.value, 10) || 25));
        var counts = Object.create(null);
        var phraseCounts = Object.create(null);
        var total = 0;
        var totalPhrases = 0;
        words.forEach(function (word, index) {
          if (word.length < min) return;
          if (hideStop.checked && STOP[word]) return;
          counts[word] = (counts[word] || 0) + 1;
          total += 1;
          if (phrases.checked && index + 1 < words.length) {
            var next = words[index + 1];
            if (next.length >= min && !(hideStop.checked && (STOP[word] || STOP[next]))) {
              var key = word + " " + next;
              phraseCounts[key] = (phraseCounts[key] || 0) + 1;
              totalPhrases += 1;
            }
          }
        });
        function buildEntries(map) {
          return Object.keys(map).map(function (key) { return [key, map[key]]; })
            .sort(function (a, b) { return b[1] - a[1] || a[0].localeCompare(b[0]); })
            .slice(0, limit);
        }
        function table(entries, label, denom) {
          if (!entries.length) return E("p", { class: "hint" }, "No " + label + " found.");
          return E("div", { class: "table-wrap" },
            E("table", { class: "table" },
              E("thead", {}, E("tr", {}, E("th", {}, label), E("th", {}, "Count"), E("th", {}, "Share"))),
              E("tbody", {}, entries.map(function (entry) {
                return E("tr", {}, E("td", {}, raw(entry[0])), E("td", {}, nf(entry[1], 0)), E("td", {}, nf(entry[1] / Math.max(1, denom) * 100, 1) + "%"));
              }))
            )
          );
        }
        var wordEntries = buildEntries(counts);
        lastRows = wordEntries.map(function (entry) {
          return [entry[0], String(entry[1]), nf(entry[1] / Math.max(1, total) * 100, 1) + "%"];
        });
        out.textContent = "";
        summary.textContent = nf(words.length) + QT.t(" words read · ") + nf(total) + QT.t(" counted") + (hideStop.checked ? QT.t(" after hiding common words") : "") + QT.t(".");
        out.appendChild(E("h3", {}, "Most frequent words"));
        out.appendChild(table(wordEntries, "Word", total));
        if (phrases.checked) {
          out.appendChild(E("h3", {}, "Most frequent two-word phrases"));
          out.appendChild(table(buildEntries(phraseCounts), "Phrase", totalPhrases));
        }
      }

      [text, minLength, top, hideStop, phrases].forEach(function (node) {
        node.addEventListener("input", QT.debounce(analyse, 200));
        node.addEventListener("change", analyse);
      });

      el.appendChild(F("Text", text));
      el.appendChild(row(F("Minimum word length", minLength), F("Results to show", top)));
      el.appendChild(E("div", { class: "check-row" },
        E("label", { class: "check" }, hideStop, E("span", {}, "Hide common English words")),
        E("label", { class: "check" }, phrases, E("span", {}, "Include two-word phrases"))
      ));
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { return lastRows.map(function (r) { return r.join("\t"); }).join("\n"); }, "Copy results"),
        E("button", { type: "button", class: "btn", onclick: function () {
          if (!lastRows.length) return;
          QT.downloadText(QT.csvOut([["Word", "Count", "Share"]].concat(lastRows)), "word-frequency.csv");
        } }, "Download CSV")
      ));
      el.appendChild(summary);
      el.appendChild(out);
      analyse();
    }
  });

  /* ------------------------------------------------------------------ *
   * Regex tester
   * ------------------------------------------------------------------ */
  QT.add({
    id: "regex-tester",
    name: "Regex Tester",
    cat: "dev",
    icon: ".*",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "regex tester, regular expression tester, regex matches, capture groups, javascript regex",
    desc: "Test a JavaScript regular expression against your text, with highlighted matches and groups.",
    intro: "Type a pattern, choose flags and paste the text to test. Matches are highlighted in place and listed with their capture groups and offsets. Patterns run in your browser with JavaScript's own engine, so the result matches what your code will do.",
    related: ["find-replace", "json-formatter", "url-parser"],
    render: function (el) {
      var pattern = E("input", { class: "input code ltr", dir: "ltr", placeholder: "e.g. (\\w+)@(\\w+\\.\\w+)" });
      var flags = { g: true, i: false, m: false, s: false, u: false };
      var flagBoxes = {};
      var text = E("textarea", { class: "area", placeholder: "Test text…" });
      var highlight = E("div", { class: "regex-highlight ltr", dir: "ltr", "aria-live": "polite" });
      var results = E("div", { "aria-live": "polite" });
      var status = E("p", { class: "hint", "aria-live": "polite" });

      var flagRow = E("div", { class: "check-row" });
      Object.keys(flags).forEach(function (flag) {
        var box = E("input", { type: "checkbox", class: "checkbox" });
        box.checked = flags[flag];
        flagBoxes[flag] = box;
        flagRow.appendChild(E("label", { class: "check" }, box, E("span", { class: "mono" }, raw(flag))));
      });

      function run() {
        results.textContent = "";
        highlight.textContent = "";
        status.className = "hint";
        if (!pattern.value) { status.textContent = QT.t("Enter a pattern to begin."); return; }
        var activeFlags = Object.keys(flags).filter(function (f) { return flagBoxes[f].checked; }).join("");
        var isGlobal = activeFlags.indexOf("g") !== -1;
        var regex;
        try {
          regex = new RegExp(pattern.value, activeFlags);
        } catch (err) {
          status.className = "msg er";
          status.textContent = QT.t("Invalid pattern: ") + err.message;
          return;
        }
        var source = text.value;
        var matches = [];
        var hitLimit = false;
        if (isGlobal) {
          var match;
          while ((match = regex.exec(source)) !== null) {
            if (matches.length >= 2000) { hitLimit = true; break; }
            matches.push(match);
            if (match[0] === "") {
              var code = source.charCodeAt(regex.lastIndex);
              regex.lastIndex += (flagBoxes.u.checked && code >= 0xD800 && code <= 0xDBFF) ? 2 : 1;
            }
          }
        } else {
          var single = regex.exec(source);
          if (single) matches.push(single);
        }
        status.textContent = nf(matches.length, 0) + QT.t(" match") + (matches.length === 1 ? "" : QT.t("es")) + (hitLimit ? QT.t(" (stopped at 2,000)") : "");

        var cursor = 0;
        matches.forEach(function (item) {
          if (item.index > cursor) highlight.appendChild(document.createTextNode(source.slice(cursor, item.index)));
          highlight.appendChild(E("mark", {}, item[0] ? raw(item[0]) : QT.t("(empty)")));
          cursor = item.index + item[0].length;
        });
        if (cursor < source.length) highlight.appendChild(document.createTextNode(source.slice(cursor)));
        if (!source) highlight.textContent = QT.t("The test text will appear here.");

        if (matches.length) {
          var table = E("table", { class: "table" },
            E("thead", {}, E("tr", {}, E("th", {}, "#"), E("th", {}, "Match"), E("th", {}, "Index"), E("th", {}, "Groups"))),
            E("tbody", {}, matches.slice(0, 200).map(function (item, index) {
              var parts = item.slice(1).map(function (group, groupIndex) {
                return "$" + (groupIndex + 1) + " = " + (group === undefined ? "undefined" : JSON.stringify(group));
              });
              if (item.groups) {
                Object.keys(item.groups).forEach(function (name) {
                  var val = item.groups[name];
                  parts.push(name + " = " + (val === undefined ? "undefined" : JSON.stringify(val)));
                });
              }
              return E("tr", {},
                E("td", {}, nf(index + 1, 0)),
                E("td", { class: "ltr", dir: "ltr" }, E("code", {}, item[0] ? raw(item[0]) : QT.t("(empty)"))),
                E("td", {}, nf(item.index, 0)),
                E("td", { class: "ltr", dir: "ltr" }, parts.length ? raw(parts.join(", ")) : "—")
              );
            }))
          );
          results.appendChild(E("div", { class: "table-wrap" }, table));
        }
      }

      pattern.addEventListener("input", QT.debounce(run, 150));
      text.addEventListener("input", QT.debounce(run, 150));
      Object.keys(flagBoxes).forEach(function (flag) { flagBoxes[flag].addEventListener("change", run); });

      el.appendChild(F("Pattern", pattern));
      el.appendChild(flagRow);
      el.appendChild(F("Test text", text));
      el.appendChild(status);
      el.appendChild(E("h3", {}, "Highlighted text"));
      el.appendChild(highlight);
      el.appendChild(E("h3", {}, "Matches"));
      el.appendChild(results);
      run();
    }
  });

  /* ------------------------------------------------------------------ *
   * JWT decoder
   * ------------------------------------------------------------------ */
  QT.add({
    id: "jwt-decoder",
    name: "JWT Decoder",
    cat: "dev",
    icon: "🔑",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "jwt decoder, json web token, decode jwt, jwt payload, claims",
    desc: "Decode a JSON Web Token's header and payload, and check its expiry time.",
    intro: "Paste a JWT to read its header and claims. Decoding is not verification: this tool does not check the signature and cannot tell you whether a token is genuine. It runs entirely in your browser, but avoid pasting production tokens into any website, including this one.",
    related: ["base64", "hash-generator", "json-formatter"],
    render: function (el) {
      var input = E("textarea", { class: "area code ltr", dir: "ltr", placeholder: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9…" });
      var out = E("div", { "aria-live": "polite" });
      var status = E("p", { class: "hint", "aria-live": "polite" });
      var lastHeader = "";
      var lastPayload = "";

      function decodePart(part) {
        var bytes = QT.base64ToBytes(part);
        var parsed = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
        if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
          throw new Error("JWT part is not a JSON object");
        }
        return parsed;
      }

      function pretty(value) {
        return JSON.stringify(value, null, 2);
      }

      function render() {
        out.textContent = "";
        lastHeader = "";
        lastPayload = "";
        status.className = "hint";
        var token = input.value.trim().replace(/^Bearer\s+/i, "");
        if (!token) { status.textContent = QT.t("Paste a token to decode it."); return; }
        var parts = token.split(".");
        if (parts.length === 5) {
          status.className = "msg er";
          status.textContent = QT.t("This looks like an encrypted JWT (JWE), which this decoder cannot read.");
          return;
        }
        if (parts.length !== 3) {
          status.className = "msg er";
          status.textContent = QT.t("A JWT must have three parts separated by dots (header.payload.signature).");
          return;
        }
        try {
          var header = decodePart(parts[0]);
          var payload = decodePart(parts[1]);
          lastHeader = pretty(header);
          lastPayload = pretty(payload);
          out.appendChild(E("h3", {}, "Header"));
          out.appendChild(E("pre", { class: "code-block ltr", dir: "ltr" }, raw(lastHeader)));
          out.appendChild(E("h3", {}, "Payload"));
          out.appendChild(E("pre", { class: "code-block ltr", dir: "ltr" }, raw(lastPayload)));

          var claims = [];
          var now = Date.now();
          ["iss", "sub", "aud", "exp", "nbf", "iat", "jti"].forEach(function (key) {
            if (payload[key] === undefined) return;
            var value = payload[key];
            if ((key === "exp" || key === "nbf" || key === "iat") && typeof value === "number" && isFinite(value)) {
              var date = new Date(value * 1000);
              if (isNaN(date.getTime())) {
                claims.push([key, raw(String(value) + " · " + QT.t("Invalid timestamp"))]);
              } else {
                var suffix = "";
                if (key === "exp" && date.getTime() < now) suffix = " " + QT.t("(expired)");
                else if (key === "nbf" && date.getTime() > now) suffix = " " + QT.t("(not active yet)");
                claims.push([key, raw(value + " · " + date.toISOString() + suffix)]);
              }
            } else {
              claims.push([key, raw(typeof value === "object" ? JSON.stringify(value) : String(value))]);
            }
          });
          if (claims.length) {
            out.appendChild(E("h3", {}, "Registered claims"));
            out.appendChild(QT.kv(claims, "compact"));
          }
          if (String(header.alg || "").toLowerCase() === "none") {
            out.appendChild(E("p", { class: "msg er" }, "Warning: this token declares alg: \"none\" (unsecured token without a cryptographic signature)."));
          }
          out.appendChild(E("p", { class: "msg warn" }, "Signature not verified. Decoding only proves the token is readable, not that it is authentic."));
          status.textContent = QT.t("Decoded locally. The signature is ") + (parts[2] ? QT.t("present") : QT.t("missing")) + QT.t(".");
        } catch (err) {
          status.className = "msg er";
          status.textContent = QT.t("This is not a readable JWT. Header and payload must be Base64URL-encoded JSON.");
        }
      }

      input.addEventListener("input", QT.debounce(render, 200));
      el.appendChild(F("Token", input));
      el.appendChild(status);
      el.appendChild(out);
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { return lastHeader; }, "Copy header"),
        copyButton(function () { return lastPayload; }, "Copy payload"),
        E("button", { type: "button", class: "btn ghost", onclick: function () { input.value = ""; render(); } }, "Clear")
      ));
      render();
    }
  });

  /* ------------------------------------------------------------------ *
   * HTML entities
   * ------------------------------------------------------------------ */
  QT.add({
    id: "html-entities",
    name: "HTML Entity Encoder & Decoder",
    cat: "dev",
    icon: "‹›",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "html entities, escape html, encode html, decode entities, special characters",
    desc: "Escape text for HTML or turn entities such as &amp; and &#169; back into characters.",
    intro: "Escaping makes text safe to place in HTML: angle brackets and ampersands become entities instead of being read as markup. Decoding does the reverse, turning named and numeric entities back into the characters they represent.",
    related: ["url-codec", "markdown-preview", "base64"],
    render: function (el) {
      var input = E("textarea", { class: "area", placeholder: "Type or paste text…" });
      var output = E("textarea", { class: "area code ltr", dir: "ltr", readonly: "" });
      var all = E("input", { type: "checkbox", class: "checkbox" });
      var status = E("p", { class: "hint", "aria-live": "polite" });

      var NAMED = {
        amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0", copy: "©", reg: "®", trade: "™",
        hellip: "…", mdash: "—", ndash: "–", laquo: "«", raquo: "»", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”",
        euro: "€", pound: "£", yen: "¥", cent: "¢", deg: "°", plusmn: "±", times: "×", divide: "÷",
        frac12: "½", frac14: "¼", frac34: "¾", sup1: "¹", sup2: "²", sup3: "³", micro: "µ", para: "¶", sect: "§",
        middot: "·", bull: "•", dagger: "†", Dagger: "‡", larr: "←", rarr: "→", uarr: "↑", darr: "↓", harr: "↔",
        hearts: "♥", spades: "♠", clubs: "♣", diams: "♦", check: "✓", star: "☆", infin: "∞", ne: "≠", le: "≤", ge: "≥",
        minus: "−", alpha: "α", beta: "β", gamma: "γ", delta: "δ", pi: "π", sigma: "σ", omega: "ω",
        shy: "\u00ad", zwj: "\u200d", zwnj: "\u200c", lrm: "\u200e", rlm: "\u200f", thinsp: "\u2009", ensp: "\u2002", emsp: "\u2003"
      };

      function encode() {
        var value = input.value;
        value = value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
        if (all.checked) {
          value = value.replace(/[^\x00-\x7F]/gu, function (ch) {
            return "&#" + ch.codePointAt(0) + ";";
          });
        }
        output.value = value;
        status.textContent = QT.t("Encoded ") + nf(Array.from(input.value).length, 0) + QT.t(" characters.");
      }

      function decode() {
        var value = input.value.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z][a-z0-9]+));/gi, function (match, hex, dec, name) {
          if (hex !== undefined) {
            var hc = parseInt(hex, 16);
            if (hc > 0 && hc <= 0x10ffff && (hc < 0xD800 || hc > 0xDFFF)) return String.fromCodePoint(hc);
            return match;
          }
          if (dec !== undefined) {
            var dc = parseInt(dec, 10);
            if (dc > 0 && dc <= 0x10ffff && (dc < 0xD800 || dc > 0xDFFF)) return String.fromCodePoint(dc);
            return match;
          }
          if (Object.prototype.hasOwnProperty.call(NAMED, name)) return NAMED[name];
          var lower = name.toLowerCase();
          if (Object.prototype.hasOwnProperty.call(NAMED, lower)) return NAMED[lower];
          return match;
        });
        output.value = value;
        status.textContent = QT.t("Decoded entities into text.");
      }

      el.appendChild(F("Input", input));
      el.appendChild(E("label", { class: "check" }, all, E("span", {}, "Also encode every non-ASCII character as a numeric entity")));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: encode }, "Encode"),
        E("button", { type: "button", class: "btn", onclick: decode }, "Decode"),
        E("button", { type: "button", class: "btn", onclick: function () { input.value = output.value; output.value = ""; status.textContent = ""; } }, "Swap"),
        copyButton(function () { return output.value; }, "Copy"),
        E("button", { type: "button", class: "btn ghost", onclick: function () { input.value = ""; output.value = ""; status.textContent = ""; } }, "Clear")
      ));
      el.appendChild(F("Result", output));
      el.appendChild(status);
    }
  });

  /* ------------------------------------------------------------------ *
   * Timestamp converter
   * ------------------------------------------------------------------ */
  QT.add({
    id: "timestamp-converter",
    name: "Unix Timestamp Converter",
    cat: "dev",
    icon: "⏳",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "unix timestamp, epoch converter, timestamp to date, date to timestamp, iso 8601",
    desc: "Convert Unix timestamps to dates and back, in UTC and your local time zone.",
    intro: "Paste a Unix timestamp in seconds or milliseconds, or an ISO date, and read the equivalent in every common format. Timestamps are interpreted in your browser's time zone for the local rows and in UTC for the ISO row.",
    related: ["time-zone-converter", "date-calculator", "jwt-decoder"],
    render: function (el) {
      var input = E("input", { class: "input code ltr", dir: "ltr", placeholder: "1700000000 or 2026-11-30T12:00:00Z" });
      var unitMode = E("select", {},
        E("option", { value: "auto" }, "Auto-detect"),
        E("option", { value: "s" }, "Seconds"),
        E("option", { value: "ms" }, "Milliseconds")
      );
      var out = E("div", { class: "result-block", "aria-live": "polite" });
      var status = E("p", { class: "hint", "aria-live": "polite" });
      var lastLines = [];

      function parseInput(value) {
        var text = value.trim();
        if (!text) return { date: null, kind: "empty" };
        if (/^[+-]?\d+(?:\.\d+)?$/.test(text)) {
          var number = Number(text);
          if (!isFinite(number)) return { date: null, kind: "invalid" };
          var isMs = unitMode.value === "ms" || (unitMode.value === "auto" && Math.abs(number) >= 1e12);
          return { date: new Date(isMs ? number : number * 1000), kind: isMs ? "milliseconds" : "seconds" };
        }
        var parsed = Date.parse(text);
        return isNaN(parsed) ? { date: null, kind: "invalid" } : { date: new Date(parsed), kind: "a date string" };
      }

      function relative(date) {
        var diff = date.getTime() - Date.now();
        var abs = Math.abs(diff);
        var units = [[31557600000, "year"], [2629800000, "month"], [604800000, "week"], [86400000, "day"], [3600000, "hour"], [60000, "minute"], [1000, "second"]];
        if (typeof Intl === "undefined" || !Intl.RelativeTimeFormat) {
          return Math.round(diff / 1000) + " s";
        }
        var formatter = new Intl.RelativeTimeFormat(QT.dateLocale, { numeric: "auto" });
        for (var i = 0; i < units.length; i++) {
          if (abs >= units[i][0]) return formatter.format(Math.round(diff / units[i][0]), units[i][1]);
        }
        return formatter.format(0, "second");
      }

      function convert() {
        out.textContent = "";
        lastLines = [];
        var parsed = parseInput(input.value);
        if (parsed.kind === "empty") {
          status.className = "hint";
          status.textContent = QT.t("Enter a Unix timestamp (seconds or milliseconds) or a date such as 2026-11-30T12:00:00Z.");
          return;
        }
        var date = parsed.date;
        if (!date || isNaN(date.getTime())) {
          status.className = "msg er";
          status.textContent = QT.t("Enter a Unix timestamp (seconds or milliseconds) or a date such as 2026-11-30T12:00:00Z.");
          return;
        }
        status.className = "hint";
        status.textContent = QT.t("Parsed as ") + QT.t(parsed.kind) + QT.t(".");
        var rows = [
          ["Unix seconds", String(Math.floor(date.getTime() / 1000))],
          ["Unix milliseconds", String(date.getTime())],
          ["ISO 8601 (UTC)", date.toISOString()],
          ["UTC", QT.formatDateTime(date, { timeZone: "UTC", weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", timeZoneName: "short" })],
          ["Local time", QT.formatDateTime(date)],
          ["Local date", QT.formatDate(date, { weekday: "long", year: "numeric", month: "long", day: "numeric" })],
          ["Relative", relative(date)]
        ];
        lastLines = rows.map(function (r) { return QT.t(r[0]) + ": " + r[1]; });
        out.appendChild(E("p", { class: "big-result ltr", dir: "ltr" }, raw(date.toISOString())));
        out.appendChild(QT.kv(rows.map(function (r) { return [r[0], raw(r[1])]; }), "compact"));
      }

      input.addEventListener("input", QT.debounce(convert, 200));
      unitMode.addEventListener("change", convert);
      el.appendChild(row(F("Timestamp or date", input), F("Unit", unitMode)));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: function () { input.value = String(Math.floor(Date.now() / 1000)); convert(); } }, "Use current time"),
        copyButton(function () { return lastLines.join("\n"); }, "Copy all")
      ));
      el.appendChild(status);
      el.appendChild(out);
      convert();
    }
  });

  /* ------------------------------------------------------------------ *
   * URL parser
   * ------------------------------------------------------------------ */
  QT.add({
    id: "url-parser",
    name: "URL Parser",
    cat: "dev",
    icon: "🧩",
    added: "2026-11-30",
    updated: "2026-12-07",
    kw: "free url parser, url parser online, parse url, query string parser, URL components, decode URL parameters, URL query parameters", 
    desc: "Parse URLs online and inspect protocol, hostname, port, path, fragment, and decoded query parameters. Free browser-based URL parser.",
    intro: "Paste a URL to inspect its protocol, host, port, origin, path, fragment and decoded query parameters. Copy the query parameters as JSON. If no protocol is present, the parser assumes https://; it does not open the destination or follow redirects.",
    related: ["url-codec", "regex-tester", "json-formatter"],
    render: function (el) {
      var input = E("input", { class: "input code ltr", dir: "ltr", placeholder: "https://example.com/search?q=hello&page=2#results" });
      var out = E("div", { class: "result-block", "aria-live": "polite" });
      var status = E("p", { class: "hint", "aria-live": "polite" });

      function parseUrl() {
        out.textContent = "";
        status.className = "hint";
        status.textContent = "";
        var value = input.value.trim();
        if (!value) { status.textContent = QT.t("Paste a URL to break it down."); return; }
        var url;
        var hasScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(value) || /^(mailto|tel|data|urn):/i.test(value);
        try {
          if (hasScheme) {
            url = new URL(value);
          } else {
            url = new URL("https://" + value);
            status.textContent = QT.t("No protocol given, so https:// was assumed.");
          }
        } catch (err) {
          status.className = "msg er";
          status.textContent = QT.t("That does not look like a valid URL.");
          return;
        }
        var rows = [
          ["Protocol", raw(url.protocol.replace(":", ""))],
          ["Host", raw(url.hostname)],
          ["Port", url.port ? raw(url.port) : QT.t("(default)")],
          ["Origin", raw(url.origin)],
          ["Path", raw(url.pathname)],
          ["Fragment", url.hash ? raw(url.hash.slice(1)) : QT.t("(none)")],
          ["Username", url.username ? raw(url.username) : QT.t("(none)")]
        ];
        if (url.password) rows.push(["Password", QT.t("(present — hidden)")]);
        out.appendChild(QT.kv(rows, "compact"));

        var params = [];
        var paramObj = Object.create(null);
        url.searchParams.forEach(function (val, key) {
          params.push([key, val]);
          if (Object.prototype.hasOwnProperty.call(paramObj, key)) {
            if (!Array.isArray(paramObj[key])) paramObj[key] = [paramObj[key]];
            paramObj[key].push(val);
          } else {
            paramObj[key] = val;
          }
        });
        if (params.length) {
          out.appendChild(E("h3", {}, QT.t("Query parameters") + " (" + nf(params.length, 0) + ")"));
          out.appendChild(E("div", { class: "table-wrap" },
            E("table", { class: "table" },
              E("thead", {}, E("tr", {}, E("th", {}, "Key"), E("th", {}, "Value"))),
              E("tbody", {}, params.map(function (pair) {
                return E("tr", {},
                  E("td", { class: "ltr", dir: "ltr" }, raw(pair[0])),
                  E("td", { class: "ltr", dir: "ltr" }, pair[1] ? raw(pair[1]) : QT.t("(empty)"))
                );
              }))
            )
          ));
          out.appendChild(E("div", { class: "tool-actions" },
            copyButton(function () { return JSON.stringify(paramObj, null, 2); }, "Copy parameters as JSON")
          ));
        } else {
          out.appendChild(E("p", { class: "hint" }, "No query parameters."));
        }
      }

      input.addEventListener("input", QT.debounce(parseUrl, 200));
      el.appendChild(F("URL", input));
      el.appendChild(status);
      el.appendChild(out);
      parseUrl();
    }
  });

  /* ------------------------------------------------------------------ *
   * Number base converter
   * ------------------------------------------------------------------ */
  QT.add({
    id: "number-base-converter",
    name: "Number Base Converter",
    cat: "dev",
    icon: "01",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "binary converter, hex converter, decimal to binary, base converter, octal",
    desc: "Convert integers between binary, octal, decimal, hexadecimal and any base from 2 to 36.",
    intro: "Enter a whole number and choose its base to see the same value in binary, octal, decimal, hexadecimal and any base up to 36. Conversions use arbitrary-precision integers, so very large values keep every digit.",
    related: ["timestamp-converter", "hash-generator", "base64"],
    render: function (el) {
      var value = E("input", { class: "input code ltr", dir: "ltr", value: "255" });
      var base = E("select", {});
      for (var b = 2; b <= 36; b++) base.appendChild(E("option", { value: String(b), selected: b === 10 }, "Base " + b + (b === 2 ? " (binary)" : b === 8 ? " (octal)" : b === 10 ? " (decimal)" : b === 16 ? " (hex)" : "")));
      var custom = E("input", { type: "number", min: "2", max: "36", value: "7" });
      var out = E("div", { class: "result-block", "aria-live": "polite" });
      var status = E("p", { class: "hint", "aria-live": "polite" });

      function parseBase(text, radix) {
        var clean = text.trim().toLowerCase().replace(/[\s_]/g, "");
        if (!clean) return null;
        var negative = false;
        if (clean[0] === "-") { negative = true; clean = clean.slice(1); }
        else if (clean[0] === "+") { clean = clean.slice(1); }
        if (radix === 16 && clean.indexOf("0x") === 0) clean = clean.slice(2);
        else if (radix === 2 && clean.indexOf("0b") === 0) clean = clean.slice(2);
        else if (radix === 8 && clean.indexOf("0o") === 0) clean = clean.slice(2);
        if (!clean || clean.length > 5000) return null;
        var result = 0n;
        var bigBase = BigInt(radix);
        for (var i = 0; i < clean.length; i++) {
          var digit = parseInt(clean[i], 36);
          if (isNaN(digit) || digit >= radix) return null;
          result = result * bigBase + BigInt(digit);
        }
        return negative ? -result : result;
      }

      function convert() {
        out.textContent = "";
        var radix = parseInt(base.value, 10);
        if (value.value.replace(/[\s_]/g, "").length > 5000) {
          status.className = "msg er";
          status.textContent = QT.t("Enter up to 5,000 digits at a time.");
          return;
        }
        var parsed = parseBase(value.value, radix);
        if (parsed === null) {
          status.className = "msg er";
          status.textContent = QT.t("That is not a valid base-") + radix + " " + QT.t("integer. Digits must be below ") + radix + QT.t(".");
          return;
        }
        var customBase = parseInt(custom.value, 10);
        if (!Number.isInteger(customBase) || customBase < 2 || customBase > 36) customBase = 7;
        status.className = "hint";
        status.textContent = QT.t("Value: ") + parsed.toString(10) + QT.t(" (arbitrary precision)");
        var rows = [
          ["Binary (2)", parsed.toString(2)],
          ["Octal (8)", parsed.toString(8)],
          ["Decimal (10)", parsed.toString(10)],
          ["Hexadecimal (16)", parsed.toString(16).toUpperCase()],
          ["Base 36", parsed.toString(36).toUpperCase()],
          ["Base " + customBase, parsed.toString(customBase).toUpperCase()]
        ];
        var list = E("div", { class: "hash-results" });
        rows.forEach(function (pair) {
          list.appendChild(E("div", { class: "hash-row" },
            E("span", { class: "hash-name" }, pair[0]),
            E("code", { class: "hash-value ltr", dir: "ltr" }, raw(pair[1])),
            copyButton(function () { return pair[1]; }, "Copy")
          ));
        });
        out.appendChild(list);
        out.appendChild(E("div", { class: "tool-actions" },
          copyButton(function () { return rows.map(function (r) { return r[0] + ": " + r[1]; }).join("\n"); }, "Copy all")
        ));
      }

      var debounced = QT.debounce(convert, 120);
      value.addEventListener("input", debounced);
      custom.addEventListener("input", debounced);
      [base, custom].forEach(function (node) { node.addEventListener("change", convert); });
      el.appendChild(row(F("Value", value), F("Input base", base), F("Custom base", custom)));
      el.appendChild(status);
      el.appendChild(out);
      convert();
    }
  });

  /* ------------------------------------------------------------------ *
   * QR code generator
   * ------------------------------------------------------------------ */
  QT.add({
    id: "qr-code-generator",
    name: "QR Code Generator",
    cat: "life",
    icon: "▩",
    added: "2026-11-30",
    updated: "2026-12-02",
    kw: "qr code generator, free qr code generator, qr code generator free, online qr code generator, qr code maker, free qr code maker, create a qr code, website url qr code, wifi qr code generator, wifi qr code, static qr code generator, text qr code, email qr code, phone qr code, sms qr code, vcard qr code, qr code png, qr code svg",
    desc: "Create free QR codes for website URLs, Wi-Fi, text, email, phone numbers and contact cards. Customize colors and download PNG or SVG.",
    intro: "Create a free QR code online for a website URL, Wi-Fi network, plain text, email, phone number, SMS message or contact card (vCard). Customize the colors, image size and error-correction level, then download a PNG or SVG. The QR code is generated in your browser; the information you enter is not uploaded to a QR service.",
    related: ["url-parser", "image-tool", "password-generator"],
    render: function (el) {
      var mode = E("select", {},
        E("option", { value: "url" }, QT.t("Website URL")),
        E("option", { value: "text" }, QT.t("Plain text")),
        E("option", { value: "wifi" }, QT.t("Wi-Fi network")),
        E("option", { value: "email" }, QT.t("Email")),
        E("option", { value: "phone" }, QT.t("Phone number")),
        E("option", { value: "sms" }, QT.t("SMS message")),
        E("option", { value: "vcard" }, QT.t("Contact card (vCard)"))
      );
      var primary = E("input", { type: "text", value: "https://example.com", "aria-label": "Main QR value" });
      var secondary = E("input", { type: "text" });
      var third = E("input", { type: "text" });
      var fourth = E("input", { type: "text" });
      var wifiSec = E("select", {},
        E("option", { value: "WPA" }, "WPA / WPA2 / WPA3"),
        E("option", { value: "WEP" }, "WEP"),
        E("option", { value: "nopass" }, QT.t("Open (no password)"))
      );
      var wifiHidden = E("input", { type: "checkbox", class: "checkbox" });
      var wifiExtras = E("div", { class: "row", hidden: true },
        F(QT.t("Security (WPA, WEP or nopass)"), wifiSec),
        E("div", { class: "field" }, E("label", { class: "check" }, wifiHidden, E("span", {}, QT.t("Hidden network"))))
      );
      var primaryWrap = F(QT.t("Website URL"), primary);
      var secondaryWrap = F(QT.t("Additional detail"), secondary);
      var thirdWrap = F(QT.t("Optional detail"), third);
      var fourthWrap = F(QT.t("Optional detail"), fourth);
      var size = E("input", { type: "number", min: "128", max: "1024", value: "320" });
      var level = E("select", {},
        E("option", { value: "L" }, "Low (7%)"),
        E("option", { value: "M", selected: true }, "Medium (15%)"),
        E("option", { value: "Q" }, "Quartile (25%)"),
        E("option", { value: "H" }, "High (30%)")
      );
      var dark = E("input", { type: "color", value: "#111827" });
      var light = E("input", { type: "color", value: "#ffffff" });
      var margin = E("input", { type: "number", min: "0", max: "10", value: "2" });
      var canvas = E("canvas", { class: "qr-canvas", "aria-label": "QR code preview" });
      var out = OUT();
      var contrastWarn = E("p", { class: "msg warn", hidden: true }, "Low contrast between foreground and background colours may make the QR code hard to scan.");
      var downloads = E("div", { class: "tool-actions" });
      var matrix = null;
      var runToken = 0;

      function field(wrap, input, label, placeholder, visible) {
        wrap.style.display = visible ? "" : "none";
        wrap.querySelector(".field-label").textContent = label;
        input.placeholder = placeholder ? QT.t(placeholder) : "";
        input.value = "";
      }
      function updateFields() {
        var type = mode.value;
        wifiExtras.hidden = type !== "wifi";
        if (type === "url") {
          field(primaryWrap, primary, QT.t("Website URL"), "https://example.com", true);
          primary.value = "https://example.com";
          field(secondaryWrap, secondary, QT.t("Additional detail"), "", false);
          field(thirdWrap, third, QT.t("Optional detail"), "", false);
          field(fourthWrap, fourth, QT.t("Optional detail"), "", false);
        } else if (type === "text") {
          field(primaryWrap, primary, QT.t("Text to encode"), "Enter any text", true);
          field(secondaryWrap, secondary, QT.t("Additional detail"), "", false);
          field(thirdWrap, third, QT.t("Optional detail"), "", false);
          field(fourthWrap, fourth, QT.t("Optional detail"), "", false);
        } else if (type === "wifi") {
          field(primaryWrap, primary, QT.t("Wi-Fi network name (SSID)"), "Network name", true);
          field(secondaryWrap, secondary, QT.t("Wi-Fi password"), "Password (leave blank for open network)", true);
          field(thirdWrap, third, QT.t("Security (WPA, WEP or nopass)"), "", false);
          field(fourthWrap, fourth, QT.t("Hidden network? Enter true or false"), "", false);
        } else if (type === "email") {
          field(primaryWrap, primary, QT.t("Email address"), "name@example.com", true);
          field(secondaryWrap, secondary, QT.t("Email subject"), "Subject (optional)", true);
          field(thirdWrap, third, QT.t("Email message"), "Message (optional)", true);
          field(fourthWrap, fourth, QT.t("Optional detail"), "", false);
        } else if (type === "phone") {
          field(primaryWrap, primary, QT.t("Phone number"), "+15551234567", true);
          field(secondaryWrap, secondary, QT.t("Additional detail"), "", false);
          field(thirdWrap, third, QT.t("Optional detail"), "", false);
          field(fourthWrap, fourth, QT.t("Optional detail"), "", false);
        } else if (type === "sms") {
          field(primaryWrap, primary, QT.t("Phone number"), "+15551234567", true);
          field(secondaryWrap, secondary, QT.t("SMS message"), "Message (optional)", true);
          field(thirdWrap, third, QT.t("Optional detail"), "", false);
          field(fourthWrap, fourth, QT.t("Optional detail"), "", false);
        } else {
          field(primaryWrap, primary, QT.t("Contact name"), "Full name", true);
          field(secondaryWrap, secondary, QT.t("Phone number"), "+15551234567", true);
          field(thirdWrap, third, QT.t("Email address"), "name@example.com", true);
          field(fourthWrap, fourth, QT.t("Organisation (optional)"), "Company or organisation", true);
        }
        render();
      }
      function escapeWifi(value) {
        return String(value || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/:/g, "\\:").replace(/"/g, '\\"');
      }
      function escapeVcard(value) {
        return String(value || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n").trim();
      }
      function payload() {
        var a = primary.value.trim(), b = secondary.value.trim(), c = third.value.trim(), d = fourth.value.trim();
        if (!a) return "";
        if (mode.value === "wifi") {
          var sec = wifiSec.value;
          var pass = sec === "nopass" ? "" : secondary.value;
          return "WIFI:T:" + sec + ";S:" + escapeWifi(a) + ";P:" + escapeWifi(pass) + ";H:" + (wifiHidden.checked ? "true" : "false") + ";;";
        }
        if (mode.value === "email") {
          var q = [];
          if (b) q.push("subject=" + encodeURIComponent(b));
          if (c) q.push("body=" + encodeURIComponent(c));
          return "mailto:" + a + (q.length ? "?" + q.join("&") : "");
        }
        if (mode.value === "phone") return "tel:" + a;
        if (mode.value === "sms") return "SMSTO:" + a + ":" + b;
        if (mode.value === "vcard") {
          var parts = a.split(/\s+/);
          var last = parts.length > 1 ? parts.pop() : "";
          var first = parts.join(" ");
          return [
            "BEGIN:VCARD", "VERSION:3.0",
            "N:" + escapeVcard(last) + ";" + escapeVcard(first) + ";;;",
            "FN:" + escapeVcard(a),
            b ? "TEL:" + escapeVcard(b) : "",
            c ? "EMAIL:" + escapeVcard(c) : "",
            d ? "ORG:" + escapeVcard(d) : "",
            "END:VCARD"
          ].filter(Boolean).join("\r\n");
        }
        return a;
      }
      function clearCanvas() {
        canvas.width = 0;
        canvas.height = 0;
      }
      function checkContrast() {
        var fg = QT.hexToRgb(dark.value);
        var bg = QT.hexToRgb(light.value);
        if (!fg || !bg) { contrastWarn.hidden = true; return; }
        var l1 = QT.relativeLuminance(fg);
        var l2 = QT.relativeLuminance(bg);
        var ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        contrastWarn.hidden = ratio >= 3.5;
      }
      function render() {
        var token = ++runToken;
        downloads.textContent = "";
        matrix = null;
        checkContrast();
        var content = payload();
        if (!content) { clearCanvas(); M(out, QT.t("Enter the information for your QR code."), "er"); return; }
        var byteLen = new TextEncoder().encode(content).length;
        if (byteLen > 1200) { clearCanvas(); M(out, QT.t("Keep the content under 1,200 characters so the QR code stays readable."), "er"); return; }
        QT.QRL().then(function (qrcode) {
          if (token !== runToken) return;
          try {
            if (qrcode.stringToBytesFuncs && qrcode.stringToBytesFuncs["UTF-8"]) {
              qrcode.stringToBytes = qrcode.stringToBytesFuncs["UTF-8"];
            }
            var qr = qrcode(0, level.value);
            qr.addData(content, "Byte");
            qr.make();
            var count = qr.getModuleCount();
            var quiet = Math.max(0, Math.min(10, parseInt(margin.value, 10) || 0));
            var pixels = Math.max(128, Math.min(1024, parseInt(size.value, 10) || 320));
            var cell = Math.max(1, Math.floor(pixels / (count + quiet * 2)));
            var total = cell * (count + quiet * 2);
            canvas.width = total;
            canvas.height = total;
            var ctx = canvas.getContext("2d");
            ctx.fillStyle = light.value;
            ctx.fillRect(0, 0, total, total);
            ctx.fillStyle = dark.value;
            for (var rowIdx = 0; rowIdx < count; rowIdx++) for (var colIdx = 0; colIdx < count; colIdx++) {
              if (qr.isDark(rowIdx, colIdx)) ctx.fillRect((colIdx + quiet) * cell, (rowIdx + quiet) * cell, cell, cell);
            }
            matrix = { qr: qr, count: count, quiet: quiet, total: total };
            M(out, QT.t("QR code ready") + " · " + count + " × " + count + " · " + total + " px", "ok");
            downloads.appendChild(E("button", { type: "button", class: "btn primary", onclick: function () {
              canvas.toBlob(function (blob) { if (blob) dl(blob, "qr-code.png"); }, "image/png");
            } }, QT.t("Download PNG")));
            downloads.appendChild(E("button", { type: "button", class: "btn", onclick: downloadSvg }, QT.t("Download SVG")));
          } catch (err) {
            clearCanvas();
            M(out, QT.t("This content is too long for this QR setting. Shorten it or choose a lower error-correction level."), "er");
          }
        }).catch(function (err) {
          if (token !== runToken) return;
          clearCanvas();
          M(out, err.message, "er");
        });
      }
      function downloadSvg() {
        if (!matrix) return;
        var qr = matrix.qr, count = matrix.count, quiet = matrix.quiet, view = count + quiet * 2;
        var px = matrix.total || 320;
        var parts = ['<svg xmlns="http://www.w3.org/2000/svg" width="' + px + '" height="' + px + '" viewBox="0 0 ' + view + " " + view + '" shape-rendering="crispEdges">'];
        parts.push('<rect width="' + view + '" height="' + view + '" fill="' + light.value + '"/>');
        parts.push('<path fill="' + dark.value + '" d="');
        for (var rowIdx = 0; rowIdx < count; rowIdx++) for (var colIdx = 0; colIdx < count; colIdx++) {
          if (qr.isDark(rowIdx, colIdx)) parts.push("M" + (colIdx + quiet) + " " + (rowIdx + quiet) + "h1v1h-1z");
        }
        parts.push('"/></svg>');
        dl(new Blob([parts.join("")], { type: "image/svg+xml" }), "qr-code.svg");
      }
      mode.addEventListener("change", updateFields);
      [primary, secondary, third, fourth].forEach(function (node) { node.addEventListener("input", QT.debounce(render, 250)); });
      [size, level, dark, light, margin, wifiSec, wifiHidden].forEach(function (node) {
        node.addEventListener("input", QT.debounce(render, 200));
        node.addEventListener("change", render);
      });
      el.appendChild(F(QT.t("QR code type"), mode));
      el.appendChild(primaryWrap); el.appendChild(secondaryWrap); el.appendChild(thirdWrap); el.appendChild(fourthWrap); el.appendChild(wifiExtras);
      el.appendChild(E("div", { class: "row four" }, F(QT.t("Size (px)"), size), F(QT.t("Error correction"), level), F(QT.t("Foreground"), dark), F(QT.t("Background"), light)));
      el.appendChild(row(F(QT.t("Quiet zone (modules)"), margin)));
      el.appendChild(E("div", { class: "tool-actions" }, E("button", { type: "button", class: "btn", onclick: render }, QT.t("Generate QR code"))));
      el.appendChild(contrastWarn);
      el.appendChild(out);
      el.appendChild(E("div", { class: "qr-wrap" }, canvas));
      el.appendChild(downloads);
      updateFields();
    }
  });
})();

/*!
 * Part 2: calculators and date/time tools.
 */
(function () {
  "use strict";
  var QT = window.QT;
  var E = QT.E, F = QT.F, OUT = QT.OUT, M = QT.M, num = QT.num, nf = QT.nf, raw = QT.raw;
  var row = QT.row, stats = QT.stats, kv = QT.kv, copyButton = QT.copyButton;

  /* ------------------------------------------------------------------ *
   * BMI
   * ------------------------------------------------------------------ */
  QT.add({
    id: "bmi-calculator",
    name: "BMI Calculator",
    cat: "calc",
    icon: "⚖️",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "bmi calculator, body mass index, healthy weight, weight range",
    desc: "Calculate body mass index from height and weight, with the WHO category and a healthy range.",
    intro: "BMI is a quick screening number: weight in kilograms divided by height in metres squared. It does not measure body fat or fitness, and it is less reliable for athletes, older adults, pregnancy and children. Use it as one signal, not a diagnosis.",
    related: ["percentage-calculator", "unit-converter", "statistics-calculator"],
    render: function (el) {
      var metric = true;
      var heightCm = E("input", { type: "number", min: "1", max: "300", step: "any", value: "175" });
      var weightKg = E("input", { type: "number", min: "1", max: "500", step: "any", value: "70" });
      var feet = E("input", { type: "number", min: "0", max: "9", step: "1", value: "5" });
      var inches = E("input", { type: "number", min: "0", max: "100", step: "any", value: "9" });
      var pounds = E("input", { type: "number", min: "1", max: "1100", step: "any", value: "154" });
      var out = E("div", { class: "result-block", "aria-live": "polite" });
      var metricFields = row(F("Height (cm)", heightCm), F("Weight (kg)", weightKg));
      var imperialFields = row(F("Height (ft)", feet), F("Height (in)", inches), F("Weight (lb)", pounds));
      imperialFields.hidden = true;

      var toggle = E("div", { class: "segmented" });
      [["Metric", true], ["Imperial", false]].forEach(function (pair) {
        var button = E("button", { type: "button", class: "segment" + (pair[1] ? " is-active" : ""), "aria-pressed": pair[1] ? "true" : "false", onclick: function () {
          if (metric === pair[1]) return;
          if (pair[1]) {
            var ftV = num(feet.value) || 0, inV = num(inches.value) || 0, lbV = num(pounds.value);
            if (ftV * 12 + inV > 0) heightCm.value = String(Math.round((ftV * 12 + inV) * 2.54 * 10) / 10);
            if (lbV !== null && lbV > 0) weightKg.value = String(Math.round(lbV * 0.45359237 * 10) / 10);
          } else {
            var cmV = num(heightCm.value), kgV = num(weightKg.value);
            if (cmV !== null && cmV > 0) {
              var totalIn = cmV / 2.54;
              var ftOut = Math.floor(totalIn / 12);
              var inOut = Math.round((totalIn - ftOut * 12) * 10) / 10;
              if (inOut >= 12) { ftOut += 1; inOut = 0; }
              feet.value = String(ftOut);
              inches.value = String(inOut);
            }
            if (kgV !== null && kgV > 0) pounds.value = String(Math.round(kgV / 0.45359237 * 10) / 10);
          }
          metric = pair[1];
          Array.prototype.forEach.call(toggle.children, function (child) {
            child.classList.remove("is-active");
            child.setAttribute("aria-pressed", "false");
          });
          button.classList.add("is-active");
          button.setAttribute("aria-pressed", "true");
          metricFields.hidden = !metric;
          imperialFields.hidden = metric;
          calculate();
        } }, pair[0]);
        toggle.appendChild(button);
      });

      function calculate() {
        var kg, metres;
        if (metric) {
          var cm = num(heightCm.value), weight = num(weightKg.value);
          if (cm === null || weight === null || cm <= 0 || weight <= 0) { out.textContent = ""; out.appendChild(E("p", { class: "msg er" }, "Enter positive height and weight values.")); return; }
          metres = cm / 100; kg = weight;
        } else {
          var ft = num(feet.value), inch = num(inches.value), lb = num(pounds.value);
          if (ft === null) ft = 0;
          if (inch === null) inch = 0;
          var totalInches = ft * 12 + inch;
          if (ft < 0 || inch < 0 || totalInches <= 0 || lb === null || lb <= 0) {
            out.textContent = ""; out.appendChild(E("p", { class: "msg er" }, "Enter positive height and weight values.")); return;
          }
          metres = totalInches * 0.0254;
          kg = lb * 0.45359237;
        }
        var bmi = kg / (metres * metres);
        var roundedBmi = Math.round(bmi * 10) / 10;
        var category = roundedBmi < 18.5 ? "Underweight" : roundedBmi < 25 ? "Healthy weight" : roundedBmi < 30 ? "Overweight" : "Obesity";
        var tone = roundedBmi < 18.5 ? "warn" : roundedBmi < 25 ? "good" : roundedBmi < 30 ? "warn" : "bad";
        var low = 18.5 * metres * metres;
        var high = 24.9 * metres * metres;
        out.textContent = "";
        out.appendChild(E("p", { class: "big-result" }, nf(roundedBmi, 1)));
        out.appendChild(E("p", { class: "pill " + tone }, QT.t(category) + " · " + QT.t("WHO adult classification")));
        out.appendChild(kv([
          ["Healthy weight range", (metric ? nf(low, 1) + "–" + nf(high, 1) + " kg" : nf(low / 0.45359237, 1) + "–" + nf(high / 0.45359237, 1) + " lb")],
          ["Height used", nf(metres, 2) + " m"],
          ["Weight used", nf(kg, 1) + " kg"]
        ], "compact"));
      }

      [heightCm, weightKg, feet, inches, pounds].forEach(function (node) { node.addEventListener("input", calculate); });
      el.appendChild(toggle);
      el.appendChild(metricFields);
      el.appendChild(imperialFields);
      el.appendChild(out);
      el.appendChild(E("p", { class: "hint" }, "BMI is a screening tool, not medical advice. Athletes can read as overweight and older adults can read as healthy with low muscle mass. Talk to a clinician about your own health."));
      calculate();
    }
  });

  /* ------------------------------------------------------------------ *
   * Statistics
   * ------------------------------------------------------------------ */
  QT.add({
    id: "statistics-calculator",
    name: "Statistics Calculator",
    cat: "calc",
    icon: "Σ",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "statistics calculator, mean median mode, standard deviation, variance, quartiles",
    desc: "Calculate mean, median, mode, range, variance, standard deviation and quartiles.",
    intro: "Paste a list of numbers separated by commas, spaces or new lines. The calculator reports the centre and spread of the data, including both sample and population standard deviation, and shows the sorted values it used so you can check for typos.",
    related: ["percentage-calculator", "scientific-calculator", "random-number-generator"],
    render: function (el) {
      var input = E("textarea", { class: "area ltr", dir: "ltr", placeholder: "12, 15, 11, 19, 24, 15" });
      var out = E("div", { class: "result-block", "aria-live": "polite" });
      var note = E("p", { class: "hint", "aria-live": "polite" });
      var lastSummary = [];

      function quantile(sorted, q) {
        var position = (sorted.length - 1) * q;
        var base = Math.floor(position);
        var rest = position - base;
        return sorted[base] + (sorted[base + 1] !== undefined ? rest * (sorted[base + 1] - sorted[base]) : 0);
      }

      function calculate() {
        out.textContent = "";
        lastSummary = [];
        note.className = "hint";
        var rawText = input.value.trim()
          .replace(/[٠-٩]/g, function (digit) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)); })
          .replace(/[۰-۹]/g, function (digit) { return String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)); })
          .replace(/[٫]/g, ".").replace(/[٬]/g, "").replace(/[،]/g, ",");
        var tokens = rawText ? rawText.split(/[;,\s]+/).filter(Boolean) : [];
        var numberPattern = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
        if (!tokens.length) { note.textContent = QT.t("Enter at least one number."); return; }
        if (tokens.some(function (token) { return !numberPattern.test(token) || !isFinite(Number(token)); })) {
          note.className = "msg er";
          note.textContent = QT.t("Use valid numbers separated by commas, spaces or new lines. Use a dot for decimals.");
          return;
        }
        var numbers = tokens.map(Number);
        var sorted = numbers.slice().sort(function (a, b) { return a - b; });
        var count = numbers.length;
        var sum = numbers.reduce(function (a, b) { return a + b; }, 0);
        var mean = sum / count;
        var median = count % 2 ? sorted[(count - 1) / 2] : (sorted[count / 2 - 1] + sorted[count / 2]) / 2;
        var counts = Object.create(null);
        var maxCount = 0;
        var distinct = 0;
        numbers.forEach(function (n) {
          var key = String(n);
          if (!counts[key]) distinct += 1;
          counts[key] = (counts[key] || 0) + 1;
          if (counts[key] > maxCount) maxCount = counts[key];
        });
        var modes = Object.keys(counts)
          .filter(function (k) { return counts[k] === maxCount; })
          .map(Number)
          .sort(function (a, b) { return a - b; });
        var noMode = maxCount === 1 || (modes.length === distinct && distinct > 1);
        var modeText = noMode ? QT.t("none") : modes.map(function (value) { return nf(value, 6); }).join(QT.t(", "));
        var sqDiff = numbers.reduce(function (a, b) { return a + Math.pow(b - mean, 2); }, 0);
        var variancePopulation = sqDiff / count;
        var varianceSample = count > 1 ? sqDiff / (count - 1) : null;
        var q1 = quantile(sorted, 0.25);
        var q3 = quantile(sorted, 0.75);
        var iqr = q3 - q1;

        var topStats = [
          ["Count", nf(count)],
          ["Sum", nf(sum, 6)],
          ["Mean", nf(mean, 6)],
          ["Median", nf(median, 6)],
          ["Mode", modeText],
          ["Range", nf(sorted[count - 1] - sorted[0], 6)]
        ];
        var detailRows = [
          ["Minimum", nf(sorted[0], 6)],
          ["Maximum", nf(sorted[count - 1], 6)],
          ["Q1 (25th percentile)", nf(q1, 6)],
          ["Q3 (75th percentile)", nf(q3, 6)],
          ["Interquartile range", nf(iqr, 6)],
          ["Population variance", nf(variancePopulation, 6)],
          ["Sample variance", varianceSample === null ? "—" : nf(varianceSample, 6)],
          ["Population standard deviation", nf(Math.sqrt(variancePopulation), 6)],
          ["Sample standard deviation", varianceSample === null ? "—" : nf(Math.sqrt(varianceSample), 6)],
          ["Outlier fence (1.5 × IQR)", nf(q1 - 1.5 * iqr, 4) + " – " + nf(q3 + 1.5 * iqr, 4)]
        ];
        lastSummary = topStats.concat(detailRows).map(function (r) { return QT.t(r[0]) + ": " + r[1]; });
        out.appendChild(stats(topStats));
        out.appendChild(kv(detailRows, "compact"));
        var previewSorted = sorted.slice(0, 100).map(function (value) { return nf(value, 6); }).join(QT.t(", "));
        note.textContent = QT.t("Sorted values: ") + previewSorted + (sorted.length > 100 ? " … (+" + nf(sorted.length - 100, 0) + ")" : "");
      }

      input.addEventListener("input", QT.debounce(calculate, 200));
      el.appendChild(F("Numbers", input, "Commas, spaces or new lines all work."));
      el.appendChild(note);
      el.appendChild(out);
      el.appendChild(E("div", { class: "tool-actions" }, copyButton(function () { return lastSummary.join("\n"); }, "Copy results")));
      calculate();
    }
  });

  /* ------------------------------------------------------------------ *
   * Fractions
   * ------------------------------------------------------------------ */
  QT.add({
    id: "fraction-calculator",
    name: "Fraction Calculator",
    cat: "calc",
    icon: "½",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "fraction calculator, add fractions, simplify fraction, mixed number, divide fractions",
    desc: "Add, subtract, multiply and divide fractions, then simplify the answer or show it as a mixed number.",
    intro: "Enter the numerator and denominator of two fractions and choose an operation. The answer is reduced to its simplest form, with a mixed number and a decimal alongside so you can check it against your own working.",
    related: ["percentage-calculator", "unit-converter", "statistics-calculator"],
    render: function (el) {
      var a = E("input", { type: "number", step: "1", value: "1" });
      var b = E("input", { type: "number", step: "1", value: "2" });
      var op = E("select", {},
        E("option", { value: "+" }, "+ add"),
        E("option", { value: "-" }, "− subtract"),
        E("option", { value: "*" }, "× multiply"),
        E("option", { value: "/" }, "÷ divide")
      );
      var c = E("input", { type: "number", step: "1", value: "1" });
      var d = E("input", { type: "number", step: "1", value: "3" });
      var out = E("div", { class: "result-block", "aria-live": "polite" });
      var lastResult = "";

      function bigGcd(x, y) {
        x = x < 0n ? -x : x;
        y = y < 0n ? -y : y;
        while (y !== 0n) { var t = y; y = x % y; x = t; }
        return x === 0n ? 1n : x;
      }

      function calculate() {
        out.textContent = "";
        lastResult = "";
        var n1 = num(a.value), d1 = num(b.value), n2 = num(c.value), d2 = num(d.value);
        if (n1 === null || d1 === null || n2 === null || d2 === null) { out.appendChild(E("p", { class: "hint" }, "Fill in all four fields.")); return; }
        if (d1 === 0 || d2 === 0) { out.appendChild(E("p", { class: "msg er" }, "A denominator cannot be zero.")); return; }
        if (!Number.isSafeInteger(n1) || !Number.isSafeInteger(d1) || !Number.isSafeInteger(n2) || !Number.isSafeInteger(d2)) {
          out.appendChild(E("p", { class: "msg er" }, "Enter whole numbers within the safe integer range."));
          return;
        }
        var bn1 = BigInt(n1), bd1 = BigInt(d1), bn2 = BigInt(n2), bd2 = BigInt(d2);
        var numerator, denominator;
        if (op.value === "+") { numerator = bn1 * bd2 + bn2 * bd1; denominator = bd1 * bd2; }
        else if (op.value === "-") { numerator = bn1 * bd2 - bn2 * bd1; denominator = bd1 * bd2; }
        else if (op.value === "*") { numerator = bn1 * bn2; denominator = bd1 * bd2; }
        else {
          if (bn2 === 0n) { out.appendChild(E("p", { class: "msg er" }, "Cannot divide by a fraction whose numerator is zero.")); return; }
          numerator = bn1 * bd2; denominator = bd1 * bn2;
        }
        if (denominator < 0n) { numerator = -numerator; denominator = -denominator; }
        var divisor = bigGcd(numerator, denominator);
        var simpleNum = numerator / divisor;
        var simpleDen = denominator / divisor;
        var decimal = Number(simpleNum) / Number(simpleDen);
        if (Object.is(decimal, -0)) decimal = 0;
        var whole = simpleNum / simpleDen;
        var rem = simpleNum % simpleDen;
        if (rem < 0n) rem = -rem;
        var fracStr = simpleDen === 1n ? simpleNum.toString() : simpleNum.toString() + "/" + simpleDen.toString();
        var mixedStr = simpleDen === 1n ? simpleNum.toString() : whole !== 0n ? whole.toString() + " " + rem.toString() + "/" + simpleDen.toString() : fracStr;
        lastResult = fracStr;
        out.appendChild(E("p", { class: "big-result ltr", dir: "ltr" }, raw(fracStr)));
        out.appendChild(kv([
          ["Decimal", isFinite(decimal) ? nf(decimal, 10) : "—"],
          ["Mixed number", raw(mixedStr)],
          ["Percentage", isFinite(decimal) ? nf(decimal * 100, 4) + "%" : "—"]
        ], "compact"));
      }

      [a, b, c, d, op].forEach(function (node) {
        node.addEventListener("input", calculate);
        node.addEventListener("change", calculate);
      });
      el.appendChild(E("div", { class: "fraction-row" },
        E("div", { class: "fraction" }, F("Numerator", a), E("span", { class: "fraction-line" }), F("Denominator", b)),
        F("Operation", op),
        E("div", { class: "fraction" }, F("Numerator", c), E("span", { class: "fraction-line" }), F("Denominator", d))
      ));
      el.appendChild(out);
      el.appendChild(E("div", { class: "tool-actions" }, copyButton(function () { return lastResult; }, "Copy result")));
      calculate();
    }
  });

  /* ------------------------------------------------------------------ *
   * Random numbers
   * ------------------------------------------------------------------ */
  QT.add({
    id: "random-number-generator",
    name: "Random Number Generator",
    cat: "calc",
    icon: "🎲",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "random number generator, random integer, lottery numbers, secure random",
    desc: "Generate random integers in a range, with optional unique values and sorting.",
    intro: "Pick a minimum, a maximum and how many numbers you need. Randomness comes from crypto.getRandomValues rather than Math.random, so the result is suitable for draws and sampling. Choose unique values for lottery-style picks without repeats.",
    related: ["random-picker", "statistics-calculator", "password-generator"],
    render: function (el) {
      var min = E("input", { type: "number", step: "1", value: "1" });
      var max = E("input", { type: "number", step: "1", value: "100" });
      var count = E("input", { type: "number", min: "1", max: "1000", step: "1", value: "6" });
      var unique = E("input", { type: "checkbox", class: "checkbox" });
      unique.checked = true;
      var sorted = E("input", { type: "checkbox", class: "checkbox" });
      var out = E("div", { class: "number-grid", "aria-live": "polite" });
      var lastNumbers = [];

      function randomInt(low, high) {
        if (typeof crypto === "undefined" || !crypto.getRandomValues) return null;
        var range = high - low + 1;
        if (!Number.isSafeInteger(low) || !Number.isSafeInteger(high) || !Number.isSafeInteger(range) || range < 1 || range > 4294967296) return null;
        var buffer = new Uint32Array(1);
        var limit = Math.floor(4294967296 / range) * range;
        var value;
        do { crypto.getRandomValues(buffer); value = buffer[0]; } while (value >= limit);
        return low + (value % range);
      }

      function generate() {
        out.textContent = "";
        lastNumbers = [];
        if (typeof crypto === "undefined" || !crypto.getRandomValues) {
          out.appendChild(E("p", { class: "msg er" }, "Secure randomness is not available in this browser."));
          return;
        }
        var low = num(min.value), high = num(max.value), amount = num(count.value);
        if (low === null || high === null) { out.appendChild(E("p", { class: "hint" }, "Enter a minimum and a maximum.")); return; }
        if (!Number.isInteger(low) || !Number.isInteger(high)) {
          out.appendChild(E("p", { class: "msg er" }, "Enter whole numbers for minimum and maximum."));
          return;
        }
        if (high < low) { out.appendChild(E("p", { class: "msg er" }, "The maximum must be at least the minimum.")); return; }
        var range = high - low + 1;
        if (!Number.isSafeInteger(low) || !Number.isSafeInteger(high) || !Number.isSafeInteger(range) || range > 4294967296) {
          out.appendChild(E("p", { class: "msg er" }, "Enter whole numbers within a range no larger than 4,294,967,296."));
          return;
        }
        if (amount === null || !Number.isInteger(amount) || amount < 1 || amount > 1000) {
          out.appendChild(E("p", { class: "msg er" }, "Choose between 1 and 1,000 numbers."));
          return;
        }
        if (unique.checked && amount > range) {
          out.appendChild(E("p", { class: "msg er" }, QT.t("There are only ") + nf(range, 0) + QT.t(" different numbers in that range.")));
          return;
        }
        var result = [];
        if (unique.checked && range <= 20000 && amount > range / 2) {
          // Partial Fisher-Yates for dense unique ranges
          var pool = [];
          for (var p = 0; p < range; p++) pool.push(low + p);
          for (var i = 0; i < amount; i++) {
            var pick = randomInt(i, range - 1);
            var tmp = pool[i]; pool[i] = pool[pick]; pool[pick] = tmp;
            result.push(pool[i]);
          }
        } else {
          var seen = Object.create(null);
          while (result.length < amount) {
            var value = randomInt(low, high);
            if (value === null) { out.appendChild(E("p", { class: "msg er" }, "The result is too large to calculate safely.")); return; }
            if (unique.checked) {
              if (seen[value]) continue;
              seen[value] = true;
            }
            result.push(value);
          }
        }
        if (sorted.checked) result.sort(function (x, y) { return x - y; });
        lastNumbers = result;
        result.forEach(function (value) { out.appendChild(E("span", { class: "number-chip" }, nf(value, 0))); });
      }

      [min, max, count].forEach(function (node) { node.addEventListener("input", QT.debounce(generate, 150)); });
      [unique, sorted].forEach(function (node) { node.addEventListener("change", generate); });
      el.appendChild(E("div", { class: "row four" }, F("Minimum", min), F("Maximum", max), F("How many", count)));
      el.appendChild(E("div", { class: "check-row" },
        E("label", { class: "check" }, unique, E("span", {}, "Unique values")),
        E("label", { class: "check" }, sorted, E("span", {}, "Sort from low to high"))
      ));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: generate }, "Generate"),
        copyButton(function () { return lastNumbers.join(", "); }, "Copy numbers")
      ));
      el.appendChild(out);
      generate();
    }
  });

  /* ------------------------------------------------------------------ *
   * Scientific calculator
   * ------------------------------------------------------------------ */
  QT.add({
    id: "scientific-calculator",
    name: "Scientific Calculator",
    cat: "calc",
    icon: "√",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "scientific calculator, expression calculator, trigonometry, logarithm, square root, factorial",
    desc: "Evaluate mathematical expressions with trigonometry, logarithms, powers and factorials.",
    intro: "Type an expression such as sqrt(2) * sin(30) or 2^10 and press Enter. The parser understands the usual precedence rules, parentheses, constants (pi, e) and functions (sin, cos, tan, asin, acos, atan, sqrt, cbrt, ln, log, log2, exp, abs, round, floor, ceil). Nothing is evaluated with eval, so pasted formulas cannot run code.",
    related: ["percentage-calculator", "statistics-calculator", "unit-converter"],
    render: function (el) {
      var input = E("input", { class: "input code ltr", dir: "ltr", placeholder: "e.g. 2^10 + sqrt(144)" });
      var output = E("p", { class: "big-result ltr", dir: "ltr", "aria-live": "polite" }, "—");
      var note = E("p", { class: "hint", "aria-live": "polite" });
      var degrees = E("input", { type: "checkbox", class: "checkbox" });
      degrees.checked = true;
      var history = E("ol", { class: "history" });
      var historyItems = [];
      var lastValue = "";

      function snapZero(v) { return Math.abs(v) < 1e-12 ? 0 : v; }
      var FUNCS = {
        sin: function (x) {
          if (degrees.checked && x % 180 === 0) return 0;
          return snapZero(Math.sin(degrees.checked ? x * Math.PI / 180 : x));
        },
        cos: function (x) {
          if (degrees.checked && Math.abs(x % 180) === 90) return 0;
          return snapZero(Math.cos(degrees.checked ? x * Math.PI / 180 : x));
        },
        tan: function (x) {
          if (degrees.checked && Math.abs(x % 180) === 90) throw new Error(QT.t("Tangent is undefined at this angle."));
          var rad = degrees.checked ? x * Math.PI / 180 : x;
          if (Math.abs(Math.cos(rad)) < 1e-12) throw new Error(QT.t("Tangent is undefined at this angle."));
          return snapZero(Math.tan(rad));
        },
        asin: function (x) { return degrees.checked ? Math.asin(x) * 180 / Math.PI : Math.asin(x); },
        acos: function (x) { return degrees.checked ? Math.acos(x) * 180 / Math.PI : Math.acos(x); },
        atan: function (x) { return degrees.checked ? Math.atan(x) * 180 / Math.PI : Math.atan(x); },
        sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs,
        ln: Math.log, log: Math.log10, log10: Math.log10, log2: Math.log2, exp: Math.exp,
        round: Math.round, floor: Math.floor, ceil: Math.ceil, sign: Math.sign
      };

      function factorial(n) {
        if (n < 0 || !Number.isInteger(n)) throw new Error(QT.t("Factorial needs a whole number of 0 or more."));
        if (n > 170) throw new Error(QT.t("Factorial is too large to show (maximum 170!)."));
        var result = 1;
        for (var i = 2; i <= n; i++) result *= i;
        return result;
      }

      function tokenize(source) {
        var tokens = [];
        var i = 0;
        while (i < source.length) {
          var ch = source[i];
          if (/\s/.test(ch)) { i += 1; continue; }
          if (/[0-9.]/.test(ch)) {
            var start = i;
            while (i < source.length && /[0-9.]/.test(source[i])) i += 1;
            var baseLiteral = source.slice(start, i);
            if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(baseLiteral)) {
              throw new Error(QT.t("Malformed number:") + " " + baseLiteral);
            }
            if (source[i] === "e" || source[i] === "E") {
              var expStart = i;
              var j = i + 1;
              if (source[j] === "+" || source[j] === "-") j += 1;
              var digitStart = j;
              while (j < source.length && /[0-9]/.test(source[j])) j += 1;
              if (j === digitStart) {
                throw new Error(QT.t("Malformed number:") + " " + source.slice(start, Math.min(source.length, expStart + 3)));
              }
              i = j;
            }
            var literal = source.slice(start, i);
            var parsed = Number(literal);
            if (!isFinite(parsed)) throw new Error(QT.t("The result is not a finite number."));
            tokens.push({ type: "num", value: parsed });
            continue;
          }
          if (/[a-zA-Z]/.test(ch)) {
            var nameStart = i;
            while (i < source.length && /[a-zA-Z0-9_]/.test(source[i])) i += 1;
            tokens.push({ type: "id", value: source.slice(nameStart, i).toLowerCase() });
            continue;
          }
          if ("+-*/^%!(),".indexOf(ch) !== -1) {
            tokens.push({ type: ch });
            i += 1;
            continue;
          }
          throw new Error(QT.t("Unexpected character:") + " " + ch);
        }
        return tokens;
      }

      function evaluate(source) {
        var tokens = tokenize(source);
        var position = 0;
        function peek() { return tokens[position]; }
        function eat(type) { if (peek() && peek().type === type) { position += 1; return true; } return false; }
        function expect(type) { if (!eat(type)) throw new Error(QT.t("Expected") + " “" + type + "”."); }
        function primary() {
          var token = peek();
          if (!token) throw new Error(QT.t("The expression ends too early."));
          if (token.type === "num") { position += 1; return token.value; }
          if (token.type === "(") { position += 1; var value = expression(); expect(")"); return value; }
          if (token.type === "id") {
            position += 1;
            if (token.value === "pi") return Math.PI;
            if (token.value === "e") return Math.E;
            if (token.value === "tau") return Math.PI * 2;
            var fn = FUNCS[token.value];
            if (!fn) throw new Error(QT.t("Unknown name:") + " " + token.value);
            var argument;
            if (eat("(")) { argument = expression(); expect(")"); }
            else argument = unary();
            var result = fn(argument);
            if (!isFinite(result)) throw new Error(QT.t("The result is not a finite number."));
            return result;
          }
          throw new Error(QT.t("Unexpected token:") + " " + (token.value || token.type));
        }
        function postfix() {
          var value = primary();
          while (true) {
            if (eat("!")) value = factorial(value);
            else if (eat("%")) value = value / 100;
            else break;
          }
          return value;
        }
        function power() {
          var base = postfix();
          if (eat("^")) return Math.pow(base, unary());
          return base;
        }
        function unary() {
          if (eat("-")) return -unary();
          if (eat("+")) return unary();
          return power();
        }
        function term() {
          var value = unary();
          while (peek() && (peek().type === "*" || peek().type === "/" || peek().type === "id" || peek().type === "(" || peek().type === "num")) {
            if (eat("*")) value *= unary();
            else if (eat("/")) {
              var divisor = unary();
              if (divisor === 0) throw new Error(QT.t("Division by zero."));
              value /= divisor;
            } else value *= unary();
          }
          return value;
        }
        function expression() {
          var value = term();
          while (peek() && (peek().type === "+" || peek().type === "-")) {
            if (eat("+")) value += term();
            else { eat("-"); value -= term(); }
          }
          return value;
        }
        var result = expression();
        if (position < tokens.length) throw new Error(QT.t("Unexpected token:") + " " + (tokens[position].value || tokens[position].type));
        return result;
      }

      function calculate() {
        var source = input.value.trim();
        if (!source) {
          lastValue = "";
          output.textContent = "—";
          note.className = "hint";
          note.textContent = "";
          return;
        }
        try {
          var result = evaluate(source);
          if (!isFinite(result)) throw new Error(QT.t("The result is not a finite number."));
          var pretty = Number(result.toPrecision(12));
          if (Object.is(pretty, -0)) pretty = 0;
          lastValue = String(pretty);
          output.textContent = lastValue;
          note.className = "hint";
          note.textContent = QT.t("= ") + nf(Number(result), 12);
        } catch (err) {
          lastValue = "";
          output.textContent = "—";
          note.className = "msg er";
          note.textContent = err.message;
        }
      }

      function commit() {
        var source = input.value.trim();
        if (!source) return;
        try {
          var result = evaluate(source);
          if (!isFinite(result)) return;
          var pretty = Number(result.toPrecision(12));
          historyItems.unshift({ expr: source, display: source + " = " + pretty });
          historyItems = historyItems.slice(0, 8);
          history.textContent = "";
          historyItems.forEach(function (item) {
            history.appendChild(E("li", {},
              E("button", { type: "button", class: "history-btn ltr", dir: "ltr", onclick: function () { input.value = item.expr; calculate(); } }, raw(item.display))
            ));
          });
        } catch (err) { /* the error is already shown under the input */ }
      }

      input.addEventListener("input", QT.debounce(calculate, 120));
      input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") { event.preventDefault(); calculate(); commit(); }
      });
      degrees.addEventListener("change", calculate);

      el.appendChild(F("Expression", input, "Use * for multiplication, ^ for powers, ! for factorial and % for percent."));
      el.appendChild(E("div", { class: "chips" }, ["sqrt(2)", "sin(30)", "2^10", "log(1000)", "(3+4)*5", "5!"].map(function (example) {
        return E("button", { type: "button", class: "chip ltr", dir: "ltr", onclick: function () { input.value = example; calculate(); } }, raw(example));
      })));
      el.appendChild(E("label", { class: "check" }, degrees, E("span", {}, "Trigonometry in degrees (uncheck for radians)")));
      el.appendChild(output);
      el.appendChild(note);
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: function () { calculate(); commit(); } }, "Calculate"),
        copyButton(function () { return lastValue; }, "Copy result"),
        E("button", { type: "button", class: "btn ghost", onclick: function () { input.value = ""; lastValue = ""; output.textContent = "—"; note.className = "hint"; note.textContent = ""; history.textContent = ""; historyItems = []; } }, "Clear history")
      ));
      el.appendChild(E("h3", {}, "History"));
      el.appendChild(history);
    }
  });

  /* ------------------------------------------------------------------ *
   * Days until
   * ------------------------------------------------------------------ */
  QT.add({
    id: "days-until",
    name: "Days Until Date",
    cat: "time",
    icon: "⏳",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "days until, countdown to date, days between today and date, event countdown",
    desc: "Count the days, hours and minutes until any date, with a live countdown.",
    intro: "Choose a future date — a holiday, a deadline, a birthday — and see exactly how long is left. The countdown updates every second, and the same page tells you how many weeks and weekdays remain.",
    related: ["age-calculator", "date-calculator", "business-days"],
    render: function (el) {
      var date = E("input", { type: "text", class: "ltr", dir: "ltr", inputmode: "numeric", placeholder: "MM/DD/YYYY", maxlength: "10", autocomplete: "off", "aria-label": "Target date (MM/DD/YYYY)" });
      var label = E("input", { placeholder: "What are you counting down to? (optional)", maxlength: "80" });
      var out = E("div", { class: "countdown" });
      var detail = E("div", { class: "result-block" });
      var timer = 0;

      function formatUsDate(d) {
        return String(d.getMonth() + 1).padStart(2, "0") + "/" +
          String(d.getDate()).padStart(2, "0") + "/" + d.getFullYear();
      }
      var nextYear = new Date();
      nextYear.setFullYear(nextYear.getFullYear() + 1);
      date.value = formatUsDate(nextYear);

      function parseTarget() {
        var text = String(date.value || "").trim();
        var match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(text);
        var y, m, d;
        if (match) {
          m = +match[1] - 1;
          d = +match[2];
          y = +match[3];
        } else {
          match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
          if (!match) return null;
          y = +match[1];
          m = +match[2] - 1;
          d = +match[3];
        }
        var utc = Date.UTC(y, m, d);
        var check = new Date(utc);
        if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m || check.getUTCDate() !== d) return null;
        var localEnd = new Date(0);
        localEnd.setFullYear(y, m, d);
        localEnd.setHours(23, 59, 59, 999);
        return { utc: utc, localEnd: localEnd.getTime() };
      }

      // O(1) weekday count between two UTC midnight timestamps (exclusive of start, inclusive of end)
      function countWeekdays(startUtc, endUtc) {
        var low = Math.min(startUtc, endUtc);
        var high = Math.max(startUtc, endUtc);
        var totalDays = Math.round((high - low) / 86400000);
        if (totalDays <= 0) return 0;
        var fullWeeks = Math.floor(totalDays / 7);
        var rem = totalDays % 7;
        var startDow = new Date(low).getUTCDay();
        var extra = 0;
        for (var i = 1; i <= rem; i++) {
          var dow = (startDow + i) % 7;
          if (dow !== 0 && dow !== 6) extra += 1;
        }
        return fullWeeks * 5 + extra;
      }

      function render() {
        clearInterval(timer);
        out.textContent = "";
        detail.textContent = "";
        var info = parseTarget();
        if (!info) { out.appendChild(E("p", { class: "hint" }, "Choose a date.")); return; }
        var target = info.localEnd;
        var nowDate = new Date();
        var todayUtc = Date.UTC(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate());
        var now = nowDate.getTime();
        var diff = target - now;
        var past = diff < 0;
        var abs = Math.abs(diff);
        var days = Math.floor(abs / 86400000);
        var hours = Math.floor(abs / 3600000) % 24;
        var minutes = Math.floor(abs / 60000) % 60;
        var seconds = Math.floor(abs / 1000) % 60;
        var calendarDays = Math.abs(Math.round((info.utc - todayUtc) / 86400000));
        var eventName = label.value.trim() || QT.t("Target date");

        out.appendChild(E("p", { class: "countdown-label" }, raw(eventName + " " + (past ? QT.t("was") : QT.t("is in")))));
        out.appendChild(E("div", { class: "countdown-grid" },
          [["Days", days], ["Hours", hours], ["Minutes", minutes], ["Seconds", seconds]].map(function (pair) {
            return E("div", { class: "countdown-cell" }, E("span", { class: "countdown-value" }, nf(pair[1], 0)), E("span", { class: "countdown-unit" }, pair[0]));
          })
        ));
        var weekdays = countWeekdays(todayUtc, info.utc);
        detail.appendChild(kv([
          ["Total days", nf(calendarDays)],
          ["Total weeks", QT.quantity(Math.floor(calendarDays / 7), "week") + " " + QT.quantity(calendarDays % 7, "day")],
          [past ? "Weekdays elapsed" : "Weekdays remaining", nf(weekdays)],
          ["Target date", QT.formatDate(new Date(info.utc), { timeZone: "UTC", weekday: "long", year: "numeric", month: "long", day: "numeric" })]
        ], "compact"));

        var renderedDayKey = todayUtc;
        timer = setInterval(function () {
          var tickNow = new Date();
          var tickTodayUtc = Date.UTC(tickNow.getFullYear(), tickNow.getMonth(), tickNow.getDate());
          if (tickTodayUtc !== renderedDayKey) { render(); return; }
          var remaining = target - tickNow.getTime();
          var negative = remaining < 0;
          var value = Math.abs(remaining);
          var cells = out.querySelectorAll(".countdown-value");
          if (cells.length === 4) {
            cells[0].textContent = nf(Math.floor(value / 86400000), 0);
            cells[1].textContent = nf(Math.floor(value / 3600000) % 24, 0);
            cells[2].textContent = nf(Math.floor(value / 60000) % 60, 0);
            cells[3].textContent = nf(Math.floor(value / 1000) % 60, 0);
            var heading = out.querySelector(".countdown-label");
            if (heading) heading.textContent = (label.value.trim() || QT.t("Target date")) + " " + (negative ? QT.t("was") : QT.t("is in"));
          }
        }, 1000);
      }

      date.addEventListener("change", render);
      label.addEventListener("input", render);
      el.appendChild(row(F("Target date", date), F("Event name", label)));
      el.appendChild(out);
      el.appendChild(detail);
      render();
    }
  });

  /* ------------------------------------------------------------------ *
   * Business days
   * ------------------------------------------------------------------ */
  QT.add({
    id: "business-days",
    name: "Business Days Calculator",
    cat: "time",
    icon: "💼",
    added: "2026-11-30",
    updated: "2026-12-14",
    kw: "business days calculator, business days between dates, add business days, working days calculator, weekdays between dates, exclude weekends, exclude holidays",
    desc: "Count working days between two dates or add business days to a start date, excluding weekends and custom holidays.",
    intro: "Count working days between two dates or calculate the target date after adding business days. Choose a weekend pattern and enter regional holidays to exclude; all calculations run locally in your browser.",
    related: ["date-calculator", "days-until", "age-calculator"],
    render: function (el) {
      var locale = QT.locale === "ar" || QT.locale === "es" ? QT.locale : "en";
      var words = {
        en: {
          between:"Days Between Dates", add:"Add Business Days", start:"Start date", end:"End date",
          weekend:"Weekend", satSun:"Saturday & Sunday", friSat:"Friday & Saturday", sun:"Sunday only",
          include:"Count the end date as well", holidays:"Holidays to exclude",
          holidayHint:"One date per line in YYYY-MM-DD format (for example, 2026-12-25).",
          chooseBoth:"Choose both dates.", chooseStart:"Choose a valid start date.",
          invalidDays:"Enter a positive whole number of business days.",
          tooMany:"Please enter 1 to 100,000 business days.",
          range:"Please use a date range shorter than 60 years.",
          swapped:"End date is earlier than start date — showing the absolute range between them.",
          calendar:"Calendar days counted", weekendDays:"Weekend days skipped", holidayCount:"Holidays excluded",
          resultDate:"Target date", days:"Business days", count:"Number of business days",
          presets:"Quick add", copy:"Copy result", copied:"Copied", holidayFormat:"One date per line in YYYY-MM-DD format.",
          ignored:"Ignored invalid holiday dates:"
        },
        es: {
          between:"Días entre fechas", add:"Añadir días laborables", start:"Fecha de inicio", end:"Fecha de fin",
          weekend:"Fin de semana", satSun:"Sábado y domingo", friSat:"Viernes y sábado", sun:"Solo domingo",
          include:"Incluir también la fecha final", holidays:"Festivos que excluir",
          holidayHint:"Una fecha por línea en formato YYYY-MM-DD (por ejemplo, 2026-12-25).",
          chooseBoth:"Selecciona ambas fechas.", chooseStart:"Selecciona una fecha de inicio válida.",
          invalidDays:"Introduce un número entero positivo de días laborables.",
          tooMany:"Introduce entre 1 y 100.000 días laborables.",
          range:"Utiliza un intervalo inferior a 60 años.",
          swapped:"La fecha final es anterior a la inicial; se muestra el intervalo absoluto.",
          calendar:"Días naturales", weekendDays:"Días de fin de semana omitidos", holidayCount:"Festivos excluidos",
          resultDate:"Fecha resultante", days:"Días laborables", count:"Número de días laborables",
          presets:"Añadir rápidamente", copy:"Copiar resultado", copied:"Copiado", holidayFormat:"Una fecha por línea en formato YYYY-MM-DD.",
          ignored:"Fechas festivas no válidas ignoradas:"
        },
        ar: {
          between:"الأيام بين تاريخين", add:"إضافة أيام عمل", start:"تاريخ البداية", end:"تاريخ النهاية",
          weekend:"عطلة نهاية الأسبوع", satSun:"السبت والأحد", friSat:"الجمعة والسبت", sun:"الأحد فقط",
          include:"احتساب تاريخ النهاية أيضًا", holidays:"العطلات المستبعدة",
          holidayHint:"أدخل تاريخًا واحدًا في كل سطر بصيغة YYYY-MM-DD (مثال: 2026-12-25).",
          chooseBoth:"يرجى اختيار التاريخين.", chooseStart:"يرجى اختيار تاريخ بداية صحيح.",
          invalidDays:"أدخل عددًا صحيحًا موجبًا من أيام العمل.",
          tooMany:"أدخل من 1 إلى 100,000 يوم عمل.",
          range:"يرجى اختيار نطاق أقل من 60 سنة.",
          swapped:"تاريخ النهاية أسبق من البداية؛ يتم عرض النطاق بينهما.",
          calendar:"إجمالي الأيام التقويمية", weekendDays:"أيام نهاية الأسبوع المستبعدة", holidayCount:"العطلات المستبعدة",
          resultDate:"التاريخ الناتج", days:"أيام عمل", count:"عدد أيام العمل",
          presets:"إضافة سريعة", copy:"نسخ النتيجة", copied:"تم النسخ", holidayFormat:"تاريخ واحد في كل سطر بصيغة YYYY-MM-DD.",
          ignored:"تم تجاهل تواريخ العطلات غير الصحيحة:"
        }
      }[locale];
      function label(key) { return words[key] || key; }
      function makeDate(y, m, d) {
        var date = new Date(0);
        date.setUTCHours(0,0,0,0);
        date.setUTCFullYear(y, m, d);
        return date;
      }
      function iso(date) {
        return String(date.getUTCFullYear()).padStart(4,"0") + "-" +
          String(date.getUTCMonth()+1).padStart(2,"0") + "-" +
          String(date.getUTCDate()).padStart(2,"0");
      }
      function parse(value) {
        var text = String(value || "").trim(), match, y, m, d;
        match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(text);
        if (match) { m=+match[1]-1; d=+match[2]; y=+match[3]; }
        else {
          match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
          if (!match) return null;
          y=+match[1]; m=+match[2]-1; d=+match[3];
        }
        var date=makeDate(y,m,d);
        return date.getUTCFullYear()===y && date.getUTCMonth()===m && date.getUTCDate()===d ? date : null;
      }
      function formatUs(date) {
        return String(date.getUTCMonth()+1).padStart(2,"0") + "/" +
          String(date.getUTCDate()).padStart(2,"0") + "/" + date.getUTCFullYear();
      }
      function longDate(date) {
        return QT.formatDate(date,{weekday:"long",month:"long",day:"numeric",year:"numeric",timeZone:"UTC"});
      }
      function getHolidays() {
        var set=Object.create(null), invalid=[];
        holidays.value.split(/\r?\n/).forEach(function(line) {
          var value=line.trim();
          if (!value) return;
          var date=parse(value);
          if (date) set[date.getTime()]=true; else invalid.push(value);
        });
        return {set:set,invalid:invalid};
      }

      var todayLocal = new Date();
      var todayUtc = makeDate(todayLocal.getFullYear(),todayLocal.getMonth(),todayLocal.getDate());
      var start = E("input",{type:"text",class:"ltr",dir:"ltr",inputmode:"numeric",placeholder:"MM/DD/YYYY",maxlength:"10",autocomplete:"off","aria-label":label("start")});
      var end = E("input",{type:"text",class:"ltr",dir:"ltr",inputmode:"numeric",placeholder:"MM/DD/YYYY",maxlength:"10",autocomplete:"off","aria-label":label("end")});
      var addStart = E("input",{type:"text",class:"ltr",dir:"ltr",inputmode:"numeric",placeholder:"MM/DD/YYYY",maxlength:"10",autocomplete:"off","aria-label":label("start")});
      var amount = E("input",{type:"number",min:"1",max:"100000",step:"1",value:"5",inputmode:"numeric","aria-label":label("count")});
      var weekendMode = E("select",{},
        E("option",{value:"0,6"},label("satSun")),
        E("option",{value:"5,6"},label("friSat")),
        E("option",{value:"0"},label("sun"))
      );
      var includeEnd = E("input",{type:"checkbox",class:"checkbox"});
      var holidays = E("textarea",{class:"area ltr",dir:"ltr",placeholder:"2026-12-25\n2027-01-01","aria-label":label("holidays")});
      var resultBetween = E("div",{class:"result-block","aria-live":"polite"});
      var resultAdd = E("div",{class:"result-block","aria-live":"polite"});
      var betweenSummary="", addSummary="";
      var betweenPanel=E("section",{class:"business-days-panel"});
      var addPanel=E("section",{class:"business-days-panel",hidden:true});
      var tabBetween=E("button",{type:"button",class:"btn primary","aria-pressed":"true"},label("between"));
      var tabAdd=E("button",{type:"button",class:"btn","aria-pressed":"false"},label("add"));
      var tabs=E("div",{class:"tool-actions business-days-tabs",role:"tablist","aria-label":"Business days calculator mode"},tabBetween,tabAdd);

      start.value=formatUs(todayUtc);
      var afterTwoWeeks=makeDate(todayUtc.getUTCFullYear(),todayUtc.getUTCMonth(),todayUtc.getUTCDate()+14);
      end.value=formatUs(afterTwoWeeks);
      addStart.value=formatUs(todayUtc);

      function setMode(mode) {
        var adding=mode==="add";
        betweenPanel.hidden=adding; addPanel.hidden=!adding;
        tabBetween.className=adding?"btn":"btn primary";
        tabAdd.className=adding?"btn primary":"btn";
        tabBetween.setAttribute("aria-pressed",adding?"false":"true");
        tabAdd.setAttribute("aria-pressed",adding?"true":"false");
      }
      tabBetween.addEventListener("click",function(){setMode("between");});
      tabAdd.addEventListener("click",function(){setMode("add");});

      function calculateBetween() {
        resultBetween.textContent=""; betweenSummary="";
        var a=parse(start.value), b=parse(end.value);
        if (!a || !b) { resultBetween.appendChild(E("p",{class:"hint"},label("chooseBoth"))); return; }
        var swapped=a.getTime()>b.getTime();
        var from=Math.min(a.getTime(),b.getTime()), to=Math.max(a.getTime(),b.getTime());
        if ((to-from)/86400000>365*60) { resultBetween.appendChild(E("p",{class:"msg er"},label("range"))); return; }
        var weekendDays=weekendMode.value.split(",").map(Number), holidayData=getHolidays();
        var business=0, weekend=0, holidayCount=0, total=0, cursor=new Date(from);
        while(cursor.getTime()<to || (includeEnd.checked && cursor.getTime()===to)) {
          total++;
          var day=cursor.getUTCDay();
          if(weekendDays.indexOf(day)!==-1) weekend++;
          else if(holidayData.set[cursor.getTime()]) holidayCount++;
          else business++;
          cursor.setUTCDate(cursor.getUTCDate()+1);
        }
        betweenSummary=QT.quantity(business,"businessDay");
        resultBetween.appendChild(E("p",{class:"big-result"},betweenSummary));
        if(swapped) resultBetween.appendChild(E("p",{class:"hint"},label("swapped")));
        if(holidayData.invalid.length) resultBetween.appendChild(E("p",{class:"msg warn"},label("ignored")+" "+holidayData.invalid.slice(0,5).join(", ")));
        resultBetween.appendChild(kv([
          [label("calendar"),nf(total)],
          [label("weekendDays"),nf(weekend)],
          [label("holidayCount"),nf(holidayCount)],
          [label("start"),QT.formatDate(new Date(from),{timeZone:"UTC",weekday:"long",year:"numeric",month:"long",day:"numeric"})],
          [label("end"),QT.formatDate(new Date(to),{timeZone:"UTC",weekday:"long",year:"numeric",month:"long",day:"numeric"})]
        ],"compact"));
      }

      function calculateAdd() {
        resultAdd.textContent=""; addSummary="";
        var first=parse(addStart.value), countText=String(amount.value).trim();
        var count=Number(countText);
        if(!first) { resultAdd.appendChild(E("p",{class:"hint"},label("chooseStart"))); return; }
        if(!/^\d+$/.test(countText) || !Number.isSafeInteger(count) || count<=0) {
          resultAdd.appendChild(E("p",{class:"msg er"},label("invalidDays"))); return;
        }
        if(count>100000) { resultAdd.appendChild(E("p",{class:"msg er"},label("tooMany"))); return; }
        var weekendDays=weekendMode.value.split(",").map(Number), holidayData=getHolidays();
        var cursor=new Date(first), business=0, weekend=0, holidayCount=0, total=0, guard=0;
        while(business<count && guard<1000000) {
          cursor.setUTCDate(cursor.getUTCDate()+1); total++; guard++;
          var day=cursor.getUTCDay();
          if(weekendDays.indexOf(day)!==-1) weekend++;
          else if(holidayData.set[cursor.getTime()]) holidayCount++;
          else business++;
        }
        if(business!==count || isNaN(cursor.getTime())) {
          resultAdd.appendChild(E("p",{class:"msg er"},label("range"))); return;
        }
        var target=longDate(cursor);
        addSummary=target+" ("+iso(cursor)+") — "+QT.quantity(count,"businessDay")+
          "; "+label("calendar")+": "+total+
          "; "+label("weekendDays")+": "+weekend+
          "; "+label("holidayCount")+": "+holidayCount;
        resultAdd.appendChild(E("p",{class:"hint"},label("resultDate")));
        resultAdd.appendChild(E("p",{class:"big-result"},target));
        resultAdd.appendChild(E("p",{class:"hint ltr"},iso(cursor)));
        if(holidayData.invalid.length) resultAdd.appendChild(E("p",{class:"msg warn"},label("ignored")+" "+holidayData.invalid.slice(0,5).join(", ")));
        resultAdd.appendChild(kv([
          [label("days"),QT.quantity(count,"businessDay")],
          [label("calendar"),nf(total)],
          [label("weekendDays"),nf(weekend)],
          [label("holidayCount"),nf(holidayCount)]
        ],"compact"));
      }

      function copySummary(value) {
        return copyButton(function(){return value();},label("copy"));
      }
      var betweenCopy=copySummary(function(){return betweenSummary;});
      var addCopy=copySummary(function(){return addSummary;});
      var presetButtons=E("div",{class:"tool-actions business-days-presets"});
      [5,10,15,30].forEach(function(n){
        presetButtons.appendChild(E("button",{type:"button",class:"btn small",onclick:function(){
          amount.value=String(n); calculateAdd();
        }},"+"+n));
      });

      [start,end,weekendMode,includeEnd,holidays].forEach(function(node){
        node.addEventListener("input",QT.debounce(calculateBetween,150));
        node.addEventListener("change",calculateBetween);
      });
      [addStart,amount].forEach(function(node){
        node.addEventListener("input",QT.debounce(calculateAdd,150));
        node.addEventListener("change",calculateAdd);
      });
      weekendMode.addEventListener("input",calculateAdd);
      weekendMode.addEventListener("change",calculateAdd);
      holidays.addEventListener("input",QT.debounce(function(){calculateBetween();calculateAdd();},150));
      holidays.addEventListener("change",function(){calculateBetween();calculateAdd();});

      betweenPanel.appendChild(row(F(label("start"),start),F(label("end"),end)));
      betweenPanel.appendChild(E("label",{class:"check"},includeEnd,E("span",{},label("include"))));
      
      betweenPanel.appendChild(resultBetween);
      betweenPanel.appendChild(E("div",{class:"tool-actions"},betweenCopy));

      addPanel.appendChild(row(F(label("start"),addStart)));
      addPanel.appendChild(F(label("count"),amount));
      addPanel.appendChild(E("p",{class:"hint"},label("presets")));
      addPanel.appendChild(presetButtons);
      
      addPanel.appendChild(resultAdd);
      addPanel.appendChild(E("div",{class:"tool-actions"},addCopy));

      el.appendChild(tabs);
      el.appendChild(F(label("weekend"),weekendMode));
      el.appendChild(F(label("holidays"),holidays,label("holidayHint")));
      el.appendChild(betweenPanel);
      el.appendChild(addPanel);
      calculateBetween(); calculateAdd();
    }
  });
})();

/*!
 * Part 3: design, image, PDF and everyday tools.
 */
(function () {
  "use strict";
  var QT = window.QT;
  var E = QT.E, F = QT.F, OUT = QT.OUT, M = QT.M, num = QT.num, nf = QT.nf, bytes = QT.bytes, raw = QT.raw;
  var row = QT.row, stats = QT.stats, kv = QT.kv, copyButton = QT.copyButton, dl = QT.dl;

  /* ------------------------------------------------------------------ *
   * Gradient generator
   * ------------------------------------------------------------------ */
  QT.add({
    id: "gradient-generator",
    name: "CSS Gradient Generator",
    cat: "design",
    icon: "🌈",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "css gradient generator, linear gradient, radial gradient, conic gradient, background",
    desc: "Build linear, radial and conic CSS gradients with live preview and copyable code.",
    intro: "Choose a gradient type, add colour stops and drag their positions. The preview updates instantly and the CSS is ready to paste into a stylesheet. Every value is plain CSS, so there is nothing to install.",
    related: ["palette-generator", "box-shadow-generator", "color-converter"],
    render: function (el) {
      var type = E("select", {},
        E("option", { value: "linear" }, "Linear"),
        E("option", { value: "radial" }, "Radial"),
        E("option", { value: "conic" }, "Conic")
      );
      var angle = E("input", { type: "range", min: "0", max: "360", value: "135", class: "range" });
      var angleLabel = E("output", { class: "range-value" }, "135°");
      var preview = E("div", { class: "gradient-preview" });
      var output = E("textarea", { class: "area code ltr", dir: "ltr", readonly: "" });
      var stopsWrap = E("div", { class: "stops" });
      var stops = [
        { color: "#4f46e5", position: 0 },
        { color: "#06b6d4", position: 100 }
      ];

      function css() {
        var list = stops.slice().sort(function (a, b) { return a.position - b.position; })
          .map(function (stop) { return stop.color + " " + stop.position + "%"; }).join(", ");
        if (type.value === "linear") return "linear-gradient(" + angle.value + "deg, " + list + ")";
        if (type.value === "radial") return "radial-gradient(circle at 50% 50%, " + list + ")";
        return "conic-gradient(from " + angle.value + "deg at 50% 50%, " + list + ")";
      }

      function drawStops(focusIndex) {
        stopsWrap.textContent = "";
        stops.forEach(function (stop, index) {
          var color = E("input", { type: "color", value: stop.color, "aria-label": QT.t("Stop") + " " + (index + 1) });
          var position = E("input", { type: "range", min: "0", max: "100", value: String(stop.position), class: "range", "aria-label": QT.t("Position") + " " + (index + 1) });
          var positionLabel = E("output", { class: "range-value" }, stop.position + "%");
          color.addEventListener("input", function () { stop.color = color.value; update(); });
          position.addEventListener("input", function () {
            stop.position = parseInt(position.value, 10);
            positionLabel.textContent = stop.position + QT.t("%");
            update();
          });
          var removeBtn = E("button", { type: "button", class: "btn small ghost", disabled: stops.length <= 2, "aria-label": QT.t("Delete") + " " + (index + 1), onclick: function () {
            stops.splice(index, 1); drawStops(Math.max(0, index - 1)); update();
          } }, "✕");
          stopsWrap.appendChild(E("div", { class: "stop-row" }, color, position, positionLabel, removeBtn));
        });
        if (typeof focusIndex === "number") {
          var rowEl = stopsWrap.children[focusIndex];
          var firstInput = rowEl && rowEl.querySelector("input");
          if (firstInput) firstInput.focus();
        }
      }

      function update() {
        var value = css();
        preview.style.background = value;
        output.value = "background: " + value + ";";
        angleLabel.textContent = angle.value + QT.t("°");
        angle.disabled = type.value === "radial";
      }

      type.addEventListener("change", update);
      angle.addEventListener("input", update);

      el.appendChild(row(F("Type", type)));
      el.appendChild(F("Angle", angle, angleLabel));
      el.appendChild(stopsWrap);
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn", onclick: function () {
          if (stops.length >= 5) { QT.toast("Five stops is the maximum"); return; }
          stops.push({ color: QT.hslToHex(Math.random() * 360, 70, 55), position: 50 });
          drawStops(); update();
        } }, "Add colour stop"),
        E("button", { type: "button", class: "btn", onclick: function () {
          var count = stops.length;
          angle.value = String(Math.floor(Math.random() * 361));
          stops = [];
          for (var i = 0; i < count; i++) {
            stops.push({
              color: QT.hslToHex(Math.random() * 360, 72, 46 + Math.round(Math.random() * 14)),
              position: Math.round(i * 100 / Math.max(1, count - 1))
            });
          }
          drawStops(); update();
        } }, "Random gradient"),
        copyButton(function () { return output.value; }, "Copy CSS")
      ));
      el.appendChild(preview);
      el.appendChild(F("CSS", output));
      drawStops();
      update();
    }
  });

  /* ------------------------------------------------------------------ *
   * Box shadow
   * ------------------------------------------------------------------ */
  QT.add({
    id: "box-shadow-generator",
    name: "CSS Box Shadow Generator",
    cat: "design",
    icon: "🪟",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "box shadow generator, css shadow, drop shadow, inset shadow",
    desc: "Design a CSS box-shadow with sliders and copy the finished rule.",
    intro: "Adjust the offset, blur, spread, colour and opacity to create a soft card shadow or a hard offset shadow. The preview sits on a neutral background so you can judge the result, and the CSS rule is generated as you drag.",
    related: ["gradient-generator", "palette-generator", "contrast-checker"],
    render: function (el) {
      var x = E("input", { type: "range", min: "-50", max: "50", value: "0", class: "range" });
      var y = E("input", { type: "range", min: "-50", max: "50", value: "18", class: "range" });
      var blur = E("input", { type: "range", min: "0", max: "100", value: "35", class: "range" });
      var spread = E("input", { type: "range", min: "-30", max: "50", value: "-8", class: "range" });
      var opacity = E("input", { type: "range", min: "0", max: "100", value: "25", class: "range" });
      var color = E("input", { type: "color", value: "#1e1b4b" });
      var inset = E("input", { type: "checkbox", class: "checkbox" });
      var preview = E("div", { class: "shadow-stage" }, E("div", { class: "shadow-box" }, "Preview"));
      var output = E("textarea", { class: "area code ltr", dir: "ltr", readonly: "" });
      var labels = {};
      var sliders = [["x", "X", x, "px"], ["y", "Y", y, "px"], ["blur", "Blur", blur, "px"], ["spread", "Spread", spread, "px"], ["opacity", "Opacity", opacity, "%"]];

      function update() {
        var rgb = QT.hexToRgb(color.value);
        var rgba = "rgba(" + rgb.r + ", " + rgb.g + ", " + rgb.b + ", " + (parseInt(opacity.value, 10) / 100) + ")";
        var value = (inset.checked ? "inset " : "") + x.value + "px " + y.value + "px " + blur.value + "px " + spread.value + "px " + rgba;
        preview.firstChild.style.boxShadow = value;
        output.value = "box-shadow: " + value + ";";
        sliders.forEach(function (item) {
          if (labels[item[0]]) labels[item[0]].textContent = item[2].value + item[3];
        });
      }

      var controls = E("div", { class: "slider-grid" });
      sliders.forEach(function (item) {
        var label = E("output", { class: "range-value" }, item[2].value + item[3]);
        labels[item[0]] = label;
        controls.appendChild(F(item[1], item[2], label));
      });

      [x, y, blur, spread, opacity, color, inset].forEach(function (node) {
        node.addEventListener("input", update);
        node.addEventListener("change", update);
      });

      el.appendChild(controls);
      el.appendChild(row(F("Shadow colour", color)));
      el.appendChild(E("label", { class: "check" }, inset, E("span", {}, "Inset shadow")));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn", onclick: function () {
          x.value = "0"; y.value = "10"; blur.value = "15"; spread.value = "-3"; opacity.value = "20"; color.value = "#0f172a"; inset.checked = false;
          update();
        } }, "Soft card"),
        E("button", { type: "button", class: "btn", onclick: function () {
          x.value = "8"; y.value = "8"; blur.value = "0"; spread.value = "0"; opacity.value = "100"; color.value = "#111827"; inset.checked = false;
          update();
        } }, "Hard offset"),
        copyButton(function () { return output.value; }, "Copy CSS")
      ));
      el.appendChild(preview);
      el.appendChild(F("CSS", output));
      update();
    }
  });

  /* ------------------------------------------------------------------ *
   * Image filters
   * ------------------------------------------------------------------ */
  QT.add({
    id: "image-filters",
    name: "Image Filters",
    cat: "image",
    icon: "🎛️",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "image filters, photo editor, brightness, contrast, grayscale, sepia, blur, hue rotate",
    desc: "Adjust brightness, contrast, saturation, blur and more, then download the edited image.",
    intro: "Apply CSS-style filters to a photo and watch the preview change in real time. The download bakes the same filter into a new image with the browser canvas. Your photo is never uploaded; all processing happens on this device.",
    related: ["image-tool", "image-crop-rotate", "image-watermark"],
    render: function (el) {
      var out = OUT();
      var preview = E("img", { class: "filter-preview", alt: "Filtered preview", hidden: true });
      var previewUrl = "";
      var sourceName = "filtered";
      var busy = false;
      var format = E("select", {},
        E("option", { value: "image/png" }, "PNG"),
        E("option", { value: "image/jpeg" }, "JPG"),
        E("option", { value: "image/webp" }, "WebP")
      );
      var loader = QT.IMG({
        onload: function (img, file) {
          image = img;
          sourceName = (file.name || "filtered").replace(/\.[^.]+$/, "") + "-filtered";
          if (previewUrl) URL.revokeObjectURL(previewUrl);
          previewUrl = URL.createObjectURL(file);
          preview.src = previewUrl;
          preview.hidden = false;
          M(out, QT.t("Loaded") + " " + img.naturalWidth + " × " + img.naturalHeight + " px (" + bytes(file.size) + ")", "ok");
          update();
        },
        onerror: function (message) {
          image = null;
          if (previewUrl) { URL.revokeObjectURL(previewUrl); previewUrl = ""; }
          preview.removeAttribute("src");
          preview.hidden = true;
          M(out, message, "er");
        },
        onclear: function () {
          image = null;
          if (previewUrl) { URL.revokeObjectURL(previewUrl); previewUrl = ""; }
          preview.removeAttribute("src");
          preview.hidden = true;
          M(out, "");
        }
      });
      var image = null;
      var values = {
        brightness: [100, "%", 0, 200],
        contrast: [100, "%", 0, 200],
        saturate: [100, "%", 0, 200],
        grayscale: [0, "%", 0, 100],
        sepia: [0, "%", 0, 100],
        blur: [0, "px", 0, 20],
        hue: [0, "deg", 0, 360],
        invert: [0, "%", 0, 100]
      };
      var sliders = {};
      var outputs = {};

      function filterString() {
        return "brightness(" + sliders.brightness.value + "%) contrast(" + sliders.contrast.value + "%) saturate(" + sliders.saturate.value + "%) grayscale(" + sliders.grayscale.value + "%) sepia(" + sliders.sepia.value + "%) blur(" + sliders.blur.value + "px) hue-rotate(" + sliders.hue.value + "deg) invert(" + sliders.invert.value + "%)";
      }

      function update() {
        preview.style.filter = filterString();
      }

      var grid = E("div", { class: "slider-grid" });
      Object.keys(values).forEach(function (name) {
        var config = values[name];
        var input = E("input", { type: "range", min: String(config[2]), max: String(config[3]), value: String(config[0]), class: "range" });
        var label = E("output", { class: "range-value" }, config[0] + config[1]);
        sliders[name] = input;
        outputs[name] = label;
        input.addEventListener("input", function () {
          label.textContent = input.value + config[1];
          update();
        });
        grid.appendChild(F(name.charAt(0).toUpperCase() + name.slice(1), input, label));
      });

      function download() {
        if (busy) return;
        if (!image) { M(out, "Choose an image first.", "er"); return; }
        busy = true;
        var canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        var ctx = canvas.getContext("2d");
        var mime = format.value;
        var ext = mime === "image/jpeg" ? ".jpg" : mime === "image/webp" ? ".webp" : ".png";
        if (mime === "image/jpeg") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        var filterSupported = typeof ctx.filter === "string";
        if (filterSupported) ctx.filter = filterString();
        ctx.drawImage(image, 0, 0);
        canvas.toBlob(function (blob) {
          busy = false;
          if (!blob) { M(out, "Your browser could not create the image.", "er"); return; }
          dl(blob, sourceName + ext);
          var note = QT.t("Saved") + " " + canvas.width + " × " + canvas.height + " px (" + bytes(blob.size) + ").";
          if (!filterSupported) note += " " + QT.t("Note: this browser does not support canvas filters when exporting.");
          M(out, note, filterSupported ? "ok" : "warn");
        }, mime, mime === "image/png" ? undefined : 0.92);
      }

      el.appendChild(row(F("Image file", loader.input), F("Output format", format)));
      el.appendChild(E("div", { class: "filter-stage" }, preview));
      el.appendChild(grid);
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: download }, "Download filtered image"),
        E("button", { type: "button", class: "btn", onclick: function () {
          Object.keys(values).forEach(function (name) {
            sliders[name].value = String(values[name][0]);
            outputs[name].textContent = values[name][0] + values[name][1];
          });
          update();
        } }, "Reset filters"),
        copyButton(function () { return "filter: " + filterString() + ";"; }, "Copy CSS filter")
      ));
      el.appendChild(out);
    }
  });

  /* ------------------------------------------------------------------ *
   * Image to Base64
   * ------------------------------------------------------------------ */
  QT.add({
    id: "image-to-base64",
    name: "Image to Base64 Converter",
    cat: "image",
    icon: "🖇️",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "image to base64, data uri, base64 image, embed image css, inline image",
    desc: "Turn an image into a Base64 data URI, or preview and save an image from a data URI.",
    intro: "A data URI embeds an image directly in HTML or CSS, which avoids one request but makes the file larger and uncacheable. This converter produces the exact string and shows the CSS and HTML snippets, all locally. The second panel goes the other way: paste a data URI to preview and save the image.",
    related: ["base64", "image-tool", "image-filters"],
    render: function (el) {
      var file = E("input", { type: "file", class: "file", accept: "image/*" });
      var output = E("textarea", { class: "area code ltr", dir: "ltr", readonly: "" });
      var info = E("p", { class: "hint", "aria-live": "polite" });
      var snippets = E("div", { class: "snippets" });
      var preview = E("img", { class: "preview", alt: "Preview", hidden: true });
      var lastRawBase64 = "";

      file.addEventListener("change", function () {
        var selected = file.files && file.files[0];
        if (!selected) return;
        if (selected.size > 10 * 1024 * 1024) { info.className = "msg er"; info.textContent = QT.t("Use an image under 10 MB for a data URI."); return; }
        var reader = new FileReader();
        reader.onload = function () {
          var dataUri = String(reader.result || "");
          output.value = dataUri;
          preview.src = dataUri;
          preview.hidden = false;
          lastRawBase64 = dataUri.split(",")[1] || "";
          info.className = "hint";
          info.textContent = selected.name + QT.t(" · ") + bytes(selected.size) + QT.t(" → ") + bytes(lastRawBase64.length) + QT.t(" of Base64 text (about 33% larger than the file).");
          snippets.textContent = "";
          snippets.appendChild(E("div", { class: "snippet" },
            E("span", { class: "snippet-label" }, "CSS"),
            E("code", { class: "ltr", dir: "ltr" }, raw("background-image: url(\"" + dataUri.slice(0, 40) + "…\");")),
            copyButton(function () { return "background-image: url(\"" + dataUri + "\");"; }, "Copy")
          ));
          snippets.appendChild(E("div", { class: "snippet" },
            E("span", { class: "snippet-label" }, "HTML"),
            E("code", { class: "ltr", dir: "ltr" }, raw("<img src=\"" + dataUri.slice(0, 40) + "…\" alt=\"\">")),
            copyButton(function () { return "<img src=\"" + dataUri + "\" alt=\"\">"; }, "Copy")
          ));
        };
        reader.onerror = function () {
          info.className = "msg er";
          info.textContent = QT.t("The file could not be read.");
        };
        reader.readAsDataURL(selected);
      });

      var pasted = E("textarea", { class: "area code ltr", dir: "ltr", placeholder: "data:image/png;base64,…" });
      var decoded = E("img", { class: "preview", alt: "Decoded preview", hidden: true });
      var decodeInfo = E("p", { class: "hint", "aria-live": "polite" });
      var decodeButton = E("button", { type: "button", class: "btn", onclick: function () {
        var value = pasted.value.trim();
        var match = /^data:image\/([a-z0-9.+-]+);base64,/i.exec(value);
        if (!match) {
          decoded.hidden = true;
          decodeInfo.className = "msg er";
          decodeInfo.textContent = QT.t("Paste a data URI that starts with data:image/…;base64,");
          return;
        }
        var subtype = match[1].toLowerCase().replace(/\+.*$/, "");
        var ext = subtype === "jpeg" ? "jpg" : subtype === "svg" ? "svg" : subtype === "x-icon" ? "ico" : subtype;
        decoded.onload = function () {
          decoded.hidden = false;
          decodeInfo.className = "hint";
          decodeInfo.textContent = QT.t("Decoded ") + bytes(value.length) + QT.t(" of Base64 text.");
          var link = E("a", { class: "btn", href: value, download: "decoded-image." + ext }, QT.t("Download image"));
          decodeInfo.appendChild(document.createTextNode(" "));
          decodeInfo.appendChild(link);
        };
        decoded.onerror = function () {
          decoded.hidden = true;
          decodeInfo.className = "msg er";
          decodeInfo.textContent = QT.t("Could not decode image. Check that the Base64 data URI is complete.");
        };
        decoded.src = value;
      } }, "Preview & save");

      el.appendChild(F("Image file", file, "Up to 10 MB. The image is read locally with FileReader."));
      el.appendChild(E("div", { class: "preview-wrap" }, preview));
      el.appendChild(info);
      el.appendChild(F("Data URI", output));
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { return output.value; }, "Copy data URI"),
        copyButton(function () { return lastRawBase64; }, "Copy Base64 only"),
        E("button", { type: "button", class: "btn ghost", onclick: function () {
          file.value = "";
          file.dispatchEvent(new Event("change", { bubbles: true }));
          output.value = "";
          lastRawBase64 = "";
          preview.removeAttribute("src");
          preview.hidden = true;
          snippets.textContent = "";
          info.textContent = "";
        } }, "Clear")
      ));
      el.appendChild(snippets);
      el.appendChild(E("h3", {}, "Data URI → image"));
      el.appendChild(F("Paste a data URI", pasted));
      el.appendChild(E("div", { class: "tool-actions" }, decodeButton));
      el.appendChild(decodeInfo);
      el.appendChild(E("div", { class: "preview-wrap" }, decoded));
    }
  });

  /* ------------------------------------------------------------------ *
   * PDF rotate
   * ------------------------------------------------------------------ */
  QT.add({
    id: "pdf-rotate",
    name: "Rotate PDF Pages",
    cat: "pdf",
    icon: "🔄",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "rotate pdf, turn pdf pages, fix scanned pdf orientation, pdf rotate 90",
    desc: "Rotate all or selected PDF pages by 90°, 180° or 270° and download the result.",
    intro: "Scanned documents often arrive sideways. Choose an angle and either rotate every page or only the pages you list, then download a corrected copy. The PDF is processed on your device by the bundled engine.",
    related: ["pdf-merge", "pdf-extract-pages", "images-to-pdf"],
    render: function (el) {
      var file = QT.pdfFile(false);
      var pages = E("input", { placeholder: "All pages, or e.g. 1-3,7" });
      var angle = E("select", {},
        E("option", { value: "90" }, "90° clockwise"),
        E("option", { value: "180" }, "180°"),
        E("option", { value: "270" }, "90° anticlockwise")
      );
      var out = OUT();
      var busy = false;
      var runBtn;

      async function run() {
        if (busy) return;
        var selected = file.files && file.files[0];
        if (!selected) { M(out, "Choose a PDF file first.", "er"); return; }
        if (selected.size > 150 * 1024 * 1024) { M(out, "Files over 150 MB are not supported in the browser.", "er"); return; }
        busy = true;
        if (runBtn) runBtn.disabled = true;
        try {
          M(out, "Loading the PDF engine…");
          var PDFLib = await QT.PDFL();
          var doc;
          try {
            doc = await PDFLib.PDFDocument.load(await selected.arrayBuffer());
          } catch (err) {
            throw new Error(QT.t("This PDF could not be read. It may be damaged or password-protected."));
          }
          var total = doc.getPageCount();
          var indices = pages.value.trim() ? QT.parseRanges(pages.value, total) : doc.getPageIndices();
          if (!indices) throw new Error(QT.t("Enter pages such as 1-3,7.") + " (" + QT.quantity(total, "page") + ")");
          var rotation = parseInt(angle.value, 10);
          indices.forEach(function (index) {
            var page = doc.getPage(index);
            var current = page.getRotation().angle || 0;
            page.setRotation(PDFLib.degrees(((current + rotation) % 360 + 360) % 360));
          });
          var result = await doc.save();
          var outName = (selected.name || "rotated.pdf").replace(/\.pdf$/i, "") + "-rotated.pdf";
          dl(new Blob([result], { type: "application/pdf" }), outName);
          M(out, QT.t("Rotated") + " " + QT.quantity(indices.length, "page") + " · " + rotation + "° (" + bytes(result.byteLength) + ").", "ok");
        } catch (err) {
          M(out, err.message || QT.t("The PDF could not be rotated."), "er");
        } finally {
          busy = false;
          if (runBtn) runBtn.disabled = false;
        }
      }

      runBtn = E("button", { type: "button", class: "btn primary", onclick: run }, "Rotate & download");
      el.appendChild(F("PDF file", file));
      el.appendChild(row(F("Pages", pages, "Leave empty to rotate every page."), F("Rotation", angle)));
      el.appendChild(E("div", { class: "tool-actions" }, runBtn));
      el.appendChild(out);
    }
  });

  /* ------------------------------------------------------------------ *
   * Password strength
   * ------------------------------------------------------------------ */
  QT.add({
    id: "password-strength",
    name: "Password Strength Checker",
    cat: "life",
    icon: "🛡️",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "password strength, password checker, entropy, crack time, secure password test",
    desc: "Estimate a password's strength, entropy and crack time without sending it anywhere.",
    intro: "This checker estimates how many guesses an attacker would need, based on length and the character types used, and turns that into an approximate cracking time. It also flags obvious patterns such as repeated characters, sequences and well-known passwords. Everything is calculated in your browser.",
    related: ["password-generator", "hash-generator", "uuid-generator"],
    render: function (el) {
      var input = E("input", { type: "password", class: "input ltr", dir: "ltr", autocomplete: "off" });
      var show = E("input", { type: "checkbox", class: "checkbox" });
      var out = E("div", { class: "result-block", "aria-live": "polite" });
      var meter = E("div", { class: "meter", role: "meter", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": "0", "aria-label": QT.t("Password strength") });
      var COMMON = ["password", "123456", "123456789", "qwerty", "abc123", "password1", "111111", "123123", "letmein", "welcome", "admin", "iloveyou", "monkey", "dragon", "football", "master", "sunshine", "princess", "login", "passw0rd", "qwerty123", "1q2w3e4r", "000000", "654321", "superman", "batman"];

      function humanTime(seconds) {
        if (!isFinite(seconds) || seconds > 1e18) return QT.t("practically forever");
        if (seconds < 1) return QT.t("less than a second");
        var units = [[31557600, "year"], [2629800, "month"], [86400, "day"], [3600, "hour"], [60, "minute"], [1, "second"]];
        for (var i = 0; i < units.length; i++) {
          if (seconds >= units[i][0]) {
            var value = seconds / units[i][0];
            if (value >= 100) return QT.quantity(Math.round(value), units[i][1]);
            var rounded = Math.round(value * (value >= 10 ? 10 : 100)) / (value >= 10 ? 10 : 100);
            return QT.quantity(rounded, units[i][1]);
          }
        }
        return QT.t("less than a second");
      }

      function evaluate() {
        var value = input.value;
        out.textContent = "";
        meter.textContent = "";
        if (!value) {
          meter.setAttribute("aria-valuenow", "0");
          out.appendChild(E("p", { class: "hint" }, "Type a password to see how strong it is. It never leaves this page."));
          return;
        }
        var pool = 0;
        if (/[a-z]/.test(value)) pool += 26;
        if (/[A-Z]/.test(value)) pool += 26;
        if (/[0-9]/.test(value)) pool += 10;
        if (/[^A-Za-z0-9]/.test(value)) pool += 33;
        if (/[^\x00-\x7F]/.test(value)) pool += 100;
        var entropy = value.length * Math.log2(Math.max(pool, 1));
        var common = COMMON.indexOf(value.toLowerCase()) !== -1;
        var repeated = /(.)\1{2,}/.test(value);
        var sequence = /(012|123|234|345|456|567|678|789|abc|bcd|cde|def|qwe|wer|ert|asd|sdf)/i.test(value);
        var penalty = (common ? 40 : 0) + (repeated ? 8 : 0) + (sequence ? 8 : 0);
        entropy = Math.max(0, entropy - penalty);
        var guesses = Math.pow(2, entropy);
        var seconds = guesses / 2 / 1e10; // 10 billion guesses per second (offline)
        var onlineSeconds = seconds * 3.6e11; // 100 guesses/hour = 1/36 guesses/sec → 3.6e11× slower than 1e10/sec
        var label = entropy < 30 ? "Very weak" : entropy < 50 ? "Weak" : entropy < 70 ? "Fair" : entropy < 90 ? "Strong" : "Very strong";
        var tone = entropy < 50 ? "bad" : entropy < 70 ? "warn" : "good";
        var pct = Math.round(Math.min(100, entropy));

        meter.setAttribute("aria-valuenow", String(pct));
        meter.appendChild(E("span", { class: "meter-bar " + tone, style: "width:" + pct + "%" }));
        out.appendChild(E("p", { class: "big-result" }, label));
        out.appendChild(kv([
          ["Estimated entropy", nf(Math.round(entropy), 0) + " " + QT.t("bits")],
          ["Character pool", nf(pool, 0) + " " + QT.t("possible characters")],
          ["Length", nf(value.length, 0) + " " + QT.t("characters")],
          ["Offline crack time", humanTime(seconds)],
          ["Online crack time (100 guesses/hour)", humanTime(onlineSeconds)]
        ], "compact"));

        var advice = [];
        if (value.length < 12) advice.push("Use at least 12 characters — length matters more than symbols.");
        if (pool < 60) advice.push("Mix upper and lower case, numbers and symbols.");
        if (common) advice.push("This is one of the most common passwords in the world. Change it immediately.");
        if (repeated) advice.push("Avoid repeating the same character three or more times.");
        if (sequence) advice.push("Avoid keyboard runs and sequences such as 1234 or qwerty.");
        if (!advice.length) advice.push("Good length and variety. Use a unique password for every account and a password manager.");
        out.appendChild(E("ul", { class: "advice" }, advice.map(function (text) { return E("li", {}, text); })));
      }

      input.addEventListener("input", QT.debounce(evaluate, 120));
      show.addEventListener("change", function () { input.type = show.checked ? "text" : "password"; });

      el.appendChild(F("Password", input));
      el.appendChild(E("label", { class: "check" }, show, E("span", {}, "Show password")));
      el.appendChild(meter);
      el.appendChild(out);
      evaluate();
    }
  });

  /* ------------------------------------------------------------------ *
   * Random picker
   * ------------------------------------------------------------------ */
  QT.add({
    id: "random-picker",
    name: "Random Name Picker & Dice",
    cat: "life",
    icon: "🎯",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "random name picker, random picker, raffle, dice roller, coin flip, random choice",
    desc: "Pick random names from a list, roll dice or flip a coin, all with secure randomness.",
    intro: "Paste one name or item per line, choose how many to pick and draw a winner. Winners can be removed from the list so the next draw is different. The dice and coin sections use the same cryptographic random source, which is better than a quick Math.random for a public draw.",
    related: ["random-number-generator", "password-generator", "qr-code-generator"],
    render: function (el) {
      var list = E("textarea", { class: "area", placeholder: "Alice\nBob\nCharlie\nDiana" });
      var count = E("input", { type: "number", min: "1", max: "100", value: "1" });
      var unique = E("input", { type: "checkbox", class: "checkbox" });
      unique.checked = true;
      var removeWinners = E("input", { type: "checkbox", class: "checkbox" });
      var result = E("div", { class: "picker-result", "aria-live": "polite" });
      var remaining = E("p", { class: "hint", "aria-live": "polite" });

      function randomInt(max) {
        if (typeof crypto === "undefined" || !crypto.getRandomValues) return Math.floor(Math.random() * max);
        var buffer = new Uint32Array(1);
        var limit = Math.floor(4294967296 / max) * max;
        var value;
        do { crypto.getRandomValues(buffer); value = buffer[0]; } while (value >= limit);
        return value % max;
      }

      function names() {
        return list.value.split(/\r?\n/).map(function (line) { return line.trim(); }).filter(Boolean);
      }

      function updateRemaining() {
        var n = names().length;
        remaining.textContent = n === 0 ? QT.t("0 names in the list.") : nf(n, 0) + QT.t(" name") + (n === 1 ? "" : QT.t("s")) + QT.t(" left in the list.");
      }

      function pick() {
        var pool = names();
        result.textContent = "";
        if (!pool.length) { result.appendChild(E("p", { class: "hint" }, "Add at least one name.")); return; }
        var amount = Math.max(1, Math.min(100, parseInt(count.value, 10) || 1));
        if (unique.checked && amount > pool.length) {
          result.appendChild(E("p", { class: "msg er" }, QT.t("There are only ") + nf(pool.length, 0) + " " + QT.t("names in the list.")));
          return;
        }
        var chosen = [];
        var working = pool.map(function (name, idx) { return { name: name, idx: idx }; });
        var drawnIndices = Object.create(null);
        for (var i = 0; i < amount && working.length; i++) {
          var index = randomInt(working.length);
          var picked = working[index];
          chosen.push(picked.name);
          drawnIndices[picked.idx] = true;
          if (unique.checked) working.splice(index, 1);
        }
        chosen.forEach(function (name, index) {
          result.appendChild(E("div", { class: "winner" + (index === 0 ? " first" : "") }, raw(name)));
        });
        if (removeWinners.checked) {
          list.value = pool.filter(function (_, idx) { return !drawnIndices[idx]; }).join("\n");
        }
        updateRemaining();
      }

      /* Dice */
      var diceCount = E("select", {}, [1, 2, 3, 4, 5, 6].map(function (n) {
        return E("option", { value: String(n), selected: n === 2 }, n === 1 ? "1 die" : String(n) + " dice");
      }));
      var sides = E("select", {}, [4, 6, 8, 10, 12, 20].map(function (n) { return E("option", { value: String(n), selected: n === 6 }, "d" + n); }));
      var diceOut = E("div", { class: "dice-result", "aria-live": "polite" });
      var coinOut = E("div", { class: "dice-result", "aria-live": "polite" });

      function roll() {
        diceOut.textContent = "";
        var total = 0;
        for (var i = 0; i < parseInt(diceCount.value, 10); i++) {
          var value = randomInt(parseInt(sides.value, 10)) + 1;
          total += value;
          diceOut.appendChild(E("span", { class: "die" }, String(value)));
        }
        diceOut.appendChild(E("span", { class: "die-total" }, QT.t("Total") + " " + nf(total, 0)));
      }
      function flip() {
        coinOut.textContent = "";
        coinOut.appendChild(E("span", { class: "coin" }, randomInt(2) ? "Heads" : "Tails"));
      }

      list.addEventListener("input", QT.debounce(updateRemaining, 150));
      el.appendChild(F("Names or items (one per line)", list));
      el.appendChild(row(F("How many to pick", count)));
      el.appendChild(E("div", { class: "check-row" },
        E("label", { class: "check" }, unique, E("span", {}, "No repeats in one draw")),
        E("label", { class: "check" }, removeWinners, E("span", {}, "Remove winners from the list"))
      ));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: pick }, "Pick at random"),
        E("button", { type: "button", class: "btn ghost", onclick: function () { list.value = ""; result.textContent = ""; updateRemaining(); } }, "Clear")
      ));
      el.appendChild(result);
      el.appendChild(remaining);
      el.appendChild(E("h3", {}, "Dice"));
      el.appendChild(E("div", { class: "row" }, F("Dice", diceCount), F("Sides", sides)));
      el.appendChild(E("div", { class: "tool-actions" }, E("button", { type: "button", class: "btn", onclick: roll }, "Roll dice")));
      el.appendChild(diceOut);
      el.appendChild(E("h3", {}, "Coin"));
      el.appendChild(E("div", { class: "tool-actions" }, E("button", { type: "button", class: "btn", onclick: flip }, "Flip a coin")));
      el.appendChild(coinOut);
      updateRemaining();
    }
  });

  /* ------------------------------------------------------------------ *
   * Text to speech
   * ------------------------------------------------------------------ */
  QT.add({
    id: "text-to-speech",
    name: "Text to Speech",
    cat: "productivity",
    icon: "🔊",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "text to speech, read aloud, tts, speech synthesis, voice reader",
    desc: "Read text aloud with your browser's built-in voices, at your chosen speed and pitch.",
    intro: "Uses the speech synthesis voices installed on your device, so the text is not sent to a cloud service by this page. Voice availability and quality depend on your operating system and browser; some browsers offer only a few voices until more are installed.",
    related: ["word-counter", "text-cleaner", "stopwatch-timer"],
    render: function (el) {
      var text = E("textarea", { class: "area tall", placeholder: "Paste the text you want to hear…" });
      var voice = E("select", {});
      var rate = E("input", { type: "range", min: "0.5", max: "2", step: "0.1", value: "1", class: "range" });
      var rateLabel = E("output", { class: "range-value" }, "1×");
      var pitch = E("input", { type: "range", min: "0", max: "2", step: "0.1", value: "1", class: "range" });
      var pitchLabel = E("output", { class: "range-value" }, "1");
      var status = E("p", { class: "hint", "aria-live": "polite" });
      var supported = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
      var voices = [];
      var utterance = null;

      function loadVoices() {
        if (!supported) return;
        voices = window.speechSynthesis.getVoices();
        voice.textContent = "";
        if (!voices.length) {
          voice.appendChild(E("option", { value: "" }, "No voices available"));
          return;
        }
        voices.forEach(function (item, index) {
          var labelText = item.name + " — " + item.lang + (item.default ? " (" + QT.t("default") + ")" : "");
          voice.appendChild(E("option", { value: String(index) }, raw(labelText)));
        });
        var langPrefix = new RegExp("^" + (QT.locale || "en") + "\\b", "i");
        var preferred = voices.findIndex(function (item) { return langPrefix.test(item.lang) && item.default; });
        if (preferred < 0) preferred = voices.findIndex(function (item) { return langPrefix.test(item.lang); });
        if (preferred < 0) preferred = voices.findIndex(function (item) { return item.default; });
        voice.selectedIndex = preferred >= 0 ? preferred : 0;
      }

      function speak() {
        if (!supported) { status.textContent = QT.t("This browser does not support speech synthesis."); return; }
        if (!text.value.trim()) { status.textContent = QT.t("Enter some text first."); return; }
        window.speechSynthesis.cancel();
        utterance = new SpeechSynthesisUtterance(text.value.slice(0, 20000));
        var chosen = voices[parseInt(voice.value, 10)];
        if (chosen) {
          utterance.voice = chosen;
          utterance.lang = chosen.lang;
        }
        utterance.rate = parseFloat(rate.value);
        utterance.pitch = parseFloat(pitch.value);
        utterance.onstart = function () { status.textContent = QT.t("Speaking…"); };
        utterance.onend = function () { status.textContent = QT.t("Finished."); };
        utterance.onerror = function (event) { status.textContent = QT.t("Speech stopped (") + event.error + QT.t(")."); };
        window.speechSynthesis.speak(utterance);
      }

      if (!supported) {
        status.textContent = QT.t("This browser does not support the Web Speech API. Try a recent Chrome, Edge or Safari.");
        el.appendChild(status);
        return;
      }

      loadVoices();
      if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
      rate.addEventListener("input", function () { rateLabel.textContent = rate.value + QT.t("×"); });
      pitch.addEventListener("input", function () { pitchLabel.textContent = pitch.value; });

      el.appendChild(F("Text to read", text, "Up to 20,000 characters are sent to the voice engine on your device."));
      el.appendChild(F("Voice", voice));
      el.appendChild(E("div", { class: "row" }, F("Speed", rate, rateLabel), F("Pitch", pitch, pitchLabel)));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: speak }, "Speak"),
        E("button", { type: "button", class: "btn", onclick: function () {
          if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
            window.speechSynthesis.pause();
            status.textContent = QT.t("Paused.");
          }
        } }, "Pause"),
        E("button", { type: "button", class: "btn", onclick: function () {
          if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
            status.textContent = QT.t("Resumed.");
          }
        } }, "Resume"),
        E("button", { type: "button", class: "btn", onclick: function () { window.speechSynthesis.cancel(); status.textContent = QT.t("Stopped."); } }, "Stop")
      ));
      el.appendChild(status);
    }
  });
})();
