"use strict";
// Batch 5: Data, Design, Time, Security & Unit Conversion Guides (Articles 25-30)
module.exports = [
  {
    slug: "convert-csv-to-json-for-apis-and-apps",
    toolId: "csv-json-converter",
    category: "data",
    keyword: "convert csv to json online",
    intent: "Developer / Data Analyst Workflow",
    title: "How to Convert CSV to JSON Cleanly for APIs and Web Apps",
    metaTitle: "How to Convert CSV to JSON for APIs | Quicktoolls",
    meta: "Convert comma, semicolon, or tab CSV files into valid JSON arrays locally. Fix UTF-8 BOM, quoted commas, and Excel export bugs in seconds.",
    quickAnswer: "To convert CSV to JSON cleanly for REST APIs and web apps, use an RFC 4180-compliant parser that detects comma, semicolon, or tab delimiters, respects quoted fields and multiline values, strips Excel's UTF-8 BOM, and maps the header row to JSON object keys.",
    intro: "Spreadsheets remain the default workspace for product catalogs, CRM exports, payroll sheets, and localization tables, yet modern web apps, REST APIs, and NoSQL databases expect structured JSON. Quick one-liner scripts that call `line.split(',')` fail the moment a street address reads `\"Austin, TX\"`, a product title contains escaped double quotes, or a colleague exports from a European Excel locale using semicolons. With [Quicktoolls CSV ↔ JSON Converter](/tools/csv-json-converter/), you can transform messy spreadsheet exports into clean, API-ready JSON locally in your browser without exposing customer or financial records to third-party servers.",
    sections: [
      {
        h2: "Why Naive CSV Parsing Fails on Real Spreadsheets",
        p: [
          "The RFC 4180 specification looks deceptively simple until real-world business data hits your parser. Fields routinely contain embedded commas (such as `\"Sydney, NSW\"` or `\"1,250.00\"`), embedded line breaks inside multi-line notes, and doubled quotation marks (`\"\"`) to represent a literal quote inside a quoted string.",
          "Regional spreadsheet defaults add another layer of friction. While Microsoft Excel in the US, UK, Canada, and Australia exports comma-delimited CSVs by default, Excel configured for Germany, France, Spain, or Brazil uses a comma as the decimal separator and switches the CSV column delimiter to a semicolon (`;`). Tab-separated values (TSV) exported from SQL clients or Google Sheets behave differently again.",
          "A production-safe converter scans the header and sample rows with quote awareness across multiple lines, auto-detects the delimiter, and keeps every value aligned with its true column."
        ],
        callout: {
          label: "Watch out",
          text: "Excel's 'CSV UTF-8' export prepends an invisible Byte Order Mark (EF BB BF) to the first header cell. If your parser does not strip it, your first JSON key silently becomes '\\uFEFFid' instead of 'id', breaking API schema validation."
        }
      },
      {
        h2: "CSV vs. JSON Structure Side-by-Side",
        p: [
          "Understanding where flat tables end and hierarchical JSON begins helps you decide how to normalize columns before importing into PostgreSQL, MongoDB, or a front-end state store."
        ],
        table: {
          headers: ["Aspect", "CSV (Tabular)", "JSON (Array of Objects)"],
          rows: [
            ["Best for", "Excel, Google Sheets, bulk reporting exports", "REST APIs, JavaScript/Python apps, NoSQL"],
            ["Column headers", "Single header row at line 1", "Keys repeated on every JSON object"],
            ["Data types", "Everything is plain text until parsed", "Native strings, numbers, booleans, and null"],
            ["Nested structures", "Not natively supported (requires flattening)", "Supports nested objects and arrays"],
            ["Formula safety", "Cells starting with =, +, -, or @ can execute formulas", "Plain data strings with zero formula execution"]
          ]
        }
      },
      {
        h2: "Step-by-Step: Convert CSV to JSON (or JSON Back to CSV)",
        steps: [
          "Inspect the raw table first if you have hundreds of rows: open [Quicktoolls CSV Viewer](/tools/csv-viewer/) to search, sort, and verify column headers before converting.",
          "Open [Quicktoolls CSV ↔ JSON Converter](/tools/csv-json-converter/) and paste your CSV text or drop a `.csv` file. Everything runs locally in browser memory.",
          "Click CSV → JSON to produce a cleanly indented JSON array of objects keyed by your header row, with quoted commas and multiline cells preserved intact.",
          "Need to validate or pretty-print nested payloads before sending them to an endpoint? Pass the output into [Quicktoolls JSON Formatter](/tools/json-formatter/) to check syntax and minify or indent on demand.",
          "Going the other way? Paste a JSON array of objects and click JSON → CSV. The exporter automatically quotes fields containing commas or newlines and neutralizes spreadsheet formula injection while keeping legitimate negative numbers like `-42.50` untouched."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        p: [
          "Even with a reliable converter, subtle data-hygiene issues in source spreadsheets can cause downstream API errors. Watch for these four frequent failure modes."
        ],
        sub: [
          {
            h3: "1. Stripped Leading Zeros on Postal Codes and SKUs",
            p: [
              "When Excel opens a CSV, it automatically converts numeric-looking strings into integers. US ZIP codes in New England (`02138`), Australian Northern Territory postcodes (`0800`), UK phone prefixes (`07700`), and padded product SKUs (`00491`) lose their leading zeros unless kept as quoted strings in JSON.",
              "Always check postal codes, phone numbers, and IDs after conversion so your API receives `\"02138\"` as a string rather than `2138` as a number."
            ]
          },
          {
            h3: "2. Mixed US and European Delimiters or Decimal Commas",
            p: [
              "If a UK or US team receives a vendor price list exported from a European ERP system, columns may be separated by `;` while prices use `,` as the decimal mark (for example `19,99`). Converting without normalizing decimal commas leaves prices as strings that fail numeric validation in Stripe or Shopify APIs.",
              "Verify delimiter detection first, then standardize currency decimals to `.` before ingesting numeric fields into SQL or analytics pipelines—see our guide on [formatting SQL queries for readability](/articles/how-to-format-sql-queries-for-readability/) when loading bulk tables."
            ]
          },
          {
            h3: "3. Duplicate, Blank, or Trailing-Space Header Names",
            p: [
              "JSON objects cannot hold two identical keys at the same level. If a spreadsheet has two columns named `Notes` or an accidental trailing space (`\"Email \"`), the second column overwrites the first or causes `undefined` lookups in JavaScript.",
              "Trim header whitespace and give every column a unique, lowercase `snake_case` or `camelCase` name before converting."
            ]
          },
          {
            h3: "4. CSV Formula Injection When Exporting JSON Back to Excel",
            p: [
              "User-submitted fields such as support tickets or company names that start with `=`, `+`, `-`, or `@` can trigger DDE or formula evaluation when opened in Excel. Use an exporter that escapes dangerous formula prefixes while preserving negative numbers and ISO dates."
            ]
          }
        ]
      },
      {
        h2: "Best Practices Before Pushing JSON to Production",
        bullets: [
          "Normalize empty cells consistently: decide whether missing values should remain empty strings (`\"\"`) or be converted to `null` for strict API schemas.",
          "Use ISO 8601 dates (`YYYY-MM-DD`) so US (`MM/DD/YYYY`) and UK/CA/AU (`DD/MM/YYYY`) date formats are never misread.",
          "For numeric datasets you plan to summarize before ingestion, review our primer on [mean, median, mode, and standard deviation](/articles/mean-median-mode-and-standard-deviation-explained/) to spot outliers early."
        ]
      }
    ],
    faq: [
      ["Does CSV to JSON work with semicolon-separated Excel exports?", "Yes. The parser detects comma, semicolon, and tab delimiters automatically while respecting quoted fields and multiline values."],
      ["How do I fix strange characters like ï»¿ at the start of my first JSON key?", "Those three characters are a UTF-8 Byte Order Mark (BOM) added by Excel. Using a BOM-aware converter or re-saving the file as UTF-8 without BOM strips the hidden prefix cleanly."],
      ["Can I inspect and filter a large CSV table before converting it?", "Yes. Open Quicktoolls CSV Viewer to search, filter, and inspect columns in a sortable browser table before running the JSON conversion."],
      ["What happens if my JSON contains nested objects when converting back to CSV?", "When converting JSON to CSV, nested objects and arrays are serialized cleanly into cell strings so no nested data is silently dropped."],
      ["Is my spreadsheet data uploaded to a remote server?", "No. Both CSV-to-JSON and JSON-to-CSV conversions run 100% locally in your browser, keeping customer lists, payroll sheets, and pricing catalogs private."]
    ],
    relatedTools: ["csv-viewer", "json-formatter", "sql-formatter"],
    relatedArticles: ["how-to-format-sql-queries-for-readability", "mean-median-mode-and-standard-deviation-explained"],
    sources: [
      { label: "RFC 4180 — Common Format and MIME Type for CSV Files", url: "https://datatracker.ietf.org/doc/html/rfc4180" }
    ],
    conclusion: "Stop wrestling with broken regex splits and shifted spreadsheet columns. Turn CSV files into clean, valid API-ready JSON—or export JSON payloads safely back to Excel—privately in your browser with [Quicktoolls CSV ↔ JSON Converter](/tools/csv-json-converter/)."
  },
  {
    slug: "wcag-color-contrast-ratios-explained",
    toolId: "contrast-checker",
    category: "design",
    keyword: "wcag color contrast ratio guide",
    intent: "UI/UX & Accessibility Compliance",
    title: "WCAG Color Contrast Ratios Explained (AA vs. AAA Guide)",
    metaTitle: "WCAG Color Contrast Ratios (AA & AAA) | Quicktoolls",
    meta: "Meet WCAG 2.2 AA (4.5:1) and AAA (7:1) color contrast ratios for ADA, UK Equality Act, AODA, and dark mode UIs. Check HEX pairs instantly.",
    quickAnswer: "Under WCAG 2.1 and 2.2 Level AA, normal body text requires a minimum color contrast ratio of 4.5:1 against its background, while large text (18 pt / 24 px regular or 14 pt / 18.66 px bold) and essential UI components require at least 3.0:1. Level AAA raises those targets to 7.0:1 for normal text and 4.5:1 for large text.",
    intro: "Low-contrast gray text on a white card can look sleek on a bright studio display, yet on a smartphone outdoors—or for the hundreds of millions of people living with low vision, presbyopia, or color-vision deficiency—it quickly turns illegible. Meeting WCAG color contrast ratios is not just an accessibility checkbox: it lowers bounce rates, speeds up form completion, and protects organizations across the US, UK, Canada, and Australia from legal compliance failures. You can verify any foreground and background pair in seconds using [Quicktoolls Color Contrast Checker](/tools/contrast-checker/).",
    sections: [
      {
        h2: "WCAG 2.1 & 2.2 Contrast Thresholds at a Glance",
        p: [
          "Contrast ratios are calculated from the relative luminance of two sRGB colors and range from `1:1` (identical colors, invisible text) to `21:1` (pure black `#000000` on pure white `#FFFFFF`). The required threshold depends on text size, font weight, and whether the element is text or a graphical UI control."
        ],
        table: {
          headers: ["Content Type", "WCAG AA (Standard Target)", "WCAG AAA (Enhanced)", "WCAG Criterion"],
          rows: [
            ["Normal body text (< 18 pt / < 24 px)", "4.5 : 1", "7.0 : 1", "SC 1.4.3 / 1.4.6"],
            ["Large text (≥ 18 pt / 24 px regular, or ≥ 14 pt / 18.66 px bold)", "3.0 : 1", "4.5 : 1", "SC 1.4.3 / 1.4.6"],
            ["UI components, input borders, focus rings & icons", "3.0 : 1", "3.0 : 1", "SC 1.4.11 Non-text"],
            ["Logos, decorative text & inactive disabled controls", "Exempt", "Exempt", "SC 1.4.3 Exception"]
          ]
        },
        callout: {
          label: "Accessibility note",
          text: "CSS pixels and typographic points are not identical: 18 pt equals 24 px and 14 pt bold equals 18.66 px (typically 19 px) at standard 96 DPI. A 16 px bold heading still counts as normal text and must hit 4.5:1."
        }
      },
      {
        h2: "Why WCAG AA (4.5:1) Is the Global Legal Benchmark",
        p: [
          "Across major English-speaking jurisdictions, WCAG 2.1 Level AA (and increasingly WCAG 2.2 Level AA) is the technical standard courts and regulators reference when evaluating digital accessibility:",
          "In the United States, the Department of Justice's Title II rule under the ADA mandates WCAG 2.1 AA for state and local government web content, while federal agencies follow Section 508 and private-sector businesses face growing ADA Title III web accessibility claims. In the United Kingdom, the Equality Act 2010 and the Public Sector Bodies Accessibility Regulations (PSBAR) enforce WCAG 2.2 AA.",
          "In Canada, Ontario's AODA and the federal Accessible Canada Act (ACA) align with WCAG 2.0/2.1 AA, and in Australia, the Disability Discrimination Act (DDA) references WCAG standards for government and commercial sites. Organizations serving European customers also fall under the European Accessibility Act (EAA).",
          "[Quicktoolls Color Contrast Checker](/tools/contrast-checker/) implements the exact WCAG 2.1/2.2 sRGB relative luminance linearization threshold (`0.04045`), so your pass/fail results match automated Lighthouse, axe-core, and manual audit reports."
        ]
      },
      {
        h2: "Step-by-Step: Check and Fix Brand Color Pairs",
        steps: [
          "Open [Quicktoolls Color Contrast Checker](/tools/contrast-checker/) and enter your foreground Text HEX and Background HEX (or pick colors visually and click Swap to test inverted dark surfaces).",
          "Inspect the live contrast ratio and all four badges: AA Normal (4.5:1), AA Large (3.0:1), AAA Normal (7.0:1), and AAA Large (4.5:1).",
          "If a primary brand color fails with white text—a common problem with bright orange, teal, lime, or cyan buttons—either darken the background shade by 10–15% lightness or switch the button label to dark charcoal (`#111827`).",
          "Build a complete accessible tint and shade ramp around your brand hue using [Quicktoolls Color Palette Generator](/tools/palette-generator/), and translate values cleanly between HEX, RGB, and HSL with [Quicktoolls Color Converter](/tools/color-converter/)."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        p: [
          "Even teams that test primary body copy often miss subtle contrast failures in interactive states, dark themes, and marketing banners."
        ],
        sub: [
          {
            h3: "1. White Text on Bright Brand Buttons (Orange, Cyan, and Green)",
            p: [
              "Classic brand colors like `#FF6B00` (vibrant orange) or `#06B6D4` (bright cyan) only reach roughly 2.5:1 to 2.9:1 with pure white text—failing even Large Text AA. Switching the label to `#0F172A` or `#111827` immediately pushes contrast above 7:1 without abandoning your brand color."
            ]
          },
          {
            h3: "2. Faded Placeholder Text and Subtle Form Borders",
            p: [
              "Default browser placeholder text and hairline gray input borders (`#D1D5DB` on `#FFFFFF`) routinely score below 2:1. Under WCAG SC 1.4.11, form field boundaries, checkboxes, toggle tracks, and keyboard focus outlines need at least 3.0:1 contrast against adjacent surfaces, and any visible placeholder text should hit 4.5:1."
            ]
          },
          {
            h3: "3. Dark Mode Muted Gray Text and Gradient Overlays",
            p: [
              "In dark mode, designers often pick mid-gray secondary copy (`#6B7280`) on a dark slate card (`#111827`), which drops below 3.8:1. Bump secondary dark-mode text to `#9CA3AF` or `#CBD5E1` to stay comfortably above 4.5:1.",
              "When placing headlines over colorful hero banners, test text against the lightest stop of the background—see our [CSS gradients and box shadows design guide](/articles/css-gradients-and-box-shadows-design-guide/) for tips on adding subtle dark scrims."
            ]
          }
        ]
      },
      {
        h2: "Quick Contrast Checklist for Design Systems",
        bullets: [
          "Body copy and form labels: aim for 4.5:1 minimum (7:1+ for long-form articles and documentation).",
          "Buttons, links, and hover/focus states: verify both the text inside the control (4.5:1) and the control boundary or focus ring (3.0:1).",
          "Never rely on color alone for error messages or charts—pair red/green indicators with icons, underlines, or text labels.",
          "Test both light mode and dark mode tokens before shipping your minified production stylesheet."
        ]
      }
    ],
    faq: [
      ["What is the highest possible WCAG color contrast ratio?", "Pure black (#000000) on pure white (#FFFFFF) produces the maximum possible contrast ratio of 21:1, while identical colors produce 1:1."],
      ["What is the difference between WCAG AA and AAA contrast?", "Level AA requires 4.5:1 for normal text and 3.0:1 for large text and UI components, making it the standard legal compliance target worldwide. Level AAA requires 7.0:1 for normal text and 4.5:1 for large text, ideal for reading-heavy apps and healthcare or government portals."],
      ["Do brand logos or disabled buttons have to meet 4.5:1 contrast?", "Under WCAG 2.1 and 2.2 SC 1.4.3, purely decorative text, inactive or disabled controls, and brand logotypes are exempt, though keeping disabled states clearly legible still improves usability."],
      ["Does dark mode also need to meet 4.5:1 color contrast?", "Yes. WCAG contrast ratios apply equally to light and dark themes. Pay special attention to muted secondary labels, timestamps, and input placeholders on dark gray or slate backgrounds."],
      ["What counts as large text in WCAG?", "Large text is defined as at least 18 pt (24 px) for regular weight, or at least 14 pt (18.66 px) for bold weight (font-weight 700 or higher). Anything smaller must meet the 4.5:1 normal text ratio."]
    ],
    relatedTools: ["palette-generator", "color-converter", "gradient-generator"],
    relatedArticles: ["css-gradients-and-box-shadows-design-guide", "minify-css-and-html-for-faster-page-loads"],
    sources: [
      { label: "W3C WCAG 2.2 — Contrast (Minimum) SC 1.4.3", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" }
    ],
    conclusion: "Catch readability issues before they reach production or an accessibility audit. Test every text, button, border, and dark-mode color pair in seconds with [Quicktoolls Color Contrast Checker](/tools/contrast-checker/)."
  },
  {
    slug: "css-gradients-and-box-shadows-design-guide",
    toolId: "gradient-generator",
    category: "design",
    keyword: "modern css gradient and box shadow examples",
    intent: "Front-End Design & Implementation",
    title: "Modern CSS Gradients & Box Shadows: Practical Design Guide",
    metaTitle: "Modern CSS Gradients & Box Shadows Guide | Quicktoolls",
    meta: "Build smooth linear, radial, and conic CSS gradients and layered card box-shadows without color banding or muddy grays. Copy pure CSS fast.",
    quickAnswer: "Modern CSS gradients stay vibrant by keeping adjacent color stops within 30–60 degrees on the color wheel (or interpolating in oklch), while realistic UI box-shadows combine low opacity (8–20%), slight negative spread (-2px to -6px), and two layered shadows for ambient and key light.",
    intro: "Thoughtful CSS gradients and restrained box-shadows add depth, visual hierarchy, and polish to web interfaces without shipping a single kilobyte of background PNGs. The gap between dated, muddy drop shadows and crisp contemporary UI comes down to four details: hue distance, light direction, negative spread, and shadow layering. You can prototype both visually and copy clean, standards-compliant code using [Quicktoolls CSS Gradient Generator](/tools/gradient-generator/) and [Quicktoolls CSS Box Shadow Generator](/tools/box-shadow-generator/).",
    sections: [
      {
        h2: "3 Rules for Smooth, Non-Muddy CSS Gradients",
        p: [
          "Browsers interpolate standard CSS gradients linearly through sRGB space. When two stops sit opposite each other on the color wheel—such as bright red (`#ef4444`) to green (`#22c55e`) or blue to yellow—the mathematical midpoint passes directly through desaturated brown-gray, creating the dreaded 'gray dead zone.'",
          "Three simple habits keep gradients luminous across desktop and mobile displays:"
        ],
        bullets: [
          "Keep adjacent hues within 30–60 degrees on the color wheel (for example indigo `#4f46e5` to cyan `#06b6d4`, or coral `#f97316` to rose `#ec4899`) so every midpoint stays saturated.",
          "Add an intentional intermediate color stop—or use modern CSS `linear-gradient(135deg in oklch, ...)` where supported—when spanning wider hue ranges.",
          "Use `135deg` for natural top-left overhead lighting on hero cards and primary CTAs, radial gradients for subtle ambient glows behind product screenshots, and conic gradients for progress rings and sleek border accents."
        ],
        callout: {
          label: "Practical tip",
          text: "Always verify white or dark headline legibility against the lightest and darkest color stops of your gradient using our Color Contrast Checker before shipping."
        }
      },
      {
        h2: "Box-Shadow Recipes for Modern UI Cards",
        p: [
          "Single heavy black shadows (`0 10px 30px rgba(0,0,0,0.4)`) look harsh and artificial. Modern design systems use softer opacity, subtle negative spread to tuck the shadow under the card, and tinted shadow colors (dark slate or indigo instead of pure `#000000`) so surfaces feel naturally elevated."
        ],
        table: {
          headers: ["UI Elevation Style", "Offset / Blur / Spread", "Opacity", "Best For"],
          rows: [
            ["Subtle resting card", "0px 4px 12px -2px", "8–12%", "Dashboard tiles, list items"],
            ["Soft elevated card", "0px 10px 15px -3px", "10–18%", "Pricing tiers, feature cards"],
            ["Floating modal / popover", "0px 20px 35px -8px", "18–26%", "Dialogs, dropdown menus, toasts"],
            ["Hard neo-brutalist offset", "6px 6px 0px 0px", "100%", "Editorial badges, bold CTAs"],
            ["Inset input focus well", "inset 0px 2px 6px 0px", "10–16%", "Pressed buttons, search inputs"]
          ]
        }
      },
      {
        h2: "Step-by-Step: Build and Copy Pure CSS Visually",
        steps: [
          "Open [Quicktoolls CSS Gradient Generator](/tools/gradient-generator/), choose Linear, Radial, or Conic, add up to 5 color stops, drag stop positions until transitions feel smooth, and copy the generated `background` declaration.",
          "Open [Quicktoolls CSS Box Shadow Generator](/tools/box-shadow-generator/) to dial in X/Y offset, blur radius, negative spread, shadow tint, and opacity—or start from the Soft Card or Hard Offset presets—and copy the exact `box-shadow` rule.",
          "Check text readability over every part of your gradient banner with [Quicktoolls Color Contrast Checker](/tools/contrast-checker/) to ensure WCAG AA compliance.",
          "Before deploying to production, run your final stylesheet through [Quicktoolls CSS Minifier](/tools/css-minifier/) to strip comments and whitespace for faster First Contentful Paint."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        p: [
          "Gradients and shadows are lightweight when authored properly, but a few common pitfalls can cause visual artifacts, janky hover animations, or unreadable dark-mode cards."
        ],
        sub: [
          {
            h3: "1. Visible Color Banding on Wide Hero Gradients",
            p: [
              "Long, subtle gradients spanning a 1440 px desktop monitor between two very similar dark shades (for example `#0f172a` to `#1e293b`) only have a handful of 8-bit RGB steps available, producing visible vertical stripes called banding.",
              "Fix banding by adding a third midpoint stop to ease the curve, widening the tonal range slightly, or layering a tiny 2–3% opacity SVG noise texture over the gradient."
            ]
          },
          {
            h3: "2. Janky Hover Animations on Box-Shadow",
            p: [
              "Animating `box-shadow` directly on `:hover` forces the browser to repaint the element on every frame, which can stutter on low-power laptops and mobile devices.",
              "For GPU-accelerated 60 fps hover elevation, place the larger hover shadow on an `::after` pseudo-element with `opacity: 0` and transition only `opacity` and `transform: translateY(-2px)` on hover."
            ]
          },
          {
            h3: "3. Invisible Shadows in Dark Mode",
            p: [
              "Soft black shadows disappear against dark `#0f172a` or `#111827` backgrounds, leaving modals and cards looking flat. In dark themes, pair a deeper shadow with a crisp `1px solid rgba(255, 255, 255, 0.08)` border—or a subtle top-edge inner highlight—so elevated surfaces remain distinct.",
              "For broader stylesheet optimization tips alongside visual polish, read our guide to [minifying CSS and HTML for faster page loads](/articles/minify-css-and-html-for-faster-page-loads/) and review [WCAG color contrast ratios](/articles/wcag-color-contrast-ratios-explained/)."
            ]
          }
        ]
      }
    ],
    faq: [
      ["Why does a negative spread like -3px make card box-shadows look cleaner?", "A slight negative spread pulls the shadow inward from the left, right, and top edges, mimicking natural overhead light instead of creating a fuzzy gray halo around all four sides of the card."],
      ["How do I layer two box-shadows for realistic depth?", "Comma-separate a tight, slightly darker key shadow (such as 0 2px 4px rgba(15,23,42,0.08)) with a wider, softer ambient shadow (such as 0 12px 24px -4px rgba(15,23,42,0.12)) inside one box-shadow property."],
      ["Do CSS gradients hurt Core Web Vitals or page load speed?", "No. CSS gradients are generated natively by the browser's rendering engine with zero extra HTTP image requests, making them significantly faster than background PNG or JPEG hero images."],
      ["Why does my CSS gradient look muddy gray in the middle?", "Interpolating directly between opposite hues on the color wheel in standard sRGB space passes through desaturated gray. Pick closer hues, insert an intermediate stop, or use oklch color interpolation."],
      ["How should I style box-shadows in dark mode?", "Because dark shadows blend into dark surfaces, combine a stronger shadow with a faint 1px translucent light border (such as rgba(255,255,255,0.08)) so cards and modals stay clearly separated."]
    ],
    relatedTools: ["box-shadow-generator", "contrast-checker", "css-minifier"],
    relatedArticles: ["wcag-color-contrast-ratios-explained", "minify-css-and-html-for-faster-page-loads"],
    sources: [
      { label: "MDN Web Docs — Using CSS Gradients", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_images/Using_CSS_gradients" }
    ],
    conclusion: "Stop guessing pixel offsets and hex stops by trial and error. Craft smooth gradients and crisp, layered elevation shadows interactively with [Quicktoolls CSS Gradient Generator](/tools/gradient-generator/) and [Quicktoolls CSS Box Shadow Generator](/tools/box-shadow-generator/)."
  },
  {
    slug: "calculate-business-days-between-dates-excluding-holidays",
    toolId: "business-days",
    category: "time",
    keyword: "calculate business days between two dates",
    intent: "Project Management / HR / Shipping",
    title: "How to Calculate Business Days Between Two Dates (With Holidays)",
    metaTitle: "How to Calculate Business Days Easily | Quicktoolls",
    meta: "Count working days between two dates while excluding weekends and US, UK, Canadian, or Australian public holidays for SLAs, shipping, and PTO.",
    quickAnswer: "To calculate business days between two dates accurately, subtract weekend days first, then remove only public holidays that fall on actual working days (so weekend holidays are not double-counted), and choose whether the end date is inclusive (HR/PTO) or exclusive (shipping/SLA transit).",
    intro: "Whether a client contract promises delivery within 15 business days, a finance team tracks Net-30 invoice deadlines, or an HR manager approves paid leave around national holidays, counting manually on a calendar invites costly mistakes. Month-end rollovers, leap years, Daylight Saving Time shifts, and regional public holidays quickly throw off spreadsheets. With [Quicktoolls Business Days Calculator](/tools/business-days/), you can count exact working days, calendar days, weekend days, and custom holiday exclusions in seconds.",
    sections: [
      {
        h2: "Inclusive vs. Exclusive End Dates (Avoid the Classic Off-by-One)",
        p: [
          "The single most common source of scheduling disputes is ambiguity over whether the final date counts. Consider a range from Monday, June 1 to Friday, June 5:",
          "In shipping, banking, and support SLAs, teams measure elapsed business days (exclusive of the start or end day). An order placed Monday morning that arrives Friday took 4 business days in transit.",
          "In HR leave tracking, contractor billing, and sprint capacity planning, teams measure inclusive working days. An employee taking leave from Monday through Friday uses 5 full business days of PTO.",
          "[Quicktoolls Business Days Calculator](/tools/business-days/) provides an explicit 'Count the end date as well' toggle so shipping coordinators, payroll teams, and project managers never argue over an off-by-one discrepancy."
        ],
        callout: {
          label: "Practical tip",
          text: "Write SLA and contract language explicitly—for example, '10 business days, excluding US federal holidays, measured from the next full business day after receipt'—to eliminate start-day confusion."
        }
      },
      {
        h2: "Regional Weekend Schedules & Public Holiday Nuances",
        p: [
          "Global teams rarely share identical workweeks or holiday calendars. Even across the US, UK, Canada, and Australia—which all follow a Monday–Friday workweek—statutory holidays vary by state, province, or constituent nation."
        ],
        table: {
          headers: ["Region", "Standard Weekend", "Key Holiday Variations to Watch"],
          rows: [
            ["United States", "Saturday & Sunday", "11 Federal holidays; observed Fri/Mon if falling on Sat/Sun"],
            ["United Kingdom", "Saturday & Sunday", "England & Wales (8 bank holidays) differ from Scotland & NI"],
            ["Canada", "Saturday & Sunday", "Federal statutory holidays plus provincial days (e.g., Family Day, Civic Holiday)"],
            ["Australia", "Saturday & Sunday", "National days (ANZAC Day) plus state holidays (King's Birthday, Melbourne Cup)"],
            ["Saudi Arabia, Egypt, Qatar, Kuwait", "Friday & Saturday", "Sunday–Thursday 5-day workweek; Eid dates shift annually"],
            ["Parts of India & retail teams", "Sunday only", "Monday–Saturday 6-day operational week"]
          ]
        }
      },
      {
        h2: "Step-by-Step: Count Working Days Excluding Public Holidays",
        steps: [
          "Open [Quicktoolls Business Days Calculator](/tools/business-days/) and select your Start date and End date.",
          "Choose the matching Weekend rule (Saturday & Sunday, Friday & Saturday, or Sunday only) and check 'Count the end date as well' for PTO or billable workdays.",
          "Paste your regional public holidays or company shutdown dates (one `YYYY-MM-DD` date per line) into the Holidays box. Malformed dates are flagged immediately rather than silently skipped.",
          "Review the full breakdown—business days, total calendar days, weekend days, and excluded weekday holidays—and click Copy result.",
          "Need to add or subtract calendar weeks or check a live launch countdown? Pair your schedule with [Quicktoolls Date Calculator](/tools/date-calculator/) or [Quicktoolls Days Until Date](/tools/days-until/)."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        p: [
          "Spreadsheets and custom date scripts frequently produce subtle one-day errors around holidays, time zones, and clock changes. Here is how to prevent them."
        ],
        sub: [
          {
            h3: "1. Double-Subtracting a Holiday That Falls on a Weekend",
            p: [
              "If a fixed-date holiday such as July 4, ANZAC Day (April 25), or Christmas Day lands on a Saturday or Sunday, naive formulas subtract both the weekend day and the holiday—undercounting working days by one. Always remove weekends first, and enter the substitute observed Monday (or Friday) date into your holiday list."
            ]
          },
          {
            h3: "2. Daylight Saving Time (DST) Off-by-One Bugs in Scripts",
            p: [
              "Developers who compute date differences by dividing local millisecond timestamps by `86,400,000` hit a 23-hour spring-forward day in March/October and accidentally truncate a full day. Running calendar math in UTC—as explained in our [Unix timestamp seconds vs. milliseconds guide](/articles/unix-timestamp-seconds-vs-milliseconds-guide/)—keeps every day exactly 24 hours."
            ]
          },
          {
            h3: "3. Cross-Border Cutoff Times Across US, UK, and Australia",
            p: [
              "A Friday 4:00 PM request in New York is already Saturday morning in Sydney and 9:00 PM Friday in London. When calculating international SLAs, agree on one reference time zone in advance and check handoff windows with [Quicktoolls Time Zone Converter](/tools/time-zone-converter/)."
            ]
          }
        ]
      }
    ],
    faq: [
      ["What if a public holiday falls on a Saturday or Sunday?", "The calculator filters out weekend days first so a holiday landing on Saturday or Sunday is never double-subtracted. If your country observes a substitute holiday on Friday or Monday, enter that observed date in the holiday list."],
      ["Does Daylight Saving Time affect the business-day count?", "No. All date arithmetic uses UTC calendar dates so spring-forward 23-hour days and fall-back 25-hour days never create off-by-one errors."],
      ["Are US federal, UK bank, Canadian, and Australian holidays supported?", "Yes. You can paste any list of regional, state, provincial, or company-specific YYYY-MM-DD holiday dates to exclude them accurately."],
      ["What happens if I enter an end date earlier than the start date?", "Quicktoolls automatically computes the absolute span between the two dates and notes that the start and end dates were reversed."],
      ["Should I include the end date when calculating shipping transit or PTO?", "Exclude the end date for shipping transit and SLA elapsed time (Monday to Friday = 4 business days), and include the end date for employee PTO, payroll, or sprint workdays (Monday through Friday = 5 working days)."]
    ],
    relatedTools: ["date-calculator", "days-until", "time-zone-converter"],
    relatedArticles: ["unix-timestamp-seconds-vs-milliseconds-guide", "metric-to-imperial-conversion-guide-everyday-units"],
    sources: [
      { label: "OPM — U.S. Federal Holidays Schedule", url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" }
    ],
    conclusion: "Deliver accurate SLA deadlines, shipping estimates, and HR leave balances without calendar guesswork—run your dates through [Quicktoolls Business Days Calculator](/tools/business-days/)."
  },
  {
    slug: "how-to-create-unbreakable-passwords-and-passphrases",
    toolId: "password-generator",
    category: "life",
    keyword: "how to create a strong password",
    intent: "Cybersecurity & Practical Protection",
    title: "How to Create a Strong Password (Length vs. Complexity)",
    metaTitle: "How to Create Strong Passwords (NIST) | Quicktoolls",
    meta: "Learn why length beats complex symbols under NIST guidelines, how password entropy and crack times work, and generate secure passwords locally.",
    quickAnswer: "The strongest passwords prioritize length and true randomness over tricky character substitutions: use a unique 16+ character random password stored in a password manager for every site, or a 5–6 word random passphrase for accounts you must type by hand, paired with two-factor authentication (2FA).",
    intro: "For years, login forms trained people to invent short, painful passwords like `P@ssw0rd26!`—hard for humans to remember, yet trivially cracked in seconds by modern GPU clusters running rule-based wordlists. Modern cybersecurity guidance from the US National Institute of Standards and Technology (NIST SP 800-63B), the UK's NCSC, Canada's CCCS, and Australia's ACSC flips that outdated rulebook: length and unpredictability beat quirky symbol swaps every time. Generate cryptographically random passwords locally with [Quicktoolls Password Generator](/tools/password-generator/).",
    sections: [
      {
        h2: "Why Length Beats Complexity (Entropy Math Explained)",
        p: [
          "Password strength is measured in bits of entropy—the logarithmic number of guesses an attacker must make to exhaust the search space. For a truly random string, entropy equals `Length × log₂(Character Pool)`.",
          "Adding four extra random characters multiplies the search space by tens of millions, whereas replacing `a` with `@` or capitalizing the first letter adds almost zero real entropy because cracking tools like Hashcat test common leetspeak rules automatically.",
          "Think about two threat models: online logins are rate-limited (often ~100 guesses per hour before lockout), whereas an offline database breach lets attackers run 10 billion+ weak-hash guesses per second on consumer GPUs. High entropy protects you even when a website's security fails."
        ],
        callout: {
          label: "Watch out",
          text: "Never use a password generator powered by JavaScript's Math.random()—it is not cryptographically secure. Quicktoolls uses the browser's native Web Crypto API (crypto.getRandomValues) with zero network transmission."
        }
      },
      {
        h2: "Password Length & Estimated Offline Crack Time (10B Guesses/Sec)",
        p: [
          "Notice how quickly brute-force feasibility collapses once you move from human-invented 8–11 character strings to 14–20 character random passwords or multi-word Diceware passphrases."
        ],
        table: {
          headers: ["Password Style", "Typical Length", "Approx. Entropy", "Offline Brute-Force Time"],
          rows: [
            ["Common word + year + symbol (Summer2026!)", "11 chars", "< 30 bits (dictionary)", "Seconds to minutes"],
            ["Random 8 chars (upper, lower, digits, symbols)", "8 chars", "~52 bits", "Days"],
            ["4-word random Diceware passphrase", "~24 chars", "~51.7 bits", "Days (offline) / Centuries (online)"],
            ["5-word random Diceware passphrase", "~30 chars", "~64.6 bits", "Decades to centuries"],
            ["Random 14 chars (mixed + symbols)", "14 chars", "~91 bits", "Billions of years"],
            ["Random 16–20 chars (password manager)", "16–20 chars", "105–131 bits", "Practically forever"]
          ]
        }
      },
      {
        h2: "Step-by-Step: Generate and Audit Passwords Privately",
        steps: [
          "Open [Quicktoolls Password Generator](/tools/password-generator/), which generates characters locally using your browser's cryptographic `crypto.getRandomValues()` engine.",
          "Set length to at least 16 characters (20+ for email, banking, and cloud admin accounts) with uppercase, lowercase, numbers, and symbols enabled.",
          "If you must type the password manually on a TV, phone, or hardware device, toggle 'Exclude ambiguous characters' so lookalikes (`l`, `1`, `I`, `O`, `0`) are omitted.",
          "Store the unique password in a reputable password manager (such as 1Password, Bitwarden, or Apple/Google Passwords) and enable passkeys or app-based 2FA.",
          "Want to check how strong an existing password structure is without sending it over the internet? Test it locally in [Quicktoolls Password Strength Checker](/tools/password-strength/) to inspect entropy bits and offline vs. online crack estimates."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        p: [
          "Even security-conscious users fall into predictable traps that undermine otherwise strong credentials."
        ],
        sub: [
          {
            h3: "1. Reusing One Strong Password Across Multiple Sites",
            p: [
              "A 20-character random password offers zero protection if you reuse it on both a small retail forum and your primary email. When the smaller site suffers a breach, attackers run automated credential-stuffing scripts against banking, PayPal, and cloud accounts within hours. Every account needs its own unique credential."
            ]
          },
          {
            h3: "2. Forced 90-Day Password Rotations",
            p: [
              "NIST SP 800-63B explicitly advises organizations to stop forcing arbitrary 60- or 90-day password resets. Mandatory rotations push employees into predictable incremental patterns (`Spring2026!`, `Summer2026!`) that are weaker than a single 16-character random secret. Rotate immediately if a breach is suspected—not on an arbitrary calendar timer."
            ]
          },
          {
            h3: "3. Using Famous Quotes or Song Lyrics as Passphrases",
            p: [
              "A 40-character quote from a movie or song has far less entropy than five truly random words because cracking dictionaries index literature, Wikipedia, and lyrics. Use genuinely random words—just as the UK NCSC's 'three random words' and Diceware methods recommend—and for developer workflows involving tokens or API keys, also review how to [decode and inspect JWT tokens safely](/articles/decode-and-inspect-jwt-tokens-safely/) and generate unique IDs with [Quicktoolls UUID Generator](/tools/uuid-generator/)."
            ]
          }
        ]
      }
    ],
    faq: [
      ["Are passwords created in Quicktoolls sent to a server?", "Never. Generation runs 100% locally in your browser using the Web Crypto API (crypto.getRandomValues) with zero network requests or logging."],
      ["Should I change my strong password every 90 days?", "No. NIST SP 800-63B and the UK NCSC advise against arbitrary periodic password resets because they encourage weak, predictable patterns. Change a password immediately if a service is breached or compromised."],
      ["Is a random passphrase as secure as a random string of symbols?", "Yes, if it is long enough and truly random. Five random words from a 7,776-word Diceware list provide about 64.6 bits of entropy, while six words reach 77.5 bits—making them ideal for master passwords you must memorize."],
      ["Why does NIST discourage strict symbol and uppercase composition rules?", "Rigid composition rules force humans to pick shorter, formulaic passwords (capital letter first, symbol last) that cracking algorithms guess first. Length and screening against breached password lists matter far more."],
      ["What is the single most important habit beyond password length?", "Never reuse a password across two websites, store unique 16+ character passwords in a password manager, and turn on two-factor authentication (2FA) or passkeys for email, banking, and work accounts."]
    ],
    relatedTools: ["password-strength", "hash-generator", "uuid-generator"],
    relatedArticles: ["decode-and-inspect-jwt-tokens-safely", "remove-pdf-metadata-before-sharing"],
    sources: [
      { label: "NIST SP 800-63B — Digital Identity Guidelines (Memorized Secrets)", url: "https://pages.nist.gov/800-63-3/sp800-63b.html" }
    ],
    conclusion: "Leave weak, recycled passwords behind. Create cryptographically random 16+ character passwords locally in one click with [Quicktoolls Password Generator](/tools/password-generator/)."
  },
  {
    slug: "metric-to-imperial-conversion-guide-everyday-units",
    toolId: "unit-converter",
    category: "conv",
    keyword: "metric to imperial conversion chart",
    intent: "Practical Everyday Reference",
    title: "Metric to Imperial Conversion Guide: Everyday Units Chart",
    metaTitle: "Metric to Imperial Conversion Chart | Quicktoolls",
    meta: "Convert cm to inches, kg to pounds, Celsius to Fahrenheit, km to miles, and US vs. UK gallons with our practical chart and instant converter.",
    quickAnswer: "Key everyday metric-to-imperial conversions are 1 inch = 2.54 cm, 1 mile = 1.609 km, 1 kg ≈ 2.2046 lb, 1 US gallon = 3.785 L (versus 4.546 L for a UK imperial gallon), and °F = (°C × 1.8) + 32.",
    intro: "Whether you are baking from an American recipe in London or Melbourne, checking highway speed limits on a Canadian or European road trip, calculating international parcel weights, or converting a thermostat reading abroad, switching cleanly between metric (SI), US customary, and UK imperial units prevents expensive mistakes. Keep the chart below handy, or get exact multi-decimal answers instantly with [Quicktoolls Unit Converter](/tools/unit-converter/).",
    sections: [
      {
        h2: "Everyday Metric ↔ Imperial Conversion Chart",
        p: [
          "The table below covers the most frequently searched everyday conversions across length, distance, weight, volume, and temperature, paired with fast mental estimates you can use without a calculator."
        ],
        table: {
          headers: ["Category", "Exact Factor", "Reverse Equivalent", "Quick Mental Shortcut"],
          rows: [
            ["Length", "1 inch = 2.54 cm (exact)", "1 meter ≈ 3.2808 ft", "10 cm ≈ 4 inches"],
            ["Distance & Speed", "1 mile = 1.60934 km", "1 km ≈ 0.6214 miles", "100 km/h ≈ 62 mph"],
            ["Weight / Mass", "1 kg ≈ 2.20462 lb", "1 lb = 453.592 g", "Double kg, then add 10%"],
            ["Body Weight (UK)", "1 stone = 14 lb = 6.3503 kg", "10 kg ≈ 1.575 stone", "10 stone = 140 lb ≈ 63.5 kg"],
            ["Volume (US Liquid)", "1 US gal = 3.7854 L", "1 US cup = 236.59 mL", "4 liters ≈ 1.06 US gal"],
            ["Volume (UK Imperial)", "1 UK gal = 4.5461 L", "1 UK pint = 568.26 mL", "1 UK gal ≈ 1.20 US gal"],
            ["Temperature", "°F = (°C × 9/5) + 32", "°C = (°F − 32) × 5/9", "20 °C = 68 °F · 37 °C = 98.6 °F"]
          ]
        },
        callout: {
          label: "Practical tip",
          text: "Four temperature landmarks make mental Celsius-to-Fahrenheit conversions effortless: 0 °C = 32 °F (freezing), 10 °C = 50 °F (cool), 20 °C = 68 °F (room temp), and 30 °C = 86 °F (hot)."
        }
      },
      {
        h2: "Why US, UK, Canada, and Australia Mix Systems Differently",
        p: [
          "Even among English-speaking countries, everyday unit conventions vary widely. Knowing which hybrid system a source uses avoids recipe failures, shipping surcharges, and fuel-economy miscalculations:"
        ],
        bullets: [
          "United States: Uses US customary units (inches, feet, miles, pounds, °F, US fluid ounces, US cups, US gallons) in daily life, while science, medicine, and nutrition labels use metric.",
          "United Kingdom: Officially metric for groceries (grams, liters) and weather (°C), yet roads remain in miles and mph, pub beer is served in UK imperial pints (568 mL), and body height/weight is often quoted in feet/inches and stone.",
          "Canada: Officially metric for roads (km/h), weather (°C), and fuel (liters), but ovens (°F), lumber (feet/inches), and personal height/weight (feet/inches, pounds) frequently use imperial.",
          "Australia: Fully metric across roads, weather, and commerce, though Australian metric measuring cups hold 250 mL and Australian tablespoons hold 20 mL (compared to 15 mL in the US, UK, and Canada)."
        ]
      },
      {
        h2: "Step-by-Step: Convert Any Unit Precisely",
        steps: [
          "Open [Quicktoolls Unit Converter](/tools/unit-converter/) and pick a category: Length, Weight, Temperature, Area, Volume, Speed, Data storage, or Fuel economy.",
          "Enter your value and select both your From and To units—US customary and UK imperial volume units are clearly labeled so you never mix them up.",
          "Click Swap to reverse the conversion direction instantly, and note built-in sanity checks (for instance, flagging physically impossible temperatures below absolute zero, −273.15 °C).",
          "Converting height and weight for health metrics? You can also jump straight to [Quicktoolls BMI Calculator](/tools/bmi-calculator/), which supports both metric (cm/kg) and imperial (ft/in/lb) inputs."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        p: [
          "Most unit conversion errors happen not because of bad arithmetic, but because two units share the exact same name across countries or industries."
        ],
        sub: [
          {
            h3: "1. Confusing US Gallons and Pints with UK Imperial Volume",
            p: [
              "A US liquid gallon is 3.785 liters (16 US cups, 128 US fl oz), whereas a UK imperial gallon is 4.546 liters (160 imperial fl oz)—20% larger! Likewise, a UK pint is 568 mL while a US pint is 473 mL. That 20% gap also explains why UK fuel-economy numbers (MPG) look noticeably higher than US EPA MPG ratings for the exact same car."
            ]
          },
          {
            h3: "2. Mixing Up Australian, US, and UK Cooking Measurements",
            p: [
              "An Australian metric cup is 250 mL and an Australian tablespoon is 20 mL, whereas a US cup is 236.6 mL and a US/UK tablespoon is 15 mL. When baking bread or pastry, convert dry ingredients to grams by weight for consistent results—and if you are scaling a recipe up or down, use [Quicktoolls Percentage Calculator](/tools/percentage-calculator/) or see our guide on [calculating percentage increases and discounts](/articles/how-to-calculate-percentage-increase-and-discount/)."
            ]
          },
          {
            h3: "3. Decimal Storage (MB / GB) vs. Binary Memory (MiB / GiB)",
            p: [
              "Hard-drive and SSD manufacturers measure capacity in decimal SI powers of 1,000 (1 GB = 1,000 MB), while Windows reports disk space in binary powers of 1,024 (1 GiB = 1,024 MiB). That is why a brand-new 1 TB SSD shows up as roughly 931 GiB—nothing is missing, it is simply a different base."
            ]
          }
        ]
      }
    ],
    faq: [
      ["What is the exact formula to convert Celsius to Fahrenheit?", "Multiply Celsius by 9/5 (1.8) and add 32. For example, 25 °C × 1.8 + 32 = 77 °F. To convert Fahrenheit back to Celsius, subtract 32 first and then divide by 1.8."],
      ["How many centimeters are in 5 feet 9 inches?", "5 feet 9 inches equals 69 inches total; multiplying 69 × 2.54 gives exactly 175.26 cm."],
      ["How much bigger is a UK imperial gallon than a US gallon?", "A UK imperial gallon is 4.546 liters compared to 3.785 liters for a US liquid gallon, making the UK gallon roughly 20.1% larger."],
      ["What is the difference between MB (decimal) and MiB (binary)?", "Storage manufacturers use decimal 1 MB = 1,000 KB (powers of 10), while operating systems often report binary 1 MiB = 1,024 KiB (powers of 2), which is why a 1 TB drive displays as about 931 GiB in Windows."],
      ["Does Quicktoolls Unit Converter work offline once loaded?", "Yes. All unit formulas run locally inside your browser with zero server calls, so conversions remain instant even on an airplane or weak connection."]
    ],
    relatedTools: ["bmi-calculator", "time-zone-converter", "percentage-calculator"],
    relatedArticles: ["calculate-business-days-between-dates-excluding-holidays", "how-to-calculate-percentage-increase-and-discount"],
    sources: [
      { label: "NIST — SI Units & Conversion Factors (SP 811)", url: "https://www.nist.gov/pml/special-publication-811" }
    ],
    conclusion: "Skip manual conversion formulas and regional unit mix-ups. Convert length, weight, temperature, volume, speed, fuel economy, and data storage accurately in one click with [Quicktoolls Unit Converter](/tools/unit-converter/)."
  }
];
