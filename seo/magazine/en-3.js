"use strict";
// Batch 3: 5 Developer Guides + 1 Text/SEO Guide (Articles 13-18)
module.exports = [
  {
    slug: "javascript-regex-cheat-sheet-with-examples",
    toolId: "regex-tester",
    category: "dev",
    keyword: "javascript regex examples cheat sheet",
    intent: "Developer Reference & Live Testing",
    title: "JavaScript Regex Cheat Sheet with Practical Examples",
    metaTitle: "JavaScript Regex Cheat Sheet & Examples | Quicktoolls",
    meta: "Master JavaScript regular expressions with copy-ready patterns, flags (g, i, m, s, u), capture groups, and ReDoS fixes. Test regex live free.",
    quickAnswer: "JavaScript regular expressions match, extract, and validate text using literal syntax (/pattern/flags) or new RegExp(). Combine core flags like g (global), i (case-insensitive), m (multiline), and u (Unicode) with explicit character classes to keep patterns readable, accurate, and safe from catastrophic backtracking.",
    intro: "Regular expressions can replace 40 lines of brittle string slicing with a single readable pattern—or silently break production edge cases when one flag or quantifier is wrong. Whether you are validating form inputs in a React app, parsing webhook logs in Node.js, or cleaning structured text, this JavaScript regex cheat sheet gives you battle-tested patterns, flag rules, and debugging habits you can verify live before committing code.",
    sections: [
      {
        h2: "Essential JavaScript Regex Flags",
        p: [
          "Flags change how the JavaScript RegExp engine scans a string. Leaving out a single flag—especially g or u—is one of the fastest ways to introduce subtle bugs across international user data."
        ],
        table: {
          headers: ["Flag", "Name", "What It Changes", "Common Use Case"],
          rows: [
            ["g", "Global", "Finds all matches instead of stopping at the first match", "Extracting every hashtag, link, or token in a document"],
            ["i", "Case-insensitive", "Matches uppercase and lowercase letters identically", "Checking domain names, hex codes, or user commands"],
            ["m", "Multiline", "^ and $ match the start and end of every line", "Parsing CSV rows, server logs, or Markdown headings"],
            ["s", "dotAll", "Allows . to match newline characters (\\n, \\r)", "Matching multi-line blocks between delimiters"],
            ["u", "Unicode", "Enables Unicode property escapes (\\p{L}) and full 4-byte emoji handling", "International names, accented words, and emoji parsing"],
            ["d", "Indices", "Includes start/end character indices (.indices) for matches and groups", "Syntax highlighters and rich-text editors"]
          ]
        }
      },
      {
        h2: "6 Copy-Ready JavaScript Regex Patterns",
        p: [
          "These six patterns cover the majority of everyday frontend and backend tasks. Always test them against realistic edge cases in the [Quicktoolls Regex Tester](/tools/regex-tester/) before shipping."
        ],
        steps: [
          "ISO Date (YYYY-MM-DD): /^(?<year>\\d{4})-(?<month>0[1-9]|1[0-2])-(?<day>0[1-9]|[12]\\d|3[01])$/ — uses ES2018 named capture groups so match.groups.year works without fragile numeric indices.",
          "URL Slug validation: /^[a-z0-9]+(?:-[a-z0-9]+)*$/ — enforces lowercase alphanumeric segments separated by single hyphens; pair this with our [SEO URL slug best practices guide](/articles/seo-url-slug-best-practices-guide/).",
          "Hex Color (#RGB or #RRGGBB): /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/ — validates CSS hex values without allocating an unnecessary capture group.",
          "Extract Unicode Hashtags (requires gu flags): /#[\\p{L}\\p{N}_]+/gu — matches English, accented European, Arabic, and CJK tags reliably.",
          "Pragmatic Email Check: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/ — catches obvious typos on the client while leaving real deliverability checks to a confirmation email.",
          "Duplicate Adjacent Words (requires gi flags): /\\b(\\w+)\\s+\\1\\b/gi — uses a backreference (\\1) to catch repeated typos like 'the the' in prose."
        ],
        callout: {
          label: "Practical tip",
          text: "Use non-capturing groups (?:...) whenever you only need grouping for alternation or quantifiers. Skipping unused capture groups makes your match arrays cleaner and slightly reduces allocation overhead."
        }
      },
      {
        h2: "Choosing the Right JavaScript Regex Method",
        p: [
          "JavaScript splits regex operations across RegExp and String methods. Picking the wrong one leads to unexpected return types or missing capture groups."
        ],
        bullets: [
          "regex.test(str): Returns a fast boolean. Ideal for form validation—just avoid the g flag on reused literals.",
          "str.match(regex): Returns capture groups for a single match (no g flag), or an array of matched substrings only (with g flag).",
          "str.matchAll(regex): Requires the g flag and returns an iterator containing every match plus all numbered and named capture groups.",
          "str.replaceAll(regex, replacement): Replaces every match safely; supports $1, $<name>, and callback functions for dynamic transforms."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        p: [
          "Even experienced JavaScript engineers get tripped up by engine quirks that only surface under production traffic or untrusted user input."
        ],
        sub: [
          {
            h3: "Catastrophic Backtracking (ReDoS)",
            p: [
              "Nested ambiguous quantifiers such as /^(a+)+$/ or /([a-zA-Z0-9]+)*$/ can take exponential time on a single failing input, freezing the browser main thread or a Node.js event loop. Replace overlapping quantifiers with negated character classes like [^\\s@]+, keep alternations mutually exclusive, and cap input length before running regex validation."
            ]
          },
          {
            h3: "The Stateful /g Flag Bug with .test() and .exec()",
            p: [
              "When a regex has the g (or y) flag, calling regex.test(str) advances regex.lastIndex after each match. Running the same global regex twice on 'abc' returns true, then false, then true again. Drop the g flag for boolean checks, or reset regex.lastIndex = 0 explicitly."
            ]
          },
          {
            h3: "Forgetting the u Flag on Emojis and Accented Text",
            p: [
              "Without the u flag, JavaScript treats a 4-byte emoji as two UTF-16 code units, so /^.$/ fails on a single emoji and \\p{L} throws a SyntaxError. Always add u when matching names, user bios, or internationalized content."
            ]
          },
          {
            h3: "Forgetting to Escape Dynamic Strings in new RegExp()",
            p: [
              "Interpolating a user's search term directly into new RegExp(term) breaks whenever the term contains dots, brackets, or question marks (such as 'C++' or 'v2.0'). Escape special metacharacters with term.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&') first, or prototype bulk edits safely with [Find and Replace](/tools/find-replace/)."
            ]
          }
        ],
        callout: {
          label: "Security note",
          text: "Never compile untrusted user input directly into new RegExp() on a server. A malicious pattern can trigger a Regular Expression Denial of Service (ReDoS) attack in milliseconds."
        }
      },
      {
        h2: "Step-by-Step: Test Patterns Safely Before Shipping",
        steps: [
          "Open Quicktoolls Regex Tester and paste your pattern alongside realistic multi-line test data, including failing edge cases and empty strings.",
          "Toggle the exact flags (g, i, m, s, u) your production code uses so match behavior is identical.",
          "Inspect highlighted matches and verify both numbered ($1, $2) and named capture groups in the output table.",
          "If you are parsing query strings or API payloads, double-check the raw structure first with [URL Parser](/tools/url-parser/) or a JSON formatter instead of writing a fragile regex."
        ]
      }
    ],
    faq: [
      ["Why does my regex only match once when I remove the g flag?", "Without the global (g) flag, JavaScript stops after the first match. Adding g instructs String.prototype.match(), matchAll(), and replace() to scan the entire string for every match."],
      ["When should I enable the u (Unicode) flag in JavaScript?", "Enable u whenever your text may contain emojis, accented characters, or non-Latin scripts like Arabic, Hindi, or CJK. It also unlocks Unicode property escapes such as \\p{L} for any letter."],
      ["Why does regex.test() alternate between true and false on the same string?", "That happens when a RegExp with the g flag is reused across calls. Each successful .test() advances the regex's internal lastIndex property; remove the g flag for boolean validation."],
      ["Should I parse HTML, JSON, or URLs with regular expressions?", "No. Use native parsers such as DOMParser, JSON.parse(), and the built-in URL API for nested or structured formats. Reserve regex for flat patterns like tokens, slugs, and log lines."],
      ["Are my test strings uploaded to a server in Quicktoolls Regex Tester?", "No. The tool runs directly on your browser's native JavaScript RegExp engine, so your patterns and sample data never leave your device."]
    ],
    relatedTools: ["find-replace", "url-parser", "json-formatter"],
    relatedArticles: ["decode-and-inspect-jwt-tokens-safely", "seo-url-slug-best-practices-guide"],
    sources: [
      { label: "MDN Web Docs — Regular Expressions Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions" }
    ],
    conclusion: "Clean regular expressions save hours of string-parsing boilerplate—provided you verify flags, capture groups, and backtracking behavior up front. Test your next pattern live in Quicktoolls Regex Tester before merging."
  },
  {
    slug: "unix-timestamp-seconds-vs-milliseconds-guide",
    toolId: "timestamp-converter",
    category: "dev",
    keyword: "unix timestamp seconds vs milliseconds",
    intent: "Developer Troubleshooting",
    title: "Unix Timestamp: Seconds vs. Milliseconds Explained",
    metaTitle: "Unix Timestamp: Seconds vs Milliseconds | Quicktoolls",
    meta: "Fix 1970 and year-56000 date bugs fast. Learn 10-digit Unix seconds vs. 13-digit JavaScript milliseconds, UTC, ISO 8601, and Year 2038 limits.",
    quickAnswer: "Unix timestamps in seconds are 10-digit integers (used by POSIX, Python, Stripe, and JWTs), whereas millisecond timestamps are 13-digit integers (used by JavaScript Date.now() and Java). Passing seconds into JavaScript's new Date() shows January 1970; passing milliseconds into a seconds-based API produces dates in the year 56,000+.",
    intro: "If your dashboard has ever displayed a customer's signup date as January 20, 1970—or a subscription renewal in the year 56,942—you hit the classic Unix epoch unit mismatch. Seconds and milliseconds look nearly identical in JSON payloads and server logs, yet mixing them breaks session expiration, billing webhooks, and analytics charts across US, UK, Canadian, and Australian time zones.",
    sections: [
      {
        h2: "Seconds vs. Milliseconds Across Popular Languages and APIs",
        p: [
          "The Unix epoch counts elapsed time since January 1, 1970 00:00:00 UTC (excluding leap seconds). The catch is that different runtimes and APIs standardize on different precisions."
        ],
        table: {
          headers: ["Platform / Standard", "Default Unit", "Example (2026-11-30T12:00:00Z)", "Length"],
          rows: [
            ["JavaScript (Date.now(), new Date())", "Milliseconds", "1796040000000", "13 digits"],
            ["Java / Kotlin (System.currentTimeMillis)", "Milliseconds", "1796040000000", "13 digits"],
            ["Python (time.time()) / PHP / Go", "Seconds", "1796040000", "10 digits"],
            ["JWT (exp, iat, nbf) & Stripe API", "Seconds", "1796040000", "10 digits"],
            ["PostgreSQL / MySQL UNIX_TIMESTAMP()", "Seconds", "1796040000", "10 digits"],
            ["Go time.UnixMicro() / UnixNano()", "Microseconds / Nanoseconds", "1796040000000000", "16 / 19 digits"]
          ]
        }
      },
      {
        h2: "How to Convert Between Seconds and Milliseconds in Code",
        p: [
          "Converting between units is a factor of 1,000, but you should always round down with Math.floor() when converting milliseconds to seconds so integer APIs like Stripe or JWT claims never receive a decimal."
        ],
        bullets: [
          "Seconds to JavaScript Date: new Date(unixSeconds * 1000) — multiplies 10-digit seconds into milliseconds before instantiating Date.",
          "JavaScript now to Unix seconds: Math.floor(Date.now() / 1000) — strips sub-second decimals required by strict integer APIs.",
          "ISO 8601 string to Unix seconds: Math.floor(Date.parse('2026-11-30T12:00:00Z') / 1000) — parses UTC strings cleanly across browsers.",
          "PostgreSQL & MySQL epoch queries: EXTRACT(EPOCH FROM created_at)::BIGINT in PostgreSQL or UNIX_TIMESTAMP(created_at) in MySQL.",
          "Quick visual check: 10 digits (~1.7 billion) is seconds; 13 digits (~1.7 trillion) is milliseconds; 16 digits is microseconds."
        ],
        callout: {
          label: "Practical tip",
          text: "Name your JSON fields and database columns with explicit unit suffixes such as expires_at_sec or created_at_ms—or store ISO 8601 UTC strings (2026-11-30T12:00:00Z)—so no teammate or downstream API consumer has to guess the unit."
        }
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        p: [
          "Most production timestamp incidents trace back to four predictable failure modes. Knowing how to spot them saves hours of log diving during on-call incidents."
        ],
        sub: [
          {
            h3: "Passing 10-Digit Seconds into JavaScript new Date()",
            p: [
              "JavaScript's new Date(1796040000) interprets the argument as 1.796 billion milliseconds—roughly 20.7 days after the epoch—rendering January 21, 1970. Multiply by 1000 before constructing the Date object, especially when reading JWT exp claims; you can verify token claims directly with the [JWT Decoder](/tools/jwt-decoder/) or our [JWT inspection guide](/articles/decode-and-inspect-jwt-tokens-safely/)."
            ]
          },
          {
            h3: "Sending Date.now() to Stripe, OAuth, or Unix Seconds APIs",
            p: [
              "Sending a 13-digit Date.now() value where an API expects 10-digit seconds makes a token appear valid until the year 58,000+ or triggers a 400 validation error. Always divide by 1000 and call Math.floor() before sending epoch seconds to payment gateways, webhook signatures, or OAuth providers."
            ]
          },
          {
            h3: "The Year 2038 Problem (32-Bit Signed Integer Overflow)",
            p: [
              "Legacy C programs, older MySQL TIMESTAMP columns, and 32-bit embedded devices store Unix seconds in a signed 32-bit integer, which maxes out at 2,147,483,647 (January 19, 2038 03:14:07 UTC) before wrapping around to December 1901. Store timestamps in 64-bit BIGINT columns or modern DATETIME/TIMESTAMPTZ types—especially for mortgages, TLS certificates, and long-term contracts."
            ]
          },
          {
            h3: "Confusing Epoch Storage with Local Time Zones and DST",
            p: [
              "A Unix timestamp is always UTC and never shifts for Daylight Saving Time. Bugs appear when developers add or subtract timezone offsets directly to an epoch number instead of formatting the UTC epoch at display time. When coordinating releases across New York, London, Toronto, and Sydney, verify wall-clock offsets with the [Time Zone Converter](/tools/time-zone-converter/)."
            ]
          }
        ],
        callout: {
          label: "Watch out",
          text: "Parsing an ISO date string without a trailing Z or offset (like '2026-11-30T12:00:00') treats it as local time in JavaScript, whereas '2026-11-30' (date-only) is parsed as UTC—a notorious source of off-by-one-day bugs."
        }
      },
      {
        h2: "Step-by-Step: Convert Any Epoch Timestamp or ISO Date",
        steps: [
          "Open [Quicktoolls Unix Timestamp Converter](/tools/timestamp-converter/) and paste any 10-digit seconds value, 13-digit milliseconds value, negative pre-1970 integer, or ISO 8601 string.",
          "Keep Unit set to Auto-detect for modern dates, or manually force Seconds or Milliseconds when inspecting historical timestamps close to 1970.",
          "Compare Unix seconds, Unix milliseconds, ISO 8601 (UTC), formatted UTC time, local browser time, and relative time side by side.",
          "Use the current-time button to grab a fresh epoch for API testing, or switch to a date calculator when you need calendar intervals and business-day math."
        ]
      }
    ],
    faq: [
      ["What is a negative Unix timestamp?", "A negative Unix timestamp represents a point in time before January 1, 1970 00:00:00 UTC. For example, -86400 seconds equals December 31, 1969 00:00:00 UTC."],
      ["Are Unix timestamps affected by time zones or Daylight Saving Time?", "No. A Unix timestamp is always measured in UTC from the 1970 epoch. Time zones and Daylight Saving Time only apply when formatting that timestamp for human display."],
      ["What is the Year 2038 problem and does JavaScript suffer from it?", "The Year 2038 problem affects signed 32-bit integers, which overflow on January 19, 2038 UTC. JavaScript stores dates as 64-bit IEEE-754 floats covering roughly 285,616 years before and after 1970, so JS is unaffected, though 32-bit database columns still are."],
      ["How do I tell whether a timestamp is in seconds, milliseconds, or microseconds?", "For current dates, 10 digits means seconds, 13 digits means milliseconds, 16 digits means microseconds, and 19 digits means nanoseconds."],
      ["Does Quicktoolls Unix Timestamp Converter send my data to a server?", "No. All epoch parsing, ISO 8601 formatting, and local time-zone conversions run 100% locally in your browser."]
    ],
    relatedTools: ["time-zone-converter", "jwt-decoder", "date-calculator"],
    relatedArticles: ["decode-and-inspect-jwt-tokens-safely", "calculate-business-days-between-dates-excluding-holidays"],
    sources: [
      { label: "MDN Web Docs — JavaScript Date Reference", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" }
    ],
    conclusion: "Stop guessing whether a log value is in seconds or milliseconds—or writing throwaway console snippets. Inspect any epoch in UTC, ISO 8601, and local time instantly with Quicktoolls Unix Timestamp Converter."
  },
  {
    slug: "how-to-format-sql-queries-for-readability",
    toolId: "sql-formatter",
    category: "dev",
    keyword: "how to format sql queries cleanly",
    intent: "Developer Best Practices",
    title: "How to Format SQL Queries for Clean Code Reviews",
    metaTitle: "How to Format SQL Queries for Clean Code | Quicktoolls",
    meta: "Format messy PostgreSQL, MySQL, and SQL Server queries into clean, readable clauses for faster debugging and code reviews—privately in-browser.",
    quickAnswer: "Clean SQL formatting puts every major clause (SELECT, FROM, JOIN, WHERE, GROUP BY, ORDER BY) on its own line, uppercases keywords while keeping identifiers lowercase, and indents AND/OR filter conditions. Consistent formatting makes logic bugs and noisy Git diffs immediately obvious during code reviews.",
    intro: "A 600-character single-line SQL query copied from an ORM log, Slow Query Log, or BI dashboard is nearly impossible to audit safely. One missing pair of parentheses around an OR condition—or a misjoined foreign key—can silently double revenue figures or leak another tenant's records. Formatting SQL consistently turns dense walls of text into scannable logic that both reviewers and incident responders can verify in seconds.",
    sections: [
      {
        h2: "5 SQL Formatting Habits Senior Engineers Follow",
        p: [
          "Whether your team writes PostgreSQL, MySQL, or SQL Server, five simple conventions eliminate 90% of formatting debates in pull requests."
        ],
        steps: [
          "Uppercase SQL keywords (SELECT, FROM, LEFT JOIN, WHERE, GROUP BY, HAVING, ORDER BY) while keeping table and column names in lowercase snake_case so keywords stand out visually.",
          "Start every major clause on its own line and list one column per line in SELECT statements so adding or removing a field creates a clean one-line Git diff.",
          "Indent boolean continuations (AND, OR, ON) one level beneath WHERE and JOIN so filter precedence is unmistakable.",
          "Use descriptive table aliases (u for users, inv for invoices—never meaningless a, b, c) and qualify every column in multi-table joins.",
          "Break complex subqueries into named Common Table Expressions (WITH active_users AS (...)) so readers follow data transformations top to bottom."
        ]
      },
      {
        h2: "Before and After: Why Formatting Catches Bugs Faster",
        table: {
          headers: ["Unformatted Single-Line Query", "Clean Formatted Structure", "Engineering Impact"],
          rows: [
            ["WHERE status = 'paid' OR status = 'trial' AND org_id = 42 buried mid-line", "Each AND/OR sits indented on its own line with explicit parentheses", "Prevents cross-tenant data leaks caused by AND binding tighter than OR"],
            ["JOIN conditions crammed onto the FROM line", "Each LEFT JOIN and ON clause aligns vertically", "Missing join predicates (accidental Cartesian products) jump out immediately"],
            ["One-line query in a migration or repository file", "Multi-line clauses with one column per line", "Git blame and PR diffs highlight only the exact filter changed"]
          ]
        },
        callout: {
          label: "Practical tip",
          text: "Keep a consistent style across your entire data pipeline: format SQL with [Quicktoolls SQL Formatter](/tools/sql-formatter/), inspect exported JSON payloads with [JSON Formatter](/tools/json-formatter/), and convert tabular exports cleanly with our [CSV to JSON guide](/articles/convert-csv-to-json-for-apis-and-apps/)."
        }
      },
      {
        h2: "Common Mistakes and Troubleshooting Across SQL Dialects",
        p: [
          "Formatting SQL safely requires a real tokenizer—not naive find-and-replace—and an eye for dialect differences across PostgreSQL, MySQL, and SQL Server."
        ],
        sub: [
          {
            h3: "Corrupting Quoted Strings, Comments, and Dialect Operators",
            p: [
              "Running a quick regex replacement over raw SQL can break string literals containing keywords (such as 'Order by phone') or split multi-character operators. A proper lexer preserves single-quoted strings, -- line comments, /* block comments */, PostgreSQL :: type casts and ->> JSONB operators, MySQL backtick identifiers, and SQL Server [bracketed] names intact."
            ]
          },
          {
            h3: "AND/OR Operator Precedence Bugs",
            p: [
              "In every major SQL dialect, AND has higher precedence than OR. Writing WHERE tenant_id = 7 AND role = 'admin' OR role = 'owner' returns owners from every tenant. Always wrap OR groups in parentheses and indent each branch clearly so reviewers can verify the boolean tree at a glance."
            ]
          },
          {
            h3: "Formatting Dialect-Specific Pagination and Identifiers",
            p: [
              "PostgreSQL and MySQL use LIMIT/OFFSET with double quotes or backticks for reserved identifiers, whereas SQL Server uses TOP or OFFSET ... FETCH NEXT with square brackets. Keep dialect keywords intact when formatting queries destined for production migrations, and never paste credentials or live customer PII into cloud-hosted formatters."
            ]
          },
          {
            h3: "Silent NULL Comparison Traps (= NULL vs. IS NULL)",
            p: [
              "Clean formatting also helps you spot subtle SQL logic errors like WHERE deleted_at != NULL, which evaluates to UNKNOWN and returns zero rows in PostgreSQL, MySQL, and SQL Server. Always use IS NULL or IS NOT NULL (or IS DISTINCT FROM in PostgreSQL) for nullable columns."
            ]
          }
        ],
        callout: {
          label: "Security note",
          text: "Production queries often expose internal table names, schema architecture, and filter literals. Format them client-side in your browser so sensitive queries never traverse third-party servers."
        }
      },
      {
        h2: "Step-by-Step: Format SQL Queries Privately in Your Browser",
        steps: [
          "Open Quicktoolls SQL Formatter and paste your raw query from ORM logs, psql, MySQL Workbench, or SSMS.",
          "Click Format SQL to run the local lexer-based formatter, which aligns clauses and preserves strings, comments, and operators (!=, <>, <=, >=, ::).",
          "Review the indented WHERE, JOIN, and CTE blocks to verify parentheses and aliases.",
          "Click Copy result or Download a .sql file—or if you are converting query exports for an API, switch to the [CSV to JSON Converter](/tools/csv-json-converter/)."
        ]
      }
    ],
    faq: [
      ["Will Quicktoolls SQL Formatter corrupt text inside single quotes or comments?", "No. The lexer tokenizes single-quoted string literals, double-quoted identifiers, bracketed identifiers, -- line comments, and /* block comments */ separately so their contents remain untouched."],
      ["Does the formatter preserve PostgreSQL :: casts and JSONB operators?", "Yes. Multi-character operators including ::, !=, <>, <=, >=, :=, and => are recognized as single tokens and formatted cleanly without inserting spaces."],
      ["Does SQL formatting change query performance?", "No. Whitespace, line breaks, and keyword casing are ignored by database query planners. Formatting improves human readability, debugging speed, and code-review accuracy without altering execution plans."],
      ["Does formatting validate my query against my database schema?", "No. A formatter enforces clean syntax layout, not schema checks. Always run EXPLAIN or EXPLAIN ANALYZE in a staging environment to verify indexes, column names, and execution cost."],
      ["Is my SQL query uploaded to a server when I format it here?", "No. All tokenization and formatting execute locally in your browser, keeping private table names, schemas, and filter values on your device."]
    ],
    relatedTools: ["json-formatter", "xml-formatter", "csv-json-converter"],
    relatedArticles: ["convert-csv-to-json-for-apis-and-apps", "javascript-regex-cheat-sheet-with-examples"],
    sources: [
      { label: "PostgreSQL Official SQL Syntax Documentation", url: "https://www.postgresql.org/docs/current/sql-syntax.html" }
    ],
    conclusion: "Clean, consistent SQL makes logic bugs obvious before they reach production. Paste your next log dump or pull-request query into Quicktoolls SQL Formatter for instant local formatting."
  },
  {
    slug: "minify-css-and-html-for-faster-page-loads",
    toolId: "css-minifier",
    category: "dev",
    keyword: "minify css and html for page speed",
    intent: "Web Performance / Core Web Vitals",
    title: "How to Minify CSS and HTML for Faster Page Loads",
    metaTitle: "Minify CSS & HTML for Faster Page Loads | Quicktoolls",
    meta: "Shrink CSS and HTML payload size safely—preserving calc(), :hover, and inline scripts—to boost FCP, LCP, and Core Web Vitals with Gzip/Brotli.",
    quickAnswer: "Minifying CSS and HTML removes comments, redundant whitespace, and trailing semicolons without changing how browsers render the page. It typically cuts raw asset size by 15–35%, trims an extra 5–15% even after Gzip or Brotli compression, and speeds up First Contentful Paint (FCP) and Largest Contentful Paint (LCP).",
    intro: "Stylesheets are render-blocking by default: the browser cannot paint a single pixel of your layout until critical CSS is downloaded and parsed into the CSSOM. On mid-range mobile devices and high-latency cellular connections, bloated CSS and HTML directly hurt Core Web Vitals like FCP and LCP. Safe minification strips dead bytes out of production assets while protecting fragile syntax such as calc(), custom properties, and inline scripts.",
    sections: [
      {
        h2: "What Safe CSS and HTML Minification Removes vs. Preserves",
        p: [
          "A naive whitespace stripper will break valid CSS and HTML in seconds. A spec-aware minifier knows exactly which spaces carry semantic meaning and which ones are pure formatting."
        ],
        table: {
          headers: ["Code Element", "Minification Action", "Why It Matters"],
          rows: [
            ["/* CSS comments */ & <!-- HTML comments -->", "Removed (keeps conditional comments)", "Zero runtime effect; immediate byte reduction"],
            ["Whitespace around { } ; , in declarations", "Removed", "Compact stylesheets with identical cascade behavior"],
            ["Space before : in selectors (.card :hover)", "Preserved", "Removing it turns descendant :hover into .card:hover"],
            ["Spaces around + and - in calc(100% - 20px)", "Preserved", "CSS Values spec requires spaces around + and - inside calc()"],
            ["CSS custom property space toggle (--x: ;)", "Preserved", "Dropping the single space breaks valid empty-token custom properties"],
            ["<script>, <style>, <pre>, <code>, <textarea>", "Preserved verbatim", "Prevents mangling inline JavaScript or preformatted code blocks"],
            ["Space between <b>Hello</b> <i>world</i>", "Collapsed to 1 space", "Prevents adjacent inline words from merging into 'Helloworld'"]
          ]
        }
      },
      {
        h2: "Why Minification Still Matters Alongside Gzip and Brotli",
        p: [
          "A common myth is that server-side Gzip or Brotli compression makes minification unnecessary. In practice, they solve different parts of the performance budget and compound together."
        ],
        bullets: [
          "Smaller compressed transfers: Stripping comments and long indentation still saves an additional 5–15% on top of Gzip or Brotli because comments contain unique words that compress poorly.",
          "Faster mobile parsing: Even after Brotli decompression, the browser's HTML and CSS parsers must tokenize every character. Smaller uncompressed strings reduce main-thread parse time on budget Android phones.",
          "Cleaner critical CSS inlining: When you inline critical above-the-fold styles in the document <head> to improve LCP, minification keeps the initial HTML packet within the first 14 KB TCP congestion window.",
          "Lower CDN egress and faster cold caches: On high-traffic sites serving readers across North America, the UK, and Australia, shaving 20–40 KB off every uncached HTML and CSS response cuts bandwidth bills and improves Time to First Byte (TTFB) reliability."
        ],
        callout: {
          label: "Practical tip",
          text: "If you build complex backgrounds or shadows with [CSS Gradient Generator](/tools/gradient-generator/), run the final production stylesheet through [Quicktoolls CSS Minifier](/tools/css-minifier/) before deploying."
        }
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        p: [
          "Most minification regressions happen when teams use regex one-liners instead of state-machine minifiers, or mix up source and build artifacts."
        ],
        sub: [
          {
            h3: "Breaking CSS calc() Expressions",
            p: [
              "In CSS, calc(100% - 20px) is valid, whereas calc(100%-20px) is silently ignored by the browser. Always verify that your minifier keeps spaces around + and - operators inside calc(), min(), max(), and clamp(), while safely collapsing redundant spaces around * and /."
            ]
          },
          {
            h3: "Collapsing Descendant Pseudo-Class Selectors",
            p: [
              "There is a huge difference between .card:hover (hovering the card itself) and .card :hover (hovering any child inside the card). Aggressive regex minifiers that strip every space before a colon silently break interactive hover, focus-visible, and nth-child states across your UI."
            ]
          },
          {
            h3: "Corrupting Inline Scripts or Preformatted Markup",
            p: [
              "Removing newlines inside an inline <script> tag without semicolons triggers JavaScript syntax errors, and collapsing spaces inside <pre> or <code> destroys indentation. Use a dedicated [HTML Minifier](/tools/html-minifier/) that leaves raw-text elements untouched and collapses inter-element whitespace cleanly."
            ]
          },
          {
            h3: "Inlining Oversized Base64 Assets Inside Minified CSS",
            p: [
              "Minifying CSS saves kilobytes, only for a single embedded 80 KB PNG data URI to wipe out the gain and block first render. Keep CSS lean and read our guide on [when to embed images as Base64 data URIs](/articles/embed-images-as-base64-data-uri-when-to-use/) before inlining binary assets."
            ]
          }
        ],
        callout: {
          label: "Watch out",
          text: "Never commit minified output as your only editable file. Keep formatted source files in Git, generate minified .min.css/.html artifacts at build time, and ship source maps for debugging."
        }
      },
      {
        h2: "Step-by-Step: Minify Stylesheets and Markup Locally",
        steps: [
          "Open Quicktoolls CSS Minifier for stylesheets or HTML Minifier for markup snippets and landing pages.",
          "Paste your formatted source code and click Minify CSS or Minify HTML.",
          "Review the status bar to confirm exact before-and-after byte counts and percentage saved.",
          "Copy the output or download the minified file, then verify layout, FCP, and LCP in Chrome DevTools Lighthouse with network throttling enabled."
        ]
      }
    ],
    faq: [
      ["Does minifying CSS and HTML directly improve Google rankings?", "Minification reduces transfer size and render-blocking parse time, which improves Core Web Vitals (especially FCP and LCP)—a real page-experience signal alongside content relevance."],
      ["Does Quicktoolls CSS Minifier break calc() or CSS custom property space toggles?", "No. The state-machine minifier preserves required spaces inside calc(), quoted strings, url(...) values, descendant pseudo-class selectors, and custom property space toggles like --x: ;."],
      ["Will HTML Minifier break inline JavaScript inside <script> tags?", "No. Raw-text elements including <script>, <style>, <pre>, <code>, and <textarea> are preserved verbatim so inline scripts and code snippets never break."],
      ["Should I still minify files if Cloudflare or Nginx enables Brotli?", "Yes. Minifying before Brotli or Gzip still trims an extra 5–15% off transferred bytes and lowers browser CPU parse time after decompression."],
      ["Are my stylesheets or HTML templates uploaded to a server?", "No. Both minifiers execute completely offline inside your browser."]
    ],
    relatedTools: ["html-minifier", "xml-formatter", "gradient-generator"],
    relatedArticles: ["embed-images-as-base64-data-uri-when-to-use", "css-gradients-and-box-shadows-design-guide"],
    sources: [
      { label: "web.dev — Minify CSS for Faster Rendering", url: "https://web.dev/articles/minify-css" }
    ],
    conclusion: "Fast pages start with lean render-blocking assets. Strip wasted bytes safely—without breaking calc(), selectors, or inline scripts—using Quicktoolls CSS Minifier and HTML Minifier."
  },
  {
    slug: "base64-encoding-explained-for-developers",
    toolId: "base64",
    category: "dev",
    keyword: "what is base64 encoding used for",
    intent: "Developer Practical Guide",
    title: "Base64 Encoding Explained: UTF-8, URL-Safe & Common Uses",
    metaTitle: "Base64 Encoding Explained: UTF-8 & URLs | Quicktoolls",
    meta: "Learn how Base64 encoding works, Standard vs. Base64URL for JWTs, fixing btoa() UTF-8 errors, and why Base64 is encoding—never encryption.",
    quickAnswer: "Base64 converts binary bytes into 64 printable ASCII characters (A–Z, a–z, 0–9, +, /) so binary data can travel safely through text-only protocols like JSON, HTTP headers, and email. It adds roughly 33% size overhead and provides zero encryption—anyone can decode Base64 without a key.",
    intro: "Base64 appears everywhere in modern software: HTTP Basic Auth headers, JSON Web Tokens (JWTs), Kubernetes Secrets, MIME email attachments, and inline image data URIs. Despite being one of the oldest building blocks on the web (RFC 4648), developers routinely trip over three things: Standard Base64 versus Base64URL, JavaScript's btoa() crashing on Unicode text, and mistaking Base64 for security.",
    sections: [
      {
        h2: "How Base64 Works (and Why It Adds ~33% Overhead)",
        p: [
          "Under the hood, Base64 takes every 3 bytes of input (24 bits) and splits them into four 6-bit groups. Each 6-bit value (0–63) maps to one printable ASCII character. Because 3 binary bytes become 4 ASCII characters, Base64-encoded payloads are always about 33% larger than the original bytes—plus 1 or 2 trailing '=' padding characters when the input length is not divisible by 3.",
          "That 33% tax is completely acceptable for small headers, tokens, or tiny icons, but it makes Base64 a poor choice for large file uploads or multi-megabyte media where multipart/form-data or pre-signed object storage URLs perform far better."
        ],
        bullets: [
          "HTTP Basic Auth: Encodes username:password into a single header-safe ASCII token (must always run over HTTPS).",
          "JWTs & OAuth PKCE: Uses Base64URL so headers, payloads, and code challenges never break URL routing.",
          "MIME Email & JSON APIs: Embeds PDFs, TLS certificates, or small binary blobs inside UTF-8 JSON fields without control-character corruption.",
          "Inline Data URIs: Embeds tiny SVG or PNG icons directly in HTML or CSS—though anything larger than a few kilobytes is better served as a cached static file."
        ]
      },
      {
        h2: "Standard Base64 vs. Base64URL (RFC 4648)",
        p: [
          "Standard Base64 uses + and /, which have special meaning in URL query strings (space) and file paths (directory separator). Base64URL swaps those two characters so tokens survive URLs cleanly without extra percent-encoding."
        ],
        table: {
          headers: ["Variant", "62nd & 63rd Chars", "Padding (=)", "Common Standards"],
          rows: [
            ["Standard Base64 (RFC 4648 §4)", "+ and /", "Usually required", "HTTP Basic Auth, MIME email, Data URIs, Kubernetes Secrets"],
            ["Base64URL (RFC 4648 §5)", "- and _", "Usually omitted", "JWT headers & payloads, OAuth 2.0 PKCE, URL-safe tokens"]
          ]
        },
        callout: {
          label: "Practical tip",
          text: "If you are debugging a JSON Web Token, use the dedicated [JWT Decoder](/tools/jwt-decoder/) or read our [safe JWT inspection guide](/articles/decode-and-inspect-jwt-tokens-safely/) to decode Base64URL segments and inspect exp timestamps automatically."
        }
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        p: [
          "Most Base64 bugs happen at language boundaries—especially when passing UTF-8 text through legacy browser APIs, placing Standard Base64 in URLs, or mishandling omitted padding."
        ],
        sub: [
          {
            h3: "JavaScript btoa() Throwing InvalidCharacterError on UTF-8",
            p: [
              "Browser btoa() and atob() predate modern Unicode handling and only accept Latin-1 (code points 0–255). Passing an emoji, accented character outside Latin-1, Arabic, or CJK text immediately throws an InvalidCharacterError. Always encode strings to UTF-8 bytes with new TextEncoder().encode(str) before Base64-encoding—which [Quicktoolls Base64 Encode & Decode](/tools/base64/) does automatically."
            ]
          },
          {
            h3: "Breaking Query Strings with Unescaped + and /",
            p: [
              "Dropping a Standard Base64 string into ?token=abc+def/12== causes web servers to decode + as a space, silently corrupting the payload. Either switch to Base64URL (- and _, no padding) or percent-encode the value with [URL Encode & Decode](/tools/url-codec/)."
            ]
          },
          {
            h3: "Treating Base64 as Encryption or Obfuscation",
            p: [
              "Base64 is a reversible transport encoding, not cryptography. Storing API keys in Base64—such as plain Kubernetes Secrets committed to Git—provides zero confidentiality. Encrypt sensitive secrets with KMS or Vault, and hash user passwords with Argon2id, bcrypt, or scrypt."
            ]
          },
          {
            h3: "Missing Padding (=) Errors in Strict Decoders",
            p: [
              "While JWTs omit trailing = padding by specification, strict decoders in Python, Go, or .NET often reject unpadded strings with 'Incorrect padding' errors. Restore padding by appending '=' until string.length % 4 === 0, or use your runtime's raw URL-safe decoder (such as Go's base64.RawURLEncoding or Node's Buffer.from(str, 'base64url'))."
            ]
          }
        ],
        callout: {
          label: "Security note",
          text: "Never paste production credentials, private keys, or live customer tokens into server-backed Base64 websites. Decode sensitive payloads offline in your browser or local terminal."
        }
      },
      {
        h2: "Step-by-Step: Encode or Decode UTF-8 and Base64URL Locally",
        steps: [
          "Open Quicktoolls Base64 Encode & Decode and select Standard Base64 or URL-safe Base64 (Base64URL).",
          "Paste UTF-8 text (including emojis, JSON, or non-Latin scripts) to encode, or paste an encoded string to decode.",
          "Check for immediate validation feedback if the input contains illegal characters, missing padding, or invalid UTF-8 byte sequences.",
          "Copy the clean result—all processing stays 100% local in your browser."
        ]
      }
    ],
    faq: [
      ["Does Base64 compress data or make files smaller?", "No. Base64 expands binary data by approximately 33% because every 3 input bytes are represented as 4 ASCII characters."],
      ["Why do some Base64 strings end with = or ==?", "Base64 processes input in 3-byte (24-bit) blocks. When the final block has only 1 or 2 bytes, one or two = characters pad the output to a multiple of 4 characters. Base64URL often omits padding."],
      ["Is Base64 safe for storing passwords or API keys?", "Never. Base64 has no secret key and can be decoded by anyone in milliseconds. Hash passwords with Argon2id or bcrypt, and encrypt API keys with a proper secrets manager."],
      ["Why does JavaScript btoa() fail on emojis and non-English characters?", "Because btoa() only accepts single-byte Latin-1 characters (0–255). Convert your string to UTF-8 bytes with TextEncoder first, or use a UTF-8-safe Base64 encoder."],
      ["Are my Base64 strings sent to a server in Quicktoolls?", "No. Encoding and decoding run entirely in your browser with zero network requests."]
    ],
    relatedTools: ["jwt-decoder", "url-codec", "image-to-base64"],
    relatedArticles: ["decode-and-inspect-jwt-tokens-safely", "embed-images-as-base64-data-uri-when-to-use"],
    sources: [
      { label: "RFC 4648 — The Base16, Base32, and Base64 Data Encodings", url: "https://datatracker.ietf.org/doc/html/rfc4648" }
    ],
    conclusion: "Use Base64 when you need binary-safe transport—not security—and pick Base64URL whenever tokens travel through links or JWTs. Encode and decode UTF-8 safely with Quicktoolls Base64 Encode & Decode."
  },
  {
    slug: "seo-url-slug-best-practices-guide",
    toolId: "slug-generator",
    category: "text",
    keyword: "seo url slug best practices",
    intent: "SEO / Content Marketing",
    title: "SEO URL Slug Best Practices: Clean Permalinks That Rank",
    metaTitle: "SEO URL Slug Best Practices & Examples | Quicktoolls",
    meta: "Write clean, high-ranking URL slugs using Google Search Central rules: hyphens vs. underscores, ideal length, stop words, accents, and 301s.",
    quickAnswer: "An SEO-friendly URL slug is short (3–6 descriptive words), strictly lowercase, uses hyphens (-) instead of underscores (_), avoids dates in evergreen pages, and transliterates accented characters into clean ASCII. Never change an already-ranking URL slug without deploying a permanent 301 redirect.",
    intro: "A URL slug is the readable path segment at the end of a web address (such as /seo-url-slug-best-practices-guide/). Before a searcher even clicks, a clean slug confirms what the page covers, builds trust in search snippets and social shares, and helps search crawlers understand your site hierarchy. Following Google Search Central's URL structure guidelines takes seconds during publishing and prevents years of redirect debt.",
    sections: [
      {
        h2: "7 Rules for High-Performing SEO URL Slugs",
        p: [
          "Whether you run WordPress, Next.js, Shopify, or a static site, these seven rules apply consistently across Google Search and international English markets (US, UK, Canada, and Australia)."
        ],
        steps: [
          "Use hyphens (-), never underscores (_): Google's URL structure documentation explicitly recommends hyphens as word separators so crawlers parse individual words accurately.",
          "Enforce lowercase ASCII letters and numbers: Linux web servers treat /Pricing and /pricing as different URLs, which splits backlinks and creates duplicate-content issues.",
          "Keep slugs concise (3–6 words, roughly under 60 characters): Short slugs stay readable in Google search breadcrumbs, Slack previews, and browser address bars.",
          "Match the page's core topic naturally: Include the primary concept once—repeating keywords (like /seo-slug-seo-url-slug-tips/) looks spammy and lowers click-through rate.",
          "Trim filler stop words carefully: Dropping 'a', 'the', or 'of' tightens a slug, but keep words like 'without', 'not', or 'vs' whenever removing them alters the meaning.",
          "Transliterate accented and special characters: Converting é → e, ß → ss, and ø → o prevents ugly percent-encoded URLs like /caf%C3%A9/ when readers paste links into emails.",
          "Leave years and list counts out of evergreen slugs: Use /speed-up-your-site/ instead of /10-ways-speed-up-site-2026/ so you can refresh the article every year without breaking inbound links."
        ]
      },
      {
        h2: "Good vs. Weak URL Slugs: Real Examples",
        table: {
          headers: ["Page Title", "Weak URL Slug", "Clean SEO Slug"],
          rows: [
            ["10 Ways to Speed Up Your Site in 2026", "/10_Ways_To_Speed_Up_Your_Site_2026/", "/speed-up-your-site/"],
            ["Café & Straße Travel Guide", "/caf%C3%A9-%26-stra%C3%9Fe-guide/", "/cafe-strasse-guide/"],
            ["How to Sign a PDF Without Printing", "/how-to-sign-pdf-printing/", "/sign-pdf-without-printing/"],
            ["Monthly Loan Payment Calculator", "/post?id=4821&cat=9", "/monthly-loan-payment-calculator/"]
          ]
        },
        callout: {
          label: "Practical tip",
          text: "If you are standardizing titles before generating slugs, normalize capitalization with [Case Converter](/tools/case-converter/) and check headline length with Word Counter."
        }
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        p: [
          "Most URL SEO disasters happen not when creating a new page, but during site migrations, CMS defaults, or careless permalink edits."
        ],
        sub: [
          {
            h3: "Renaming Live Ranking URLs Without 301 Redirects",
            p: [
              "Changing a published slug from /old-guide/ to /new-guide/ without a server-side 301 redirect immediately turns existing backlinks and Google index entries into 404 errors. Unless a live URL is genuinely broken, leave ranking slugs alone; if you must change one, ship a 301 redirect, update internal links, and update the canonical tag and XML sitemap simultaneously."
            ]
          },
          {
            h3: "Stripping Meaning-Critical Stop Words",
            p: [
              "Automated stop-word lists often delete short words blindly. Turning 'How to Export Data Without Losing Formatting' into /export-data-losing-formatting/ reverses the meaning of the article. Always review generated slugs for human readability before hitting publish."
            ]
          },
          {
            h3: "Duplicate URLs from Trailing Slashes and Mixed Case",
            p: [
              "Serving the same article at /My-Slug, /my-slug, and /my-slug/ splits crawl budget and link equity. Pick one canonical convention (lowercase with or without a trailing slash), enforce it via 301 redirects at the CDN or server layer, and declare the exact preferred URL in rel=\"canonical\"."
            ]
          },
          {
            h3: "Percent-Encoding Bloat in Shared Links",
            p: [
              "Non-ASCII characters and stray punctuation turn into long %XX sequences when copied from a browser bar. If you need to inspect or debug encoded links, test them with [URL Encode & Decode](/tools/url-codec/)—and if you are cleaning messy text pasted from docs before building slugs, see our guide on [cleaning up text copied from PDF or Word](/articles/clean-up-text-copied-from-pdf-or-word/)."
            ]
          }
        ],
        callout: {
          label: "Watch out",
          text: "Never chain multiple redirects (/v1 → /v2 → /v3). Point every legacy slug directly to the final canonical URL with a single 301 hop so crawlers pass full link equity."
        }
      },
      {
        h2: "Step-by-Step: Generate Clean Slugs Automatically",
        steps: [
          "Open [Quicktoolls URL Slug Generator](/tools/slug-generator/) and paste your article headline or product title.",
          "Enable Remove common filler words and ASCII only (transliterate accents) if you want compact English permalinks.",
          "Set an optional maximum character limit—the tool trims cleanly at word boundaries instead of chopping the last word in half.",
          "Review the final slug to ensure it reads naturally, then click Copy slug and paste it into your CMS permalink field."
        ]
      }
    ],
    faq: [
      ["Should I change existing URL slugs that already rank well in Google?", "Usually no. Changing a ranking URL risks temporary traffic drops even with a redirect. Only rename a live slug if it is severely broken, and always deploy a permanent 301 redirect from the old URL to the new one."],
      ["Are hyphens really better than underscores for SEO?", "Yes. Google Search Central specifically recommends using hyphens (-) rather than underscores (_) so Google's crawler treats each word as a separate token."],
      ["What is the ideal length for an SEO URL slug?", "Aim for 3 to 6 descriptive words—roughly 25 to 60 characters. Short slugs are easier to read in search snippets, less likely to truncate on mobile, and cleaner to share."],
      ["Should I include dates or numbers in blog URL slugs?", "Avoid putting years or list counts in evergreen content slugs. Keeping /best-budget-monitors/ instead of /top-10-best-budget-monitors-2026/ lets you update the title and content every year without changing the URL."],
      ["Does Quicktoolls URL Slug Generator support non-English titles?", "Yes. It supports native Unicode slugs (including Arabic, Hindi, and CJK) as well as optional ASCII transliteration for European characters such as é, ñ, ß, ø, æ, and ł."]
    ],
    relatedTools: ["url-codec", "case-converter", "word-counter"],
    relatedArticles: ["compare-two-text-files-find-differences", "clean-up-text-copied-from-pdf-or-word"],
    sources: [
      { label: "Google Search Central — URL Structure Best Practices", url: "https://developers.google.com/search/docs/crawling-indexing/url-structure" }
    ],
    conclusion: "Clean permalinks take five seconds to get right and pay dividends for the lifetime of a page. Turn any headline into a search-friendly slug instantly with Quicktoolls URL Slug Generator."
  }
];
