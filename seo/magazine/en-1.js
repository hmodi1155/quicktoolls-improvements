"use strict";
// Batch 1: 6 Original High-Intent PDF Guides
module.exports = [
  {
    slug: "how-to-sign-a-pdf-without-printing",
    toolId: "sign-pdf",
    category: "pdf",
    keyword: "how to sign a pdf without printing",
    intent: "Transactional / How-to",
    metaTitle: "How to Sign a PDF Without Printing | Quicktoolls",
    title: "How to Sign a PDF Without Printing (Free & Private)",
    meta: "Sign any PDF contract, lease, or tax form online without printing or scanning. Draw or type your signature locally in your browser—free and private.",
    quickAnswer: "To sign a PDF without printing, open the file in a local browser tool like Quicktoolls Sign PDF, choose the target page and placement, draw or type your signature in black or blue ink, and download the signed copy. Your document stays on your device, and the resulting electronic signature is accepted for everyday leases, contracts, and HR forms across the US, UK, Canada, and Australia.",
    intro: "Printing a PDF just to sign it with a pen and scan it back wastes paper, turns crisp vector text into blurry grey images, and delays time-sensitive approvals. Whether you are returning an apartment lease, signing an IRS W-9, or approving a freelance scope of work, you can place a sharp drawn or typed signature directly onto any PDF page in under a minute—without installing Adobe Acrobat or uploading confidential paperwork to a third-party server.",
    sections: [
      {
        h2: "When an Electronic Signature on a PDF Is Accepted",
        p: [
          "Across the United States (ESIGN Act and UETA), the United Kingdom (Electronic Communications Act 2000), Canada (PIPEDA and provincial e-commerce acts), and Australia (Electronic Transactions Act 1999), a standard handwritten-style or typed electronic signature embedded in a PDF carries full legal weight for most commercial and personal agreements.",
          "Everyday documents that routinely accept simple electronic signatures include residential tenancy agreements, non-disclosure agreements (NDAs), freelance contracts, vendor onboarding forms, school permission slips, insurance authorizations, and HR offer letters."
        ],
        callout: {
          label: "Watch out",
          text: "A small category of legal instruments—such as notarized real-estate deeds, wills, certain court affidavits, and government procurement tenders—still require either a wet-ink signature with a witness or a cryptographic PKI digital certificate issued by a trusted Certificate Authority."
        }
      },
      {
        h2: "Step-by-Step: Sign a PDF Privately in Your Browser",
        steps: [
          "Open the [Sign PDF](/tools/sign-pdf/) tool and drag your PDF file into the upload box (files up to 50 MB are processed entirely on your own device).",
          "Select the exact page number containing the signature block, then choose your preferred signature size (Small, Medium, or Large) and anchor position (Bottom left, Bottom center, or Bottom right).",
          "Draw your signature on the pad using a mouse, trackpad, finger, or Apple Pencil/stylus—or type your full name in the Typed signature field for a clean italic script. Pick black ink for standard forms or blue ink if you want your signature to stand out clearly from printed black text.",
          "Click Sign PDF & download. The browser trims excess whitespace around your signature, respects page rotation, and saves a fresh -signed.pdf copy while leaving your original file untouched."
        ],
        callout: {
          label: "Privacy note",
          text: "Unlike cloud e-signature portals that upload your lease, bank form, or tax document to remote servers, Quicktoolls embeds your signature locally in browser memory. Nothing is transmitted over the internet."
        }
      },
      {
        h2: "Drawn vs. Typed vs. Certificate Signatures",
        table: {
          headers: ["Signature Type", "Best Use Cases", "Privacy & Setup", "Certificate Required?"],
          rows: [
            ["Drawn on canvas", "Leases, NDAs, HR & school forms", "100% in-browser, zero uploads", "No"],
            ["Typed italic text", "Fast sign-off on desktop keyboards", "100% in-browser, accessible", "No"],
            ["Certificate-based (PKI)", "Government filings, notarized deeds", "Requires paid CA token or smartcard", "Yes"]
          ]
        }
      },
      {
        h2: "Practical Example: Signing a Multi-Page Lease or Tax Form",
        p: [
          "Suppose your letting agent or property manager emails a 6-page tenancy agreement with the tenant signature line at the bottom right of page 6. Open the file in Sign PDF, set the page number to 6, pick Bottom right and Medium size, and draw your signature in blue ink so it looks unmistakably signed rather than photocopied.",
          "If you also filled out interactive text fields beforehand—such as a US IRS W-9, UK HMRC authorization, or CRA direct-deposit form—run the signed file through [Flatten PDF](/tools/pdf-flattener/) afterward so your typed fields cannot be accidentally altered or render blank in Apple Preview or Outlook. You can read the full checklist in our guide on [flattening a fillable PDF form before sending](/articles/flatten-fillable-pdf-form-before-sending/)."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        sub: [
          {
            h3: "Signing a fillable form without flattening it afterward",
            p: [
              "If you type your address or tax ID into a fillable PDF in Chrome or Apple Preview and then add a signature, some recipients using Adobe Acrobat Reader or mobile mail apps may see your signature but blank text boxes. Always flatten interactive form fields after signing, or check the signed file in a second PDF viewer before emailing."
            ]
          },
          {
            h3: "Signature landing sideways on scanned or landscape pages",
            p: [
              "Phone-scanned contracts often carry a hidden 90° or 270° rotation flag rather than truly upright pixel dimensions. Older online tools ignore that flag and stamp signatures sideways. Quicktoolls reads each page's rotation and crop box automatically; if the underlying scan itself is upside down, straighten the page order and layout first with Organize PDF Pages."
            ]
          },
          {
            h3: "Leaving personal workstation metadata inside client contracts",
            p: [
              "When you export a contract from Word or macOS Preview and sign it, the PDF still carries hidden Author and software tags. Before returning a bid or sensitive agreement, consider stripping hidden file properties—see our walkthrough on [removing PDF metadata before sharing](/articles/remove-pdf-metadata-before-sharing/)."
            ]
          }
        ]
      }
    ],
    faq: [
      ["Does signing a PDF online upload my contract to a server?", "No. Quicktoolls embeds your drawn or typed signature locally inside your browser using a bundled PDF engine, so confidential contracts never leave your device."],
      ["Can I sign a PDF on an iPhone, iPad, or Android phone?", "Yes. The signature canvas supports touch and stylus input in mobile Safari and Chrome without installing an app or creating an account."],
      ["Is a drawn or typed PDF signature legally binding in the US, UK, Canada, and Australia?", "For standard business contracts, leases, NDAs, and HR forms, yes—electronic signatures are recognized under the US ESIGN Act, UK Electronic Communications Act, Canadian PIPEDA, and Australian Electronic Transactions Act. Only specialized filings like notarized deeds require a PKI certificate or wet ink."],
      ["Will signing overwrite my original PDF file?", "No. Your browser saves a separate file ending in -signed.pdf while keeping your original unsigned document intact on your device."],
      ["Why did my signature look blurry when I used another tool?", "Many tools rasterize the entire PDF page into a low-resolution JPEG when adding a signature. Quicktoolls keeps all original vector text sharp and only embeds a clean, trimmed signature graphic on the chosen page."]
    ],
    relatedTools: ["pdf-flattener", "pdf-organize-pages", "pdf-merge"],
    relatedArticles: ["flatten-fillable-pdf-form-before-sending", "remove-pdf-metadata-before-sharing"],
    sources: [
      { label: "U.S. ESIGN Act Overview (FDIC)", url: "https://www.fdic.gov/resources/supervision-and-examinations/consumer-compliance-examination-manual/documents/10/x-3-1.pdf" },
      { label: "EU eIDAS Regulation Overview", url: "https://digital-strategy.ec.europa.eu/en/policies/eidas-regulation" }
    ],
    conclusion: "Skip the printer, ink cartridge, and blurry phone scanner next time an agreement hits your inbox. Open the free Quicktoolls Sign PDF tool, place a crisp drawn or typed signature locally in your browser, and send back a clean, readable PDF in seconds."
  },
  {
    slug: "extract-text-from-scanned-pdf-ocr",
    toolId: "ocr-pdf",
    category: "pdf",
    keyword: "extract text from scanned pdf free",
    intent: "Problem-solving / How-to",
    metaTitle: "Extract Text from a Scanned PDF Free | Quicktoolls",
    title: "How to Extract Text from a Scanned PDF Free (OCR)",
    meta: "Convert scanned PDFs and document photos into editable, copyable text with free private browser OCR—no uploads, no sign-up, instant TXT export.",
    quickAnswer: "To extract text from a scanned PDF for free without uploading your file, open it in Quicktoolls OCR PDF, choose the document's primary language, and run local WebAssembly Tesseract OCR. Within seconds, each scanned page is converted into editable plain text you can copy or download as a .txt file.",
    intro: "Trying to highlight a paragraph in a scanned PDF only to see the whole page turn blue as a single flat image is one of the most common office headaches. Because flatbed scanners and phone camera apps save pages as pictures rather than real characters, you need Optical Character Recognition (OCR) to pull out editable text—ideally without sending private invoices, medical letters, or legal notices to a third-party cloud server.",
    sections: [
      {
        h2: "Scanned PDFs vs. Native Digital PDFs",
        p: [
          "PDFs fall into two distinct categories. Native digital PDFs—exported directly from Microsoft Word, Google Docs, or accounting software—store actual character codes and fonts, so you can select text and press Ctrl+F immediately.",
          "Scanned or image-based PDFs store only a grid of pixels, just like a photograph. Even if the letters look crisp on screen, the file contains no text layer. OCR renders each page to a high-contrast bitmap, detects text lines and character shapes, and outputs clean plain text you can paste into Word, Excel, Notion, or email."
        ],
        callout: {
          label: "Privacy note",
          text: "Quicktoolls runs both PDF page rendering and Tesseract OCR locally inside your browser tab via WebAssembly. Sensitive HMRC letters, CRA notices, IRS transcripts, or client contracts never touch an external server."
        }
      },
      {
        h2: "Step-by-Step: Extract Text with Local Browser OCR",
        steps: [
          "Open [OCR PDF](/tools/ocr-pdf/) and select your scanned PDF (up to 10 pages, 20 MB) or drop a clear PNG, JPG, or WebP photo of a printed page.",
          "Choose the document's primary language (English, Arabic, Spanish, or Hindi). Matching the language model prevents the engine from guessing wrong characters on accents or non-Latin scripts.",
          "Click Extract text from PDF. On your first run, the browser downloads the compact language model directly from Quicktoolls and processes each page locally on your CPU.",
          "Review the extracted text separated by page markers, then click Copy to grab it immediately or Download TXT to save a plain-text file."
        ]
      },
      {
        h2: "Scan Settings That Dramatically Improve OCR Accuracy",
        table: {
          headers: ["Scan Factor", "Recommended Setting", "Why It Matters"],
          rows: [
            ["Resolution", "200–300 DPI", "Small 9–10 pt body text blurs below 150 DPI"],
            ["Lighting & Contrast", "Even light, dark ink on white", "Phone shadows and paper creases create phantom characters"],
            ["Orientation", "Upright (0°)", "Sideways or upside-down scans fail line detection"],
            ["Language Model", "Match primary script", "Prevents misreading currency symbols, accents, or scripts"]
          ]
        }
      },
      {
        h2: "Practical Example: Pulling Line Items from a Scanned Invoice or Lease",
        p: [
          "Suppose your accountant or supplier emails a 4-page scanned equipment invoice and you need the clauses and line items inside a spreadsheet. Instead of retyping every paragraph by hand, run the file through OCR PDF with English selected. Within seconds, you get clean page-by-page text blocks ready to copy into Excel, Google Sheets, Notion, or Word.",
          "OCR output from multi-column or tightly spaced scans often includes stray line breaks where the paper margin ended. Paste the extracted text straight into [Text Cleaner](/tools/text-cleaner/) to strip extra line breaks and normalize spacing in one click—our guide on [cleaning up text copied from PDF or Word](/articles/clean-up-text-copied-from-pdf-or-word/) shows the fastest cleanup sequence."
        ],
        bullets: [
          "Always verify numeric fields—bank sort codes, routing numbers, ABN/ACN or GST/HST numbers, and invoice totals—against the original scan.",
          "For multi-page packets larger than 10 pages, extract just the pages you need first so OCR runs faster and stays well within browser memory.",
          "If a scanned form only needs your signature rather than text editing, skip OCR and sign the scan directly."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        sub: [
          {
            h3: "Running OCR on sideways or crooked phone scans",
            p: [
              "If a document was scanned landscape-sideways in a portrait page, Tesseract cannot reliably read vertical text lines and will output garbled symbols. Fix the page orientation first with [Rotate PDF Pages](/tools/pdf-rotate/), save the upright file, and then run OCR."
            ]
          },
          {
            h3: "Low-contrast grey scans or smartphone shadow bands",
            p: [
              "Receipts photographed on a wooden desk under warm overhead light often produce uneven grey backgrounds that fool character thresholding. When possible, scan in black-and-white or high-contrast document mode at 300 DPI, or photograph flat near a bright window."
            ]
          },
          {
            h3: "Expecting perfect results on cursive handwriting or dense tables",
            p: [
              "Modern LSTM OCR engines excel at printed typefaces (books, legal letters, government forms, printed invoices) and neat block lettering, but cursive handwriting and faint carbon copies still need manual proofreading. For multi-column tables, review column alignment after pasting into Excel or Google Sheets."
            ]
          },
          {
            h3: "Confusing password-locked digital PDFs with scanned PDFs",
            p: [
              "Sometimes you cannot copy text from a PDF not because it is scanned, but because the sender disabled text copying or exported text as vector outlines. Running OCR works on outlined text too, letting you recover editable paragraphs cleanly without retyping."
            ]
          }
        ]
      }
    ],
    faq: [
      ["Are my scanned PDFs uploaded to a cloud OCR server?", "No. Both PDF rendering and Tesseract WebAssembly OCR execute locally inside your browser tab, so private documents stay on your computer or phone."],
      ["Can I extract text from a JPG or PNG photo instead of a PDF?", "Yes. The tool accepts PNG, JPG, and WebP document photos directly alongside scanned PDF files."],
      ["Why does OCR sometimes confuse '1', 'l', and 'I' or '0' and 'O'?", "Low-resolution scans below 150 DPI blur fine serifs and pixel edges. Always double-check account numbers, postcodes, ZIP codes, and dollar or pound totals after extraction."],
      ["Does browser OCR create a searchable PDF or plain text?", "It outputs clean, editable plain text separated by page so you can copy it directly or download a .txt file for Word, Docs, or spreadsheets."],
      ["Why is the first OCR run slightly slower than later runs?", "On the first run, your browser downloads and caches the selected language training data locally. Subsequent pages and future documents process much faster using the cached model."]
    ],
    relatedTools: ["pdf-rotate", "pdf-to-jpg", "text-cleaner"],
    relatedArticles: ["clean-up-text-copied-from-pdf-or-word", "how-to-sign-a-pdf-without-printing"],
    sources: [
      { label: "Tesseract OCR Documentation", url: "https://tesseract-ocr.github.io/tessdoc/" }
    ],
    conclusion: "Stop retyping printed pages line by line. Run your scanned PDF or document photo through the free Quicktoolls OCR PDF tool to extract editable text privately right in your browser."
  },
  {
    slug: "remove-pdf-metadata-before-sharing",
    toolId: "pdf-metadata-remover",
    category: "pdf",
    keyword: "how to remove metadata from pdf",
    intent: "Privacy / Practical How-to",
    metaTitle: "How to Remove PDF Metadata Privately | Quicktoolls",
    title: "How to Remove Metadata from a PDF Before Sharing",
    meta: "Strip hidden author names, workstation software tags, timestamps, and XMP streams from any PDF locally in your browser before sending.",
    quickAnswer: "To remove metadata from a PDF privately, drop the file into Quicktoolls PDF Metadata Remover and click Remove PDF metadata. The tool strips both the classic Info dictionary (Author, Title, Creator, Producer, dates) and embedded XMP XML streams locally in your browser without injecting replacement tags.",
    intro: "Every PDF exported from Microsoft Word, Google Docs, macOS Preview, or Adobe InDesign quietly embeds hidden metadata inside the file header: your full name, corporate login ID, software version, original creation timestamp, and structured XMP XML records. Before you submit a blind academic manuscript, a competitive RFP tender, or a public policy report, stripping that hidden trail takes less than ten seconds.",
    sections: [
      {
        h2: "What Hidden Metadata Lives Inside a PDF?",
        p: [
          "According to the ISO 32000 PDF specification, document properties live in two separate places. First is the classic Info dictionary, which stores Title, Author, Subject, Keywords, Creator (the app that authored the source file, such as Microsoft Word for Mac), Producer (the PDF library that generated it), CreationDate, and ModDate.",
          "Second are modern XMP (Extensible Metadata Platform) XML streams attached to the document catalog or individual pages. These XML blocks often duplicate author names, software build numbers, document UUIDs, and edit history—even after someone manually clears the Author box in Word."
        ],
        callout: {
          label: "Watch out",
          text: "Many free online 'PDF cleaners' only wipe the Info dictionary while leaving XMP streams completely intact—or worse, they overwrite the Producer field with their own website name and a fresh timestamp. Always verify that both Info and XMP streams are removed."
        }
      },
      {
        h2: "Step-by-Step: Strip PDF Metadata Locally",
        steps: [
          "Open [PDF Metadata Remover](/tools/pdf-metadata-remover/) and drop your PDF into the file picker.",
          "Click Remove PDF metadata. The tool parses the PDF locally in your browser, clears all Info dictionary fields, deletes catalog and page-level XMP /Metadata streams, and saves with metadata updates disabled.",
          "Download the cleaned copy (-metadata-clean.pdf) and review the on-screen summary confirming which fields and streams were removed.",
          "Verify the result by opening the cleaned PDF in Adobe Acrobat Reader, Chrome, or Apple Preview and pressing Ctrl+D (Cmd+I in Preview) to confirm Document Properties are empty."
        ]
      },
      {
        h2: "What Metadata Removal Strips—and What It Leaves Alone",
        table: {
          headers: ["Data Element", "Removed?", "Technical Details"],
          rows: [
            ["Author, Title, Subject, Keywords", "Yes", "Cleared from the PDF Info dictionary"],
            ["Creator, Producer & Timestamps", "Yes", "Saved with updateMetadata disabled so no new tags appear"],
            ["XMP /Metadata XML streams", "Yes", "Deleted from document catalog and individual pages"],
            ["Visible text, headers, footers, images", "No", "Page appearance is untouched; redact visible text separately"]
          ]
        }
      },
      {
        h2: "Practical Example: Blind Peer Review, Legal Discovery, and RFP Bids",
        p: [
          "Universities across the US, UK, Canada, and Australia enforce strict double-blind peer review: a single stray author name in Document Properties can desk-reject a manuscript. Likewise, government and enterprise RFP portals frequently disqualify anonymized vendor proposals that leak a consultancy's name inside the Creator or XMP fields.",
          "If your submission also contains filled-in form fields or an electronic signature, finish those steps first—using [Sign PDF](/tools/sign-pdf/) and [Flatten PDF](/tools/pdf-flattener/)—and run PDF Metadata Remover as your final step right before uploading. For forms that need locking first, see our guide on [flattening a fillable PDF form before sending](/articles/flatten-fillable-pdf-form-before-sending/)."
        ],
        bullets: [
          "Rename the file itself to a neutral title (such as Proposal-2026.pdf) so your personal name or client code is not exposed in the filename.",
          "Strip tracked changes and margin comments inside Microsoft Word or Google Docs before exporting the PDF.",
          "Check embedded images—photos pasted from a phone can carry separate EXIF GPS coordinates if not stripped before insertion."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        sub: [
          {
            h3: "Re-saving the cleaned PDF in Apple Preview or Word",
            p: [
              "If you strip metadata and then open the cleaned PDF in macOS Preview and hit Save or Export, macOS silently writes a fresh Producer tag ('macOS Quartz PDFContext') and a new ModDate back into the file. Always make metadata removal the very last edit before attaching or uploading."
            ]
          },
          {
            h3: "Confusing metadata removal with text redaction",
            p: [
              "Clearing metadata removes hidden file headers, not visible content on the page. Always check running headers, footers, tracked-change comments, embedded company logos, and filenames before sending an anonymous document."
            ]
          },
          {
            h3: "Assuming 'Print to PDF' cleans everything cleanly",
            p: [
              "Using Microsoft Print to PDF or macOS Save as PDF does drop some source properties, but it injects the OS print-driver name and current timestamp as Producer/CreationDate, and it often breaks hyperlinks, bookmarks, and selectable text. Dedicated metadata removal preserves crisp links and text while leaving properties genuinely blank."
            ]
          },
          {
            h3: "Only checking the Basic tab in Adobe Acrobat Reader",
            p: [
              "Adobe Reader's Description tab shows the classic Info dictionary, while XMP streams live under Additional Metadata. Quicktoolls clears both layers at once so neither tab leaks your workstation username, operating system, or editing software."
            ]
          }
        ]
      }
    ],
    faq: [
      ["Does removing metadata change how my PDF looks, prints, or searches?", "No. Visual layout, fonts, selectable text, and hyperlinks stay identical; only hidden document property dictionaries and XMP XML streams are stripped."],
      ["Does Quicktoolls write its own name into the PDF Producer or Creator field?", "No. The file is saved with metadata updates disabled so no replacement Creator, Producer, or modification timestamp is added."],
      ["Is removing metadata the same as redacting confidential text?", "No. Metadata removal clears hidden file properties only. Any visible names, emails, or account numbers on the page must be edited out or redacted in your source document first."],
      ["How do I double-check that metadata is really gone?", "Open the cleaned PDF in Adobe Acrobat Reader and press Ctrl+D (Cmd+D on Mac), or press Cmd+I in Apple Preview, and inspect the Description and Additional Metadata tabs."],
      ["Are my PDF files uploaded to a server during cleanup?", "No. All inspection and metadata stripping run locally inside your browser so confidential drafts never leave your device."]
    ],
    relatedTools: ["pdf-flattener", "pdf-watermark", "sign-pdf"],
    relatedArticles: ["flatten-fillable-pdf-form-before-sending", "how-to-sign-a-pdf-without-printing"],
    sources: [
      { label: "ISO 32000-1 PDF Specification (Metadata)", url: "https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf" }
    ],
    conclusion: "Keep your identity, workstation details, and edit timestamps private before clicking Send. Run your finished document through the free Quicktoolls PDF Metadata Remover locally in your browser in seconds."
  },
  {
    slug: "flatten-fillable-pdf-form-before-sending",
    toolId: "pdf-flattener",
    category: "pdf",
    keyword: "how to flatten a fillable pdf",
    intent: "Practical Workflow / How-to",
    metaTitle: "How to Flatten a Fillable PDF Form | Quicktoolls",
    title: "How to Flatten a Fillable PDF Form Before Sending",
    meta: "Lock filled-in PDF form fields into static page content so your answers never vanish in Apple Preview, Outlook, or Adobe Reader—free in browser.",
    quickAnswer: "To flatten a fillable PDF form, save your completed form, drop it into Quicktoolls Flatten PDF, and click Flatten PDF. The tool merges every text box, checkbox, radio button, and dropdown permanently into static page content locally in your browser so your answers cannot be edited or disappear in another viewer.",
    intro: "Few things are more frustrating than spending twenty minutes completing a PDF tax, visa, or HR form, emailing it off, and getting a reply that says 'You sent me a blank form.' That classic bug happens because interactive PDF form fields float in a separate layer that different viewers handle inconsistently. Flattening your PDF bakes every typed answer permanently onto the page so every recipient sees the exact document you filled out.",
    sections: [
      {
        h2: "Why Interactive PDF Forms Break Across Viewers",
        p: [
          "Fillable PDFs store your entries inside interactive AcroForm widgets sitting above the static page artwork. When you fill out a form in Apple Preview on a Mac, Chrome's built-in viewer, or a mobile browser, each app updates those widgets slightly differently—and some viewers omit the visual appearance stream that Adobe Acrobat Reader or print-shop RIP software expects.",
          "As a result, unflattened forms routinely arrive looking completely blank, showing clipped text, or remaining wide open for someone to accidentally click and overwrite a routing number or checkbox. Flattening renders every widget directly into the page graphics and removes the interactive field layer."
        ],
        callout: {
          label: "Practical tip",
          text: "Always keep a backup copy of your original editable PDF before flattening. Once form fields are flattened into static page content, you cannot click back into those boxes to fix a typo later."
        }
      },
      {
        h2: "Step-by-Step: Flatten a PDF Form in Seconds",
        steps: [
          "Complete all fields in your fillable PDF and save the file to your computer or phone.",
          "Open [Flatten PDF](/tools/pdf-flattener/) and select or drop your completed PDF into the upload box.",
          "Click Flatten PDF. The browser checks for interactive AcroForm fields, bakes them into static page content locally, and reports the exact count of locked fields.",
          "Open the downloaded -flattened.pdf file and click inside a few filled boxes to confirm your answers display crisply and can no longer be edited."
        ]
      },
      {
        h2: "Flattened PDF vs. Password-Protected PDF",
        table: {
          headers: ["Capability", "Flattened PDF", "Password-Protected PDF"],
          rows: [
            ["Locks typed form values", "Yes (permanent)", "Only if the viewer respects permissions"],
            ["Fixes blank-field Apple Preview bugs", "Yes", "No"],
            ["Requires a password to open", "No", "Optional (user open password)"],
            ["Works cleanly in email & portals", "Yes (universal)", "Often rejected by automated upload portals"]
          ]
        }
      },
      {
        h2: "Practical Example: Locking a Completed IRS W-9, HMRC, or CRA Form",
        p: [
          "Suppose you just filled out a US IRS W-9, a UK HMRC starter checklist, a Canadian CRA TD1 form, or an Australian ATO TFN declaration. First, add your signature using [Sign PDF](/tools/sign-pdf/) (see our walkthrough on [signing a PDF without printing](/articles/how-to-sign-a-pdf-without-printing/)).",
          "Next, run the signed document through Flatten PDF so every tax ID, checkbox, and date is permanently locked. If you also want to strip your computer's author tag before emailing it to a new client, finish with [PDF Metadata Remover](/tools/pdf-metadata-remover/)."
        ],
        bullets: [
          "Keep the unflattened copy named with '-editable.pdf' in your personal archive so you can update an address or date next year without retyping the whole form.",
          "Zoom in to 125% on the flattened output to check that long street addresses or email fields did not clip inside narrow text boxes.",
          "If a portal rejects password-protected PDFs, flattening gives you tamper-resistant static values without triggering encryption errors."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        sub: [
          {
            h3: "Downloading an unfilled copy from Chrome or Edge",
            p: [
              "In Chrome and Edge, clicking the download icon inside the built-in PDF viewer offers two choices: 'With your changes' and 'Without your changes.' If you accidentally save without changes, flattening will lock an empty form. Always reopen your saved file first to confirm your typed entries actually saved."
            ]
          },
          {
            h3: "Encountering XFA dynamic government forms",
            p: [
              "Certain older government tax and immigration PDFs (such as some legacy IRCC or court forms) use Adobe's proprietary XFA format rather than standard AcroForms. Standard browser viewers display a 'Please wait...' placeholder for XFA files. Those specific forms must be completed in Adobe Acrobat Reader and printed to a static PDF."
            ]
          },
          {
            h3: "Using 'Print to PDF' and losing sharpness or page size",
            p: [
              "Printing a fillable form to PDF is a common workaround, but it frequently shrinks Letter pages to A4 (or vice versa), adds awkward white margins, and converts vector text into heavy raster images. Flattening AcroForm widgets directly preserves exact page dimensions, crisp text, and small file size."
            ]
          },
          {
            h3: "Text overflowing scrollable boxes before flattening",
            p: [
              "Interactive text fields sometimes allow scrolling past the visible border while you type, but once flattened, only the visible portion inside the box renders on the page. Shorten overly long entries or use standard abbreviations (like 'Apt' or 'Suite') before flattening."
            ]
          }
        ]
      }
    ],
    faq: [
      ["Can flattened PDF form fields be edited again later?", "No. Flattening permanently merges interactive form widgets into static page content, so always save an unflattened master copy in case you need to make revisions."],
      ["What happens if I upload a PDF that has no interactive form fields?", "Quicktoolls detects that no AcroForm fields are present and lets you know right away rather than modifying your file unnecessarily."],
      ["Does flattening a PDF remove clickable hyperlinks or comments?", "Flattening specifically targets interactive AcroForm fields such as text boxes, checkboxes, radio buttons, and dropdowns; standard page links and non-form annotations are handled separately."],
      ["Will flattening fix the Apple Preview blank-form bug for Windows recipients?", "Yes. Because flattening writes your filled values directly into the static page layer, Windows Adobe Reader, Outlook preview, and print shops all display your exact answers reliably."],
      ["Is my filled tax or HR form uploaded to a server?", "No. All PDF flattening happens locally inside your browser so Social Security numbers, NI numbers, SINs, TFNs, and bank details never leave your device."]
    ],
    relatedTools: ["sign-pdf", "pdf-metadata-remover", "pdf-organize-pages"],
    relatedArticles: ["how-to-sign-a-pdf-without-printing", "remove-pdf-metadata-before-sharing"],
    sources: [
      { label: "PDF Association — Interactive Forms Overview", url: "https://pdfa.org/" }
    ],
    conclusion: "Stop worrying about blank forms or accidental edits after you hit Send. Use the free Quicktoolls Flatten PDF tool to lock interactive form fields locally before emailing, archiving, or printing."
  },
  {
    slug: "split-large-pdf-for-email-attachment",
    toolId: "pdf-split-by-size",
    category: "pdf",
    keyword: "split large pdf for email attachment",
    intent: "Problem-solving / How-to",
    metaTitle: "How to Split a Large PDF for Email | Quicktoolls",
    title: "How to Split a Large PDF for Email Attachments",
    meta: "Split oversized PDFs into clean parts under 5 MB, 10 MB, or 15 MB for Gmail, Outlook, and upload portals—losslessly and privately in your browser.",
    quickAnswer: "To split a large PDF for email without losing image quality, open it in Quicktoolls Split PDF by File Size, enter a target size 25–30% below your email limit (such as 15 MB for Gmail or 12 MB for Outlook), and click Split PDF by size. Your browser losslessly divides consecutive pages into numbered parts you can download individually or as a ZIP.",
    intro: "Nothing derails a deadline faster than an email bouncing back with 'Message rejected: attachment exceeds maximum size limit.' When heavy compression turns architectural drawings, photo portfolios, or scanned contracts into unreadable mush—or simply cannot shrink a 60 MB packet below 25 MB—splitting the PDF by target file size lets you deliver every page at full original clarity.",
    sections: [
      {
        h2: "Common Email and Portal Attachment Limits (US, UK, CA & AU)",
        table: {
          headers: ["Email / Upload Platform", "Stated Size Cap", "Safe Split Target"],
          rows: [
            ["Gmail (outgoing)", "25 MB total message", "15–17 MB per part"],
            ["Outlook / Microsoft 365", "20 MB default (some orgs 10 MB)", "12–14 MB (or 7 MB for strict corporate mail)"],
            ["Yahoo Mail / iCloud Mail", "25 MB / 20 MB", "14–16 MB per part"],
            ["Visa, job, court & university portals", "2 MB – 10 MB per file", "1.8 MB, 4.5 MB, or 8 MB"]
          ]
        }
      },
      {
        h2: "Why Email Attachment Limits Are Smaller Than They Look",
        p: [
          "Standard SMTP email servers do not transmit raw binary PDF files directly—they convert attachments using Base64 encoding, which inflates file size by roughly 33%. A 19.5 MB PDF swells to nearly 26 MB in transit, triggering an immediate bounce on a 25 MB Gmail or corporate Exchange mailbox.",
          "On top of that, recipient mail servers often enforce stricter incoming limits than your own outgoing limit. Setting your split target 25–30% below the stated cap leaves plenty of headroom for Base64 overhead, email body text, and HTML signatures."
        ],
        callout: {
          label: "Practical tip",
          text: "If you are emailing a bank, law firm, solicitor, or government agency, assume their incoming mail gateway caps attachments at 10 MB or 15 MB—even if your own Gmail allows 25 MB."
        }
      },
      {
        h2: "Step-by-Step: Split a PDF by Target Megabytes",
        steps: [
          "Open [Split PDF by File Size](/tools/pdf-split-by-size/) and select your large PDF (supports files up to 150 MB processed locally).",
          "Enter your target maximum size per part in megabytes—for example 15 MB for Gmail, 12 MB for Outlook, or 4.5 MB for a strict 5 MB visa or HR portal (decimals like 1.8 MB or 2.5 MB work too).",
          "Click Split PDF by size. The browser groups consecutive pages into sequential PDF parts losslessly without re-compressing or blurring images.",
          "Download individual parts or click Download all (ZIP) to save every numbered part with its exact page range ready to attach across separate emails."
        ]
      },
      {
        h2: "Practical Example: Sending a 38 MB Portfolio or Property Survey",
        p: [
          "Imagine you need to email a 24-page, 38 MB home inspection survey or architectural portfolio through Microsoft 365 Outlook, which caps messages at 20 MB. Enter 12 MB as your target size in Split PDF by File Size.",
          "Within seconds, you get three sequential PDFs (Part 1: pages 1–8, Part 2: pages 9–17, Part 3: pages 18–24), each safely under 12 MB. Send them in three clearly labeled emails ('Survey — Part 1 of 3', 'Part 2 of 3', 'Part 3 of 3'), and the recipient can reassemble them anytime with [Merge PDF Files](/tools/pdf-merge/)."
        ],
        bullets: [
          "Put the part number and page range in your email subject line so busy recipients know how many emails to expect.",
          "Test-open the first and last page of each part to verify that no appendix or exhibit was missed.",
          "Avoid zipping an already-compressed PDF to shrink it—PDFs rarely shrink more than 2–5% inside a ZIP archive."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        sub: [
          {
            h3: "Attaching all split parts to the same email",
            p: [
              "Email attachment limits apply to the combined total of every attachment in one message, not per file. Sending three 10 MB parts in a single email still equals 30 MB (roughly 40 MB after Base64 encoding) and will bounce. Send each split part in its own email."
            ]
          },
          {
            h3: "A single high-resolution scanned page exceeding your target size",
            p: [
              "Because splitting by size copies pages losslessly without altering them, a single 9 MB full-page photograph cannot be divided into two 5 MB parts. When a single page exceeds your limit, the tool places it in its own part and flags it. If a portal only accepts one small file under a tight cap, switch to [Compress PDF to 200KB](/tools/compress-pdf-to-200kb/) or extract only the essential pages with Extract PDF Pages."
            ]
          },
          {
            h3: "Forgetting to add page numbers before splitting a long report",
            p: [
              "If you are dividing a long report into multiple parts for external stakeholders, numbering the full document beforehand prevents confusion when recipients print the parts—see our guide on [adding page numbers to a PDF while skipping the cover](/articles/add-page-numbers-to-pdf-skip-cover/)."
            ]
          }
        ]
      }
    ],
    faq: [
      ["Does splitting a PDF by file size reduce image or text quality?", "No. Pages are copied losslessly into smaller sequential PDF files without re-rendering, downsampling, or blurring your images and text."],
      ["Why did one split part come out slightly larger than my target size?", "If an individual page contains a huge uncompressed scan or high-DPI photo larger than your target MB, that single page cannot be split further—the tool places it in its own part and alerts you."],
      ["When should I compress a PDF instead of splitting it?", "Use compression when a web portal only allows a single file upload under a strict limit like 200 KB or 2 MB. Split by size when you can send multiple attachments and need full print quality."],
      ["Why did my 22 MB PDF bounce in Gmail when Gmail's limit is 25 MB?", "Email uses Base64 encoding, which adds roughly 33% overhead to binary attachments. A 22 MB PDF expands to nearly 29 MB during transmission, exceeding Gmail's 25 MB cap."],
      ["Are my large PDF files uploaded to a server during splitting?", "No. All size estimation, page splitting, and ZIP packaging run locally inside your browser."]
    ],
    relatedTools: ["pdf-extract-pages", "pdf-merge", "compress-pdf-to-200kb"],
    relatedArticles: ["add-page-numbers-to-pdf-skip-cover", "remove-pdf-metadata-before-sharing"],
    sources: [
      { label: "Google Workspace Gmail Attachment Limits", url: "https://support.google.com/mail/answer/6584" }
    ],
    conclusion: "Beat email bounce errors without turning sharp visuals into blurry scans. Use the free Quicktoolls Split PDF by File Size tool to divide large PDFs into clean, ready-to-send parts privately in your browser."
  },
  {
    slug: "add-page-numbers-to-pdf-skip-cover",
    toolId: "pdf-page-numbers",
    category: "pdf",
    keyword: "add page numbers to pdf skip first page",
    intent: "How-to / Document Formatting",
    metaTitle: "Add Page Numbers to PDF (Skip Cover) | Quicktoolls",
    title: "How to Add Page Numbers to a PDF (and Skip the Cover)",
    meta: "Add clean page numbers to any PDF in the top or bottom margin, start at any number, and skip the cover page—free and private in your browser.",
    quickAnswer: "To add page numbers to a PDF and skip the cover page, open your file in Quicktoolls Add Page Numbers to PDF, choose your margin position (such as Bottom right or Top right), set Starting number to 1, check Skip first page, and click Add page numbers. Your numbered PDF downloads immediately with no server uploads.",
    intro: "Whenever you combine a designed cover sheet, a Word executive summary, and Excel financial appendices into one PDF packet, the page numbering almost always breaks—or vanishes altogether. Worse, stamping a stray '1' onto a sleek cover page looks amateurish. You can add uniform, properly aligned page numbers to any merged PDF while leaving the cover untouched in under a minute.",
    sections: [
      {
        h2: "Why Cover Pages Should Stay Unnumbered",
        p: [
          "Major style guides and corporate publishing standards—including APA, MLA, Chicago, UK university dissertation guidelines, and board-pack templates—leave the cover or title page unnumbered so the visual hierarchy stays clean.",
          "Numbering begins on the second physical page of the PDF, either starting at '1' (treating the first content page as page 1, common in business proposals and manuals) or starting at '2' (counting the cover silently, common in academic papers). When you assemble sections from different apps with [Merge PDF Files](/tools/pdf-merge/), applying a single consistent numbering pass at the end unifies the entire document."
        ],
        callout: {
          label: "Practical tip",
          text: "Always finalize your page order—deleting blank trailing pages or moving appendices—before adding page numbers. If you still need to rearrange pages, use Organize PDF Pages first so your numbering stays sequential."
        }
      },
      {
        h2: "Step-by-Step: Number PDF Pages and Skip Page 1",
        steps: [
          "Open [Add Page Numbers to PDF](/tools/pdf-page-numbers/) and drop your merged PDF into the file picker.",
          "Set Starting number to 1 (so page 2 of the PDF is labeled '1') or 2 (if your style guide counts the unnumbered title page as page 1).",
          "Choose your margin Position: Bottom center, Bottom right, Top center, or Top right.",
          "Check Skip first page (cover page), then click Add page numbers to generate and download your cleanly numbered PDF."
        ]
      },
      {
        h2: "Choosing the Right Page Number Placement by Document Type",
        table: {
          headers: ["Document Type", "Recommended Position", "Cover & Start Setting"],
          rows: [
            ["Business reports & client proposals", "Bottom right", "Skip first page, start at 1"],
            ["Academic essays & theses (APA / MLA)", "Top right", "Skip cover page, start at 2 (or 1 per rubric)"],
            ["Printed training manuals & booklets", "Bottom center", "Skip cover, start at 1"],
            ["Legal exhibits & court bundles", "Bottom right", "Number every page starting from 1"]
          ]
        }
      },
      {
        h2: "Practical Example: Finishing a 15-Page Quarterly Board Deck",
        p: [
          "Suppose your finance team exports a 1-page Canva cover, a 9-page Word commentary, and a 5-page landscape spreadsheet appendix. Combine all three files with Merge PDF Files, verify the sequence in [Organize PDF Pages](/tools/pdf-organize-pages/), and then open Add Page Numbers to PDF.",
          "Pick Bottom right, enable Skip first page, and start at 1. Because the tool inspects each page's visible crop box and rotation, landscape financial tables and portrait narrative pages both get upright, consistently aligned numbers. If the finished deck exceeds your email limit, you can divide it cleanly afterward using our guide on [splitting a large PDF for email attachments](/articles/split-large-pdf-for-email-attachment/)."
        ],
        bullets: [
          "Use Bottom right for reports read on screen or stapled on the left edge, since the bottom-right corner stays visible while flipping pages.",
          "Use Bottom center for duplex-printed booklets so page numbers stay symmetrical on both odd and even sheets.",
          "Update your Table of Contents page numbers only after finalizing your merged PDF page count."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        sub: [
          {
            h3: "Double page numbers when source files already had footers",
            p: [
              "If your Word chapter already had page numbers in the bottom center and you stamp new numbers in the bottom center, the two numbers will collide. Either turn off page numbers in your source Word/Docs files before exporting, or place the new PDF numbers in an empty corner such as Bottom right or Top right."
            ]
          },
          {
            h3: "Tight margins or full-bleed slides overlapping the number",
            p: [
              "Numbers sit neatly in the outer 24 pt margin. On full-bleed dark slide decks or spreadsheets scaled tightly to the page edge, preview the first and last numbered pages right after downloading to make sure nothing touches existing footer text."
            ]
          },
          {
            h3: "Mixed US Letter, A4, and rotated landscape pages",
            p: [
              "International teams across the US, UK, Canada, and Australia frequently merge US Letter (8.5 × 11 in) and A4 (210 × 297 mm) sheets alongside rotated landscape charts. Older PDF tools hardcode coordinates from page 1, pushing numbers off the edge of narrower pages. Quicktoolls calculates coordinates per page so every sheet stays properly aligned."
            ]
          },
          {
            h3: "Forgetting to remove blank trailing pages from Excel exports",
            p: [
              "Spreadsheets exported to PDF often append an almost-empty final page containing a single stray column border. Delete unwanted trailing pages before numbering so your final packet does not end with a numbered blank sheet."
            ]
          }
        ]
      }
    ],
    faq: [
      ["Will new page numbers overlap my existing footer text?", "Numbers are placed cleanly inside the outer 24 pt margin. Always preview the first and last numbered pages if your document already contains tight footers or full-bleed graphics."],
      ["Does page numbering work on mixed portrait, landscape, Letter, and A4 PDFs?", "Yes. The tool reads each individual page's visible dimensions, crop box, and rotation so every number lands upright in the right margin."],
      ["Can I start numbering from a number higher than 1?", "Yes. Enter any whole number—such as 2 for an academic paper counting the title page, or 15 when continuing a multi-part report—in the Starting number field."],
      ["Can I skip more than one front-matter page, like a cover plus table of contents?", "Skip first page leaves page 1 unnumbered. If you need to skip multiple front-matter pages, split off the front matter first, number the main body starting at 1, and merge the two parts back together."],
      ["Is my PDF uploaded to a server when adding page numbers?", "No. Page numbering runs entirely inside your browser so confidential board decks, legal packets, and drafts stay on your device."]
    ],
    relatedTools: ["pdf-merge", "pdf-organize-pages", "pdf-watermark"],
    relatedArticles: ["split-large-pdf-for-email-attachment", "remove-pdf-metadata-before-sharing"],
    sources: [
      { label: "APA Style — Page Header & Numbering", url: "https://apastyle.apa.org/style-grammar-guidelines/paper-format/page-header" }
    ],
    conclusion: "Give merged reports, theses, and client proposals a clean, publication-ready finish. Open the free Quicktoolls Add Page Numbers to PDF tool to number every page consistently—while leaving your cover untouched."
  }
];
