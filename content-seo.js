/*!
 * Additional original editorial content for high-priority tool pages.
 * This file only adds reader-facing guidance and real FAQs; it does not
 * change any tool behaviour, input handling or output.
 */
window.QT_CONTENT_SEO = {
  en: {
    "word-counter": {
      tips: [
        "Most publishing platforms count characters including spaces; check the platform's own counter before submitting.",
        "A 500-word article is roughly one printed page, while 1,000 words is about two pages at 12-point type.",
        "Reading time uses 200 words per minute and speaking time uses 130, so a 5-minute speech is about 650 words."
      ],
      faqAdd: [
        ["How many words is a 5-minute speech?", "At a comfortable speaking pace of about 130 words per minute, a 5-minute speech is around 650 words. Leave room for pauses, emphasis and questions."],
        ["Does the character count include spaces?", "Yes. Characters with spaces counts every letter, punctuation mark and space. Use characters without spaces when a form or social platform specifies that limit."],
        ["How many pages is 1,000 words?", "About two single-spaced pages or four double-spaced pages in a standard 12-point document, depending on margins and line spacing."]
      ]
    },
    "text-diff": {
      tips: [
        "Compare one change at a time; a large rewrite produces many diff lines and is harder to review.",
        "Turn on Ignore case when only capitalization changed, and Ignore extra spaces when the text was reformatted.",
        "Line-by-line comparison is best for code, policies and lists; use a word-level tool for prose rewrites."
      ],
      faqAdd: [
        ["Can I compare code or JSON with this tool?", "Yes. Paste each version into one of the panels. The line-by-line view is useful for configuration files, JSON and source code, but it does not understand syntax or ignore formatting automatically."],
        ["Why does a small edit show many changed lines?", "A diff compares whole lines. If a paragraph is reflowed or line endings change, many lines can appear different even when the wording is similar. Review the changed lines carefully."],
        ["Is there a limit on text size?", "Each side is limited to roughly 2,000 lines to keep the browser responsive. For larger documents, compare sections separately."]
      ]
    },
    "base64": {
      tips: [
        "Base64 is not encryption. Do not use it to protect passwords, tokens or personal data.",
        "URL-safe Base64 replaces + and / with - and _, which avoids problems in query strings and filenames.",
        "A Base64 string is about 33% longer than the original bytes, so it is not a compression method."
      ],
      faqAdd: [
        ["Why does my Base64 string end with = or ==?", "Padding makes the encoded length a multiple of four. One or two = characters may appear at the end; they are part of the encoding and should be kept when decoding."],
        ["Can I decode Base64 from an image or file?", "This tool handles text. Use the Image to Base64 converter for images, or decode file data with a programming language or a dedicated binary tool."],
        ["Does Base64 support Arabic and emoji?", "Yes. The encoder works on UTF-8 bytes, so Arabic, Chinese, emoji and other Unicode text survive a round trip."]
      ]
    },
    "json-formatter": {
      tips: [
        "JSON requires double quotes around property names and string values; single quotes and unquoted keys are invalid.",
        "A trailing comma before } or ] is a common cause of parse errors.",
        "Formatting changes whitespace only; use Minify when the JSON is sent to an API or stored compactly."
      ]
    },
    "pdf-merge": {
      tips: [
        "Name files in the order you want before adding them; most file pickers sort alphabetically.",
        "Keep the original PDFs until you have opened the merged file and checked every page.",
        "Merging does not compress or OCR the pages; use the PDF compressor or OCR tool for those tasks."
      ],
      faqAdd: [
        ["Can I merge PDFs with different page sizes?", "Yes. The merged document keeps each page's original size and orientation, so pages may alternate between portrait and landscape."],
        ["Does merging reduce file size?", "No. The merged file usually contains the same page content as the sources, so its size is close to the sum of the input files."],
        ["Can I reorder pages after merging?", "Yes. Use the Organize PDF Pages tool to reorder, rotate or remove pages in the merged file."]
      ]
    },
    "date-calculator": {
      faqAdd: [
        ["How does the Date Calculator count days between two dates?", "It shows elapsed calendar days by default. Select Include both the start and end day for an inclusive count, which adds one day."],
        ["How do I calculate a date 30 days from today?", "Choose today's date as the start date and enter 30 in the Days field in the add-or-subtract panel. The result updates to show the date and weekday."]
      ]
    },
    "csv-viewer": {
      faqAdd: [
        ["How do I view a CSV file online?", "Choose a CSV file from your device or paste its text. The viewer displays the rows in a table; you can set the delimiter, choose whether the first row is a header, and search the rows."],
        ["Can I search for a value in a CSV file?", "Yes. Enter a word or value in the filter box to show matching rows. The viewer displays up to 500 matching rows."],
        ["Does the CSV Viewer edit or upload my file?", "No. It previews and filters the data in your browser; it does not edit the original file or upload it to Quicktoolls."]
      ]
    },
    "percentage-calculator": {
      tips: [
        "Percent change compares the difference with the original value, not the new value.",
        "A 20% discount followed by a 10% discount is not a 30% discount; apply each percentage to the current price.",
        "When a value increases from 80 to 100, that is a 25% increase, not 20%."
      ],
      faqAdd: [
        ["What is the difference between percent change and percentage points?", "Percent change compares two values relative to the starting value. Percentage points describe the arithmetic difference between two percentages, such as 10% to 12% being a 2-point rise."],
        ["How do I calculate a percentage of a number?", "Multiply the number by the percentage and divide by 100. For example, 15% of 80 is 80 × 15 ÷ 100 = 12."],
        ["How do I calculate a percentage increase or decrease?", "For a positive starting value, subtract the original value from the new value, divide by the original value, and multiply by 100. A change from 80 to 100 is a 25% increase."],
        ["How can I calculate a discounted price?", "Use the Increase or decrease card, enter the original price as the number, and enter the discount as a negative percentage. For example, reducing $50 by 20% gives $40."]
      ]
    },
    "url-parser": {
      faqAdd: [
        ["How do I parse a URL online?", "Paste the URL into the field. If it has no protocol, the parser assumes https://. Review the URL components and decoded query-parameter table below."],
        ["What parts of a URL does this parser show?", "It shows the protocol, hostname, port, origin, path, fragment, username and decoded query parameters."],
        ["Can I copy URL query parameters as JSON?", "Yes. Choose Copy parameters as JSON. The table shows repeated parameter names individually, but the JSON object can keep only one value for a repeated name."],
        ["Does this URL parser open the page or follow redirects?", "No. It parses the text of the URL you enter; it does not fetch the destination or follow redirects."]
      ]
    },
    "business-days": {
      faqAdd: [
        ["How do I use a business days calculator?", "Choose Days Between Dates to count working days in a range, or Add Business Days to find a target date from a start date. Select your weekend pattern and enter any regional holidays to exclude."],
        ["Does this calculator include U.S. federal holidays automatically?", "No. Add the holiday dates you want excluded, one per line in YYYY-MM-DD format. The calculator does not load a U.S. or other country holiday calendar."],
        ["Does the end date count in a business-day calculation?", "No, the end date is excluded by default. Select Count the end date as well when you want to include it."],
        ["Can I calculate 40 business days from today?", "Yes. Select Add Business Days, keep today as the start date or choose another date, and enter 40. The result includes the target date and a breakdown of calendar days, skipped weekends and excluded holidays."],
        ["What does 1 or 2 business days mean?", "Here, a business day is a Monday-through-Friday date that is not one of the holidays you enter. Real delivery or processing estimates may also depend on cut-off times and the provider's calendar, which this tool does not model."]
      ]
    },
    "checklist": {
      faqAdd: [
        ["What can I do with this online checklist maker?", "Add tasks, mark them complete, track progress, clear completed tasks, delete the list or export a .txt copy."],
        ["Can I create a checklist for free?", "Yes. The checklist maker is free to use and does not require an account or installation."],
        ["Can I print or share my checklist?", "There is no built-in print or sharing control. Export the .txt file, then open it in another app to print or share it yourself."]
      ]
    },
    "case-converter": {
      faqAdd: [
        ["How do I make text all capitals?", "Paste or type the text, then choose UPPERCASE. The converted text appears in the result field, where you can copy or download it."],
        ["Which text case styles can I use?", "The converter includes UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, alternating case and Invert case."],
        ["Does Title Case follow a specific style guide?", "No. The built-in style capitalizes letters after spaces and selected separators, including short words such as “of” and “the”. It is not based on a publication-specific style guide."],
        ["Can I convert text to camelCase or snake_case?", "Yes. Choose camelCase or snake_case from the style buttons. Programming styles split words at spaces, punctuation and capital letters, so review acronyms in the result."]
      ]
    },
    "pdf-metadata-remover": {
      faqAdd: [
        ["How do I remove metadata from a PDF?", "Choose a PDF file, select Remove PDF metadata, then download the cleaned copy. Review the downloaded document properties before sharing."],
        ["Which PDF metadata fields does this tool change?", "It clears Title, Author, Subject and Keywords, sets Creator and Producer to Quicktoolls, sets Creation Date to January 1, 1970, and sets Modification Date to the processing time."],
        ["Does removing PDF metadata redact text or remove attachments?", "No. It does not remove visible page text, annotations or attachments, and it does not guarantee removal of every possible hidden-data field. Use a dedicated redaction process for sensitive page content."],
        ["Is this PDF metadata remover an anonymity tool?", "No. It changes supported document-property fields only; it does not guarantee anonymity or remove all identifying information from a PDF."]
      ]
    },
    "image-resizer": {
      faqAdd: [
        ["How do I resize an image to exact pixel dimensions?", "Enter the maximum width and height you need, choose an image and press Resize. The image is scaled to fit inside that box without stretching. If the original proportions differ from the box, one side will be smaller than the maximum."],
        ["Can I resize an image to 50 KB with this tool?", "No. This page resizes by pixels, not by file size. Use the Compress Image to 50KB tool when a form or website specifies a kilobyte limit; that tool adjusts JPEG quality and dimensions to approach the target."],
        ["Which image formats can I resize?", "You can open formats your browser can decode, including JPG, PNG and WebP. HEIC photos from an iPhone must be converted to JPG first. The resized file is downloaded as a PNG."],
        ["Does resizing reduce image quality?", "Reducing the dimensions removes pixels, so fine detail cannot be recovered by enlarging the result again. PNG output avoids additional JPEG compression, but it cannot restore detail that was never kept. Keep the original file."]
      ]
    },
    "compress-image-to-50kb": {
      faqAdd: [
        ["How do I compress an image to 50 KB?", "Choose a JPG, PNG, WebP, GIF or BMP image and press Compress image to 50 KB. The tool tries lower JPEG quality first and reduces the dimensions only when needed, then downloads a JPG for you to check."],
        ["Can I compress a PNG to 50 KB and keep transparency?", "The output is JPEG, which has no transparency channel. Transparent areas are filled with a white background. If you need transparency, use the Image Compressor and choose WebP or PNG instead, accepting a larger file."],
        ["Will the result always be exactly 50 KB?", "The tool aims for 50,000 bytes or less, but it cannot guarantee that every image will fit. Very detailed photos may need smaller dimensions or a tighter crop. The download reports the size it achieved."],
        ["Will compression make my photo blurry?", "JPEG compression is lossy, so some detail is discarded, especially at low quality. Check faces, small text and fine patterns after downloading. If the result is too soft, start again from the original and use a less aggressive target."]
      ]
    },
    "compress-image-to-100kb": {
      faqAdd: [
        ["How do I reduce a photo to 100 KB?", "Open the image and press Compress image to 100 KB. The tool tests several JPEG quality levels and dimensions, then downloads the smallest result it finds. Check the downloaded file size before uploading it."],
        ["Does the tool keep PNG transparency?", "No. The output is JPEG, so transparent areas become a solid background. For logos or cut-out images that need transparency, use a WebP or PNG workflow instead of this 100 KB compressor."],
        ["Is a 100 KB result guaranteed?", "No. A simple portrait may fit easily, while a detailed scan or a photo with fine texture may remain larger even at low quality. The tool reports when it could not reach the target and downloads the smallest attempt."],
        ["Can I use the result for a passport or visa form?", "You can prepare an image near the requested size, but each authority has its own rules for dimensions, background, head position and file format. Check the official requirements; this tool does not certify that a photo meets them."]
      ]
    },
    "image-tool": {
      faqAdd: [
        ["How do I compress an image without losing quality?", "Some quality loss is unavoidable when a file becomes smaller. Start with a moderate quality setting and a sensible maximum width, compare the result with the original, and raise the quality only if the difference is visible. PNG is lossless but often larger; WebP can be a good compromise for the web."],
        ["Which image formats does the compressor support?", "It opens JPG, PNG, WebP, AVIF, GIF and BMP images that your browser can decode, and can export JPG, PNG or WebP. AVIF support depends on the browser, and an animated GIF is reduced to its first frame."],
        ["Can I set a target file size in kilobytes?", "Yes. Enter the target size and the tool adjusts quality and, when necessary, dimensions to approach it. A target is a goal rather than a promise: a very detailed image may not fit without a noticeable loss of quality."],
        ["Does the image leave my device?", "No. The image is decoded and redrawn on a canvas in your browser. Quicktoolls does not receive the file, and closing the tab discards the working copy."]
      ]
    },
    "pdf-merge": {
      faqAdd: [
        ["How do I merge PDF files on an iPhone or Android phone?", "Open this page in a modern mobile browser, choose the PDFs from Files or your downloads, arrange them with the arrows and press Merge. No app or account is needed, but very large files may be limited by the phone's memory."],
        ["Can I merge password-protected PDFs?", "No. The merged file cannot be created while a source PDF is encrypted. Remove the password in a trusted PDF application first, then merge the unlocked copies and protect the final file if needed."],
        ["Will bookmarks, forms or signatures survive the merge?", "Page content is copied, but interactive form fields, bookmarks and some annotations may not survive. A digital signature can also become invalid when the document is changed. Check the merged file before sending it."],
        ["Is there a limit on the number or size of PDFs?", "There is no fixed file-count limit in the interface. The practical limit is your device's available memory: many large PDFs can make the tab slow or cause processing to fail. Merge in smaller batches if that happens."]
      ]
    },
    "pdf-extract-pages": {
      faqAdd: [
        ["How do I split a PDF into single pages?", "Choose the PDF, select Split mode and set one page per part. The tool creates a separate PDF for each page, up to 50 parts at a time. Download the parts you need and keep the original document."],
        ["How do I extract pages 2 to 4 and page 9?", "Use Extract mode and enter 2-4,9 in the page range field. The new PDF keeps those pages in the order you list them. Check the page count before downloading."],
        ["Does splitting keep the text selectable?", "Yes. The tool copies pages into new PDFs instead of converting them to images, so text, links and vector content remain as they were, subject to the limits of the source file."],
        ["Can I split an encrypted or damaged PDF?", "Encrypted files are rejected because the pages cannot be read without the password. A damaged PDF may also fail. Open the file in a PDF reader first to confirm that every page is readable."]
      ]
    },
    "heic-to-jpg": {
      faqAdd: [
        ["How do I convert HEIC photos to JPG on Windows?", "Open this page in a modern browser, select the HEIC or HEIF files from your phone or computer, choose a JPG quality and press Convert. The JPEG files download individually; you do not need to install a HEIC codec."],
        ["Does the converter work with iPhone HEIF photos?", "Yes. It accepts HEIC and HEIF images that the browser can decode, including photos copied from an iPhone. Very new or unusual HEIC variants may fail if the browser's decoder does not support them."],
        ["Are Live Photos and motion preserved?", "No. The output is a still JPG image. Motion, depth information and other HEIC-specific data are not kept. Convert the still photo and keep the original HEIC file if you need the motion part."],
        ["Is photo metadata such as location kept?", "Not all metadata survives the conversion. Dates, camera details and location may be missing from the JPG. That can be useful for privacy, but keep the original if you need the full metadata record."]
      ]
    },
    "png-to-webp": {
      faqAdd: [
        ["How do I convert a PNG to WebP?", "Choose a PNG image, adjust the quality slider and press Convert PNG to WebP. The browser encodes the new file locally and downloads it with a .webp extension. No upload or account is required."],
        ["Does WebP keep PNG transparency?", "WebP supports transparency, and this converter keeps it when the browser's encoder does. Check the downloaded image on a dark and a light background before publishing, especially around logos and cut-out edges."],
        ["Is WebP always smaller than PNG?", "Often, especially for photographs and detailed illustrations, but not always. Simple graphics with large flat areas can be very efficient as PNG. Compare the downloaded size and visual quality before replacing the original."],
        ["Can I convert WebP back to PNG here?", "This page only converts PNG to WebP. Use a dedicated WebP to PNG converter when you need the opposite direction; the two formats and conversion settings are not interchangeable."]
      ]
    },
    "pdf-to-jpg": {
      faqAdd: [
        ["How do I convert a PDF to JPG on Windows or Mac?", "Open this page in a browser, choose the PDF, select a resolution and JPG quality, then press Convert PDF to JPG. Every page is rendered locally and offered as a separate image or in one ZIP download."],
        ["Can I convert every page of a long PDF?", "The tool processes up to 30 pages and 25 MB per file. For a longer document, split it first with the Split PDF tool, then convert each part. Very large pages may be rendered at a lower effective resolution."],
        ["Will the JPG text be selectable or searchable?", "No. Each page becomes a picture, so text cannot be selected, searched or edited. Links and form fields are not preserved. Keep the original PDF when you need accessible or searchable text."],
        ["Which resolution should I choose?", "Use Standard for quick previews and sharing, Clear for documents that will be read on screen, and High detail for printing or zooming into small text. Higher settings create larger images and take longer to process."]
      ]
    },
    "compress-pdf-to-100kb": {
      faqAdd: [
        ["How do I compress a PDF to 100 KB?", "Choose the PDF, confirm that the pages will be rebuilt as images, optionally enable grayscale, then press Compress PDF to 100 KB. Download the result and check both its file size and its readability before submitting it."],
        ["Will the text remain selectable after compression?", "No. This strong method renders each page as a JPEG image, so text cannot be selected or searched and links or form fields are lost. Keep the original PDF if you need editable or accessible text."],
        ["Is a 100 KB PDF guaranteed?", "No. The compressor tries several image sizes and quality levels, but a long or detailed document may not fit while remaining readable. It reports the smallest result it could create."],
        ["Can I compress a scanned certificate or application form?", "You can try, up to 20 pages and 25 MB per source file. Scans with small print, stamps or signatures need careful checking after compression. If the result is unreadable, use a larger limit or a clearer scan."]
      ]
    },
    "compress-pdf-to-200kb": {
      faqAdd: [
        ["How do I reduce a PDF to 200 KB?", "Open the tool, choose the PDF, optionally enable grayscale and press Compress PDF to 200 KB. The file is processed in your browser; download it and verify the final size and page quality."],
        ["Does the 200 KB limit apply to each page or the whole file?", "The target applies to the complete PDF, not to each page. A multi-page document must share the 200 KB across all pages, so long or image-heavy files are harder to fit."],
        ["Can I still copy text from the compressed PDF?", "No. Each page is converted to a JPEG image to reduce size, which removes selectable text, links and form fields. Use a different workflow if the recipient requires searchable text."],
        ["What should I do if the result is still over 200 KB?", "Try grayscale, remove pages you do not need, or check whether the portal accepts a larger file. Starting from a clearer scan or a digital original usually gives better results than compressing an already compressed file."]
      ]
    }
  },
  ar: {
    "word-counter": {
      tips: [
        "معظم منصات النشر تحتسب الأحرف بما فيها المسافات؛ تحقق من عدّاد المنصة قبل الإرسال.",
        "مقال من 500 كلمة يساوي تقريبًا صفحة مطبوعة واحدة، وألف كلمة تساوي نحو صفحتين بخط 12 نقطة.",
        "وقت القراءة يحسب 200 كلمة في الدقيقة، ووقت التحدث 130 كلمة؛ خطاب من 5 دقائق يحتاج نحو 650 كلمة."
      ],
      faqAdd: [
        ["كم كلمة يحتاج خطاب مدته 5 دقائق؟", "بسرعة حديث مريحة تبلغ نحو 130 كلمة في الدقيقة، يحتاج خطاب 5 دقائق إلى نحو 650 كلمة. اترك مساحة للتوقف والتأكيد وللأسئلة."],
        ["هل يشمل عدد الأحرف المسافات؟", "نعم. خيار الأحرف مع المسافات يحتسب كل حرف وعلامة ترقيم ومسافة. استخدم الأحرف بدون مسافات عندما تحدد المنصة هذا الحد."],
        ["كم صفحة تساوي 1000 كلمة؟", "نحو صفحتين بتباعد مفرد أو أربع صفحات بتباعد مزدوج في مستند قياسي بخط 12 نقطة، وذلك حسب الهوامش وتباعد الأسطر."]
      ]
    },
    "text-diff": {
      tips: [
        "قارن تغييرًا واحدًا في كل مرة؛ إعادة الكتابة الكبيرة تنتج فروقًا كثيرة يصعب مراجعتها.",
        "فعّل تجاهل حالة الأحرف عند مقارنة مسودات تغيّرت فيها الأحرف الكبيرة والصغيرة، وتجاهل المسافات الزائدة عند إعادة التنسيق.",
        "المقارنة سطرًا بسطر مناسبة للشيفرة والسياسات والقوائم؛ استخدم أداة على مستوى الكلمة لمراجعة إعادة صياغة النصوص."
      ],
      faqAdd: [
        ["هل يمكنني مقارنة شيفرة أو JSON؟", "نعم. الصق كل نسخة في أحد المربعين. عرض الفروق سطرًا بسطر مفيد لملفات الإعدادات وملفات JSON والشيفرة، لكنه لا يفهم الصياغة ولا يتجاهل التنسيق تلقائيًا."],
        ["لماذا يظهر تعديل صغير كأسطر كثيرة؟", "لأن المقارنة تعمل على السطور كاملة. إذا أُعيد تدفق فقرة أو تغيّرت نهايات الأسطر، فقد تظهر أسطر كثيرة مختلفة رغم تشابه النص. راجع الأسطر المتغيرة بعناية."],
        ["هل هناك حد لحجم النص؟", "كل جهة محدودة بنحو 2000 سطر للحفاظ على استجابة المتصفح. قارن المستندات الكبيرة على أقسام."]
      ]
    },
    "base64": {
      tips: [
        "Base64 ليس تشفيرًا. لا تستخدمه لحماية كلمات المرور أو الرموز أو البيانات الشخصية.",
        "نسخة URL-safe تستبدل + و/ بـ - و_ لتفادي المشاكل في سلاسل الاستعلام وأسماء الملفات.",
        "سلسلة Base64 أطول بنحو 33% من البيانات الأصلية، لذلك ليست طريقة ضغط."
      ],
      faqAdd: [
        ["لماذا تنتهي سلسلة Base64 بـ = أو ==؟", "الحشو يجعل طول الترميز من مضاعفات أربعة. قد يظهر = واحد أو اثنان في النهاية، وهو جزء من الترميز ويجب إبقاؤه عند فك الترميز."],
        ["هل يمكنني فك ترميز صورة أو ملف؟", "هذه الأداة تتعامل مع النصوص. استخدم محوّل الصورة إلى Base64 للصور، أو فك ترميز بيانات الملفات بلغة برمجة أو أداة ثنائية مخصصة."],
        ["هل يدعم Base64 العربية والإيموجي؟", "نعم. يعمل المرمّز على بايتات UTF-8، لذا تبقى العربية والصينية والإيموجي والنصوص الأخرى سليمة بعد الترميز وفك الترميز."]
      ]
    },
    "json-formatter": {
      tips: [
        "JSON يتطلب علامات اقتباس مزدوجة حول أسماء الخصائص والقيم النصية؛ علامات الاقتباس المفردة والمفاتيح غير المقتبسة غير صالحة.",
        "الفاصلة الزائدة قبل } أو ] من أكثر أسباب أخطاء التحليل شيوعًا.",
        "التنسيق يغيّر المسافات فقط؛ استخدم التصغير عندما ترسل JSON إلى API أو تخزنه بشكل مضغوط."
      ]
    },
    "pdf-merge": {
      tips: [
        "سمِّ الملفات بالترتيب الذي تريده قبل إضافتها؛ معظم منتقي الملفات يرتبها أبجديًا.",
        "احتفظ بملفات PDF الأصلية حتى تفتح الملف المدمج وتتحقق من كل صفحة.",
        "الدمج لا يضغط الصفحات ولا ينفذ OCR؛ استخدم أداة ضغط PDF أو OCR لتلك المهام."
      ],
      faqAdd: [
        ["هل يمكنني دمج ملفات PDF بأحجام صفحات مختلفة؟", "نعم. يحتفظ المستند المدمج بحجم كل صفحة واتجاهها الأصليين، لذلك قد تتبادل الصفحات بين الوضعين الطولي والعرضي."],
        ["هل يقل حجم الملف بعد الدمج؟", "لا. يحتوي الملف المدمج عادة على محتوى الصفحات نفسه، لذا يكون حجمه قريبًا من مجموع أحجام الملفات المدخلة."],
        ["هل يمكنني إعادة ترتيب الصفحات بعد الدمج؟", "نعم. استخدم أداة تنظيم صفحات PDF لإعادة الترتيب أو التدوير أو حذف الصفحات من الملف المدمج."]
      ]
    },
    "percentage-calculator": {
      tips: [
        "تغير النسبة يقارن الفرق بالقيمة الأصلية وليس بالقيمة الجديدة.",
        "خصم 20% ثم خصم 10% لا يساوي خصم 30%؛ طبّق كل نسبة على السعر الحالي.",
        "عندما ترتفع قيمة من 80 إلى 100 فهذه زيادة 25% وليست 20%."
      ],
      faqAdd: [
        ["ما الفرق بين تغير النسبة والنقاط المئوية؟", "تغير النسبة يقارن قيمتين نسبةً إلى قيمة البداية. النقاط المئوية تصف الفرق الحسابي بين نسبتين، مثل ارتفاع من 10% إلى 12% أي زيادة نقطتين."],
        ["كيف أحسب نسبة من رقم؟", "اضرب الرقم في النسبة ثم اقسم على 100. مثلًا 15% من 80 = 80 × 15 ÷ 100 = 12."],
        ["كيف أعرف السعر الأصلي قبل الخصم؟", "اقسم سعر البيع على (1 − نسبة الخصم). إذا كان سعر منتج 60 دولارًا بعد خصم 25%، فالسعر الأصلي 60 ÷ 0.75 = 80 دولارًا."]
      ]
    },
    "image-resizer": {
      faqAdd: [
        ["كيف أغير حجم الصورة إلى أبعاد بكسل محددة؟", "أدخل أقصى عرض وأقصى ارتفاع، اختر الصورة ثم اضغط تغيير الحجم. تُقاس الصورة لتدخل داخل هذه المساحة دون تمدد؛ وإذا اختلفت نسبتها عن المساحة سيصبح أحد البعدين أصغر من الحد."],
        ["هل يمكن تصغير الصورة إلى 50 كيلوبايت؟", "لا. هذه الأداة تغيّر الأبعاد بالبكسل وليس حجم الملف. استخدم أداة ضغط الصورة إلى 50 كيلوبايت عندما يحدد النموذج حدًا بالكيلوبايت."],
        ["ما صيغ الصور التي تدعمها الأداة؟", "تفتح الأداة صيغ JPG وPNG وWebP التي يستطيع المتصفح قراءتها. تحتاج صور HEIC من الآيفون إلى تحويلها إلى JPG أولًا، ويُنزّل الملف الناتج بصيغة PNG."],
        ["هل تصغير الصورة يقلل جودتها؟", "تقليل الأبعاد يحذف بكسلات، ولا يمكن استعادة التفاصيل بتكبير الناتج. صيغة PNG تتجنب ضغط JPEG الإضافي لكنها لا تعيد ما فُقد. احتفظ دائمًا بالملف الأصلي."]
      ]
    },
    "compress-image-to-50kb": {
      faqAdd: [
        ["كيف أضغط صورة إلى 50 كيلوبايت؟", "اختر صورة JPG أو PNG أو WebP أو GIF أو BMP واضغط ضغط الصورة إلى 50 كيلوبايت. تجرّب الأداة خفض جودة JPEG أولًا، ثم تقلّل الأبعاد عند الحاجة، وتُنزّل ملف JPG لمراجعته."],
        ["هل تحافظ الأداة على شفافية PNG؟", "لا. الناتج JPEG ولا يحتوي قناة شفافية، لذلك تُملأ المناطق الشفافة بخلفية بيضاء. إن احتجت الشفافية فاستخدم أداة ضغط الصور مع WebP أو PNG."],
        ["هل يضمن الوصول إلى 50 كيلوبايت بالضبط؟", "تستهدف الأداة 50,000 بايت أو أقل، لكنها لا تضمن ذلك لكل صورة. الصور شديدة التفاصيل قد تحتاج أبعادًا أصغر أو قصًا أقرب، ويظهر الحجم الناتج بعد التنزيل."],
        ["هل تصبح الصورة ضبابية بعد الضغط؟", "ضغط JPEG يفقد بعض التفاصيل خصوصًا عند الجودة المنخفضة. افحص الوجوه والنصوص الصغيرة بعد التنزيل، وابدأ من الأصل إذا كان الناتج غير واضح."]
      ]
    },
    "compress-image-to-100kb": {
      faqAdd: [
        ["كيف أقلل حجم الصورة إلى 100 كيلوبايت؟", "افتح الصورة واضغط ضغط الصورة إلى 100 كيلوبايت. تختبر الأداة مستويات جودة وأبعادًا متعددة ثم تنزّل أصغر نتيجة تجدها. تحقق من حجم الملف قبل رفعه."],
        ["هل تحافظ على شفافية PNG؟", "لا. الناتج JPEG، لذلك تتحول المناطق الشفافة إلى خلفية صلبة. للشعارات والصور المقطوعة استخدم مسار WebP أو PNG."],
        ["هل الوصول إلى 100 كيلوبايت مضمون؟", "لا. قد تنجح صورة بورتريه بسيطة، بينما يبقى مسح مفصل أو صورة ذات نسيج دقيق أكبر من الحد. تبلغك الأداة عندما لا تصل إلى الهدف وتنزّل أصغر محاولة."],
        ["هل أستخدم الناتج في نموذج جواز سفر أو تأشيرة؟", "يمكنك تجهيز صورة قريبة من الحجم المطلوب، لكن لكل جهة قواعد للأبعاد والخلفية وموضع الرأس والصيغة. راجع المتطلبات الرسمية؛ الأداة لا تشهد بأن الصورة مطابقة."]
      ]
    },
    "image-tool": {
      faqAdd: [
        ["كيف أضغط صورة دون فقدان الجودة؟", "لا يمكن تجنب بعض الفقد عند تقليل الحجم. ابدأ بجودة معتدلة وعرض أقصى مناسب، قارن الناتج بالأصل، وارفع الجودة فقط إذا ظهر فرق واضح. PNG بلا فقد لكنه أكبر عادة، وWebP قد يكون حلًا وسطًا للويب."],
        ["ما صيغ الصور التي يدعمها الضاغط؟", "تفتح الأداة JPG وPNG وWebP وAVIF وGIF وBMP التي يفكها المتصفح، وتصدّر JPG أو PNG أو WebP. دعم AVIF يعتمد على المتصفح، وصورة GIF المتحركة تتحول إلى أول إطار فقط."],
        ["هل يمكن تحديد حجم مستهدف بالكيلوبايت؟", "نعم. أدخل الحجم المستهدف وتعدّل الأداة الجودة والأبعاد عند الحاجة للاقتراب منه. الهدف ليس وعدًا: صورة شديدة التفاصيل قد لا تدخل الحجم دون فقد واضح."],
        ["هل تغادر الصورة جهازي؟", "لا. تُفك الصورة وتُرسم على canvas داخل متصفحك، ولا تستلم Quicktoolls الملف. إغلاق التبويب يتخلص من النسخة المؤقتة."]
      ]
    },
    "pdf-merge": {
      faqAdd: [
        ["كيف أدمج ملفات PDF على الآيفون أو أندرويد؟", "افتح الصفحة في متصفح حديث، اختر ملفات PDF من الملفات أو التنزيلات، رتبها بالأسهم واضغط دمج. لا تحتاج تطبيقًا أو حسابًا، لكن ذاكرة الجهاز قد تحد الملفات الكبيرة."],
        ["هل يمكن دمج ملفات PDF محمية بكلمة مرور؟", "لا. لا يمكن إنشاء الملف المدمج ما دام أحد الملفات المصدر مشفّرًا. أزل كلمة المرور في تطبيق PDF موثوق، ثم ادمج النسخ المفتوحة واحمِ الناتج إن لزم."],
        ["هل تبقى الإشارات المرجعية والنماذج والتوقيعات؟", "يُنسخ محتوى الصفحات، لكن الحقول التفاعلية والإشارات المرجعية وبعض التعليقات قد لا تبقى. التوقيع الرقمي قد يبطل بعد التعديل. راجع الملف قبل إرساله."],
        ["هل هناك حد لعدد أو حجم الملفات؟", "لا يوجد حد ثابت لعدد الملفات في الواجهة. الحد العملي هو ذاكرة جهازك؛ كثرة الملفات الكبيرة قد تبطئ التبويب أو تفشل المعالجة. ادمج على دفعات أصغر."]
      ]
    },
    "pdf-extract-pages": {
      faqAdd: [
        ["كيف أقسم PDF إلى صفحات منفصلة؟", "اختر الملف، ثم وضع التقسيم، واجعل صفحة واحدة لكل جزء. تنشئ الأداة ملف PDF منفصلًا لكل صفحة حتى 50 جزءًا في المرة. نزّل ما تحتاجه واحتفظ بالأصل."],
        ["كيف أستخرج الصفحات 2 إلى 4 والصفحة 9؟", "استخدم وضع الاستخراج وأدخل 2-4,9 في حقل النطاق. يحتفظ الملف الجديد بالصفحات بالترتيب الذي تكتبه. تحقق من عدد الصفحات قبل التنزيل."],
        ["هل يبقى النص قابلًا للتحديد بعد التقسيم؟", "نعم. تنسخ الأداة الصفحات إلى ملفات جديدة بدل تحويلها إلى صور، لذلك يبقى النص والروابط والمحتوى المتجه كما هو ضمن حدود الملف المصدر."],
        ["هل أقسم ملفًا مشفرًا أو تالفًا؟", "تُرفض الملفات المشفّرة لأن صفحاتها لا تُقرأ دون كلمة المرور. الملف التالف قد يفشل أيضًا. افتح الملف في قارئ PDF أولًا للتأكد من قراءة كل صفحة."]
      ]
    },
    "heic-to-jpg": {
      faqAdd: [
        ["كيف أحوّل صور HEIC إلى JPG على ويندوز؟", "افتح الصفحة في متصفح حديث، اختر ملفات HEIC أو HEIF من هاتفك أو حاسوبك، اختر جودة JPG واضغط تحويل. تُنزّل صور JPEG كلًا على حدة؛ لا تحتاج تثبيت برنامج ترميز HEIC."],
        ["هل تعمل الأداة مع صور HEIF من الآيفون؟", "نعم. تقبل الصور التي يستطيع المتصفح قراءتها، ومنها الصور المنسوخة من الآيفون. قد تفشل بعض إصدارات HEIC الجديدة أو غير الشائعة إذا لم يدعمها مفكك الصور في المتصفح."],
        ["هل تُحفظ الصور الحية والحركة؟", "لا. الناتج صورة JPG ثابتة. الحركة ومعلومات العمق وبيانات HEIC الأخرى لا تبقى. حوّل الصورة الثابتة واحتفظ بملف HEIC الأصلي إن احتجت الجزء المتحرك."],
        ["هل تبقى بيانات مثل الموقع في الصورة المحولة؟", "لا تُحفظ جميع البيانات بعد التحويل. قد تغيب التواريخ وتفاصيل الكاميرا والموقع من JPG. هذا مفيد للخصوصية، لكن احتفظ بالأصل إذا احتجت السجل الكامل."]
      ]
    },
    "png-to-webp": {
      faqAdd: [
        ["كيف أحوّل PNG إلى WebP؟", "اختر صورة PNG، اضبط شريط الجودة واضغط تحويل PNG إلى WebP. يرمّز المتصفح الملف محليًا وينزّل بامتداد .webp. لا حاجة إلى رفع الملف أو إنشاء حساب."],
        ["هل يحافظ WebP على شفافية PNG؟", "يدعم WebP الشفافية، وتحافظ عليها الأداة عندما يدعمها مرمّز المتصفح. افحص الصورة على خلفية داكنة وفاتحة قبل النشر، خصوصًا الشعارات والحواف المقطوعة."],
        ["هل WebP أصغر دائمًا من PNG؟", "غالبًا، خصوصًا الصور الفوتوغرافية والرسوم المفصلة، لكن ليس دائمًا. الرسوم البسيطة بمساحات مسطحة قد تكون فعالة جدًا بصيغة PNG. قارن الحجم والجودة قبل استبدال الأصل."],
        ["هل أحوّل WebP إلى PNG هنا؟", "هذه الصفحة تحوّل PNG إلى WebP فقط. استخدم أداة مخصصة لتحويل WebP إلى PNG عند الحاجة إلى الاتجاه المعاكس؛ الاتجاهان والإعدادات غير متبادلين."]
      ]
    },
    "pdf-to-jpg": {
      faqAdd: [
        ["كيف أحوّل PDF إلى JPG على ويندوز أو ماك؟", "افتح الصفحة في المتصفح، اختر ملف PDF، حدد الدقة وجودة JPG ثم اضغط تحويل PDF إلى JPG. تُرسم كل صفحة محليًا وتُعرض صورة منفصلة أو في ملف ZIP واحد."],
        ["هل يمكن تحويل جميع صفحات ملف PDF طويل؟", "تعالج الأداة حتى 30 صفحة و25 ميجابايت لكل ملف. للملفات الأطول قسّمها أولًا بأداة تقسيم PDF ثم حوّل كل جزء. الصفحات الكبيرة جدًا قد تُرسم بدقة أقل."],
        ["هل يبقى النص قابلًا للتحديد أو البحث؟", "لا. كل صفحة تصبح صورة، فلا يمكن تحديد النص أو البحث فيه أو تعديله. الروابط وحقول النماذج لا تبقى. احتفظ بملف PDF الأصلي عندما تحتاج نصًا قابلًا للوصول."],
        ["ما دقة الصورة التي أختارها؟", "استخدم إعداد «قياسي» للمعاينات السريعة والمشاركة، و«واضح» للمستندات التي تُقرأ على الشاشة، و«تفاصيل عالية» للطباعة أو تكبير النص الصغير. الإعدادات الأعلى تنتج صورًا أكبر وتستغرق وقتًا أطول."]
      ]
    },
    "compress-pdf-to-100kb": {
      faqAdd: [
        ["كيف أُقلّل حجم PDF إلى 100 كيلوبايت؟", "اختر الملف، أكد أن الصفحات ستُعاد كصور، فعّل التدرج الرمادي إن أردت ثم اضغط ضغط PDF إلى 100 كيلوبايت. نزّل الناتج وافحص حجمه وقابليته للقراءة قبل الإرسال."],
        ["هل يبقى النص قابلًا للتحديد بعد الضغط؟", "لا. هذه الطريقة القوية ترسم كل صفحة كصورة JPEG، فلا يمكن تحديد النص أو البحث فيه وتُفقد الروابط وحقول النماذج. احتفظ بالأصل إذا احتجت نصًا قابلًا للتحرير."],
        ["هل الوصول إلى 100 كيلوبايت مضمون؟", "لا. تجرب الأداة أحجام صور وجودات متعددة، لكن مستندًا طويلًا أو مفصلًا قد لا يدخل الحد ويبقى مقروءًا. تبلغك بأصغر نتيجة تمكنت من إنشائها."],
        ["هل أضغط شهادة ممسوحة أو نموذج تقديم؟", "يمكنك المحاولة حتى 20 صفحة و25 ميجابايت لكل ملف. المسوحات ذات النص الصغير أو الأختام أو التوقيعات تحتاج فحصًا دقيقًا بعد الضغط. إذا صار الناتج غير مقروء فاستخدم حدًا أكبر أو مسحًا أوضح."]
      ]
    },
    "compress-pdf-to-200kb": {
      faqAdd: [
        ["كيف أُقلّل حجم PDF إلى 200 كيلوبايت؟", "افتح الأداة، اختر الملف، فعّل التدرج الرمادي إن أردت ثم اضغط ضغط PDF إلى 200 كيلوبايت. تُعالج الملفات في متصفحك؛ نزّل الناتج وتحقق من الحجم النهائي وجودة الصفحات."],
        ["هل حد 200 كيلوبايت لكل صفحة أم للملف كله؟", "الهدف للملف الكامل وليس لكل صفحة. مستند متعدد الصفحات يتقاسم 200 كيلوبايت، لذلك الملفات الطويلة أو كثيفة الصور أصعب في الوصول إلى الحد."],
        ["هل أنسخ النص من PDF المضغوط؟", "لا. كل صفحة تتحول إلى صورة JPEG لتقليل الحجم، فتختفي قابلية تحديد النص والروابط وحقول النماذج. استخدم مسارًا آخر إذا طلب المستلم نصًا قابلًا للبحث."],
        ["ماذا أفعل إذا بقي الناتج أكبر من 200 كيلوبايت؟", "جرّب التدرج الرمادي، احذف الصفحات غير الضرورية، أو تحقق من قبول البوابة حجمًا أكبر. البدء بمسح أوضح أو نسخة رقمية أصلية يعطي نتيجة أفضل من ضغط ملف مضغوط مسبقًا."]
      ]
    }
  },
  es: {
    "word-counter": {
      tips: [
        "La mayoría de las plataformas cuentan los caracteres con espacios; comprueba su propio contador antes de enviar.",
        "Un artículo de 500 palabras ocupa aproximadamente una página impresa, y 1.000 palabras unas dos páginas a 12 puntos.",
        "El tiempo de lectura usa 200 palabras por minuto y el de habla 130; un discurso de 5 minutos necesita unas 650 palabras."
      ],
      faqAdd: [
        ["¿Cuántas palabras necesita un discurso de 5 minutos?", "A un ritmo cómodo de unas 130 palabras por minuto, un discurso de 5 minutos necesita alrededor de 650 palabras. Deja espacio para pausas y preguntas."],
        ["¿El contador incluye los espacios?", "Sí. Caracteres con espacios cuenta cada letra, signo de puntuación y espacio. Usa caracteres sin espacios cuando la plataforma indique ese límite."],
        ["¿Cuántas páginas son 1.000 palabras?", "Unas dos páginas a espacio simple o cuatro a doble espacio en un documento estándar de 12 puntos, según los márgenes y el interlineado."]
      ]
    },
    "text-diff": {
      tips: [
        "Compara un cambio cada vez; una reescritura grande genera muchas diferencias y es más difícil de revisar.",
        "Activa Ignorar mayúsculas cuando solo cambió la capitalización e Ignorar espacios extra cuando se reformateó el texto.",
        "La comparación línea por línea es útil para código, políticas y listas; para prosa reescrita, usa una herramienta a nivel de palabra."
      ],
      faqAdd: [
        ["¿Puedo comparar código o JSON?", "Sí. Pega cada versión en un panel. La vista línea por línea es útil para archivos de configuración, JSON y código, pero no entiende la sintaxis ni ignora el formato automáticamente."],
        ["¿Por qué un cambio pequeño muestra muchas líneas?", "La comparación trabaja con líneas completas. Si se reajusta un párrafo o cambian los finales de línea, muchas líneas pueden parecer distintas aunque el texto sea similar."],
        ["¿Hay un límite de tamaño?", "Cada lado está limitado a unas 2.000 líneas para mantener el navegador ágil. Para documentos mayores, compara secciones."]
      ]
    },
    "base64": {
      tips: [
        "Base64 no es cifrado. No lo uses para proteger contraseñas, tokens ni datos personales.",
        "La variante URL-safe sustituye + y / por - y _, lo que evita problemas en cadenas de consulta y nombres de archivo.",
        "Una cadena Base64 es aproximadamente un 33% más larga que los datos originales, así que no comprime."
      ],
      faqAdd: [
        ["¿Por qué mi cadena Base64 termina en = o ==?", "El relleno hace que la longitud codificada sea múltiplo de cuatro. Pueden aparecer uno o dos = al final; forman parte de la codificación y deben conservarse al decodificar."],
        ["¿Puedo decodificar una imagen o un archivo?", "Esta herramienta trabaja con texto. Para imágenes usa el conversor de imagen a Base64, o decodifica datos binarios con un lenguaje de programación o una herramienta específica."],
        ["¿Base64 admite árabe y emoji?", "Sí. El codificador trabaja con bytes UTF-8, así que el árabe, el chino, los emoji y otros textos Unicode sobreviven a la ida y vuelta."]
      ]
    },
    "json-formatter": {
      tips: [
        "JSON exige comillas dobles en nombres de propiedades y valores de texto; las comillas simples y las claves sin comillas no son válidas.",
        "Una coma final antes de } o ] es una de las causas más comunes de errores de análisis.",
        "Formatear solo cambia los espacios; usa Minificar cuando envíes JSON a una API o lo guardes de forma compacta."
      ]
    },
    "pdf-merge": {
      tips: [
        "Nombra los archivos en el orden deseado antes de añadirlos; la mayoría de los selectores los ordenan alfabéticamente.",
        "Conserva los PDF originales hasta abrir el archivo combinado y revisar todas las páginas.",
        "Unir no comprime ni aplica OCR; usa el compresor de PDF o la herramienta OCR para esas tareas."
      ],
      faqAdd: [
        ["¿Puedo unir PDF con tamaños de página distintos?", "Sí. El documento combinado conserva el tamaño y la orientación de cada página, así que pueden alternar páginas verticales y horizontales."],
        ["¿Unir archivos reduce el tamaño?", "No. El archivo combinado suele contener el mismo contenido que los originales, así que su tamaño se acerca a la suma de los archivos de entrada."],
        ["¿Puedo reordenar las páginas después de unir?", "Sí. Usa la herramienta Organizar páginas PDF para reordenar, girar o eliminar páginas del archivo combinado."]
      ]
    },
    "percentage-calculator": {
      tips: [
        "El cambio porcentual compara la diferencia con el valor original, no con el nuevo.",
        "Un 20% de descuento seguido de otro 10% no equivale a un 30%; aplica cada porcentaje al precio actual.",
        "Si un valor sube de 80 a 100, el aumento es del 25%, no del 20%."
      ],
      faqAdd: [
        ["¿Cuál es la diferencia entre cambio porcentual y puntos porcentuales?", "El cambio porcentual compara dos valores respecto al valor inicial. Los puntos porcentuales describen la diferencia aritmética entre dos porcentajes, como pasar del 10% al 12%, que son 2 puntos."],
        ["¿Cómo calculo un porcentaje de un número?", "Multiplica el número por el porcentaje y divide entre 100. Por ejemplo, el 15% de 80 es 80 × 15 ÷ 100 = 12."],
        ["¿Cómo encuentro el precio original antes de un descuento?", "Divide el precio rebajado entre (1 − tasa de descuento). Si un artículo cuesta 60 $ con un 25% de descuento, el precio original es 60 ÷ 0,75 = 80 $."]
      ]
    }
  }
};
/* Generated locale SEO additions. */
Object.assign(window.QT_CONTENT_SEO, {
  "fr": {
    "fr": {
      "word-counter": {
        "tips": [
          "La plupart des plateformes de publication comptent les caractères, espaces compris ; vérifiez le compteur de la plateforme avant d’envoyer votre texte.",
          "Un article de 500 mots correspond à peu près à une page imprimée, tandis que 1 000 mots représentent environ deux pages en corps 12.",
          "Le temps de lecture est calculé sur la base de 200 mots par minute et le temps de parole sur 130 ; un discours de 5 minutes compte donc environ 650 mots."
        ],
        "faqAdd": [
          [
            "Combien de mots faut-il pour un discours de 5 minutes ?",
            "À un rythme de parole confortable d’environ 130 mots par minute, un discours de 5 minutes compte environ 650 mots. Prévoyez du temps pour les pauses, les effets d’insistance et les questions."
          ],
          [
            "Le nombre de caractères inclut-il les espaces ?",
            "Oui. Le décompte des caractères espaces compris inclut chaque lettre, signe de ponctuation et espace. Utilisez le décompte sans espaces lorsqu’un formulaire ou un réseau social indique cette limite."
          ],
          [
            "Combien de pages représentent 1 000 mots ?",
            "Environ deux pages à interligne simple ou quatre pages à interligne double dans un document standard en corps 12, selon les marges et l’interligne."
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "Comparez une modification à la fois ; une réécriture importante produit de nombreuses différences, plus difficiles à examiner.",
          "Activez Ignorer la casse si seule la capitalisation a changé, et Ignorer les espaces supplémentaires si le texte a été remis en forme.",
          "La comparaison ligne par ligne est idéale pour le code, les politiques et les listes ; pour les réécritures de prose, utilisez un outil de comparaison au niveau des mots."
        ]
      },
      "faqAdd": [
        [
          "Puis-je comparer du code ou du JSON avec cet outil ?",
          "Oui. Collez chaque version dans l’un des panneaux. La vue ligne par ligne est utile pour les fichiers de configuration, le JSON et le code source, mais l’outil ne comprend pas la syntaxe et n’ignore pas automatiquement la mise en forme."
        ],
        [
          "Pourquoi une petite modification affiche-t-elle de nombreuses lignes différentes ?",
          "La comparaison porte sur des lignes entières. Si un paragraphe est redisposé ou si les fins de ligne changent, de nombreuses lignes peuvent sembler différentes même si le texte est similaire. Examinez attentivement les lignes modifiées."
        ],
        [
          "La taille du texte est-elle limitée ?",
          "Chaque côté est limité à environ 2 000 lignes afin que le navigateur reste réactif. Pour les documents plus volumineux, comparez les sections séparément."
        ]
      ]
    },
    "base64": {
      "tips": [
        "Base64 n’est pas un chiffrement. Ne l’utilisez pas pour protéger des mots de passe, des jetons ou des données personnelles.",
        "La variante Base64 adaptée aux URL remplace + et / par - et _, ce qui évite les problèmes dans les chaînes de requête et les noms de fichiers.",
        "Une chaîne Base64 est environ 33 % plus longue que les octets d’origine : ce n’est donc pas une méthode de compression."
      ]
    },
    "faqAdd": [
      [
        "Pourquoi ma chaîne Base64 se termine-t-elle par = ou == ?",
        "Le remplissage permet d’obtenir une longueur encodée multiple de quatre. Un ou deux caractères = peuvent apparaître à la fin ; ils font partie de l’encodage et doivent être conservés lors du décodage."
      ],
      [
        "Puis-je décoder une image ou un fichier Base64 ?",
        "Cet outil traite du texte. Utilisez le convertisseur Image en Base64 pour les images, ou décodez les données de fichiers à l’aide d’un langage de programmation ou d’un outil binaire dédié."
      ],
      [
        "Base64 prend-il en charge l’arabe et les émojis ?",
        "Oui. L’encodeur traite les octets UTF-8 : l’arabe, le chinois, les émojis et les autres textes Unicode restent intacts après encodage puis décodage."
      ]
    ]
  },
  "de": {
    "en": {
      "word-counter": {
        "tips": [
          "Die meisten Veröffentlichungsplattformen zählen Zeichen einschließlich Leerzeichen. Prüfen Sie vor dem Einreichen den Zähler der jeweiligen Plattform.",
          "Ein Artikel mit 500 Wörtern entspricht ungefähr einer gedruckten Seite, 1.000 Wörter etwa zwei Seiten bei 12-Punkt-Schrift.",
          "Für die Lesezeit werden 200 Wörter pro Minute und für die Sprechzeit 130 Wörter pro Minute angesetzt. Eine 5-minütige Rede umfasst also etwa 650 Wörter."
        ],
        "faqAdd": [
          [
            "Wie viele Wörter hat eine 5-minütige Rede?",
            "Bei einem angenehmen Sprechtempo von etwa 130 Wörtern pro Minute umfasst eine 5-minütige Rede ungefähr 650 Wörter. Planen Sie Pausen, Betonungen und Fragen mit ein."
          ],
          [
            "Werden Leerzeichen bei der Zeichenzahl mitgezählt?",
            "Ja. „Zeichen mit Leerzeichen“ zählt jeden Buchstaben, jedes Satzzeichen und jedes Leerzeichen. Verwenden Sie „Zeichen ohne Leerzeichen“, wenn ein Formular oder eine Plattform diese Beschränkung vorgibt."
          ],
          [
            "Wie viele Seiten sind 1.000 Wörter?",
            "In einem Standarddokument mit 12-Punkt-Schrift sind das je nach Seitenrändern und Zeilenabstand etwa zwei Seiten mit einfachem oder vier Seiten mit doppeltem Zeilenabstand."
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "Vergleichen Sie jeweils nur eine Änderung. Eine umfassende Überarbeitung erzeugt viele Unterschiede und ist schwieriger zu prüfen.",
          "Aktivieren Sie „Groß-/Kleinschreibung ignorieren“, wenn sich nur die Schreibweise geändert hat, und „Zusätzliche Leerzeichen ignorieren“, wenn der Text neu formatiert wurde.",
          "Ein zeilenweiser Vergleich eignet sich am besten für Code, Richtlinien und Listen. Für Überarbeitungen von Fließtext verwenden Sie ein Wortvergleichs-Tool."
        ]
      },
      "faqAdd": [
        [
          "Kann ich mit diesem Tool Code oder JSON vergleichen?",
          "Ja. Fügen Sie jede Version in eines der Felder ein. Die zeilenweise Ansicht eignet sich für Konfigurationsdateien, JSON und Quellcode, versteht aber keine Syntax und ignoriert Formatierungen nicht automatisch."
        ],
        [
          "Warum werden bei einer kleinen Änderung so viele Zeilen angezeigt?",
          "Der Vergleich betrachtet ganze Zeilen. Wenn ein Absatz umgebrochen wird oder sich Zeilenenden ändern, können viele Zeilen unterschiedlich erscheinen, obwohl der Wortlaut ähnlich ist. Prüfen Sie die geänderten Zeilen sorgfältig."
        ],
        [
          "Gibt es eine Begrenzung für die Textgröße?",
          "Jede Seite ist auf ungefähr 2.000 Zeilen begrenzt, damit der Browser reaktionsfähig bleibt. Vergleichen Sie größere Dokumente abschnittsweise."
        ]
      ]
    },
    "base64": {
      "tips": [
        "Base64 ist keine Verschlüsselung. Verwenden Sie es nicht, um Passwörter, Tokens oder persönliche Daten zu schützen.",
        "URL-sicheres Base64 ersetzt + und / durch - und _, um Probleme in Abfragezeichenfolgen und Dateinamen zu vermeiden.",
        "Eine Base64-Zeichenfolge ist etwa 33 % länger als die ursprünglichen Bytes und eignet sich daher nicht zur Komprimierung."
      ]
    },
    "faqAdd": [
      [
        "Warum endet meine Base64-Zeichenfolge mit = oder ==?",
        "Die Auffüllzeichen sorgen dafür, dass die Länge der kodierten Zeichenfolge durch vier teilbar ist. Am Ende können ein oder zwei = stehen. Sie gehören zur Kodierung und sollten beim Dekodieren beibehalten werden."
      ],
      [
        "Kann ich Base64 aus einem Bild oder einer Datei dekodieren?",
        "Dieses Tool verarbeitet Text. Verwenden Sie für Bilder den Bild-zu-Base64-Konverter oder dekodieren Sie Dateidaten mit einer Programmiersprache oder einem speziellen Binärdaten-Tool."
      ],
      [
        "Unterstützt Base64 Arabisch und Emojis?",
        "Ja. Der Encoder arbeitet mit UTF-8-Bytes, sodass Arabisch, Chinesisch, Emojis und andere Unicode-Texte beim Kodieren und Dekodieren erhalten bleiben."
      ]
    ]
  },
  "pt": {
    "pt": {
      "word-counter": {
        "tips": [
          "A maioria das plataformas de publicação conta os caracteres, incluindo os espaços; confirme o contador da própria plataforma antes de submeter o texto.",
          "Um artigo de 500 palavras ocupa aproximadamente uma página impressa, enquanto um texto de 1 000 palavras ocupa cerca de duas páginas, com letra de 12 pontos.",
          "O tempo de leitura é calculado com base em 200 palavras por minuto e o tempo de fala em 130 palavras por minuto. Assim, um discurso de 5 minutos terá cerca de 650 palavras."
        ],
        "faqAdd": [
          [
            "Quantas palavras tem um discurso de 5 minutos?",
            "A um ritmo de fala confortável, de cerca de 130 palavras por minuto, um discurso de 5 minutos terá aproximadamente 650 palavras. Reserve algum tempo para pausas, ênfase e perguntas."
          ],
          [
            "A contagem de caracteres inclui os espaços?",
            "Sim. A opção de caracteres com espaços conta todas as letras, sinais de pontuação e espaços. Use a opção sem espaços quando um formulário ou uma rede social especificar esse limite."
          ],
          [
            "Quantas páginas são 1 000 palavras?",
            "Cerca de duas páginas com espaçamento simples ou quatro com espaçamento duplo, num documento normal com letra de 12 pontos, dependendo das margens e do espaçamento entre linhas."
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "Compare uma alteração de cada vez; uma revisão extensa gera muitas linhas de diferenças e é mais difícil de analisar.",
          "Ative a opção para ignorar maiúsculas e minúsculas quando só tiver alterado a capitalização e a opção para ignorar espaços extra quando tiver reformulado a formatação.",
          "A comparação linha a linha é ideal para código, políticas e listas; para rever alterações em textos corridos, use uma ferramenta que compare palavra a palavra."
        ],
        "faqAdd": [
          [
            "Posso comparar código ou JSON com esta ferramenta?",
            "Sim. Cole cada versão num dos painéis. A vista linha a linha é útil para ficheiros de configuração, JSON e código-fonte, mas não interpreta a sintaxe nem ignora automaticamente as diferenças de formatação."
          ],
          [
            "Porque é que uma pequena alteração apresenta tantas linhas diferentes?",
            "A ferramenta compara linhas inteiras. Se um parágrafo tiver sido reformatado ou as terminações de linha tiverem mudado, muitas linhas podem surgir como diferentes, mesmo que o texto seja semelhante. Reveja cuidadosamente as linhas assinaladas."
          ],
          [
            "Existe um limite para o tamanho do texto?",
            "Cada painel está limitado a cerca de 2 000 linhas para manter o navegador responsivo. Para documentos maiores, compare secções separadamente."
          ]
        ]
      },
      "base64": {
        "tips": [
          "Base64 não é encriptação. Não o utilize para proteger palavras-passe, tokens ou dados pessoais.",
          "A versão Base64 segura para URLs substitui + e / por - e _, evitando problemas em cadeias de consulta e nomes de ficheiros.",
          "Uma cadeia Base64 é cerca de 33% maior do que os bytes originais, pelo que não é um método de compressão."
        ],
        "faqAdd": [
          [
            "Porque é que a minha cadeia Base64 termina em = ou ==?",
            "O preenchimento faz com que o comprimento da cadeia codificada seja múltiplo de quatro. Pode surgir um ou dois sinais = no final; fazem parte da codificação e devem ser mantidos ao descodificar."
          ],
          [
            "Posso descodificar Base64 a partir de uma imagem ou de um ficheiro?",
            "Esta ferramenta processa texto. Para imagens, use o conversor de imagem para Base64; para descodificar dados de ficheiros, use uma linguagem de programação ou uma ferramenta binária específica."
          ],
          [
            "O Base64 é compatível com árabe e emojis?",
            "Sim. O codificador processa bytes UTF-8, pelo que o árabe, o chinês, os emojis e outros textos Unicode permanecem intactos após a codificação e descodificação."
          ]
        ]
      },
      "json-formatter": {
        "tips": [
          "JSON exige aspas duplas à volta dos nomes das propriedades e dos valores de texto; as aspas simples e as chaves sem aspas são inválidas.",
          "Uma vírgula a mais antes de } ou ] é uma causa comum de erros de análise.",
          "A formatação altera apenas os espaços em branco; use a opção para minificar quando enviar JSON para uma API ou o guardar de forma compacta."
        ]
      },
      "pdf-merge": {
        "tips": [
          "Antes de adicionar os ficheiros, atribua-lhes nomes pela ordem pretendida; a maioria dos seletores de ficheiros ordena-os alfabeticamente.",
          "Guarde os PDFs originais até abrir o ficheiro combinado e verificar todas as páginas.",
          "A combinação não comprime as páginas nem executa OCR; para essas tarefas, use a ferramenta de compressão de PDF ou de OCR."
        ],
        "faqAdd": [
          [
            "Posso combinar PDFs com páginas de tamanhos diferentes?",
            "Sim. O documento combinado mantém o tamanho e a orientação originais de cada página, pelo que pode incluir páginas na vertical e na horizontal."
          ],
          [
            "A combinação reduz o tamanho do ficheiro?",
            "Não. O ficheiro combinado costuma conter o mesmo conteúdo de páginas que os ficheiros de origem, pelo que o tamanho será próximo da soma dos ficheiros de entrada."
          ],
          [
            "Posso reordenar as páginas depois de combinar os ficheiros?",
            "Sim. Use a ferramenta Organizar páginas de PDF para reordenar, rodar ou remover páginas do ficheiro combinado."
          ]
        ]
      },
      "date-calculator": {
        "faqAdd": [
          [
            "Como é que a calculadora de datas conta os dias entre duas datas?",
            "Por predefinição, apresenta os dias de calendário decorridos. Selecione Incluir o dia inicial e o dia final para uma contagem inclusiva, que acrescenta um dia."
          ],
          [
            "Como calculo uma data 30 dias a partir de hoje?",
            "Escolha a data de hoje como data inicial e introduza 30 no campo Dias do painel de adição ou subtração. O resultado apresenta a data e o dia da semana."
          ]
        ]
      },
      "csv-viewer": {
        "faqAdd": [
          [
            "Como posso ver um ficheiro CSV online?",
            "Selecione um ficheiro CSV no seu dispositivo ou cole o respetivo texto. O visualizador apresenta as linhas numa tabela; pode definir o delimitador, indicar se a primeira linha é um cabeçalho e pesquisar nas linhas."
          ],
          [
            "Posso procurar um valor num ficheiro CSV?",
            "Sim. Introduza uma palavra ou um valor na caixa de filtro para mostrar as linhas correspondentes. O visualizador apresenta até 500 linhas correspondentes."
          ],
          [
            "O Visualizador CSV edita ou carrega o meu ficheiro?",
            "Não. Pré-visualiza e filtra os dados no seu navegador; não edita o ficheiro original nem o carrega para o Quicktoolls."
          ]
        ]
      },
      "percentage-calculator": {
        "tips": [
          "A variação percentual compara a diferença com o valor original, não com o valor novo.",
          "Um desconto de 20% seguido de um desconto de 10% não corresponde a um desconto de 30%; aplique cada percentagem ao preço atual.",
          "Quando um valor passa de 80 para 100, isso representa um aumento de 25%, não de 20%."
        ],
        "faqAdd": [
          [
            "Qual é a diferença entre variação percentual e pontos percentuais?",
            "A variação percentual compara dois valores em relação ao valor inicial. Os pontos percentuais representam a diferença aritmética entre duas percentagens; por exemplo, passar de 10% para 12% corresponde a um aumento de 2 pontos percentuais."
          ],
          [
            "Como calculo uma percentagem de um número?",
            "Multiplique o número pela percentagem e divida por 100. Por exemplo, 15% de 80 é 80 × 15 ÷ 100 = 12."
          ],
          [
            "Como calculo um aumento ou uma diminuição percentual?",
            "Se o valor inicial for positivo, subtraia o valor original ao novo valor, divida o resultado pelo valor original e multiplique por 100. Passar de 80 para 100 corresponde a um aumento de 25%."
          ],
          [
            "Como calculo o preço com desconto?",
            "Use o cartão Aumentar ou diminuir, introduza o preço original no campo do número e indique o desconto como uma percentagem negativa. Por exemplo, reduzir 50 $ em 20% resulta em 40 $."
          ]
        ]
      },
      "url-parser": {
        "faqAdd": [
          [
            "Como posso analisar um URL online?",
            "Cole o URL no campo. Se não incluir um protocolo, o analisador assume https://. Consulte os componentes do URL e a tabela de parâmetros de consulta descodificados abaixo."
          ],
          [
            "Que partes de um URL são apresentadas por este analisador?",
            "São apresentados o protocolo, o nome do anfitrião, a porta, a origem, o caminho, o fragmento, o nome de utilizador e os parâmetros de consulta descodificados."
          ],
          [
            "Posso copiar os parâmetros de consulta do URL como JSON?",
            "Sim. Selecione Copiar parâmetros como JSON. A tabela apresenta individualmente os parâmetros com nomes repetidos, mas o objeto JSON só pode manter um valor por nome repetido."
          ],
          [
            "Este analisador de URLs abre a página ou segue redirecionamentos?",
            "Não. Analisa o texto do URL que introduzir; não acede ao destino nem segue redirecionamentos."
          ]
        ]
      },
      "business-days": {
        "faqAdd": [
          [
            "Como uso uma calculadora de dias úteis?",
            "Selecione as duas datas para contar os dias úteis de segunda a sexta-feira no intervalo. Os fins de semana são excluídos automaticamente; introduza as datas dos feriados que pretende excluir e escolha se a data final deve ser contabilizada."
          ],
          [
            "Esta calculadora inclui automaticamente os feriados federais dos EUA?",
            "Não. Adicione as datas dos feriados que pretende excluir, uma por linha, no formato AAAA-MM-DD. A calculadora não carrega calendários de feriados dos EUA nem de outros países."
          ],
          [
            "A data final conta num cálculo de dias úteis?",
            "Não, por predefinição a data final é excluída. Selecione Contar também a data final para a incluir."
          ],
          [
            "Posso calcular 40 dias úteis a partir de hoje?",
            "Não diretamente. Esta calculadora conta os dias úteis entre duas datas; não adiciona um número de dias úteis a uma data inicial. Introduza as duas datas para contar um intervalo."
          ],
          [
            "O que significam 1 ou 2 dias úteis?",
            "Nesta ferramenta, um dia útil é um dia de segunda a sexta-feira que não corresponde a nenhum dos feriados que introduziu. Os prazos reais de entrega ou processamento também podem depender das horas-limite e do calendário do prestador, aspetos que esta ferramenta não contempla."
          ]
        ]
      },
      "checklist": {
        "faqAdd": [
          [
            "O que posso fazer com esta lista de tarefas online?",
            "Adicionar tarefas, marcá-las como concluídas, acompanhar o progresso, limpar as tarefas concluídas, eliminar a lista ou exportar uma cópia em .txt."
          ],
          [
            "Posso criar uma lista de tarefas gratuitamente?",
            "Sim. A lista de tarefas é gratuita e não exige uma conta nem instalação."
          ],
          [
            "Posso imprimir ou partilhar a minha lista de tarefas?",
            "Não existe uma opção integrada para imprimir ou partilhar. Exporte o ficheiro .txt e abra-o noutra aplicação para o imprimir ou partilhar."
          ]
        ]
      },
      "case-converter": {
        "faqAdd": [
          [
            "Como ponho todo o texto em maiúsculas?",
            "Cole ou escreva o texto e, em seguida, selecione MAIÚSCULAS. O texto convertido aparece no campo de resultado, onde o pode copiar ou transferir."
          ],
          [
            "Que estilos de capitalização posso usar?",
            "O conversor inclui MAIÚSCULAS, minúsculas, maiúscula inicial em cada palavra, maiúscula inicial na frase, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, maiúsculas alternadas e inversão de maiúsculas e minúsculas."
          ],
          [
            "A opção de maiúscula inicial em cada palavra segue um guia de estilo específico?",
            "Não. O estilo integrado converte em maiúscula as letras a seguir a espaços e a alguns separadores selecionados, incluindo palavras curtas como “de” e “o”. Não se baseia num guia de estilo específico de uma publicação."
          ],
          [
            "Posso converter texto para camelCase ou snake_case?",
            "Sim. Selecione camelCase ou snake_case nos botões de estilo. Os estilos de programação separam as palavras nos espaços, na pontuação e nas maiúsculas; por isso, reveja as siglas no resultado."
          ]
        ]
      },
      "pdf-metadata-remover": {
        "faqAdd": [
          [
            "Como removo metadados de um PDF?",
            "Selecione um ficheiro PDF, escolha Remover metadados do PDF e, em seguida, transfira a cópia limpa. Antes de a partilhar, verifique as propriedades do documento transferido."
          ],
          [
            "Que campos de metadados do PDF altera esta ferramenta?",
            "Limpa os campos Título, Autor, Assunto e Palavras-chave, define Criador e Produtor como Quicktoolls, define a data de criação como 1 de janeiro de 1970 e a data de modificação como a hora de processamento."
          ],
          [
            "A remoção de metadados de um PDF oculta texto ou remove anexos?",
            "Não. Não remove o texto visível das páginas, as anotações ou os anexos, nem garante a remoção de todos os campos de dados ocultos possíveis. Para proteger conteúdo sensível nas páginas, utilize um processo específico de redação."
          ],
          [
            "Esta ferramenta de remoção de metadados de PDF garante o anonimato?",
            "Não. Altera apenas os campos de propriedades do documento compatíveis; não garante o anonimato nem remove todas as informações de identificação de um PDF."
          ]
        ]
      }
    },
    "es": {
      "word-counter": {
        "tips": [
          "A maioria das plataformas conta os caracteres incluindo espaços; verifique o contador da própria plataforma antes de submeter.",
          "Um artigo de 500 palavras ocupa aproximadamente uma página impressa, e 1.000 palavras, cerca de duas páginas, com letra de tamanho 12.",
          "O tempo de leitura baseia-se em 200 palavras por minuto e o tempo de fala em 130; um discurso de 5 minutos precisa de cerca de 650 palavras."
        ],
        "faqAdd": [
          [
            "Quantas palavras são necessárias para um discurso de 5 minutos?",
            "A um ritmo confortável de cerca de 130 palavras por minuto, um discurso de 5 minutos precisa de aproximadamente 650 palavras. Reserve espaço para pausas e perguntas."
          ],
          [
            "O contador inclui os espaços?",
            "Sim. A contagem de caracteres com espaços inclui cada letra, sinal de pontuação e espaço. Use a contagem de caracteres sem espaços quando a plataforma indicar esse limite."
          ],
          [
            "Quantas páginas são 1.000 palavras?",
            "Cerca de duas páginas com espaçamento simples ou quatro com espaçamento duplo num documento normal com letra de tamanho 12, dependendo das margens e do espaçamento entre linhas."
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "Compare uma alteração de cada vez; uma reescrita extensa gera muitas diferenças e é mais difícil de rever.",
          "Ative Ignorar maiúsculas/minúsculas quando só mudou a capitalização e Ignorar espaços extra quando o texto foi reformatado.",
          "A comparação linha a linha é útil para código, políticas e listas; para prosa reescrita, use uma ferramenta de comparação ao nível das palavras."
        ],
        "faqAdd": [
          [
            "Posso comparar código ou JSON?",
            "Sim. Cole cada versão num painel. A vista linha a linha é útil para ficheiros de configuração, JSON e código, mas não compreende a sintaxe nem ignora automaticamente a formatação."
          ],
          [
            "Porque é que uma pequena alteração apresenta tantas linhas?",
            "A comparação funciona com linhas completas. Se um parágrafo for reformatado ou os finais de linha mudarem, muitas linhas podem parecer diferentes, mesmo que o texto seja semelhante."
          ],
          [
            "Existe um limite de tamanho?",
            "Cada lado está limitado a cerca de 2.000 linhas para manter o navegador rápido. Para documentos maiores, compare secções."
          ]
        ]
      },
      "base64": {
        "tips": [
          "Base64 não é encriptação. Não o utilize para proteger palavras-passe, tokens ou dados pessoais.",
          "A variante segura para URLs substitui + e / por - e _, evitando problemas em cadeias de consulta e nomes de ficheiros.",
          "Uma cadeia Base64 é aproximadamente 33% mais longa do que os dados originais, pelo que não comprime."
        ],
        "faqAdd": [
          [
            "Porque é que a minha cadeia Base64 termina em = ou ==?",
            "O preenchimento faz com que o comprimento codificado seja um múltiplo de quatro. Pode surgir um ou dois = no final; fazem parte da codificação e devem ser mantidos ao descodificar."
          ],
          [
            "Posso descodificar uma imagem ou um ficheiro?",
            "Esta ferramenta trabalha com texto. Para imagens, utilize o conversor de imagem para Base64 ou descodifique dados binários com uma linguagem de programação ou uma ferramenta específica."
          ],
          [
            "Base64 suporta árabe e emojis?",
            "Sim. O codificador trabalha com bytes UTF-8, pelo que o árabe, o chinês, os emojis e outros textos Unicode são preservados na codificação e descodificação."
          ]
        ]
      },
      "json-formatter": {
        "tips": [
          "JSON exige aspas duplas nos nomes das propriedades e nos valores de texto; aspas simples e chaves sem aspas não são válidas.",
          "Uma vírgula final antes de } ou ] é uma das causas mais comuns de erros de análise.",
          "A formatação só altera os espaços; use Minificar quando enviar JSON para uma API ou o guardar de forma compacta."
        ]
      },
      "pdf-merge": {
        "tips": [
          "Dê nomes aos ficheiros pela ordem pretendida antes de os adicionar; a maioria dos seletores ordena-os alfabeticamente.",
          "Guarde os PDF originais até abrir o ficheiro combinado e verificar todas as páginas.",
          "A junção não comprime nem aplica OCR; utilize o compressor de PDF ou a ferramenta de OCR para essas tarefas."
        ],
        "faqAdd": [
          [
            "Posso unir PDF com tamanhos de página diferentes?",
            "Sim. O documento combinado mantém o tamanho e a orientação de cada página, pelo que pode alternar entre páginas verticais e horizontais."
          ],
          [
            "A junção dos ficheiros reduz o tamanho?",
            "Não. O ficheiro combinado contém geralmente o mesmo conteúdo que os originais, pelo que o seu tamanho será próximo da soma dos ficheiros de entrada."
          ],
          [
            "Posso reordenar as páginas depois de as unir?",
            "Sim. Utilize a ferramenta Organizar páginas PDF para reordenar, rodar ou eliminar páginas do ficheiro combinado."
          ]
        ]
      },
      "percentage-calculator": {
        "tips": [
          "A variação percentual compara a diferença com o valor original, não com o novo.",
          "Um desconto de 20% seguido de outro de 10% não equivale a 30%; aplique cada percentagem ao preço atual.",
          "Se um valor subir de 80 para 100, o aumento é de 25%, não de 20%."
        ],
        "faqAdd": [
          [
            "Qual é a diferença entre variação percentual e pontos percentuais?",
            "A variação percentual compara dois valores em relação ao valor inicial. Os pontos percentuais descrevem a diferença aritmética entre duas percentagens, como passar de 10% para 12%, o que corresponde a 2 pontos percentuais."
          ],
          [
            "Como calculo uma percentagem de um número?",
            "Multiplique o número pela percentagem e divida por 100. Por exemplo, 15% de 80 é 80 × 15 ÷ 100 = 12."
          ],
          [
            "Como descubro o preço original antes de um desconto?",
            "Divida o preço com desconto por (1 − taxa de desconto). Se um artigo custar 60 $ com um desconto de 25%, o preço original é 60 ÷ 0,75 = 80 $."
          ]
        ]
      }
    }
  },
  "tr": {
    "tr": {
      "word-counter": {
        "tips": [
          "Yayın platformlarının çoğu karakterleri boşluklar dâhil sayar; göndermeden önce platformun kendi sayacını kontrol edin.",
          "500 kelimelik bir yazı basılı olarak yaklaşık bir sayfa, 1.000 kelime ise 12 punto yazı boyutunda yaklaşık iki sayfa tutar.",
          "Okuma süresi dakikada 200, konuşma süresi ise 130 kelime üzerinden hesaplanır; 5 dakikalık bir konuşma yaklaşık 650 kelime gerektirir."
        ],
        "faqAdd": [
          [
            "5 dakikalık bir konuşma kaç kelime olmalı?",
            "Dakikada yaklaşık 130 kelimelik rahat bir konuşma hızında, 5 dakikalık bir konuşma yaklaşık 650 kelime olur. Duraklamalar, vurgu ve sorular için de zaman ayırın."
          ],
          [
            "Karakter sayısına boşluklar dâhil mi?",
            "Evet. Boşluklar dâhil karakter sayısı tüm harfleri, noktalama işaretlerini ve boşlukları kapsar. Bir form veya sosyal platform boşluksuz karakter sınırı belirtiyorsa boşluksuz karakter sayısını kullanın."
          ],
          [
            "1.000 kelime kaç sayfa eder?",
            "Kenar boşluklarına ve satır aralığına bağlı olarak, standart 12 punto bir belgede tek satır aralığıyla yaklaşık iki, çift satır aralığıyla dört sayfa eder."
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "Her seferinde tek bir değişikliği karşılaştırın; kapsamlı bir yeniden yazım çok sayıda fark oluşturur ve incelemeyi zorlaştırır.",
          "Yalnızca büyük-küçük harf değiştiyse Büyük/küçük harfi yoksay seçeneğini, metnin biçimi değiştiyse Fazladan boşlukları yoksay seçeneğini etkinleştirin.",
          "Satır satır karşılaştırma kod, politikalar ve listeler için idealdir; düzyazıdaki değişiklikleri incelemek için kelime düzeyinde çalışan bir araç kullanın."
        ],
        "faqAdd": [
          [
            "Bu araçla kod veya JSON karşılaştırabilir miyim?",
            "Evet. Her sürümü panellerden birine yapıştırın. Satır satır görünüm yapılandırma dosyaları, JSON ve kaynak kod için kullanışlıdır; ancak sözdizimini anlamaz veya biçimlendirmeyi otomatik olarak yoksaymaz."
          ],
          [
            "Küçük bir düzenleme neden çok sayıda değişmiş satır gösteriyor?",
            "Fark karşılaştırması satırları bir bütün olarak ele alır. Bir paragrafın satır düzeni değişirse veya satır sonları farklılaşırsa, ifadeler benzer olsa bile birçok satır farklı görünebilir. Değişen satırları dikkatlice inceleyin."
          ],
          [
            "Metin boyutu için bir sınır var mı?",
            "Tarayıcının hızlı çalışmasını sağlamak için her taraf yaklaşık 2.000 satırla sınırlıdır. Daha büyük belgeleri bölümler hâlinde karşılaştırın."
          ]
        ]
      },
      "base64": {
        "tips": [
          "Base64 şifreleme değildir. Parolaları, belirteçleri veya kişisel verileri korumak için kullanmayın.",
          "URL-safe Base64, sorgu dizelerinde ve dosya adlarında sorun çıkmasını önlemek için + ve / karakterlerini - ve _ ile değiştirir.",
          "Base64 dizgesi özgün baytlardan yaklaşık %33 daha uzundur; bu nedenle bir sıkıştırma yöntemi değildir."
        ],
        "faqAdd": [
          [
            "Base64 dizgem neden = veya == ile bitiyor?",
            "Dolgu, kodlanmış uzunluğun dördün katı olmasını sağlar. Sonda bir veya iki = karakteri bulunabilir; bunlar kodlamanın parçasıdır ve kod çözerken korunmalıdır."
          ],
          [
            "Bir görselin veya dosyanın Base64 kodunu çözebilir miyim?",
            "Bu araç metinlerle çalışır. Görseller için Görseli Base64'e Dönüştür aracını kullanın veya dosya verilerinin kodunu bir programlama diliyle ya da özel bir ikili veri aracıyla çözün."
          ],
          [
            "Base64 Arapçayı ve emojileri destekliyor mu?",
            "Evet. Kodlayıcı UTF-8 baytlarıyla çalışır; bu nedenle Arapça, Çince, emojiler ve diğer Unicode metinler kodlama ve kod çözme işlemlerinden bozulmadan geçer."
          ]
        ]
      },
      "json-formatter": {
        "tips": [
          "JSON'da özellik adları ve metin değerleri çift tırnak içinde olmalıdır; tek tırnaklar ve tırnaksız anahtarlar geçersizdir.",
          "} veya ] öncesindeki fazladan virgül, ayrıştırma hatalarının sık görülen nedenlerinden biridir.",
          "Biçimlendirme yalnızca boşlukları değiştirir; JSON'u bir API'ye gönderirken veya kompakt biçimde saklarken Küçült seçeneğini kullanın."
        ]
      },
      "pdf-merge": {
        "tips": [
          "Dosyaları eklemeden önce istediğiniz sıraya göre adlandırın; çoğu dosya seçici dosyaları alfabetik olarak sıralar.",
          "Birleştirilmiş dosyayı açıp her sayfayı kontrol edene kadar özgün PDF'leri saklayın.",
          "Birleştirme sayfaları sıkıştırmaz veya OCR uygulamaz; bu işlemler için PDF sıkıştırma ya da OCR aracını kullanın."
        ],
        "faqAdd": [
          [
            "Farklı sayfa boyutlarına sahip PDF'leri birleştirebilir miyim?",
            "Evet. Birleştirilmiş belge her sayfanın özgün boyutunu ve yönünü korur; bu nedenle dikey ve yatay sayfalar art arda gelebilir."
          ],
          [
            "Birleştirme dosya boyutunu küçültür mü?",
            "Hayır. Birleştirilmiş dosya genellikle kaynaklardaki sayfa içeriğinin aynısını barındırır; bu nedenle boyutu, girdi dosyalarının toplam boyutuna yakın olur."
          ],
          [
            "Birleştirme işleminden sonra sayfaların sırasını değiştirebilir miyim?",
            "Evet. Birleştirilmiş dosyadaki sayfaları yeniden sıralamak, döndürmek veya kaldırmak için PDF Sayfalarını Düzenle aracını kullanın."
          ]
        ]
      },
      "date-calculator": {
        "faqAdd": [
          [
            "Tarih Hesaplayıcı iki tarih arasındaki günleri nasıl sayar?",
            "Varsayılan olarak geçen takvim günlerini gösterir. Başlangıç ve bitiş günlerini de içeren bir sayım için Her iki günü de dâhil et seçeneğini belirleyin; bu, sonuca bir gün ekler."
          ],
          [
            "Bugünden 30 gün sonrasının tarihini nasıl hesaplarım?",
            "Başlangıç tarihi olarak bugünü seçin ve ekleme veya çıkarma panelindeki Gün alanına 30 girin. Sonuç, tarihi ve haftanın gününü gösterir."
          ]
        ]
      },
      "csv-viewer": {
        "faqAdd": [
          [
            "CSV dosyasını çevrimiçi olarak nasıl görüntülerim?",
            "Cihazınızdan bir CSV dosyası seçin veya metnini yapıştırın. Görüntüleyici satırları tabloda gösterir; ayırıcıyı belirleyebilir, ilk satırın başlık olup olmadığını seçebilir ve satırlarda arama yapabilirsiniz."
          ],
          [
            "CSV dosyasındaki bir değeri arayabilir miyim?",
            "Evet. Eşleşen satırları görüntülemek için filtre kutusuna bir kelime veya değer girin. Görüntüleyici en fazla 500 eşleşen satır gösterir."
          ],
          [
            "CSV Görüntüleyici dosyamı düzenler veya yükler mi?",
            "Hayır. Verileri tarayıcınızda önizler ve filtreler; özgün dosyayı düzenlemez veya Quicktoolls'a yüklemez."
          ]
        ]
      },
      "percentage-calculator": {
        "tips": [
          "Yüzde değişimi, farkı yeni değerle değil özgün değerle karşılaştırır.",
          "Önce %20, ardından %10 indirim uygulamak toplamda %30 indirim etmez; her yüzdeyi o anki fiyata uygulayın.",
          "Bir değer 80'den 100'e çıkarsa bu, %20 değil %25 artış demektir."
        ],
        "faqAdd": [
          [
            "Yüzde değişimi ile yüzde puan arasındaki fark nedir?",
            "Yüzde değişimi, iki değeri başlangıç değerine göre karşılaştırır. Yüzde puan ise iki yüzde arasındaki aritmetik farkı belirtir; örneğin %10'dan %12'ye çıkış 2 puanlık artıştır."
          ],
          [
            "Bir sayının yüzdesini nasıl hesaplarım?",
            "Sayıyı yüzdeyle çarpıp 100'e bölün. Örneğin 80'in %15'i, 80 × 15 ÷ 100 = 12'dir."
          ],
          [
            "Yüzde artışı veya azalışı nasıl hesaplarım?",
            "Pozitif bir başlangıç değeri için özgün değeri yeni değerden çıkarın, sonucu özgün değere bölün ve 100 ile çarpın. 80'den 100'e değişim %25 artıştır."
          ],
          [
            "İndirimli fiyatı nasıl hesaplarım?",
            "Artış veya Azalış kartını kullanın, özgün fiyatı sayı olarak girin ve indirim oranını negatif yüzde olarak belirtin. Örneğin 50 $ üzerinden %20 indirim uygulandığında fiyat 40 $ olur."
          ]
        ]
      },
      "url-parser": {
        "faqAdd": [
          [
            "Bir URL'yi çevrimiçi olarak nasıl ayrıştırırım?",
            "URL'yi alana yapıştırın. Protokol belirtilmemişse ayrıştırıcı https:// varsayar. Aşağıda URL bileşenlerini ve kodu çözülmüş sorgu parametreleri tablosunu inceleyin."
          ],
          [
            "Bu ayrıştırıcı URL'nin hangi bölümlerini gösterir?",
            "Protokolü, ana bilgisayar adını, bağlantı noktasını, kaynağı, yolu, parçayı, kullanıcı adını ve kodu çözülmüş sorgu parametrelerini gösterir."
          ],
          [
            "URL sorgu parametrelerini JSON olarak kopyalayabilir miyim?",
            "Evet. Parametreleri JSON olarak kopyala seçeneğini belirleyin. Tabloda aynı ada sahip parametreler ayrı ayrı gösterilir; ancak JSON nesnesinde yinelenen bir ad için yalnızca tek değer tutulabilir."
          ],
          [
            "Bu URL ayrıştırıcısı sayfayı açar veya yönlendirmeleri izler mi?",
            "Hayır. Yalnızca girdiğiniz URL metnini ayrıştırır; hedefe istek göndermez veya yönlendirmeleri izlemez."
          ]
        ]
      },
      "business-days": {
        "faqAdd": [
          [
            "İş günü hesaplayıcısını nasıl kullanırım?",
            "Aralıktaki pazartesi-cuma günlerini saymak için iki tarihi de seçin. Hafta sonları otomatik olarak hariç tutulur; tatil tarihlerini kendiniz girin ve bitiş tarihinin sayılıp sayılmayacağını belirleyin."
          ],
          [
            "Bu hesaplayıcı ABD federal tatillerini otomatik olarak hesaba katar mı?",
            "Hayır. Hariç tutulmasını istediğiniz tatil tarihlerini YYYY-MM-DD biçiminde, her satıra bir tarih gelecek şekilde ekleyin. Hesaplayıcı ABD veya başka bir ülkenin tatil takvimini yüklemez."
          ],
          [
            "İş günü hesabında bitiş tarihi sayılır mı?",
            "Hayır. Varsayılan olarak bitiş tarihi hesaba katılmaz. Dâhil etmek istiyorsanız Bitiş tarihini de say seçeneğini belirleyin."
          ],
          [
            "Bugünden itibaren 40 iş gününü hesaplayabilir miyim?",
            "Doğrudan hesaplayamazsınız. Bu hesaplayıcı iki tarih arasındaki iş günlerini sayar; başlangıç tarihine iş günü eklemez. Bir aralığı saymak için her iki tarihi de girin."
          ],
          [
            "1 veya 2 iş günü ne anlama gelir?",
            "Bu araçta iş günü, girdiğiniz tatil günlerinden biri olmayan pazartesi-cuma günüdür. Gerçek teslimat veya işlem süreleri, aracın hesaba katmadığı kesim saatlerine ve hizmet sağlayıcının takvimine de bağlı olabilir."
          ]
        ]
      },
      "checklist": {
        "faqAdd": [
          [
            "Çevrimiçi kontrol listesi oluşturucusuyla neler yapabilirim?",
            "Görev ekleyebilir, tamamlandı olarak işaretleyebilir, ilerlemeyi takip edebilir, tamamlanan görevleri temizleyebilir, listeyi silebilir veya .txt kopyasını dışa aktarabilirsiniz."
          ],
          [
            "Ücretsiz kontrol listesi oluşturabilir miyim?",
            "Evet. Kontrol listesi oluşturucuyu ücretsiz kullanabilir; hesap açmanız veya kurulum yapmanız gerekmez."
          ],
          [
            "Kontrol listemi yazdırabilir veya paylaşabilir miyim?",
            "Yerleşik bir yazdırma veya paylaşma kontrolü yoktur. .txt dosyasını dışa aktarın, ardından kendiniz yazdırmak veya paylaşmak için dosyayı başka bir uygulamada açın."
          ]
        ]
      },
      "case-converter": {
        "faqAdd": [
          [
            "Metni tamamen büyük harfe nasıl dönüştürürüm?",
            "Metni yapıştırın veya yazın, ardından BÜYÜK HARF seçeneğini belirleyin. Dönüştürülen metin sonuç alanında görünür; buradan kopyalayabilir veya indirebilirsiniz."
          ],
          [
            "Hangi yazım biçimlerini kullanabilirim?",
            "Dönüştürücü; BÜYÜK HARF, küçük harf, Başlık Biçimi, Cümle biçimi, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, dönüşümlü harf biçimi ve harf biçimini tersine çevirme seçeneklerini içerir."
          ],
          [
            "Başlık Biçimi belirli bir yazım kılavuzuna göre mi çalışır?",
            "Hayır. Yerleşik biçim, “of” ve “the” gibi kısa sözcükler dâhil olmak üzere boşluklardan ve seçili ayırıcılardan sonra gelen harfleri büyük yazar. Belirli bir yayının yazım kılavuzunu temel almaz."
          ],
          [
            "Metni camelCase veya snake_case biçimine dönüştürebilir miyim?",
            "Evet. Biçim düğmelerinden camelCase veya snake_case seçeneğini belirleyin. Programlama biçimleri sözcükleri boşluk, noktalama işaretleri ve büyük harflerde böler; bu nedenle sonuçtaki kısaltmaları kontrol edin."
          ]
        ]
      },
      "pdf-metadata-remover": {
        "faqAdd": [
          [
            "PDF meta verilerini nasıl kaldırırım?",
            "Bir PDF dosyası seçin, PDF meta verilerini kaldır seçeneğini belirleyin ve temizlenmiş kopyayı indirin. Paylaşmadan önce indirilen belgenin özelliklerini kontrol edin."
          ],
          [
            "Bu araç hangi PDF meta veri alanlarını değiştirir?",
            "Başlık, Yazar, Konu ve Anahtar Kelimeler alanlarını temizler; Oluşturan ve Üretici alanlarını Quicktoolls olarak ayarlar, Oluşturulma Tarihi'ni 1 Ocak 1970'e, Değiştirilme Tarihi'ni ise işlem zamanına ayarlar."
          ],
          [
            "PDF meta verilerini kaldırmak metni sansürler veya ekleri siler mi?",
            "Hayır. Görünür sayfa metnini, açıklamaları veya ekleri kaldırmaz ve gizli olabilecek tüm veri alanlarının kaldırılacağını garanti etmez. Hassas sayfa içeriği için özel bir sansürleme işlemi kullanın."
          ],
          [
            "Bu PDF meta veri temizleyicisi anonimlik sağlar mı?",
            "Hayır. Yalnızca desteklenen belge özelliklerini değiştirir; anonimliği garanti etmez veya PDF'deki tüm kimlik belirleyici bilgileri kaldırmaz."
          ]
        ]
      }
    }
  },
  "zh": {
    "en": {
      "word-counter": {
        "tips": [
          "大多数发布平台会将空格计入字符数；提交前请查看平台自带的计数器。",
          "一篇 500 词的文章大约相当于一页印刷页面；使用 12 磅字体时，1,000 词约为两页。",
          "阅读时间按每分钟 200 词计算，演讲时间按每分钟 130 词计算，因此一场 5 分钟的演讲约需 650 词。"
        ],
        "faqAdd": [
          [
            "5 分钟的演讲需要多少词？",
            "以每分钟约 130 词的舒适语速计算，5 分钟的演讲约需 650 词。请留出停顿、强调和回答问题的时间。"
          ],
          [
            "字符数包含空格吗？",
            "包含。“含空格字符数”会统计每个字母、标点符号和空格。如果表单或社交平台规定了不含空格的字符数限制，请使用不含空格的字符数。"
          ],
          [
            "1,000 词有多少页？",
            "在标准 12 磅字体的文档中，大约是单倍行距两页或双倍行距四页，具体取决于页边距和行距。"
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "每次比较一处更改；大幅改写会产生许多差异行，难以审阅。",
          "如果只有大小写发生变化，请启用“忽略大小写”；如果文本只是重新排版，请启用“忽略多余空格”。",
          "逐行比较适合代码、政策文件和列表；比较散文改写时，请使用按词比较的工具。"
        ],
        "faqAdd": [
          [
            "可以用此工具比较代码或 JSON 吗？",
            "可以。将两个版本分别粘贴到两个面板中。逐行视图适用于配置文件、JSON 和源代码，但它无法理解语法，也不会自动忽略格式差异。"
          ],
          [
            "为什么小幅编辑会显示许多更改行？",
            "差异比较以整行为单位。如果段落重新换行或行尾发生变化，即使措辞相近，也可能显示许多不同的行。请仔细检查更改行。"
          ],
          [
            "文本大小有限制吗？",
            "为确保浏览器响应流畅，每一侧最多约 2,000 行。对于更大的文档，请分段比较。"
          ]
        ]
      },
      "base64": {
        "tips": [
          "Base64 不是加密方式。请勿用它保护密码、令牌或个人数据。",
          "URL 安全的 Base64 会将 + 和 / 替换为 - 和 _，从而避免查询字符串和文件名中的问题。",
          "Base64 字符串比原始字节长约 33%，因此它不是压缩方法。"
        ],
        "faqAdd": [
          [
            "为什么我的 Base64 字符串以 = 或 == 结尾？",
            "填充会使编码后的长度成为 4 的倍数。末尾可能出现一个或两个 =；它们是编码的一部分，解码时应予以保留。"
          ],
          [
            "可以解码图像或文件中的 Base64 吗？",
            "此工具用于处理文本。处理图像时请使用“图像转 Base64”转换器；解码文件数据时，请使用编程语言或专用二进制工具。"
          ],
          [
            "Base64 支持阿拉伯语和表情符号吗？",
            "支持。编码器处理的是 UTF-8 字节，因此阿拉伯语、中文、表情符号及其他 Unicode 文本在编码和解码后都能保持原样。"
          ]
        ]
      },
      "json-formatter": {
        "tips": [
          "JSON 的属性名和字符串值必须使用双引号；单引号和不带引号的键均无效。",
          "在 } 或 ] 前多加逗号是导致解析错误的常见原因。",
          "格式化只会更改空白字符；将 JSON 发送到 API 或以紧凑形式存储时，请使用“压缩”。"
        ]
      },
      "pdf-merge": {
        "tips": [
          "添加文件前，请按所需顺序命名；大多数文件选择器会按字母顺序排序。",
          "请保留原始 PDF，直到打开合并后的文件并检查每一页。",
          "合并不会压缩文件或对页面执行 OCR；如需完成这些操作，请使用 PDF 压缩工具或 OCR 工具。"
        ],
        "faqAdd": [
          [
            "可以合并页面尺寸不同的 PDF 吗？",
            "可以。合并后的文档会保留每页原有的尺寸和方向，因此页面可能会在纵向和横向之间交替。"
          ],
          [
            "合并会减小文件大小吗？",
            "不会。合并后的文件通常包含与源文件相同的页面内容，因此文件大小接近所有输入文件大小之和。"
          ],
          [
            "合并后可以重新排列页面吗？",
            "可以。使用“整理 PDF 页面”工具，可以重新排序、旋转或删除合并文件中的页面。"
          ]
        ]
      },
      "date-calculator": {
        "faqAdd": [
          [
            "日期计算器如何计算两个日期之间的天数？",
            "默认显示经过的日历天数。勾选“同时包含开始日期和结束日期”可按包含首尾两天的方式计算，结果会增加一天。"
          ],
          [
            "如何计算从今天起 30 天后的日期？",
            "将今天设为开始日期，并在“添加或减去”面板的“天数”栏中输入 30。结果会显示对应的日期和星期。"
          ]
        ]
      },
      "csv-viewer": {
        "faqAdd": [
          [
            "如何在线查看 CSV 文件？",
            "从设备中选择 CSV 文件，或粘贴文本。查看器会以表格形式显示各行；你可以设置分隔符、选择首行是否为标题行，并搜索各行内容。"
          ],
          [
            "可以搜索 CSV 文件中的值吗？",
            "可以。在筛选框中输入词语或值，即可显示匹配的行。查看器最多显示 500 个匹配行。"
          ],
          [
            "CSV 查看器会编辑或上传我的文件吗？",
            "不会。它只会在浏览器中预览和筛选数据；不会编辑原始文件，也不会将文件上传到 Quicktoolls。"
          ]
        ]
      },
      "percentage-calculator": {
        "tips": [
          "百分比变化是将差值与原始值进行比较，而不是与新值比较。",
          "先打 20% 折扣再打 10% 折扣，并不等于总共打 30% 折扣；每次折扣都应按当前价格计算。",
          "数值从 80 增至 100，涨幅是 25%，而不是 20%。"
        ],
        "faqAdd": [
          [
            "百分比变化和百分点有什么区别？",
            "百分比变化是将两个数值相对于起始值进行比较。百分点表示两个百分比之间的算术差值，例如从 10% 升至 12% 是上升 2 个百分点。"
          ],
          [
            "如何计算一个数的百分之几？",
            "将该数乘以百分比，再除以 100。例如，80 的 15% 为 80 × 15 ÷ 100 = 12。"
          ],
          [
            "如何计算百分比涨幅或跌幅？",
            "对于正的起始值，用新值减去原始值，再除以原始值并乘以 100。从 80 变为 100，涨幅为 25%。"
          ],
          [
            "如何计算折后价格？",
            "使用“增加或减少”卡片，将原价输入数值栏，并将折扣输入为负百分比。例如，50 美元降价 20% 后为 40 美元。"
          ]
        ]
      },
      "url-parser": {
        "faqAdd": [
          [
            "如何在线解析 URL？",
            "将 URL 粘贴到输入框中。如果没有协议，解析器会默认使用 https://。请查看下方的 URL 组成部分和解码后的查询参数表。"
          ],
          [
            "此解析器会显示 URL 的哪些部分？",
            "它会显示协议、主机名、端口、源、路径、片段、用户名和解码后的查询参数。"
          ],
          [
            "可以将 URL 查询参数复制为 JSON 吗？",
            "可以。选择“将参数复制为 JSON”。表格会分别显示重复的参数名，但 JSON 对象对于同名参数只能保留一个值。"
          ],
          [
            "此 URL 解析器会打开页面或跟踪重定向吗？",
            "不会。它只解析你输入的 URL 文本，不会访问目标地址或跟踪重定向。"
          ]
        ]
      },
      "business-days": {
        "faqAdd": [
          [
            "如何使用工作日计算器？",
            "选择两个日期，即可统计日期范围内周一至周五的工作日。周末会自动排除；你可以自行输入要排除的节假日日期，并选择是否计入结束日期。"
          ],
          [
            "此计算器会自动排除美国联邦节假日吗？",
            "不会。请以 YYYY-MM-DD 格式逐行输入要排除的节假日日期。计算器不会加载美国或其他国家的节假日日历。"
          ],
          [
            "计算工作日时会计入结束日期吗？",
            "默认不计入结束日期。如果要将其计入，请选择“同时计算结束日期”。"
          ],
          [
            "可以计算从今天起 40 个工作日后的日期吗？",
            "不能直接计算。此计算器用于统计两个日期之间的工作日，不会从开始日期起加上指定数量的工作日。请输入两个日期端点以统计日期范围。"
          ],
          [
            "1 或 2 个工作日是什么意思？",
            "在此处，工作日指周一至周五，且不属于你输入的节假日日期。实际交付或处理时间也可能取决于截单时间和服务提供方的日历，本工具不会对此进行计算。"
          ]
        ]
      },
      "checklist": {
        "faqAdd": [
          [
            "这款在线清单制作工具可以做什么？",
            "添加任务、标记任务完成、跟踪进度、清除已完成任务、删除清单，或导出 .txt 副本。"
          ],
          [
            "可以免费创建清单吗？",
            "可以。清单制作工具免费使用，无需注册账号或安装软件。"
          ],
          [
            "可以打印或分享清单吗？",
            "工具没有内置打印或分享功能。请先导出 .txt 文件，再用其他应用打开并自行打印或分享。"
          ]
        ]
      },
      "case-converter": {
        "faqAdd": [
          [
            "如何将文本全部转换为大写？",
            "粘贴或输入文本，然后选择 UPPERCASE。转换后的文本会显示在结果框中，你可以复制或下载。"
          ],
          [
            "可以使用哪些文本大小写样式？",
            "此转换器支持 UPPERCASE、lowercase、Title Case、Sentence case、camelCase、PascalCase、snake_case、kebab-case、CONSTANT_CASE、alternating case 和 Invert case。"
          ],
          [
            "Title Case 遵循特定的风格指南吗？",
            "不遵循。内置样式会将空格和选定分隔符后的字母大写，也包括 “of” 和 “the” 等短词。它不依据任何特定出版物的风格指南。"
          ],
          [
            "可以将文本转换为 camelCase 或 snake_case 吗？",
            "可以。在样式按钮中选择 camelCase 或 snake_case。编程命名样式会按空格、标点符号和大写字母拆分单词，请检查转换结果中的缩略词。"
          ]
        ]
      },
      "pdf-metadata-remover": {
        "faqAdd": [
          [
            "如何删除 PDF 元数据？",
            "选择 PDF 文件，点击“删除 PDF 元数据”，然后下载清理后的副本。分享前请检查下载文件的文档属性。"
          ],
          [
            "此工具会更改哪些 PDF 元数据字段？",
            "它会清除标题、作者、主题和关键词，将创建程序和制作程序设置为 Quicktoolls，将创建日期设置为 January 1, 1970，并将修改日期设置为处理时间。"
          ],
          [
            "删除 PDF 元数据会涂黑文本或删除附件吗？",
            "不会。它不会删除页面上可见的文本、批注或附件，也不保证删除所有可能的隐藏数据字段。如需处理页面中的敏感内容，请使用专用的涂黑流程。"
          ],
          [
            "这款 PDF 元数据删除工具能让文件匿名吗？",
            "不能。它只会更改受支持的文档属性字段，不保证匿名，也不会删除 PDF 中所有可识别身份的信息。"
          ]
        ]
      }
    }
  },
  "ja": {
    "en": {
      "word-counter": {
        "tips": [
          "多くの公開プラットフォームでは、スペースを含めて文字数を数えます。送信前に、プラットフォーム独自のカウンターを確認してください。",
          "500語の記事は印刷した場合およそ1ページ、1,000語なら12ポイントの文字で約2ページです。",
          "読了時間は1分あたり200語、スピーチ時間は1分あたり130語として計算します。そのため、5分間のスピーチは約650語です。"
        ],
        "faqAdd": [
          [
            "5分間のスピーチは何語くらいですか？",
            "無理のない話す速さを1分あたり約130語とすると、5分間のスピーチは約650語です。間や強調、質問のための時間も確保しましょう。"
          ],
          [
            "文字数にはスペースも含まれますか？",
            "はい。「スペースを含む文字数」では、文字、句読点、スペースをすべて数えます。フォームやSNSで上限が指定されている場合は、「スペースを含まない文字数」を使用してください。"
          ],
          [
            "1,000語は何ページですか？",
            "標準的な12ポイントの文書では、余白や行間にもよりますが、約2ページ（シングルスペース）または約4ページ（ダブルスペース）です。"
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "変更点を一度に1つずつ比較しましょう。大幅に書き換えると差分が大量に表示され、確認しにくくなります。",
          "大文字・小文字だけが変わった場合は「大文字・小文字を無視」を、テキストの書式変更だけの場合は「余分なスペースを無視」をオンにしてください。",
          "コード、ポリシー、リストの比較には行単位の比較が最適です。文章の書き換えには単語単位で比較できるツールを使いましょう。"
        ],
        "faqAdd": [
          [
            "このツールでコードやJSONを比較できますか？",
            "はい。それぞれのバージョンをパネルに貼り付けてください。行単位の表示は設定ファイル、JSON、ソースコードの比較に便利ですが、構文を認識したり、書式の違いを自動的に無視したりはしません。"
          ],
          [
            "小さな編集なのに、変更された行がたくさん表示されるのはなぜですか？",
            "差分は行全体を比較します。段落の折り返しや改行コードが変わると、文言が似ていても多くの行が異なるものとして表示される場合があります。変更された行をよく確認してください。"
          ],
          [
            "テキストサイズに上限はありますか？",
            "ブラウザーの応答性を保つため、各側の上限は約2,000行です。より大きな文書は、セクションごとに比較してください。"
          ]
        ]
      },
      "base64": {
        "tips": [
          "Base64は暗号化ではありません。パスワード、トークン、個人データの保護には使用しないでください。",
          "URLセーフなBase64では、+と/がそれぞれ-と_に置き換わるため、クエリ文字列やファイル名での問題を避けられます。",
          "Base64文字列は元のバイト列より約33%長くなるため、圧縮方式ではありません。"
        ],
        "faqAdd": [
          [
            "Base64文字列の末尾が=または==になるのはなぜですか？",
            "エンコード後の長さを4の倍数にするためにパディングを追加します。末尾に=が1つまたは2つ付くことがあります。これはエンコードの一部なので、デコード時もそのまま残してください。"
          ],
          [
            "画像やファイルのBase64をデコードできますか？",
            "このツールはテキストを処理します。画像には「画像からBase64へ」コンバーターを使用するか、プログラミング言語または専用のバイナリツールでファイルデータをデコードしてください。"
          ],
          [
            "Base64はアラビア語や絵文字に対応していますか？",
            "はい。エンコーダーはUTF-8バイト列を処理するため、アラビア語、中国語、絵文字などのUnicodeテキストも、エンコードとデコードを経てそのまま保持されます。"
          ]
        ]
      },
      "json-formatter": {
        "tips": [
          "JSONでは、プロパティ名と文字列値を二重引用符で囲む必要があります。単一引用符や引用符のないキーは無効です。",
          "}または]の前に末尾のカンマがあると、解析エラーの原因になることがよくあります。",
          "整形で変更されるのは空白のみです。JSONをAPIに送信したり、コンパクトに保存したりする場合は、「圧縮」を使用してください。"
        ]
      },
      "pdf-merge": {
        "tips": [
          "ファイルを追加する前に、希望する順番に並ぶようファイル名を付けてください。多くのファイル選択画面では、ファイル名順に並べ替えられます。",
          "結合したファイルを開き、すべてのページを確認するまでは、元のPDFを保管しておいてください。",
          "結合してもページは圧縮もOCR処理もされません。これらの作業には、PDF圧縮ツールまたはOCRツールを使用してください。"
        ],
        "faqAdd": [
          [
            "異なるページサイズのPDFを結合できますか？",
            "はい。結合後の文書でも各ページの元のサイズと向きが維持されるため、縦向きと横向きのページが混在することがあります。"
          ],
          [
            "結合するとファイルサイズは小さくなりますか？",
            "いいえ。通常、結合後のファイルには元ファイルと同じページ内容が含まれるため、ファイルサイズは入力ファイルの合計に近くなります。"
          ],
          [
            "結合後にページの順序を変更できますか？",
            "はい。「PDFページを整理」ツールを使って、結合したファイルのページを並べ替えたり、回転したり、削除したりできます。"
          ]
        ]
      },
      "date-calculator": {
        "faqAdd": [
          [
            "日付計算ツールでは、2つの日付の間の日数をどのように数えますか？",
            "デフォルトでは、経過した暦日数を表示します。両端の日を含めるには、「開始日と終了日の両方を含める」を選択してください。日数が1日加算されます。"
          ],
          [
            "今日から30日後の日付を計算するにはどうすればよいですか？",
            "開始日に今日の日付を選び、「加算または減算」パネルの「日数」欄に30と入力してください。結果に日付と曜日が表示されます。"
          ]
        ]
      },
      "csv-viewer": {
        "faqAdd": [
          [
            "CSVファイルをオンラインで表示するにはどうすればよいですか？",
            "端末からCSVファイルを選択するか、テキストを貼り付けてください。ビューアーに行が表形式で表示されます。区切り文字や先頭行をヘッダーとして扱うかどうかを設定し、行を検索できます。"
          ],
          [
            "CSVファイル内の値を検索できますか？",
            "はい。フィルターボックスに単語または値を入力すると、一致する行が表示されます。ビューアーに表示できる一致行は最大500行です。"
          ],
          [
            "CSVビューアーでファイルを編集したり、アップロードしたりしますか？",
            "いいえ。ブラウザー内でデータをプレビューおよびフィルタリングするだけです。元のファイルを編集したり、Quicktoollsにアップロードしたりすることはありません。"
          ]
        ]
      },
      "percentage-calculator": {
        "tips": [
          "変化率は、新しい値ではなく元の値を基準に差を比較します。",
          "20%割引のあとに10%割引しても、合計30%の割引にはなりません。それぞれの割引率を、その時点の価格に適用してください。",
          "値が80から100に増えた場合、増加率は20%ではなく25%です。"
        ],
        "faqAdd": [
          [
            "変化率とパーセントポイントの違いは何ですか？",
            "変化率は開始時の値を基準に2つの値を比較します。パーセントポイントは2つのパーセンテージの差を表します。たとえば、10%から12%への上昇は2パーセントポイントです。"
          ],
          [
            "数値の何パーセントかを計算するにはどうすればよいですか？",
            "数値にパーセンテージを掛けて、100で割ります。たとえば、80の15%は80 × 15 ÷ 100 = 12です。"
          ],
          [
            "増加率または減少率を計算するにはどうすればよいですか？",
            "開始値が正の場合、新しい値から元の値を引き、その差を元の値で割って100を掛けます。80から100への変化は25%の増加です。"
          ],
          [
            "割引後の価格を計算するにはどうすればよいですか？",
            "「増加または減少」カードを使い、元の価格を数値として入力し、割引率を負のパーセンテージで入力してください。たとえば、50ドルを20%値下げすると40ドルになります。"
          ]
        ]
      },
      "url-parser": {
        "faqAdd": [
          [
            "URLをオンラインで解析するにはどうすればよいですか？",
            "入力欄にURLを貼り付けてください。プロトコルがない場合、パーサーはhttps://を仮定します。下に表示されるURLの構成要素と、デコードされたクエリパラメーターの表を確認してください。"
          ],
          [
            "このパーサーでは、URLのどの部分を確認できますか？",
            "プロトコル、ホスト名、ポート、オリジン、パス、フラグメント、ユーザー名、デコードされたクエリパラメーターを表示します。"
          ],
          [
            "URLのクエリパラメーターをJSONとしてコピーできますか？",
            "はい。「パラメーターをJSONとしてコピー」を選択してください。表では同じ名前のパラメーターも個別に表示されますが、JSONオブジェクトでは同じ名前の値を1つしか保持できません。"
          ],
          [
            "このURLパーサーはページを開いたり、リダイレクトをたどったりしますか？",
            "いいえ。入力されたURLの文字列を解析するだけで、リンク先を取得したり、リダイレクトをたどったりすることはありません。"
          ]
        ]
      },
      "business-days": {
        "faqAdd": [
          [
            "営業日計算ツールの使い方を教えてください。",
            "2つの日付を選ぶと、その期間の月曜から金曜までの営業日数を数えます。週末は自動的に除外されます。除外する祝日は自分で入力し、終了日を含めるかどうかを指定してください。"
          ],
          [
            "この計算ツールでは、米国の連邦祝日が自動的に含まれますか？",
            "いいえ。除外する祝日の日付を、YYYY-MM-DD形式で1行に1つずつ追加してください。米国やその他の国の祝日カレンダーは読み込みません。"
          ],
          [
            "営業日数の計算では、終了日も含まれますか？",
            "いいえ。デフォルトでは終了日は含まれません。終了日も含める場合は、「終了日も数える」を選択してください。"
          ],
          [
            "今日から40営業日後を計算できますか？",
            "直接計算することはできません。この計算ツールは2つの日付の間の営業日数を数えるもので、開始日に営業日数を加算する機能はありません。期間を数えるには、両方の日付を入力してください。"
          ],
          [
            "「1営業日」または「2営業日」とは何ですか？",
            "このツールでは、入力した祝日以外の月曜から金曜までの日付を営業日としています。実際の配送や処理にかかる日数は、締め切り時刻や提供元のカレンダーにも左右されますが、このツールでは考慮されません。"
          ]
        ]
      },
      "checklist": {
        "faqAdd": [
          [
            "オンラインのチェックリスト作成ツールでは何ができますか？",
            "タスクの追加、完了のマーク、進捗の確認、完了したタスクの消去、リストの削除、.txt形式でのエクスポートができます。"
          ],
          [
            "チェックリストを無料で作成できますか？",
            "はい。このチェックリスト作成ツールは無料で利用でき、アカウント登録やインストールも不要です。"
          ],
          [
            "チェックリストを印刷または共有できますか？",
            "印刷や共有の機能は組み込まれていません。.txtファイルをエクスポートし、別のアプリで開いて印刷または共有してください。"
          ]
        ]
      },
      "case-converter": {
        "faqAdd": [
          [
            "テキストをすべて大文字にするにはどうすればよいですか？",
            "テキストを貼り付けるか入力し、「UPPERCASE」を選択してください。変換後のテキストが結果欄に表示され、コピーまたはダウンロードできます。"
          ],
          [
            "どのような大文字・小文字のスタイルを使えますか？",
            "「UPPERCASE」「lowercase」「Title Case」「Sentence case」「camelCase」「PascalCase」「snake_case」「kebab-case」「CONSTANT_CASE」「交互の大文字・小文字」「大文字・小文字の反転」を利用できます。"
          ],
          [
            "Title Caseは特定のスタイルガイドに従っていますか？",
            "いいえ。組み込みのスタイルでは、スペースや選択された区切り文字の後の文字を大文字にします。「of」や「the」などの短い単語も対象です。特定の出版物のスタイルガイドには準拠していません。"
          ],
          [
            "テキストをcamelCaseやsnake_caseに変換できますか？",
            "はい。スタイルボタンからcamelCaseまたはsnake_caseを選択してください。プログラミング向けのスタイルでは、スペース、句読点、大文字の位置で単語を区切るため、変換結果の略語を確認してください。"
          ]
        ]
      },
      "pdf-metadata-remover": {
        "faqAdd": [
          [
            "PDFのメタデータを削除するにはどうすればよいですか？",
            "PDFファイルを選択し、「PDFのメタデータを削除」を選んでから、処理済みのコピーをダウンロードしてください。共有する前に、ダウンロードした文書のプロパティを確認してください。"
          ],
          [
            "このツールでは、どのPDFメタデータ項目が変更されますか？",
            "Title、Author、Subject、Keywordsを消去し、CreatorとProducerをQuicktoollsに設定します。また、Creation DateをJanuary 1, 1970に、Modification Dateを処理時刻に設定します。"
          ],
          [
            "PDFのメタデータを削除すると、テキストが墨消しされたり、添付ファイルが削除されたりしますか？",
            "いいえ。ページに表示されるテキスト、注釈、添付ファイルは削除されず、考えられるすべての隠しデータ項目が削除されることも保証されません。ページ上の機密情報には、専用の墨消し処理を行ってください。"
          ],
          [
            "このPDFメタデータ削除ツールを使えば匿名化できますか？",
            "いいえ。変更するのは対応している文書プロパティ項目のみです。匿名性を保証したり、PDF内の個人を特定できる情報をすべて削除したりするものではありません。"
          ]
        ]
      }
    },
    "ar": {
      "word-counter": {
        "tips": [
          "ほとんどの出版プラットフォームでは、スペースを含めて文字数を数えます。送信前に、プラットフォームのカウンターを確認してください。",
          "500語の記事は印刷ページ約1ページ、1,000語は12ポイントの文字で約2ページに相当します。",
          "読書時間は1分あたり200語、スピーチ時間は1分あたり130語として計算します。5分間のスピーチには約650語が必要です。"
        ],
        "faqAdd": [
          [
            "5分間のスピーチには何語必要ですか？",
            "1分あたり約130語の無理のないペースで話す場合、5分間のスピーチには約650語が必要です。間や強調、質問のための時間も確保してください。"
          ],
          [
            "文字数にはスペースも含まれますか？",
            "はい。「スペースを含む文字数」では、すべての文字、句読点、スペースがカウントされます。プラットフォームでスペースを除く文字数が指定されている場合は、「スペースを除く文字数」を使用してください。"
          ],
          [
            "1,000語は何ページに相当しますか？",
            "標準的な文書で12ポイントの文字を使用した場合、余白や行間にもよりますが、シングルスペースで約2ページ、ダブルスペースで約4ページです。"
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "変更は一度に1つずつ比較しましょう。大幅に書き直すと、確認しにくい差分が多数発生します。",
          "大文字・小文字を変更した下書きを比較するときは大文字・小文字の区別を無視する設定を有効にし、書式を変更したときは余分な空白を無視してください。",
          "行単位の比較はコード、ポリシー、リストに適しています。文章の言い換えを確認する場合は、単語単位のツールを使用してください。"
        ],
        "faqAdd": [
          [
            "コードやJSONを比較できますか？",
            "はい。それぞれのバージョンを2つのボックスに貼り付けてください。行単位の差分表示は、設定ファイル、JSON、コードに便利です。ただし、構文を解釈したり、書式の違いを自動的に無視したりはしません。"
          ],
          [
            "小さな変更なのに、なぜ多数の行に差分が表示されるのですか？",
            "比較は行全体を対象にするためです。段落の折り返しや改行コードが変わると、テキストの内容が似ていても、多数の行が異なるものとして表示されることがあります。変更された行を注意深く確認してください。"
          ],
          [
            "テキストのサイズに上限はありますか？",
            "ブラウザーの応答性を保つため、各入力欄は約2,000行までです。大きな文書は分割して比較してください。"
          ]
        ]
      },
      "base64": {
        "tips": [
          "Base64は暗号化ではありません。パスワード、トークン、個人情報の保護には使用しないでください。",
          "URLセーフ版は、クエリ文字列やファイル名での問題を避けるため、+と/を-と_に置き換えます。",
          "Base64文字列は元のデータより約33%長くなるため、圧縮方法としては適していません。"
        ],
        "faqAdd": [
          [
            "Base64文字列が=または==で終わるのはなぜですか？",
            "エンコード後の長さが4の倍数になるように、パディングが追加されます。末尾に=が1つまたは2つ付くことがあります。これはエンコードの一部なので、デコード時にも残してください。"
          ],
          [
            "画像やファイルをデコードできますか？",
            "このツールで扱えるのはテキストです。画像には画像からBase64への変換ツールを使用してください。ファイルデータをデコードする場合は、プログラミング言語または専用のバイナリツールを使用してください。"
          ],
          [
            "Base64はアラビア語や絵文字に対応していますか？",
            "はい。エンコーダーはUTF-8のバイト列を処理するため、アラビア語、中国語、絵文字などのテキストも、エンコード後にデコードすれば元のまま保たれます。"
          ]
        ]
      },
      "json-formatter": {
        "tips": [
          "JSONでは、プロパティ名と文字列値を二重引用符で囲む必要があります。単一引用符や引用符で囲まれていないキーは無効です。",
          "}または]の前にある余分なカンマは、解析エラーのよくある原因です。",
          "整形で変わるのは空白のみです。JSONをAPIに送信する場合や、圧縮して保存する場合は、圧縮を使用してください。"
        ]
      },
      "pdf-merge": {
        "tips": [
          "ファイルを追加する前に、希望する順序になるようファイル名を付けてください。ほとんどのファイル選択ダイアログでは、ファイルはアルファベット順に並びます。",
          "結合したファイルを開いて全ページを確認するまで、元のPDFファイルは保管しておいてください。",
          "結合ではページは圧縮されず、OCRも実行されません。これらの作業にはPDF圧縮ツールまたはOCRツールを使用してください。"
        ],
        "faqAdd": [
          [
            "ページサイズの異なるPDFを結合できますか？",
            "はい。結合後の文書では各ページの元のサイズと向きが保持されるため、縦向きと横向きのページが混在することがあります。"
          ],
          [
            "結合するとファイルサイズは小さくなりますか？",
            "いいえ。結合後のファイルには通常、入力ファイルと同じページ内容が含まれるため、ファイルサイズは入力ファイルの合計に近くなります。"
          ],
          [
            "結合した後にページの順序を変更できますか？",
            "はい。PDFページ整理ツールを使うと、結合したファイルのページを並べ替えたり、回転したり、削除したりできます。"
          ]
        ]
      },
      "percentage-calculator": {
        "tips": [
          "パーセント変化は、新しい値ではなく元の値を基準に差を比較します。",
          "20%割引の後に10%割引を適用しても、合計30%割引にはなりません。それぞれ現在の価格を基準に適用してください。",
          "値が80から100に増えた場合、増加率は20%ではなく25%です。"
        ],
        "faqAdd": [
          [
            "パーセント変化とパーセントポイントの違いは何ですか？",
            "パーセント変化は、開始時の値を基準に2つの値を比較します。パーセントポイントは、2つの割合の算術的な差を表します。たとえば、10%から12%への上昇は2パーセントポイントの増加です。"
          ],
          [
            "数値の何パーセントかを計算するにはどうすればよいですか？",
            "数値に割合を掛けてから100で割ります。たとえば、80の15%は80 × 15 ÷ 100 = 12です。"
          ],
          [
            "割引前の価格を求めるにはどうすればよいですか？",
            "販売価格を（1 − 割引率）で割ります。たとえば、25%割引後の価格が60ドルの場合、元の価格は60 ÷ 0.75 = 80ドルです。"
          ]
        ]
      }
    },
    "es": {
      "word-counter": {
        "tips": [
          "多くのプラットフォームではスペースも文字数に含まれます。送信前に、利用先の文字カウンターを確認してください。",
          "500語の記事は印刷するとおよそ1ページ、1,000語なら12ポイントでおよそ2ページです。",
          "読書時間は1分あたり200語、スピーチ時間は1分あたり130語として計算されます。5分のスピーチには約650語が必要です。"
        ],
        "faqAdd": [
          [
            "5分のスピーチには何語必要ですか？",
            "1分あたり約130語の無理のないペースなら、5分のスピーチには約650語必要です。間や質問のための時間も考慮してください。"
          ],
          [
            "文字数にスペースは含まれますか？",
            "はい。「スペースを含む文字数」では、文字、句読点、スペースをすべて数えます。利用先がスペースを含まない文字数を指定している場合は、そちらを使ってください。"
          ],
          [
            "1,000語は何ページですか？",
            "標準的な12ポイントの文書で、余白や行間にもよりますが、1行間隔なら約2ページ、2行間隔なら約4ページです。"
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "一度に1つの変更を比較しましょう。大幅に書き直すと差分が多くなり、確認が難しくなります。",
          "大文字・小文字だけが変わった場合は「大文字・小文字を無視」を、テキストの書式が変わった場合は「余分なスペースを無視」を有効にしてください。",
          "行単位の比較はコード、ポリシー、リストに便利です。書き直した文章には、単語単位で比較できるツールを使いましょう。"
        ],
        "faqAdd": [
          [
            "コードやJSONを比較できますか？",
            "はい。各バージョンをそれぞれのパネルに貼り付けてください。行単位表示は設定ファイル、JSON、コードの比較に便利ですが、構文を理解したり、書式を自動的に無視したりはしません。"
          ],
          [
            "小さな変更なのに、多くの行が表示されるのはなぜですか？",
            "この比較ツールは行全体を比較します。段落の折り返し位置が変わったり、改行コードが変わったりすると、テキストが似ていても多くの行が異なるように見えることがあります。"
          ],
          [
            "サイズ制限はありますか？",
            "ブラウザーの動作を保つため、各欄は約2,000行までです。それ以上の文書は、セクションごとに比較してください。"
          ]
        ]
      },
      "base64": {
        "tips": [
          "Base64は暗号化ではありません。パスワード、トークン、個人情報の保護には使わないでください。",
          "URLセーフ形式では「+」と「/」が「-」と「_」に置き換わるため、クエリ文字列やファイル名での問題を避けられます。",
          "Base64文字列は元のデータより約33%長くなるため、圧縮にはなりません。"
        ],
        "faqAdd": [
          [
            "Base64文字列の末尾が「=」や「==」になるのはなぜですか？",
            "エンコード後の長さを4の倍数にするためのパディングです。末尾に「=」が1つまたは2つ付くことがあります。デコード時にも保持する必要があります。"
          ],
          [
            "画像やファイルをデコードできますか？",
            "このツールはテキストを対象としています。画像には画像からBase64への変換ツールを使うか、プログラミング言語または専用ツールでバイナリデータをデコードしてください。"
          ],
          [
            "Base64はアラビア語や絵文字に対応していますか？",
            "はい。エンコーダーはUTF-8バイトを扱うため、アラビア語、中国語、絵文字などのUnicodeテキストもエンコードとデコードの往復で保持されます。"
          ]
        ]
      },
      "json-formatter": {
        "tips": [
          "JSONでは、プロパティ名と文字列値を二重引用符で囲む必要があります。単一引用符や引用符のないキーは無効です。",
          "「}」または「]」の前にある末尾のカンマは、解析エラーのよくある原因です。",
          "整形で変わるのは空白だけです。JSONをAPIに送信したり、コンパクトに保存したりする場合は「圧縮」を使ってください。"
        ]
      },
      "pdf-merge": {
        "tips": [
          "ファイルを追加する前に、希望する順序でファイル名を付けてください。多くのファイル選択画面では、ファイル名のアルファベット順に並びます。",
          "結合したファイルを開き、すべてのページを確認するまでは、元のPDFを保管しておきましょう。",
          "結合しても圧縮やOCR処理は行われません。これらの作業には、PDF圧縮ツールまたはOCRツールを使ってください。"
        ],
        "faqAdd": [
          [
            "ページサイズの異なるPDFを結合できますか？",
            "はい。結合後も各ページのサイズと向きは保持されるため、縦向きと横向きのページを混在させられます。"
          ],
          [
            "ファイルを結合するとサイズは小さくなりますか？",
            "いいえ。結合したファイルには通常、元のファイルと同じ内容が含まれるため、ファイルサイズは入力ファイルの合計に近くなります。"
          ],
          [
            "結合後にページの順序を変更できますか？",
            "はい。「PDFページを整理」ツールを使って、結合したファイルのページを並べ替えたり、回転したり、削除したりできます。"
          ]
        ]
      },
      "percentage-calculator": {
        "tips": [
          "変化率は、新しい値ではなく元の値を基準に差を比較します。",
          "20%割引の後にさらに10%割引しても、合計30%引きにはなりません。それぞれの割引率を、その時点の価格に適用してください。",
          "値が80から100に上がった場合、増加率は20%ではなく25%です。"
        ],
        "faqAdd": [
          [
            "変化率とパーセントポイントの違いは何ですか？",
            "変化率は、初期値を基準に2つの値を比較します。パーセントポイントは、2つの割合の算術的な差を表します。たとえば10%から12%への変化は2パーセントポイントです。"
          ],
          [
            "数値のパーセントはどのように計算しますか？",
            "数値にパーセントを掛けて100で割ります。たとえば、80の15%は80 × 15 ÷ 100 = 12です。"
          ],
          [
            "割引前の元の価格はどのように求めますか？",
            "割引後の価格を（1 − 割引率）で割ります。たとえば、25%割引で60 $の商品なら、元の価格は60 ÷ 0.75 = 80 $です。"
          ]
        ]
      }
    }
  },
  "ko": {
    "en": {
      "word-counter": {
        "tips": [
          "대부분의 게시 플랫폼은 공백을 포함해 글자 수를 계산합니다. 제출하기 전에 해당 플랫폼의 글자 수 계산기를 확인하세요.",
          "500단어 분량의 글은 인쇄했을 때 대략 한 페이지이고, 12포인트 글꼴로 1,000단어는 약 두 페이지입니다.",
          "읽기 시간은 분당 200단어, 말하기 시간은 분당 130단어를 기준으로 합니다. 따라서 5분 연설에는 약 650단어가 필요합니다."
        ],
        "faqAdd": [
          [
            "5분 연설에는 단어가 몇 개 필요한가요?",
            "분당 약 130단어의 편안한 말하기 속도를 기준으로 하면 5분 연설에는 약 650단어가 필요합니다. 중간에 쉬거나 강조하고 질문을 받을 시간을 남겨 두세요."
          ],
          [
            "글자 수에 공백도 포함되나요?",
            "네. 공백 포함 글자 수는 모든 문자와 문장 부호, 공백을 셉니다. 양식이나 소셜 플랫폼에서 공백 제외 기준을 지정했다면 공백 제외 글자 수를 사용하세요."
          ],
          [
            "1,000단어는 몇 페이지인가요?",
            "일반적인 12포인트 문서에서 여백과 줄 간격에 따라 대략 한 페이지에 한 줄 간격으로는 두 페이지, 두 줄 간격으로는 네 페이지입니다."
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "한 번에 한 가지 변경 사항을 비교하세요. 크게 고쳐 쓰면 차이가 많이 생겨 검토하기 어렵습니다.",
          "대소문자만 바뀌었다면 대소문자 무시를, 텍스트 서식만 바뀌었다면 추가 공백 무시를 켜세요.",
          "코드, 정책 문서, 목록은 줄 단위 비교가 적합합니다. 문장 수정 사항을 검토하려면 단어 단위 도구를 사용하세요."
        ],
        "faqAdd": [
          [
            "이 도구로 코드나 JSON을 비교할 수 있나요?",
            "네. 각 버전을 비교 창에 하나씩 붙여 넣으세요. 줄 단위 보기는 설정 파일, JSON, 소스 코드 비교에 유용하지만 문법을 이해하거나 서식 차이를 자동으로 무시하지는 않습니다."
          ],
          [
            "작은 수정인데 왜 변경된 줄이 많이 표시되나요?",
            "차이 비교는 줄 전체를 기준으로 합니다. 문단의 줄바꿈 방식이나 줄 끝 문자가 바뀌면 문구가 비슷해도 여러 줄이 달라 보일 수 있습니다. 변경된 줄을 꼼꼼히 확인하세요."
          ],
          [
            "텍스트 크기에 제한이 있나요?",
            "브라우저가 원활하게 작동하도록 각 입력란은 약 2,000줄로 제한됩니다. 문서가 더 크다면 섹션별로 나누어 비교하세요."
          ]
        ]
      },
      "base64": {
        "tips": [
          "Base64는 암호화가 아닙니다. 비밀번호, 토큰 또는 개인 정보를 보호하는 데 사용하지 마세요.",
          "URL 안전 Base64는 +와 /를 -와 _로 바꿔 쿼리 문자열이나 파일 이름에서 발생할 수 있는 문제를 방지합니다.",
          "Base64 문자열은 원본 바이트보다 약 33% 길기 때문에 압축 방식이 아닙니다."
        ],
        "faqAdd": [
          [
            "Base64 문자열 끝에 = 또는 ==가 붙는 이유는 무엇인가요?",
            "패딩은 인코딩된 길이가 4의 배수가 되도록 맞춰 줍니다. 끝에 =가 하나 또는 두 개 붙을 수 있으며, 이는 인코딩의 일부이므로 디코딩할 때도 유지해야 합니다."
          ],
          [
            "이미지나 파일의 Base64를 디코딩할 수 있나요?",
            "이 도구는 텍스트를 처리합니다. 이미지는 이미지 Base64 변환기를 사용하고, 파일 데이터는 프로그래밍 언어나 전용 바이너리 도구로 디코딩하세요."
          ],
          [
            "Base64는 아랍어와 이모지를 지원하나요?",
            "네. 인코더는 UTF-8 바이트를 사용하므로 아랍어, 중국어, 이모지 등 유니코드 텍스트도 인코딩한 뒤 다시 디코딩하면 그대로 유지됩니다."
          ]
        ]
      }
    },
    "json-formatter": {
      "tips": [
        "JSON에서는 속성 이름과 문자열 값에 큰따옴표를 사용해야 합니다. 작은따옴표와 따옴표가 없는 키는 유효하지 않습니다.",
        "} 또는 ] 앞에 쉼표가 남아 있는 것은 파싱 오류의 흔한 원인입니다.",
        "서식 정리는 공백만 변경합니다. JSON을 API로 보내거나 간결하게 저장하려면 압축 기능을 사용하세요."
      ]
    },
    "pdf-merge": {
      "tips": [
        "파일을 추가하기 전에 원하는 순서대로 이름을 지정하세요. 대부분의 파일 선택 창은 파일을 알파벳순으로 정렬합니다.",
        "병합된 파일을 열어 모든 페이지를 확인할 때까지 원본 PDF를 보관하세요.",
        "병합은 페이지를 압축하거나 OCR을 수행하지 않습니다. 이 작업에는 PDF 압축 도구나 OCR 도구를 사용하세요."
      ],
      "faqAdd": [
        [
          "페이지 크기가 다른 PDF도 병합할 수 있나요?",
          "네. 병합된 문서는 각 페이지의 원래 크기와 방향을 유지하므로 세로 페이지와 가로 페이지가 번갈아 나올 수 있습니다."
        ],
        [
          "병합하면 파일 크기가 줄어드나요?",
          "아니요. 병합된 파일에는 일반적으로 원본과 동일한 페이지 내용이 포함되므로, 크기는 입력 파일 크기의 합계와 비슷합니다."
        ],
        [
          "병합한 뒤 페이지 순서를 바꿀 수 있나요?",
          "네. PDF 페이지 정리 도구를 사용해 병합된 파일의 페이지 순서를 바꾸거나 회전하거나 삭제할 수 있습니다."
        ]
      ]
    }
  },
  "ru": {
    "ru": {
      "word-counter": {
        "tips": [
          "Большинство платформ для публикации учитывают пробелы при подсчёте символов; перед отправкой проверьте счётчик самой платформы.",
          "Статья на 500 слов — это примерно одна печатная страница, а 1 000 слов — около двух страниц при размере шрифта 12 пунктов.",
          "Время чтения рассчитано исходя из 200 слов в минуту, а время выступления — из 130. Для речи на 5 минут потребуется около 650 слов."
        ],
        "faqAdd": [
          [
            "Сколько слов нужно для выступления на 5 минут?",
            "При комфортном темпе речи около 130 слов в минуту выступление на 5 минут — это примерно 650 слов. Оставьте время на паузы, акценты и вопросы."
          ],
          [
            "Учитываются ли пробелы при подсчёте символов?",
            "Да. Счётчик символов с пробелами учитывает каждую букву, знак препинания и пробел. Используйте подсчёт символов без пробелов, если форма или социальная платформа указывает именно такой лимит."
          ],
          [
            "Сколько страниц занимают 1 000 слов?",
            "Около двух страниц с одинарным интервалом или четырёх страниц с двойным интервалом в стандартном документе со шрифтом 12 пунктов. Точное количество зависит от полей и межстрочного интервала."
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "Сравнивайте по одному изменению за раз: масштабная переработка создаёт множество строк с различиями, которые сложнее проверять.",
          "Включите «Игнорировать регистр», если изменились только заглавные и строчные буквы, а «Игнорировать лишние пробелы» — если текст был переформатирован.",
          "Сравнение построчно лучше подходит для кода, правил и списков; для переработки прозы используйте инструмент сравнения на уровне слов."
        ],
        "faqAdd": [
          [
            "Можно ли сравнивать с помощью этого инструмента код или JSON?",
            "Да. Вставьте каждую версию в отдельную панель. Построчное сравнение удобно для файлов конфигурации, JSON и исходного кода, но инструмент не учитывает синтаксис и не игнорирует форматирование автоматически."
          ],
          [
            "Почему небольшое изменение отображается как множество изменённых строк?",
            "Сравнение выполняется целыми строками. Если абзац был переформатирован или изменились окончания строк, различия могут появиться во многих строках, даже если формулировки похожи. Внимательно проверьте изменённые строки."
          ],
          [
            "Есть ли ограничение на размер текста?",
            "Для каждой стороны действует ограничение примерно в 2 000 строк, чтобы браузер продолжал работать без задержек. Большие документы сравнивайте по частям."
          ]
        ]
      },
      "base64": {
        "tips": [
          "Base64 — это не шифрование. Не используйте его для защиты паролей, токенов или персональных данных.",
          "URL-безопасный Base64 заменяет + и / на - и _, что позволяет избежать проблем в строках запроса и именах файлов.",
          "Строка Base64 примерно на 33% длиннее исходных данных, поэтому этот формат не предназначен для сжатия."
        ],
        "faqAdd": [
          [
            "Почему в конце строки Base64 стоят = или ==?",
            "Заполнение позволяет сделать длину закодированных данных кратной четырём. В конце могут стоять один или два знака =; они являются частью кодировки, поэтому при декодировании их нужно сохранить."
          ],
          [
            "Можно ли декодировать изображение или файл в Base64?",
            "Этот инструмент работает с текстом. Для изображений используйте конвертер «Изображение в Base64», а данные файлов декодируйте с помощью языка программирования или специального инструмента для бинарных данных."
          ],
          [
            "Поддерживает ли Base64 арабский текст и эмодзи?",
            "Да. Кодировщик работает с байтами UTF-8, поэтому арабский и китайский текст, эмодзи и другие символы Unicode сохраняются при кодировании и обратном декодировании."
          ]
        ]
      },
      "json-formatter": {
        "tips": [
          "В JSON имена свойств и строковые значения должны заключаться в двойные кавычки; одинарные кавычки и ключи без кавычек недопустимы.",
          "Запятая после последнего элемента перед } или ] — распространённая причина ошибок разбора.",
          "Форматирование изменяет только пробельные символы. Используйте минификацию, если отправляете JSON в API или храните его в компактном виде."
        ]
      },
      "pdf-merge": {
        "tips": [
          "Перед добавлением назовите файлы в нужном порядке: большинство окон выбора файлов сортируют их по алфавиту.",
          "Не удаляйте исходные PDF-файлы, пока не откроете объединённый документ и не проверите все страницы.",
          "Объединение не сжимает страницы и не распознаёт текст с помощью OCR. Для этого используйте инструмент сжатия PDF или OCR."
        ],
        "faqAdd": [
          [
            "Можно ли объединить PDF-файлы с разными размерами страниц?",
            "Да. В объединённом документе сохраняются исходный размер и ориентация каждой страницы, поэтому книжные и альбомные страницы могут чередоваться."
          ],
          [
            "Уменьшается ли размер файла при объединении?",
            "Нет. Объединённый файл обычно содержит те же страницы, что и исходные документы, поэтому его размер примерно равен сумме размеров исходных файлов."
          ],
          [
            "Можно ли изменить порядок страниц после объединения?",
            "Да. Используйте инструмент «Упорядочить страницы PDF», чтобы изменить порядок страниц, повернуть их или удалить из объединённого файла."
          ]
        ]
      },
      "date-calculator": {
        "faqAdd": [
          [
            "Как калькулятор дат считает количество дней между двумя датами?",
            "По умолчанию он показывает число прошедших календарных дней. Чтобы включить обе даты в подсчёт, выберите «Учитывать и начальную, и конечную даты» — результат увеличится на один день."
          ],
          [
            "Как рассчитать дату через 30 дней от сегодняшнего дня?",
            "Укажите сегодняшнюю дату в качестве начальной и введите 30 в поле «Дни» на панели прибавления или вычитания. Результат обновится и покажет дату и день недели."
          ]
        ]
      },
      "csv-viewer": {
        "faqAdd": [
          [
            "Как посмотреть CSV-файл онлайн?",
            "Выберите CSV-файл на устройстве или вставьте его текст. Просмотрщик покажет строки в таблице. Можно задать разделитель, указать, считать ли первую строку заголовком, и искать по строкам."
          ],
          [
            "Можно ли найти значение в CSV-файле?",
            "Да. Введите слово или значение в поле фильтра, чтобы отобразить подходящие строки. Просмотрщик показывает до 500 совпавших строк."
          ],
          [
            "Просмотрщик CSV редактирует файл или загружает его на сервер?",
            "Нет. Он показывает и фильтрует данные в браузере, не изменяя исходный файл и не загружая его в Quicktoolls."
          ]
        ]
      },
      "percentage-calculator": {
        "tips": [
          "Процентное изменение сравнивает разницу с исходным значением, а не с новым.",
          "Скидка 20%, а затем ещё 10% — это не скидка 30%: каждую скидку применяют к текущей цене.",
          "Если значение увеличилось с 80 до 100, рост составил 25%, а не 20%."
        ],
        "faqAdd": [
          [
            "Чем процентное изменение отличается от процентных пунктов?",
            "Процентное изменение сравнивает два значения относительно начального. Процентные пункты показывают арифметическую разницу между процентами: например, рост с 10% до 12% составляет 2 процентных пункта."
          ],
          [
            "Как рассчитать процент от числа?",
            "Умножьте число на процент и разделите на 100. Например, 15% от 80: 80 × 15 ÷ 100 = 12."
          ],
          [
            "Как рассчитать процентное увеличение или уменьшение?",
            "Если исходное значение положительное, вычтите его из нового значения, разделите результат на исходное значение и умножьте на 100. Изменение с 80 до 100 — это увеличение на 25%."
          ],
          [
            "Как рассчитать цену со скидкой?",
            "Используйте карточку «Увеличение или уменьшение»: введите исходную цену и укажите скидку отрицательным процентом. Например, скидка 20% на цену $50 даст $40."
          ]
        ]
      },
      "url-parser": {
        "faqAdd": [
          [
            "Как разобрать URL онлайн?",
            "Вставьте URL в поле. Если в нём нет протокола, парсер предполагает https://. Ниже проверьте компоненты URL и таблицу декодированных параметров запроса."
          ],
          [
            "Какие части URL показывает этот парсер?",
            "Он показывает протокол, имя хоста, порт, источник (origin), путь, фрагмент, имя пользователя и декодированные параметры запроса."
          ],
          [
            "Можно ли скопировать параметры запроса URL в формате JSON?",
            "Да. Выберите «Скопировать параметры в формате JSON». В таблице повторяющиеся имена параметров отображаются отдельно, но объект JSON может содержать только одно значение для каждого повторяющегося имени."
          ],
          [
            "Открывает ли этот парсер URL страницу или переходит по перенаправлениям?",
            "Нет. Он разбирает текст введённого URL, но не загружает целевую страницу и не переходит по перенаправлениям."
          ]
        ]
      },
      "business-days": {
        "faqAdd": [
          [
            "Как пользоваться калькулятором рабочих дней?",
            "Укажите обе даты, чтобы подсчитать рабочие дни с понедельника по пятницу в выбранном диапазоне. Выходные исключаются автоматически. Введите даты праздников и укажите, нужно ли учитывать конечную дату."
          ],
          [
            "Учитывает ли калькулятор федеральные праздники США автоматически?",
            "Нет. Добавьте даты праздников, которые нужно исключить, по одной на строку в формате YYYY-MM-DD. Калькулятор не загружает календарь праздников США или других стран."
          ],
          [
            "Учитывается ли конечная дата при расчёте рабочих дней?",
            "По умолчанию конечная дата не учитывается. Выберите «Учитывать также конечную дату», если хотите включить её в расчёт."
          ],
          [
            "Можно ли рассчитать 40 рабочих дней от сегодняшней даты?",
            "Напрямую — нет. Этот калькулятор подсчитывает рабочие дни между двумя датами, но не прибавляет заданное количество рабочих дней к начальной дате. Укажите обе даты, чтобы подсчитать дни в диапазоне."
          ],
          [
            "Что означают 1 или 2 рабочих дня?",
            "Здесь рабочим считается день с понедельника по пятницу, который не входит в список указанных вами праздников. Реальные сроки доставки или обработки также могут зависеть от времени приёма заказов и календаря поставщика — инструмент этого не учитывает."
          ]
        ]
      },
      "checklist": {
        "faqAdd": [
          [
            "Что можно делать с помощью онлайн-чек-листа?",
            "Добавлять задачи, отмечать выполненные, отслеживать прогресс, очищать список выполненных задач, удалять список или экспортировать его в файл .txt."
          ],
          [
            "Можно ли бесплатно создать чек-лист?",
            "Да. Чек-листом можно пользоваться бесплатно, без регистрации и установки."
          ],
          [
            "Можно ли распечатать чек-лист или поделиться им?",
            "Встроенных функций печати и отправки нет. Экспортируйте файл .txt, а затем откройте его в другом приложении, чтобы распечатать или отправить самостоятельно."
          ]
        ]
      },
      "case-converter": {
        "faqAdd": [
          [
            "Как преобразовать текст в верхний регистр?",
            "Вставьте или введите текст и выберите UPPERCASE. Преобразованный текст появится в поле результата — его можно скопировать или скачать."
          ],
          [
            "Какие варианты регистра доступны?",
            "Конвертер поддерживает UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, чередование регистра и инверсию регистра."
          ],
          [
            "Соответствует ли Title Case определённому руководству по стилю?",
            "Нет. Встроенный стиль делает заглавными буквы после пробелов и некоторых разделителей, в том числе в коротких словах вроде “of” и “the”. Он не основан на руководстве по стилю какого-либо конкретного издания."
          ],
          [
            "Можно ли преобразовать текст в camelCase или snake_case?",
            "Да. Выберите camelCase или snake_case среди вариантов стиля. При преобразовании в программные стили слова разделяются по пробелам, знакам препинания и заглавным буквам, поэтому проверьте результат, если в тексте есть аббревиатуры."
          ]
        ]
      },
      "pdf-metadata-remover": {
        "faqAdd": [
          [
            "Как удалить метаданные из PDF?",
            "Выберите PDF-файл, нажмите «Удалить метаданные PDF», а затем скачайте очищенную копию. Перед отправкой проверьте свойства загруженного документа."
          ],
          [
            "Какие поля метаданных PDF изменяет этот инструмент?",
            "Он очищает поля Title, Author, Subject и Keywords, устанавливает Quicktoolls в качестве Creator и Producer, задаёт дату создания January 1, 1970, а дату изменения — на момент обработки."
          ],
          [
            "Удаляет ли очистка метаданных PDF текст или вложения?",
            "Нет. Она не удаляет видимый текст страниц, аннотации или вложения и не гарантирует удаление всех возможных скрытых данных. Для удаления конфиденциального содержимого страниц используйте специальный инструмент редактирования и сокрытия данных."
          ],
          [
            "Можно ли использовать этот инструмент для анонимизации PDF?",
            "Нет. Он изменяет только поддерживаемые поля свойств документа и не гарантирует анонимность или удаление всех идентифицирующих сведений из PDF."
          ]
        ]
      }
    }
  },
  "id": {
    "id": {
      "word-counter": {
        "tips": [
          "Sebagian besar platform penerbitan menghitung karakter termasuk spasi; periksa penghitung milik platform sebelum mengirimkan teks.",
          "Artikel sepanjang 500 kata kira-kira setara dengan satu halaman cetak, sedangkan 1.000 kata sekitar dua halaman dengan ukuran huruf 12 poin.",
          "Waktu membaca dihitung dengan kecepatan 200 kata per menit dan waktu berbicara 130 kata per menit, jadi pidato 5 menit membutuhkan sekitar 650 kata."
        ],
        "faqAdd": [
          [
            "Berapa jumlah kata untuk pidato 5 menit?",
            "Dengan kecepatan berbicara yang nyaman sekitar 130 kata per menit, pidato 5 menit membutuhkan sekitar 650 kata. Sisakan waktu untuk jeda, penekanan, dan pertanyaan."
          ],
          [
            "Apakah jumlah karakter mencakup spasi?",
            "Ya. Opsi karakter dengan spasi menghitung setiap huruf, tanda baca, dan spasi. Gunakan karakter tanpa spasi jika formulir atau platform media sosial menetapkan batas tersebut."
          ],
          [
            "Berapa halaman untuk 1.000 kata?",
            "Sekitar dua halaman dengan spasi tunggal atau empat halaman dengan spasi ganda dalam dokumen standar berukuran 12 poin, bergantung pada margin dan jarak baris."
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "Bandingkan satu perubahan setiap kali; penulisan ulang besar menghasilkan banyak baris perbedaan yang lebih sulit ditinjau.",
          "Aktifkan Abaikan kapitalisasi jika hanya penggunaan huruf besar-kecil yang berubah, dan Abaikan spasi ekstra jika teks hanya diformat ulang.",
          "Perbandingan baris demi baris cocok untuk kode, kebijakan, dan daftar; gunakan alat tingkat kata untuk meninjau penulisan ulang prosa."
        ],
        "faqAdd": [
          [
            "Bisakah saya membandingkan kode atau JSON dengan alat ini?",
            "Ya. Tempelkan setiap versi ke salah satu panel. Tampilan baris demi baris berguna untuk file konfigurasi, JSON, dan kode sumber, tetapi alat ini tidak memahami sintaks atau mengabaikan pemformatan secara otomatis."
          ],
          [
            "Mengapa perubahan kecil menampilkan banyak baris yang berubah?",
            "Perbandingan diff membandingkan seluruh baris. Jika paragraf ditata ulang atau akhir baris berubah, banyak baris dapat terlihat berbeda meskipun kata-katanya serupa. Tinjau baris yang berubah dengan cermat."
          ],
          [
            "Apakah ada batas ukuran teks?",
            "Setiap sisi dibatasi sekitar 2.000 baris agar browser tetap responsif. Untuk dokumen yang lebih besar, bandingkan per bagian."
          ]
        ]
      },
      "base64": {
        "tips": [
          "Base64 bukan enkripsi. Jangan gunakan untuk melindungi kata sandi, token, atau data pribadi.",
          "Base64 yang aman untuk URL mengganti + dan / dengan - dan _, sehingga menghindari masalah pada string kueri dan nama file.",
          "String Base64 sekitar 33% lebih panjang daripada byte asli, jadi metode ini bukan kompresi."
        ],
        "faqAdd": [
          [
            "Mengapa string Base64 saya berakhir dengan = atau ==?",
            "Padding membuat panjang hasil pengodean menjadi kelipatan empat. Satu atau dua karakter = dapat muncul di akhir; karakter tersebut merupakan bagian dari pengodean dan harus dipertahankan saat mendekode."
          ],
          [
            "Bisakah saya mendekode Base64 dari gambar atau file?",
            "Alat ini menangani teks. Gunakan konverter Gambar ke Base64 untuk gambar, atau dekode data file dengan bahasa pemrograman atau alat biner khusus."
          ],
          [
            "Apakah Base64 mendukung bahasa Arab dan emoji?",
            "Ya. Encoder bekerja dengan byte UTF-8, sehingga teks bahasa Arab, Mandarin, emoji, dan Unicode lainnya tetap utuh setelah proses pengodean dan pendekodean."
          ]
        ]
      },
      "json-formatter": {
        "tips": [
          "JSON mengharuskan nama properti dan nilai string diapit tanda kutip ganda; tanda kutip tunggal dan kunci tanpa tanda kutip tidak valid.",
          "Koma di akhir sebelum } atau ] adalah penyebab umum kesalahan penguraian.",
          "Pemformatan hanya mengubah spasi; gunakan Minifikasi saat JSON dikirim ke API atau disimpan dalam bentuk ringkas."
        ]
      },
      "pdf-merge": {
        "tips": [
          "Beri nama file sesuai urutan yang diinginkan sebelum menambahkannya; sebagian besar pemilih file mengurutkan nama secara alfabetis.",
          "Simpan PDF asli hingga Anda membuka file gabungan dan memeriksa setiap halamannya.",
          "Penggabungan tidak mengompres atau menjalankan OCR pada halaman; gunakan kompresor PDF atau alat OCR untuk tugas tersebut."
        ],
        "faqAdd": [
          [
            "Bisakah saya menggabungkan PDF dengan ukuran halaman berbeda?",
            "Ya. Dokumen gabungan mempertahankan ukuran dan orientasi asli setiap halaman, sehingga halaman dalam orientasi potret dan lanskap dapat muncul bergantian."
          ],
          [
            "Apakah penggabungan mengurangi ukuran file?",
            "Tidak. File gabungan biasanya berisi konten halaman yang sama dengan file sumber, sehingga ukurannya mendekati jumlah ukuran file masukan."
          ],
          [
            "Bisakah saya mengurutkan ulang halaman setelah menggabungkannya?",
            "Ya. Gunakan alat Atur Halaman PDF untuk mengurutkan ulang, memutar, atau menghapus halaman dalam file gabungan."
          ]
        ]
      },
      "date-calculator": {
        "faqAdd": [
          [
            "Bagaimana Kalkulator Tanggal menghitung jumlah hari antara dua tanggal?",
            "Secara default, alat ini menampilkan jumlah hari kalender yang telah berlalu. Pilih Sertakan tanggal awal dan akhir untuk menghitung keduanya, yang akan menambahkan satu hari."
          ],
          [
            "Bagaimana cara menghitung tanggal 30 hari dari hari ini?",
            "Pilih tanggal hari ini sebagai tanggal mulai, lalu masukkan 30 pada kolom Hari di panel tambah atau kurangi. Hasilnya akan menampilkan tanggal dan hari dalam minggu."
          ]
        ]
      },
      "csv-viewer": {
        "faqAdd": [
          [
            "Bagaimana cara melihat file CSV secara online?",
            "Pilih file CSV dari perangkat atau tempelkan teksnya. Penampil akan menampilkan baris dalam tabel; Anda dapat mengatur pemisah, memilih apakah baris pertama merupakan header, dan menelusuri baris."
          ],
          [
            "Bisakah saya mencari nilai dalam file CSV?",
            "Ya. Masukkan kata atau nilai di kotak filter untuk menampilkan baris yang cocok. Penampil menampilkan hingga 500 baris yang cocok."
          ],
          [
            "Apakah CSV Viewer mengedit atau mengunggah file saya?",
            "Tidak. Alat ini menampilkan pratinjau dan memfilter data di browser; file asli tidak diedit dan tidak diunggah ke Quicktoolls."
          ]
        ]
      },
      "percentage-calculator": {
        "tips": [
          "Perubahan persentase membandingkan selisih dengan nilai awal, bukan nilai baru.",
          "Diskon 20% yang diikuti diskon 10% bukan berarti diskon 30%; terapkan setiap persentase pada harga saat itu.",
          "Jika nilai naik dari 80 menjadi 100, kenaikannya adalah 25%, bukan 20%."
        ],
        "faqAdd": [
          [
            "Apa perbedaan perubahan persentase dan poin persentase?",
            "Perubahan persentase membandingkan dua nilai relatif terhadap nilai awal. Poin persentase menunjukkan selisih aritmetika antara dua persentase, misalnya kenaikan dari 10% menjadi 12% adalah 2 poin."
          ],
          [
            "Bagaimana cara menghitung persentase dari suatu angka?",
            "Kalikan angka dengan persentasenya lalu bagi dengan 100. Contohnya, 15% dari 80 adalah 80 × 15 ÷ 100 = 12."
          ],
          [
            "Bagaimana cara menghitung kenaikan atau penurunan persentase?",
            "Untuk nilai awal positif, kurangi nilai awal dari nilai baru, bagi hasilnya dengan nilai awal, lalu kalikan dengan 100. Perubahan dari 80 menjadi 100 adalah kenaikan 25%."
          ],
          [
            "Bagaimana cara menghitung harga setelah diskon?",
            "Gunakan kartu Kenaikan atau penurunan, masukkan harga awal sebagai angka, lalu masukkan diskon sebagai persentase negatif. Contohnya, mengurangi $50 sebesar 20% menghasilkan $40."
          ]
        ]
      },
      "url-parser": {
        "faqAdd": [
          [
            "Bagaimana cara mengurai URL secara online?",
            "Tempelkan URL ke kolom. Jika tidak memiliki protokol, parser akan mengasumsikan https://. Periksa komponen URL dan tabel parameter kueri yang telah didekode di bawah."
          ],
          [
            "Bagian URL apa saja yang ditampilkan parser ini?",
            "Alat ini menampilkan protokol, nama host, port, origin, path, fragmen, nama pengguna, dan parameter kueri yang telah didekode."
          ],
          [
            "Bisakah saya menyalin parameter kueri URL sebagai JSON?",
            "Ya. Pilih Salin parameter sebagai JSON. Tabel menampilkan nama parameter yang berulang secara terpisah, tetapi objek JSON hanya dapat menyimpan satu nilai untuk nama yang berulang."
          ],
          [
            "Apakah parser URL ini membuka halaman atau mengikuti pengalihan?",
            "Tidak. Alat ini mengurai teks URL yang Anda masukkan; alat ini tidak mengambil konten tujuan atau mengikuti pengalihan."
          ]
        ]
      },
      "business-days": {
        "faqAdd": [
          [
            "Bagaimana cara menggunakan kalkulator hari kerja?",
            "Pilih kedua tanggal untuk menghitung hari kerja Senin hingga Jumat dalam rentang tersebut. Akhir pekan dikecualikan secara otomatis; masukkan sendiri tanggal hari libur dan tentukan apakah tanggal akhir dihitung."
          ],
          [
            "Apakah kalkulator ini otomatis menyertakan hari libur federal AS?",
            "Tidak. Tambahkan tanggal hari libur yang ingin dikecualikan, satu tanggal per baris dengan format YYYY-MM-DD. Kalkulator ini tidak memuat kalender hari libur AS atau negara lain."
          ],
          [
            "Apakah tanggal akhir dihitung dalam kalkulasi hari kerja?",
            "Tidak, secara default tanggal akhir tidak disertakan. Pilih Hitung juga tanggal akhir jika ingin menyertakannya."
          ],
          [
            "Bisakah saya menghitung 40 hari kerja dari hari ini?",
            "Tidak secara langsung. Kalkulator ini menghitung hari kerja antara dua tanggal; alat ini tidak menambahkan sejumlah hari kerja ke tanggal mulai. Masukkan kedua tanggal untuk menghitung suatu rentang."
          ],
          [
            "Apa arti 1 atau 2 hari kerja?",
            "Di sini, hari kerja adalah tanggal Senin hingga Jumat yang bukan salah satu hari libur yang Anda masukkan. Perkiraan pengiriman atau pemrosesan sebenarnya juga dapat bergantung pada batas waktu dan kalender penyedia layanan, yang tidak diperhitungkan oleh alat ini."
          ]
        ]
      },
      "checklist": {
        "faqAdd": [
          [
            "Apa yang bisa saya lakukan dengan pembuat daftar periksa online ini?",
            "Tambahkan tugas, tandai tugas yang selesai, pantau progres, hapus tugas yang selesai, hapus daftar, atau ekspor salinan .txt."
          ],
          [
            "Bisakah saya membuat daftar periksa secara gratis?",
            "Ya. Pembuat daftar periksa ini gratis digunakan dan tidak memerlukan akun atau instalasi."
          ],
          [
            "Bisakah saya mencetak atau membagikan daftar periksa?",
            "Tidak ada fitur bawaan untuk mencetak atau membagikan. Ekspor file .txt, lalu buka di aplikasi lain untuk mencetak atau membagikannya sendiri."
          ]
        ]
      },
      "case-converter": {
        "faqAdd": [
          [
            "Bagaimana cara mengubah semua teks menjadi huruf kapital?",
            "Tempelkan atau ketik teks, lalu pilih UPPERCASE. Teks hasil konversi akan muncul di kolom hasil, tempat Anda dapat menyalin atau mengunduhnya."
          ],
          [
            "Gaya kapitalisasi teks apa saja yang tersedia?",
            "Konverter ini mencakup UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, alternating case, dan Invert case."
          ],
          [
            "Apakah Title Case mengikuti panduan gaya tertentu?",
            "Tidak. Gaya bawaan ini menggunakan huruf kapital setelah spasi dan pemisah tertentu, termasuk kata pendek seperti “of” dan “the”. Gaya ini tidak mengikuti panduan gaya publikasi tertentu."
          ],
          [
            "Bisakah saya mengubah teks menjadi camelCase atau snake_case?",
            "Ya. Pilih camelCase atau snake_case dari tombol gaya. Gaya pemrograman memisahkan kata pada spasi, tanda baca, dan huruf kapital, jadi periksa kembali akronim pada hasilnya."
          ]
        ]
      },
      "pdf-metadata-remover": {
        "faqAdd": [
          [
            "Bagaimana cara menghapus metadata dari PDF?",
            "Pilih file PDF, pilih Hapus metadata PDF, lalu unduh salinan yang sudah dibersihkan. Periksa properti dokumen yang diunduh sebelum membagikannya."
          ],
          [
            "Kolom metadata PDF apa saja yang diubah alat ini?",
            "Alat ini menghapus Judul, Penulis, Subjek, dan Kata kunci; menetapkan Creator dan Producer ke Quicktoolls; menetapkan Tanggal pembuatan ke 1 Januari 1970; serta menetapkan Tanggal modifikasi ke waktu pemrosesan."
          ],
          [
            "Apakah penghapusan metadata PDF menyamarkan teks atau menghapus lampiran?",
            "Tidak. Alat ini tidak menghapus teks halaman yang terlihat, anotasi, atau lampiran, dan tidak menjamin penghapusan setiap kemungkinan kolom data tersembunyi. Gunakan proses penyamaran khusus untuk konten halaman yang sensitif."
          ],
          [
            "Apakah penghapus metadata PDF ini merupakan alat anonimitas?",
            "Tidak. Alat ini hanya mengubah kolom properti dokumen yang didukung; alat ini tidak menjamin anonimitas atau menghapus semua informasi pengenal dari PDF."
          ]
        ]
      }
    },
    "es": {
      "word-counter": {
        "tips": [
          "Sebagian besar platform menghitung karakter termasuk spasi; periksa penghitungnya sendiri sebelum mengirim.",
          "Artikel sepanjang 500 kata kira-kira memenuhi satu halaman cetak, sedangkan 1.000 kata sekitar dua halaman dengan ukuran 12 poin.",
          "Waktu membaca dihitung berdasarkan 200 kata per menit dan waktu berbicara 130 kata per menit; pidato berdurasi 5 menit membutuhkan sekitar 650 kata."
        ],
        "faqAdd": [
          [
            "Berapa banyak kata yang dibutuhkan untuk pidato berdurasi 5 menit?",
            "Dengan kecepatan nyaman sekitar 130 kata per menit, pidato berdurasi 5 menit membutuhkan sekitar 650 kata. Sisakan ruang untuk jeda dan pertanyaan."
          ],
          [
            "Apakah penghitung ini menyertakan spasi?",
            "Ya. Jumlah karakter termasuk spasi menghitung setiap huruf, tanda baca, dan spasi. Gunakan jumlah karakter tanpa spasi jika platform menetapkan batas tersebut."
          ],
          [
            "Berapa halaman untuk 1.000 kata?",
            "Sekitar dua halaman dengan spasi tunggal atau empat halaman dengan spasi ganda dalam dokumen standar berukuran 12 poin, bergantung pada margin dan jarak baris."
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "Bandingkan satu perubahan setiap kali; penulisan ulang besar menghasilkan banyak perbedaan dan lebih sulit ditinjau.",
          "Aktifkan Abaikan huruf besar/kecil jika hanya kapitalisasi yang berubah dan Abaikan spasi tambahan jika teks diformat ulang.",
          "Perbandingan baris demi baris berguna untuk kode, kebijakan, dan daftar; untuk prosa yang ditulis ulang, gunakan alat tingkat kata."
        ],
        "faqAdd": [
          [
            "Bisakah saya membandingkan kode atau JSON?",
            "Ya. Tempelkan setiap versi di satu panel. Tampilan baris demi baris berguna untuk file konfigurasi, JSON, dan kode, tetapi tidak memahami sintaks atau mengabaikan format secara otomatis."
          ],
          [
            "Mengapa perubahan kecil menampilkan banyak baris?",
            "Perbandingan dilakukan pada baris lengkap. Jika paragraf diatur ulang atau akhir baris berubah, banyak baris dapat tampak berbeda meskipun teksnya mirip."
          ],
          [
            "Apakah ada batas ukuran?",
            "Setiap sisi dibatasi hingga sekitar 2.000 baris agar peramban tetap responsif. Untuk dokumen yang lebih besar, bandingkan per bagian."
          ]
        ]
      },
      "base64": {
        "tips": [
          "Base64 bukan enkripsi. Jangan gunakan untuk melindungi kata sandi, token, atau data pribadi.",
          "Varian aman untuk URL mengganti + dan / dengan - dan _, sehingga mencegah masalah pada string kueri dan nama file.",
          "String Base64 kira-kira 33% lebih panjang daripada data aslinya, jadi metode ini tidak memampatkan data."
        ],
        "faqAdd": [
          [
            "Mengapa string Base64 saya berakhir dengan = atau ==?",
            "Padding membuat panjang hasil enkode menjadi kelipatan empat. Satu atau dua = dapat muncul di bagian akhir; karakter tersebut merupakan bagian dari enkode dan harus dipertahankan saat mendekode."
          ],
          [
            "Bisakah saya mendekode gambar atau file?",
            "Alat ini bekerja dengan teks. Untuk gambar, gunakan konverter gambar ke Base64, atau dekode data biner dengan bahasa pemrograman atau alat khusus."
          ],
          [
            "Apakah Base64 mendukung bahasa Arab dan emoji?",
            "Ya. Pengenkode menggunakan byte UTF-8, sehingga bahasa Arab, bahasa Mandarin, emoji, dan teks Unicode lainnya tetap utuh setelah dienkode dan didekode."
          ]
        ]
      },
      "json-formatter": {
        "tips": [
          "JSON mewajibkan tanda kutip ganda untuk nama properti dan nilai teks; tanda kutip tunggal dan kunci tanpa tanda kutip tidak valid.",
          "Koma di akhir sebelum } atau ] adalah salah satu penyebab kesalahan penguraian yang paling umum.",
          "Pemformatan hanya mengubah spasi; gunakan Minifikasi saat mengirim JSON ke API atau menyimpannya dalam bentuk ringkas."
        ]
      },
      "pdf-merge": {
        "tips": [
          "Beri nama file sesuai urutan yang diinginkan sebelum menambahkannya; sebagian besar pemilih file mengurutkannya secara alfabetis.",
          "Simpan PDF asli sampai Anda membuka file gabungan dan memeriksa semua halamannya.",
          "Penggabungan tidak memampatkan file atau menerapkan OCR; gunakan kompresor PDF atau alat OCR untuk tugas tersebut."
        ],
        "faqAdd": [
          [
            "Bisakah saya menggabungkan PDF dengan ukuran halaman berbeda?",
            "Ya. Dokumen gabungan mempertahankan ukuran dan orientasi setiap halaman, sehingga halaman potret dan lanskap dapat muncul bergantian."
          ],
          [
            "Apakah penggabungan file mengurangi ukurannya?",
            "Tidak. File gabungan biasanya memuat konten yang sama dengan file asli, sehingga ukurannya mendekati jumlah ukuran file masukan."
          ],
          [
            "Bisakah saya mengatur ulang halaman setelah menggabungkan file?",
            "Ya. Gunakan alat Atur Halaman PDF untuk mengatur ulang, memutar, atau menghapus halaman dari file gabungan."
          ]
        ]
      },
      "percentage-calculator": {
        "tips": [
          "Perubahan persentase membandingkan selisih dengan nilai awal, bukan nilai baru.",
          "Diskon 20% yang diikuti diskon 10% tidak sama dengan diskon 30%; terapkan setiap persentase pada harga saat ini.",
          "Jika nilai naik dari 80 menjadi 100, kenaikannya adalah 25%, bukan 20%."
        ],
        "faqAdd": [
          [
            "Apa perbedaan antara perubahan persentase dan poin persentase?",
            "Perubahan persentase membandingkan dua nilai terhadap nilai awal. Poin persentase menunjukkan selisih aritmetika antara dua persentase, seperti perubahan dari 10% menjadi 12%, yaitu 2 poin."
          ],
          [
            "Bagaimana cara menghitung persentase dari suatu angka?",
            "Kalikan angka tersebut dengan persentasenya, lalu bagi dengan 100. Misalnya, 15% dari 80 adalah 80 × 15 ÷ 100 = 12."
          ],
          [
            "Bagaimana cara mengetahui harga asli sebelum diskon?",
            "Bagi harga setelah diskon dengan (1 − tingkat diskon). Jika harga suatu barang adalah 60 $ setelah diskon 25%, harga aslinya adalah 60 ÷ 0,75 = 80 $."
          ]
        ]
      }
    }
  },
  "bn": {
    "en": {
      "word-counter": {
        "tips": [
          "বেশিরভাগ প্রকাশনা প্ল্যাটফর্ম স্পেসসহ অক্ষর গণনা করে; জমা দেওয়ার আগে প্ল্যাটফর্মটির নিজস্ব কাউন্টার দেখে নিন।",
          "৫০০ শব্দের একটি নিবন্ধ প্রায় এক মুদ্রিত পৃষ্ঠার সমান, আর ১২-পয়েন্ট ফন্টে ১,০০০ শব্দ প্রায় দুই পৃষ্ঠা।",
          "পড়ার সময় প্রতি মিনিটে ২০০ শব্দ এবং বলার সময় প্রতি মিনিটে ১৩০ শব্দ ধরে হিসাব করা হয়, তাই ৫ মিনিটের বক্তৃতায় প্রায় ৬৫০টি শব্দ থাকে।"
        ],
        "faqAdd": [
          [
            "৫ মিনিটের বক্তৃতায় কতটি শব্দ থাকে?",
            "প্রতি মিনিটে প্রায় ১৩০ শব্দের স্বচ্ছন্দ বলার গতিতে ৫ মিনিটের বক্তৃতায় প্রায় ৬৫০টি শব্দ থাকে। বিরতি, গুরুত্ব দেওয়া এবং প্রশ্নের জন্য কিছুটা সময় রাখুন।"
          ],
          [
            "অক্ষর গণনায় কি স্পেসও অন্তর্ভুক্ত থাকে?",
            "হ্যাঁ। স্পেসসহ অক্ষর গণনায় প্রতিটি বর্ণ, যতিচিহ্ন ও স্পেস ধরা হয়। কোনো ফর্ম বা সামাজিক প্ল্যাটফর্মে স্পেস ছাড়া অক্ষরের সীমা নির্দিষ্ট থাকলে স্পেসবিহীন অক্ষর গণনা ব্যবহার করুন।"
          ],
          [
            "১,০০০ শব্দে কত পৃষ্ঠা হয়?",
            "মার্জিন ও লাইন ব্যবধানের ওপর নির্ভর করে, সাধারণ ১২-পয়েন্টের ডকুমেন্টে একক লাইন ব্যবধানে প্রায় দুই পৃষ্ঠা, আর দ্বৈত লাইন ব্যবধানে প্রায় চার পৃষ্ঠা হয়।"
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "একবারে একটি পরিবর্তন তুলনা করুন; বড় ধরনের পুনর্লিখনে অনেক ডিফ লাইন তৈরি হয়, যা পর্যালোচনা করা কঠিন।",
          "শুধু বড় হাতের ও ছোট হাতের অক্ষরের পরিবর্তন উপেক্ষা করতে Ignore case চালু করুন। লেখার ফরম্যাট বদলালে অতিরিক্ত স্পেস উপেক্ষা করতে Ignore extra spaces চালু করুন।",
          "কোড, নীতিমালা ও তালিকার জন্য লাইন ধরে তুলনা করা সবচেয়ে ভালো; গদ্য পুনর্লিখনের জন্য শব্দ-স্তরের টুল ব্যবহার করুন।"
        ],
        "faqAdd": [
          [
            "এই টুল দিয়ে কি কোড বা JSON তুলনা করতে পারি?",
            "হ্যাঁ। প্রতিটি সংস্করণ যেকোনো একটি প্যানেলে পেস্ট করুন। লাইন ধরে দেখার সুবিধাটি কনফিগারেশন ফাইল, JSON ও সোর্স কোডের জন্য কার্যকর; তবে এটি সিনট্যাক্স বোঝে না বা স্বয়ংক্রিয়ভাবে ফরম্যাটিং উপেক্ষা করে না।"
          ],
          [
            "সামান্য সম্পাদনায় অনেকগুলো পরিবর্তিত লাইন দেখা যায় কেন?",
            "ডিফ পুরো লাইন তুলনা করে। কোনো অনুচ্ছেদের লাইন বিন্যাস বদলালে বা লাইনের সমাপ্তি পরিবর্তিত হলে, শব্দচয়ন কাছাকাছি থাকলেও অনেক লাইন আলাদা দেখাতে পারে। পরিবর্তিত লাইনগুলো সতর্কভাবে পর্যালোচনা করুন।"
          ],
          [
            "লেখার আকারের কোনো সীমা আছে কি?",
            "ব্রাউজারকে সচল রাখতে প্রতিটি অংশে মোটামুটি ২,০০০ লাইনের সীমা আছে। এর চেয়ে বড় ডকুমেন্ট হলে আলাদা আলাদা অংশ তুলনা করুন।"
          ]
        ]
      },
      "base64": {
        "tips": [
          "Base64 এনক্রিপশন নয়। পাসওয়ার্ড, টোকেন বা ব্যক্তিগত তথ্য সুরক্ষিত রাখতে এটি ব্যবহার করবেন না।",
          "URL-safe Base64-এ + ও /-এর বদলে - ও _ ব্যবহৃত হয়, ফলে কোয়েরি স্ট্রিং ও ফাইলের নামে সমস্যা এড়ানো যায়।",
          "Base64 স্ট্রিং মূল বাইটের তুলনায় প্রায় ৩৩% দীর্ঘ হয়, তাই এটি কম্প্রেশনের পদ্ধতি নয়।"
        ],
        "faqAdd": [
          [
            "আমার Base64 স্ট্রিংয়ের শেষে = বা == থাকে কেন?",
            "এনকোড করা দৈর্ঘ্যকে চার দিয়ে বিভাজ্য করতে প্যাডিং ব্যবহার করা হয়। শেষে এক বা দুটি = চিহ্ন থাকতে পারে; এগুলো এনকোডিংয়ের অংশ, তাই ডিকোড করার সময় রাখতে হবে।"
          ],
          [
            "কোনো ছবি বা ফাইল থেকে Base64 ডিকোড করতে পারি?",
            "এই টুলটি টেক্সট নিয়ে কাজ করে। ছবির জন্য Image to Base64 কনভার্টার ব্যবহার করুন; ফাইলের ডেটা ডিকোড করতে প্রোগ্রামিং ভাষা বা নির্দিষ্ট বাইনারি টুল ব্যবহার করুন।"
          ],
          [
            "Base64 কি আরবি ও ইমোজি সমর্থন করে?",
            "হ্যাঁ। এনকোডারটি UTF-8 বাইট নিয়ে কাজ করে, তাই আরবি, চীনা, ইমোজি এবং অন্যান্য ইউনিকোড টেক্সট এনকোড ও ডিকোড করার পরও অক্ষত থাকে।"
          ]
        ]
      },
      "json-formatter": {
        "tips": [
          "JSON-এ প্রপার্টির নাম ও স্ট্রিং মানের চারপাশে ডাবল কোটেশন থাকতে হয়; সিঙ্গেল কোটেশন ও কোটেশনবিহীন কী বৈধ নয়।",
          "} বা ]-এর আগে অতিরিক্ত কমা থাকলে প্রায়ই পার্স ত্রুটি হয়।",
          "ফরম্যাটিং শুধু হোয়াইটস্পেস বদলায়; API-তে JSON পাঠালে বা কমপ্যাক্টভাবে সংরক্ষণ করলে Minify ব্যবহার করুন।"
        ]
      },
      "pdf-merge": {
        "tips": [
          "ফাইল যোগ করার আগে পছন্দের ক্রমে নাম দিন; বেশিরভাগ ফাইল পিকার বর্ণানুক্রমে সাজায়।",
          "একত্র করা ফাইলটি খুলে প্রতিটি পৃষ্ঠা পরীক্ষা না করা পর্যন্ত মূল PDF-গুলো রেখে দিন।",
          "একত্র করলে পৃষ্ঠার আকার ছোট হয় না বা OCR হয় না; এসব কাজের জন্য PDF compressor বা OCR টুল ব্যবহার করুন।"
        ],
        "faqAdd": [
          [
            "ভিন্ন পৃষ্ঠার আকারের PDF কি একত্র করতে পারি?",
            "হ্যাঁ। একত্র করা ডকুমেন্টে প্রতিটি পৃষ্ঠার মূল আকার ও অভিমুখ বজায় থাকে, তাই পোর্ট্রেট ও ল্যান্ডস্কেপ পৃষ্ঠা পর্যায়ক্রমে আসতে পারে।"
          ],
          [
            "PDF একত্র করলে কি ফাইলের আকার কমে?",
            "না। একত্র করা ফাইলে সাধারণত উৎস ফাইলগুলোর একই পৃষ্ঠা-উপাদান থাকে, তাই এর আকার ইনপুট ফাইলগুলোর মোট আকারের কাছাকাছি হয়।"
          ],
          [
            "একত্র করার পরে পৃষ্ঠার ক্রম বদলাতে পারি?",
            "হ্যাঁ। একত্র করা ফাইলে পৃষ্ঠা সাজাতে, ঘোরাতে বা সরাতে Organize PDF Pages টুল ব্যবহার করুন।"
          ]
        ]
      },
      "date-calculator": {
        "faqAdd": [
          [
            "Date Calculator কীভাবে দুটি তারিখের মধ্যে দিনের সংখ্যা গণনা করে?",
            "ডিফল্টভাবে এটি অতিবাহিত ক্যালেন্ডার দিনের সংখ্যা দেখায়। শুরু ও শেষ—দুই দিনই গণনায় ধরতে Include both the start and end day নির্বাচন করুন; এতে এক দিন যোগ হবে।"
          ],
          [
            "আজ থেকে ৩০ দিন পরের তারিখ কীভাবে হিসাব করব?",
            "শুরুর তারিখ হিসেবে আজকের তারিখ বেছে নিন এবং যোগ বা বিয়োগ প্যানেলের Days ঘরে 30 লিখুন। ফলাফলে তারিখ ও বার দেখানো হবে।"
          ]
        ]
      },
      "csv-viewer": {
        "faqAdd": [
          [
            "অনলাইনে CSV ফাইল কীভাবে দেখব?",
            "আপনার ডিভাইস থেকে একটি CSV ফাইল বেছে নিন অথবা এর টেক্সট পেস্ট করুন। ভিউয়ারটি সারিগুলোকে টেবিলে দেখায়; আপনি বিভাজক নির্ধারণ করতে, প্রথম সারি শিরোনাম কি না বেছে নিতে এবং সারি খুঁজতে পারবেন।"
          ],
          [
            "CSV ফাইলে কোনো মান খুঁজতে পারি?",
            "হ্যাঁ। মিলে যাওয়া সারিগুলো দেখতে ফিল্টার বক্সে একটি শব্দ বা মান লিখুন। ভিউয়ারটি সর্বোচ্চ 500টি মিলে যাওয়া সারি দেখায়।"
          ],
          [
            "CSV Viewer কি আমার ফাইল সম্পাদনা বা আপলোড করে?",
            "না। এটি আপনার ব্রাউজারে ডেটার প্রিভিউ দেখায় ও ফিল্টার করে; মূল ফাইল সম্পাদনা করে না বা Quicktoolls-এ আপলোড করে না।"
          ]
        ]
      },
      "percentage-calculator": {
        "tips": [
          "শতকরা পরিবর্তন নতুন মানের সঙ্গে নয়, মূল মানের সঙ্গে পার্থক্যের তুলনা করে।",
          "২০% ছাড়ের পরে ১০% ছাড় দিলে মোট ছাড় ৩০% হয় না; প্রতিটি শতাংশ বর্তমান দামের ওপর প্রয়োগ হয়।",
          "কোনো মান ৮০ থেকে ১০০ হলে তা ২৫% বৃদ্ধি, ২০% নয়।"
        ],
        "faqAdd": [
          [
            "শতকরা পরিবর্তন ও পার্সেন্টেজ পয়েন্টের মধ্যে পার্থক্য কী?",
            "শতকরা পরিবর্তনে দুটি মানের তুলনা শুরুর মানের সাপেক্ষে করা হয়। পার্সেন্টেজ পয়েন্ট দুটি শতাংশের গাণিতিক পার্থক্য বোঝায়; যেমন ১০% থেকে ১২% হওয়া মানে ২ পয়েন্ট বৃদ্ধি।"
          ],
          [
            "কোনো সংখ্যার শতকরা হার কীভাবে হিসাব করব?",
            "সংখ্যাটিকে শতাংশ দিয়ে গুণ করে ১০০ দিয়ে ভাগ করুন। যেমন, ৮০-এর ১৫% হলো 80 × 15 ÷ 100 = 12।"
          ],
          [
            "শতকরা বৃদ্ধি বা হ্রাস কীভাবে হিসাব করব?",
            "শুরুর মান ধনাত্মক হলে নতুন মান থেকে মূল মান বিয়োগ করুন, ফলাফলকে মূল মান দিয়ে ভাগ করে ১০০ দিয়ে গুণ করুন। ৮০ থেকে ১০০ হওয়া মানে ২৫% বৃদ্ধি।"
          ],
          [
            "ছাড়ের পর দাম কীভাবে হিসাব করব?",
            "Increase or decrease কার্ড ব্যবহার করুন, সংখ্যার ঘরে মূল দাম লিখুন এবং ছাড়ের পরিমাণ ঋণাত্মক শতাংশ হিসেবে লিখুন। যেমন, $50 থেকে ২০% কমালে দাম হবে $40।"
          ]
        ]
      },
      "url-parser": {
        "faqAdd": [
          [
            "অনলাইনে URL কীভাবে পার্স করব?",
            "ঘরে URL পেস্ট করুন। এতে প্রোটোকল না থাকলে পার্সারটি https:// ধরে নেয়। নিচে URL-এর উপাদান ও ডিকোড করা কোয়েরি প্যারামিটারের টেবিল দেখুন।"
          ],
          [
            "এই পার্সার URL-এর কোন অংশগুলো দেখায়?",
            "এটি প্রোটোকল, হোস্টনেম, পোর্ট, অরিজিন, পাথ, ফ্র্যাগমেন্ট, ইউজারনেম ও ডিকোড করা কোয়েরি প্যারামিটার দেখায়।"
          ],
          [
            "URL-এর কোয়েরি প্যারামিটার JSON হিসেবে কপি করতে পারি?",
            "হ্যাঁ। Copy parameters as JSON বেছে নিন। টেবিলে একই নামের প্যারামিটারগুলো আলাদাভাবে দেখা যায়, তবে JSON অবজেক্টে একই নামের একাধিক মান রাখা যায় না।"
          ],
          [
            "এই URL পার্সার কি পেজ খোলে বা রিডাইরেক্ট অনুসরণ করে?",
            "না। এটি আপনার দেওয়া URL-এর টেক্সট পার্স করে; গন্তব্যে যায় না বা রিডাইরেক্ট অনুসরণ করে না।"
          ]
        ]
      },
      "business-days": {
        "faqAdd": [
          [
            "ব্যবসায়িক দিনের ক্যালকুলেটর কীভাবে ব্যবহার করব?",
            "পরিসরের সোমবার থেকে শুক্রবারের কর্মদিবস গণনা করতে দুটি তারিখই বেছে নিন। সপ্তাহান্তের দিনগুলো স্বয়ংক্রিয়ভাবে বাদ পড়ে; বাদ দিতে চাইলে ছুটির তারিখগুলো নিজে লিখুন এবং শেষ তারিখ গণনায় ধরবেন কি না ঠিক করুন।"
          ],
          [
            "এই ক্যালকুলেটর কি স্বয়ংক্রিয়ভাবে মার্কিন ফেডারেল ছুটি অন্তর্ভুক্ত করে?",
            "না। বাদ দিতে চান এমন ছুটির তারিখগুলো YYYY-MM-DD ফরম্যাটে, প্রতি লাইনে একটি করে যোগ করুন। ক্যালকুলেটরটি মার্কিন বা অন্য কোনো দেশের ছুটির ক্যালেন্ডার লোড করে না।"
          ],
          [
            "ব্যবসায়িক দিনের হিসাবের ক্ষেত্রে শেষ তারিখটি কি গণনায় ধরা হয়?",
            "না, ডিফল্টভাবে শেষ তারিখটি বাদ থাকে। এটিও অন্তর্ভুক্ত করতে Count the end date as well নির্বাচন করুন।"
          ],
          [
            "আজ থেকে 40 ব্যবসায়িক দিন হিসাব করতে পারি?",
            "সরাসরি নয়। এই ক্যালকুলেটর দুটি তারিখের মধ্যে ব্যবসায়িক দিনের সংখ্যা গণনা করে; শুরুর তারিখের সঙ্গে ব্যবসায়িক দিনের সংখ্যা যোগ করে না। কোনো পরিসর গণনা করতে দুটি শেষবিন্দু লিখুন।"
          ],
          [
            "১ বা ২ ব্যবসায়িক দিন বলতে কী বোঝায়?",
            "এখানে ব্যবসায়িক দিন বলতে এমন সোমবার থেকে শুক্রবারের তারিখ বোঝায়, যা আপনার দেওয়া ছুটির দিনগুলোর মধ্যে নেই। প্রকৃত ডেলিভারি বা প্রক্রিয়াকরণের সময়সীমা কাট-অফ সময় ও পরিষেবা প্রদানকারীর ক্যালেন্ডারের ওপরও নির্ভর করতে পারে, যা এই টুলে বিবেচনা করা হয় না।"
          ]
        ]
      },
      "checklist": {
        "faqAdd": [
          [
            "এই অনলাইন চেকলিস্ট মেকার দিয়ে কী করতে পারি?",
            "কাজ যোগ করতে, সেগুলো সম্পন্ন হিসেবে চিহ্নিত করতে, অগ্রগতি দেখতে, সম্পন্ন কাজ মুছতে, তালিকা মুছতে বা .txt কপি রপ্তানি করতে পারবেন।"
          ],
          [
            "বিনামূল্যে চেকলিস্ট তৈরি করতে পারি?",
            "হ্যাঁ। চেকলিস্ট মেকারটি বিনামূল্যে ব্যবহার করা যায়; অ্যাকাউন্ট বা ইনস্টলেশনের প্রয়োজন নেই।"
          ],
          [
            "চেকলিস্ট প্রিন্ট বা শেয়ার করতে পারি?",
            "এতে প্রিন্ট বা শেয়ার করার কোনো বিল্ট-ইন নিয়ন্ত্রণ নেই। .txt ফাইল রপ্তানি করুন, তারপর নিজে প্রিন্ট বা শেয়ার করতে অন্য অ্যাপে খুলুন।"
          ]
        ]
      },
      "case-converter": {
        "faqAdd": [
          [
            "টেক্সটের সব অক্ষর বড় হাতের করব কীভাবে?",
            "টেক্সট পেস্ট বা টাইপ করুন, তারপর UPPERCASE বেছে নিন। রূপান্তরিত টেক্সট ফলাফলের ঘরে দেখা যাবে; সেখান থেকে কপি বা ডাউনলোড করতে পারবেন।"
          ],
          [
            "কোন কোন টেক্সট কেস স্টাইল ব্যবহার করতে পারি?",
            "কনভার্টারটিতে UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, alternating case এবং Invert case রয়েছে।"
          ],
          [
            "Title Case কি নির্দিষ্ট কোনো স্টাইল গাইড অনুসরণ করে?",
            "না। বিল্ট-ইন স্টাইলটি স্পেস ও নির্বাচিত বিভাজক চিহ্নের পরের অক্ষর বড় হাতের করে, যার মধ্যে “of” ও “the”-এর মতো ছোট শব্দও রয়েছে। এটি কোনো নির্দিষ্ট প্রকাশনার স্টাইল গাইডের ওপর ভিত্তি করে তৈরি নয়।"
          ],
          [
            "টেক্সটকে camelCase বা snake_case-এ রূপান্তর করতে পারি?",
            "হ্যাঁ। স্টাইলের বোতামগুলো থেকে camelCase বা snake_case বেছে নিন। প্রোগ্রামিং স্টাইল স্পেস, যতিচিহ্ন ও বড় হাতের অক্ষরের স্থানে শব্দ ভাগ করে, তাই ফলাফলে অ্যাক্রোনিমগুলো পরীক্ষা করে নিন।"
          ]
        ]
      },
      "pdf-metadata-remover": {
        "faqAdd": [
          [
            "PDF থেকে মেটাডেটা কীভাবে সরাব?",
            "একটি PDF ফাইল বেছে নিন, Remove PDF metadata নির্বাচন করুন, তারপর পরিষ্কার করা কপিটি ডাউনলোড করুন। শেয়ার করার আগে ডাউনলোড করা ডকুমেন্টের প্রপার্টি পরীক্ষা করুন।"
          ],
          [
            "এই টুল PDF-এর কোন মেটাডেটা ফিল্ড পরিবর্তন করে?",
            "এটি Title, Author, Subject ও Keywords মুছে দেয়; Creator ও Producer-এর মান Quicktoolls সেট করে; Creation Date-এর মান January 1, 1970 এবং Modification Date-এর মান প্রক্রিয়াকরণের সময় সেট করে।"
          ],
          [
            "PDF মেটাডেটা সরালে কি টেক্সট গোপন করা বা অ্যাটাচমেন্ট সরানো হয়?",
            "না। এটি দৃশ্যমান পৃষ্ঠার টেক্সট, অ্যানোটেশন বা অ্যাটাচমেন্ট সরায় না এবং সম্ভাব্য সব গোপন ডেটা ফিল্ড মুছে ফেলার নিশ্চয়তা দেয় না। পৃষ্ঠার সংবেদনশীল বিষয়বস্তু সরাতে নির্দিষ্ট রিড্যাকশন প্রক্রিয়া ব্যবহার করুন।"
          ],
          [
            "এই PDF মেটাডেটা রিমুভার কি পরিচয় গোপন রাখার টুল?",
            "না। এটি শুধু সমর্থিত ডকুমেন্ট-প্রপার্টির ফিল্ড পরিবর্তন করে; পরিচয় গোপন রাখা বা PDF থেকে শনাক্তকারী সব তথ্য মুছে ফেলার নিশ্চয়তা দেয় না।"
          ]
        ]
      }
    },
    "ar": {
      "word-counter": {
        "tips": [
          "বেশিরভাগ প্রকাশনা প্ল্যাটফর্ম স্পেসসহ অক্ষর গণনা করে; জমা দেওয়ার আগে প্ল্যাটফর্মের কাউন্টার দেখে নিন।",
          "500 শব্দের একটি নিবন্ধ প্রায় এক মুদ্রিত পৃষ্ঠার সমান, আর 1000 শব্দ 12-পয়েন্ট ফন্টে প্রায় দুই পৃষ্ঠা।",
          "পড়ার সময় প্রতি মিনিটে 200 শব্দ এবং বলার সময় প্রতি মিনিটে 130 শব্দ ধরে হিসাব করা হয়; 5 মিনিটের বক্তৃতার জন্য প্রায় 650 শব্দ দরকার।"
        ],
        "faqAdd": [
          [
            "5 মিনিটের বক্তৃতার জন্য কত শব্দ দরকার?",
            "প্রতি মিনিটে প্রায় 130 শব্দের স্বচ্ছন্দ গতিতে 5 মিনিটের বক্তৃতার জন্য প্রায় 650 শব্দ দরকার। বিরতি, জোর দিয়ে বলা এবং প্রশ্নের জন্য কিছুটা সময় রাখুন।"
          ],
          [
            "অক্ষর গণনায় কি স্পেসও অন্তর্ভুক্ত?",
            "হ্যাঁ। স্পেসসহ অক্ষর গণনার বিকল্পে প্রতিটি অক্ষর, বিরামচিহ্ন এবং স্পেস গণনা করা হয়। প্ল্যাটফর্মে স্পেস বাদে অক্ষরের সীমা নির্ধারিত থাকলে স্পেস ছাড়া অক্ষর গণনা ব্যবহার করুন।"
          ],
          [
            "1000 শব্দে কত পৃষ্ঠা হয়?",
            "12-পয়েন্ট ফন্টের একটি সাধারণ নথিতে, মার্জিন ও লাইন ব্যবধানের ওপর নির্ভর করে, একক লাইন ব্যবধানে প্রায় দুই পৃষ্ঠা বা দ্বৈত লাইন ব্যবধানে চার পৃষ্ঠা হয়।"
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "একবারে একটি পরিবর্তন তুলনা করুন; বড় ধরনের পুনর্লিখনে অনেক পার্থক্য তৈরি হয়, যা পর্যালোচনা করা কঠিন।",
          "বড় হাতের ও ছোট হাতের অক্ষর বদলে যাওয়া খসড়া তুলনা করার সময় অক্ষরের কেস উপেক্ষা করার বিকল্প চালু করুন। পুনর্বিন্যাসের পর অতিরিক্ত স্পেস উপেক্ষা করুন।",
          "কোড, নীতিমালা ও তালিকার জন্য লাইন ধরে তুলনা উপযোগী; লেখা নতুনভাবে সাজানো হয়েছে কি না দেখতে শব্দ-স্তরের টুল ব্যবহার করুন।"
        ],
        "faqAdd": [
          [
            "আমি কি কোড বা JSON তুলনা করতে পারি?",
            "হ্যাঁ। দুটি বক্সের প্রতিটিতে একটি করে সংস্করণ পেস্ট করুন। কনফিগারেশন ফাইল, JSON এবং কোডের জন্য লাইন ধরে পার্থক্য দেখানো উপযোগী; তবে এটি সিনট্যাক্স বোঝে না বা স্বয়ংক্রিয়ভাবে ফরম্যাটিং উপেক্ষা করে না।"
          ],
          [
            "ছোট একটি পরিবর্তন অনেকগুলো লাইনে দেখা যাচ্ছে কেন?",
            "কারণ তুলনাটি সম্পূর্ণ লাইন ধরে করা হয়। কোনো অনুচ্ছেদ নতুনভাবে সাজানো হলে বা লাইনের শেষ বদলালে, লেখা একই রকম হলেও অনেক লাইন আলাদা দেখাতে পারে। পরিবর্তিত লাইনগুলো সতর্কভাবে পর্যালোচনা করুন।"
          ],
          [
            "লেখার আকারের কি কোনো সীমা আছে?",
            "ব্রাউজারকে দ্রুত চালু রাখতে প্রতিটি পাশের সীমা প্রায় 2000 লাইন। বড় নথি ভাগে ভাগে তুলনা করুন।"
          ]
        ]
      },
      "base64": {
        "tips": [
          "Base64 এনক্রিপশন নয়। পাসওয়ার্ড, টোকেন বা ব্যক্তিগত তথ্য সুরক্ষিত রাখতে এটি ব্যবহার করবেন না।",
          "URL-safe সংস্করণে + এবং /-এর বদলে - ও _ ব্যবহৃত হয়, যাতে কোয়েরি স্ট্রিং ও ফাইলের নামে সমস্যা এড়ানো যায়।",
          "Base64 স্ট্রিং মূল ডেটার চেয়ে প্রায় 33% বড় হয়, তাই এটি কম্প্রেশনের পদ্ধতি নয়।"
        ],
        "faqAdd": [
          [
            "Base64 স্ট্রিংয়ের শেষে = বা == থাকে কেন?",
            "এনকোড করা স্ট্রিংয়ের দৈর্ঘ্যকে চার-এর গুণিতক করতে প্যাডিং ব্যবহার করা হয়। শেষে একটি বা দুটি = থাকতে পারে; এগুলো এনকোডিংয়ের অংশ, তাই ডিকোড করার সময় রাখতে হবে।"
          ],
          [
            "আমি কি ছবি বা ফাইল ডিকোড করতে পারি?",
            "এই টুলটি টেক্সট নিয়ে কাজ করে। ছবির জন্য Base64-এ ছবি রূপান্তরের টুল ব্যবহার করুন, অথবা কোনো প্রোগ্রামিং ভাষা বা বিশেষায়িত বাইনারি টুল দিয়ে ফাইলের ডেটা ডিকোড করুন।"
          ],
          [
            "Base64 কি আরবি ও ইমোজি সমর্থন করে?",
            "হ্যাঁ। এনকোডার UTF-8 বাইটের ওপর কাজ করে, তাই এনকোড ও ডিকোড করার পর আরবি, চীনা, ইমোজি এবং অন্যান্য লেখা অক্ষত থাকে।"
          ]
        ]
      },
      "json-formatter": {
        "tips": [
          "JSON-এ প্রপার্টির নাম ও টেক্সট মানের চারপাশে ডাবল কোটেশন চিহ্ন প্রয়োজন; সিঙ্গেল কোটেশন এবং কোটেশনবিহীন কী বৈধ নয়।",
          "} বা ]-এর আগে অতিরিক্ত কমা থাকা পার্সিং ত্রুটির সবচেয়ে সাধারণ কারণগুলোর একটি।",
          "ফরম্যাটিং শুধু স্পেসের বিন্যাস বদলায়; API-তে JSON পাঠাতে বা সংক্ষিপ্তভাবে সংরক্ষণ করতে মিনিফাই ব্যবহার করুন।"
        ]
      },
      "pdf-merge": {
        "tips": [
          "ফাইল যোগ করার আগে পছন্দের ক্রম অনুযায়ী নাম দিন; বেশিরভাগ ফাইল পিকার বর্ণানুক্রমে সাজায়।",
          "মার্জ করা ফাইলটি খুলে প্রতিটি পৃষ্ঠা যাচাই না করা পর্যন্ত মূল PDF ফাইলগুলো রেখে দিন।",
          "মার্জ করলে পৃষ্ঠার আকার কমে না এবং OCR-ও করা হয় না; এসব কাজের জন্য PDF কম্প্রেসর বা OCR টুল ব্যবহার করুন।"
        ],
        "faqAdd": [
          [
            "আমি কি ভিন্ন পৃষ্ঠার আকারের PDF ফাইল মার্জ করতে পারি?",
            "হ্যাঁ। মার্জ করা নথিতে প্রতিটি পৃষ্ঠার মূল আকার ও অভিমুখ বজায় থাকে, তাই পোর্ট্রেট ও ল্যান্ডস্কেপ পৃষ্ঠা পালাক্রমে থাকতে পারে।"
          ],
          [
            "মার্জ করার পর কি ফাইলের আকার কমে?",
            "না। মার্জ করা ফাইলে সাধারণত মূল পৃষ্ঠাগুলোর একই কনটেন্ট থাকে, তাই এর আকার ইনপুট ফাইলগুলোর মোট আকারের কাছাকাছি হয়।"
          ],
          [
            "মার্জ করার পর কি পৃষ্ঠাগুলোর ক্রম বদলাতে পারি?",
            "হ্যাঁ। মার্জ করা ফাইলের পৃষ্ঠা পুনর্বিন্যাস, ঘোরানো বা মুছে ফেলতে PDF পৃষ্ঠা সাজানোর টুল ব্যবহার করুন।"
          ]
        ]
      },
      "percentage-calculator": {
        "tips": [
          "শতাংশের পরিবর্তন নতুন মানের নয়, মূল মানের সঙ্গে পার্থক্য তুলনা করে।",
          "20% ছাড়ের পর আরও 10% ছাড় দিলে মোট ছাড় 30% হয় না; প্রতিটি ছাড় বর্তমান দামের ওপর প্রয়োগ করুন।",
          "কোনো মান 80 থেকে 100-তে বাড়লে তা 25% বৃদ্ধি, 20% নয়।"
        ],
        "faqAdd": [
          [
            "শতাংশের পরিবর্তন ও শতাংশ-পয়েন্টের মধ্যে পার্থক্য কী?",
            "শতাংশের পরিবর্তনে দুটি মানের তুলনা শুরুর মানের সাপেক্ষে করা হয়। শতাংশ-পয়েন্ট দুটি শতাংশের গাণিতিক পার্থক্য বোঝায়; যেমন 10% থেকে 12%-এ বৃদ্ধি মানে 2 শতাংশ-পয়েন্ট বৃদ্ধি।"
          ],
          [
            "কোনো সংখ্যার শতাংশ কীভাবে হিসাব করব?",
            "সংখ্যাটিকে শতাংশ দিয়ে গুণ করে 100 দিয়ে ভাগ করুন। যেমন, 80-এর 15% = 80 × 15 ÷ 100 = 12।"
          ],
          [
            "ছাড়ের আগের মূল দাম কীভাবে বের করব?",
            "বিক্রয়মূল্যকে (1 − ছাড়ের হার) দিয়ে ভাগ করুন। কোনো পণ্যের 25% ছাড়ের পর দাম 60 ডলার হলে, মূল দাম 60 ÷ 0.75 = 80 ডলার।"
          ]
        ]
      }
    },
    "es": {
      "word-counter": {
        "tips": [
          "বেশিরভাগ প্ল্যাটফর্ম স্পেসসহ অক্ষর গণনা করে; জমা দেওয়ার আগে তাদের নিজস্ব কাউন্টার দেখে নিন।",
          "৫০০ শব্দের একটি নিবন্ধ মুদ্রিত পাতায় প্রায় এক পৃষ্ঠা জায়গা নেয়, আর ১২ পয়েন্টে ১,০০০ শব্দে প্রায় দুই পৃষ্ঠা লাগে।",
          "পড়ার সময় প্রতি মিনিটে ২০০ শব্দ এবং বলার সময় প্রতি মিনিটে ১৩০ শব্দ ধরে হিসাব করা হয়; ৫ মিনিটের বক্তৃতার জন্য প্রায় ৬৫০ শব্দ দরকার।"
        ],
        "faqAdd": [
          [
            "৫ মিনিটের বক্তৃতার জন্য কত শব্দ দরকার?",
            "প্রতি মিনিটে প্রায় ১৩০ শব্দের স্বচ্ছন্দ গতিতে ৫ মিনিটের বক্তৃতার জন্য প্রায় ৬৫০ শব্দ দরকার। বিরতি ও প্রশ্নের জন্য কিছুটা সময় রাখুন।"
          ],
          [
            "কাউন্টারে কি স্পেসও অন্তর্ভুক্ত হয়?",
            "হ্যাঁ। স্পেসসহ অক্ষর গণনার সময় প্রতিটি বর্ণ, বিরামচিহ্ন এবং স্পেস ধরা হয়। প্ল্যাটফর্মে স্পেস ছাড়া অক্ষরের সীমা দেওয়া থাকলে সেই বিকল্পটি ব্যবহার করুন।"
          ],
          [
            "১,০০০ শব্দে কত পৃষ্ঠা হয়?",
            "মার্জিন ও লাইন ব্যবধানের ওপর নির্ভর করে, সাধারণ ১২ পয়েন্টের ডকুমেন্টে একক লাইন ব্যবধানে প্রায় দুই পৃষ্ঠা বা দ্বিগুণ লাইন ব্যবধানে চার পৃষ্ঠা হয়।"
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "একবারে একটি পরিবর্তন তুলনা করুন; বড় ধরনের পুনর্লিখনে অনেক পার্থক্য দেখা যায়, যা পর্যালোচনা করা কঠিন।",
          "শুধু বড় হাতের ও ছোট হাতের অক্ষরের ব্যবহার বদলালে বড়-ছোট হাতের অক্ষর উপেক্ষা করুন চালু করুন; আর টেক্সটের ফরম্যাট বদলালে অতিরিক্ত স্পেস উপেক্ষা করুন চালু করুন।",
          "কোড, নীতিমালা এবং তালিকার জন্য লাইন ধরে তুলনা করা উপযোগী; পুনর্লিখিত গদ্যের ক্ষেত্রে শব্দ-স্তরের টুল ব্যবহার করুন।"
        ],
        "faqAdd": [
          [
            "আমি কি কোড বা JSON তুলনা করতে পারি?",
            "হ্যাঁ। প্রতিটি সংস্করণ একটি করে প্যানেলে পেস্ট করুন। কনফিগারেশন ফাইল, JSON এবং কোডের জন্য লাইন ধরে তুলনা করা উপযোগী, তবে এটি সিনট্যাক্স বোঝে না বা স্বয়ংক্রিয়ভাবে ফরম্যাট উপেক্ষা করে না।"
          ],
          [
            "ছোট একটি পরিবর্তনে এতগুলো লাইন কেন দেখায়?",
            "তুলনা সম্পূর্ণ লাইন ধরে করা হয়। কোনো অনুচ্ছেদের লাইন ভেঙে গেলে বা লাইন-শেষের ধরন বদলালে, টেক্সট একই রকম হলেও অনেক লাইন আলাদা বলে মনে হতে পারে।"
          ],
          [
            "আকারের কোনো সীমা আছে কি?",
            "ব্রাউজার দ্রুত রাখতে প্রতিটি পাশের সীমা প্রায় 2.000 লাইনে নির্ধারিত। বড় ডকুমেন্টের ক্ষেত্রে অংশ ভাগ করে তুলনা করুন।"
          ]
        ]
      },
      "base64": {
        "tips": [
          "Base64 এনক্রিপশন নয়। পাসওয়ার্ড, টোকেন বা ব্যক্তিগত তথ্য সুরক্ষিত রাখতে এটি ব্যবহার করবেন না।",
          "URL-safe ভ্যারিয়েন্টে + এবং /-এর বদলে - ও _ ব্যবহৃত হয়, ফলে কোয়েরি স্ট্রিং ও ফাইলের নামে সমস্যা এড়ানো যায়।",
          "Base64 স্ট্রিং মূল ডেটার তুলনায় প্রায় 33% দীর্ঘ হয়, তাই এটি ডেটা সংকুচিত করে না।"
        ],
        "faqAdd": [
          [
            "আমার Base64 স্ট্রিংয়ের শেষে = বা == কেন থাকে?",
            "প্যাডিংয়ের ফলে এনকোড করা দৈর্ঘ্য চার-এর গুণিতক হয়। শেষে একটি বা দুটি = থাকতে পারে; এগুলো এনকোডিংয়ের অংশ এবং ডিকোড করার সময় রাখতে হবে।"
          ],
          [
            "আমি কি ছবি বা ফাইল ডিকোড করতে পারি?",
            "এই টুলটি টেক্সট নিয়ে কাজ করে। ছবির জন্য ছবি-থেকে-Base64 কনভার্টার ব্যবহার করুন, অথবা কোনো প্রোগ্রামিং ভাষা কিংবা বিশেষায়িত টুল দিয়ে বাইনারি ডেটা ডিকোড করুন।"
          ],
          [
            "Base64 কি আরবি ও ইমোজি সমর্থন করে?",
            "হ্যাঁ। এনকোডার UTF-8 বাইট নিয়ে কাজ করে, তাই আরবি, চীনা, ইমোজি এবং অন্যান্য Unicode টেক্সট এনকোড ও ডিকোড—দুই ধাপেই অক্ষত থাকে।"
          ]
        ]
      },
      "json-formatter": {
        "tips": [
          "JSON-এ প্রপার্টির নাম ও টেক্সট মানের জন্য ডাবল কোটেশন মার্ক আবশ্যক; সিঙ্গেল কোটেশন মার্ক এবং কোটেশন ছাড়া কী বৈধ নয়।",
          "} বা ]-এর আগে অতিরিক্ত কমা থাকা পার্সিং ত্রুটির সবচেয়ে সাধারণ কারণগুলোর একটি।",
          "ফরম্যাট করলে শুধু স্পেস বদলায়; API-তে JSON পাঠানোর সময় বা কমপ্যাক্টভাবে সংরক্ষণ করার সময় Minify ব্যবহার করুন।"
        ]
      },
      "pdf-merge": {
        "tips": [
          "ফাইল যোগ করার আগে পছন্দের ক্রমানুসারে নাম দিন; বেশিরভাগ ফাইল পিকার সেগুলো বর্ণানুক্রমে সাজায়।",
          "মার্জ করা ফাইলটি খুলে সব পৃষ্ঠা পরীক্ষা না করা পর্যন্ত মূল PDF ফাইলগুলো রেখে দিন।",
          "মার্জ করলে ফাইল সংকুচিত হয় না বা OCR প্রয়োগ হয় না; এসব কাজের জন্য PDF কম্প্রেসর বা OCR টুল ব্যবহার করুন।"
        ],
        "faqAdd": [
          [
            "ভিন্ন পৃষ্ঠার আকারের PDF কি একসঙ্গে মার্জ করা যায়?",
            "হ্যাঁ। মার্জ করা ডকুমেন্টে প্রতিটি পৃষ্ঠার আকার ও অভিমুখ অপরিবর্তিত থাকে, তাই এতে পোর্ট্রেট ও ল্যান্ডস্কেপ পৃষ্ঠা পর্যায়ক্রমে থাকতে পারে।"
          ],
          [
            "ফাইল মার্জ করলে কি আকার কমে?",
            "না। মার্জ করা ফাইলে সাধারণত মূল ফাইলগুলোর একই কনটেন্ট থাকে, তাই এর আকার ইনপুট ফাইলগুলোর মোট আকারের কাছাকাছি হয়।"
          ],
          [
            "মার্জ করার পর কি পৃষ্ঠাগুলোর ক্রম বদলানো যায়?",
            "হ্যাঁ। মার্জ করা ফাইলের পৃষ্ঠা নতুন করে সাজাতে, ঘোরাতে বা মুছতে Organize PDF Pages টুল ব্যবহার করুন।"
          ]
        ]
      },
      "percentage-calculator": {
        "tips": [
          "শতকরা পরিবর্তন নতুন মানের সঙ্গে নয়, মূল মানের সঙ্গে পার্থক্য তুলনা করে।",
          "২০% ছাড়ের পর আরও ১০% ছাড় দিলে মোট ৩০% হয় না; প্রতিবারের ছাড় বর্তমান দামের ওপর প্রয়োগ করুন।",
          "কোনো মান 80 থেকে 100 হলে বৃদ্ধি 25%, 20% নয়।"
        ],
        "faqAdd": [
          [
            "শতকরা পরিবর্তন এবং পার্সেন্টেজ পয়েন্টের মধ্যে পার্থক্য কী?",
            "শতকরা পরিবর্তন প্রাথমিক মানের সাপেক্ষে দুটি মানের তুলনা করে। পার্সেন্টেজ পয়েন্ট দুটি শতকরা হারের গাণিতিক পার্থক্য বোঝায়; যেমন, 10% থেকে 12% হলে তা 2 পার্সেন্টেজ পয়েন্ট।"
          ],
          [
            "কোনো সংখ্যার শতকরা হার কীভাবে বের করব?",
            "সংখ্যাটিকে শতকরা হার দিয়ে গুণ করে 100 দিয়ে ভাগ করুন। যেমন, 80-এর 15% হলো 80 × 15 ÷ 100 = 12।"
          ],
          [
            "ছাড় দেওয়ার আগের মূল দাম কীভাবে বের করব?",
            "ছাড়ের হারকে 1 থেকে বিয়োগ করে, ছাড়ের পরের দামকে সেই মান দিয়ে ভাগ করুন। কোনো পণ্যের 25% ছাড়ের পর দাম 60 $ হলে, মূল দাম 60 ÷ 0,75 = 80 $।"
          ]
        ]
      }
    }
  },
  "ur": {
    "en": {
      "word-counter": {
        "tips": [
          "زیادہ تر پبلشنگ پلیٹ فارمز اسپیس سمیت حروف شمار کرتے ہیں؛ متن جمع کرانے سے پہلے پلیٹ فارم کا اپنا کاؤنٹر ضرور دیکھیں۔",
          "500 الفاظ کا مضمون تقریباً ایک مطبوعہ صفحے کے برابر ہوتا ہے، جبکہ 12 پوائنٹ فونٹ میں 1,000 الفاظ تقریباً دو صفحات پر آتے ہیں۔",
          "پڑھنے کا وقت 200 الفاظ فی منٹ اور بولنے کا وقت 130 الفاظ فی منٹ کے حساب سے نکالا جاتا ہے، اس لیے 5 منٹ کی تقریر میں تقریباً 650 الفاظ ہوتے ہیں۔"
        ],
        "faqAdd": [
          [
            "5 منٹ کی تقریر میں کتنے الفاظ ہونے چاہییں؟",
            "تقریباً 130 الفاظ فی منٹ کی آرام دہ رفتار سے، 5 منٹ کی تقریر میں لگ بھگ 650 الفاظ ہوتے ہیں۔ وقفوں، زور دے کر بولنے اور سوالات کے لیے بھی وقت رکھیں۔"
          ],
          [
            "کیا حروف کی گنتی میں اسپیس شامل ہوتے ہیں؟",
            "جی ہاں۔ اسپیس سمیت حروف کی گنتی میں ہر حرف، رموزِ اوقاف اور اسپیس شامل ہوتا ہے۔ جب کوئی فارم یا سوشل پلیٹ فارم اسپیس کے بغیر حروف کی حد بتائے تو وہی اختیار استعمال کریں۔"
          ],
          [
            "1,000 الفاظ کتنے صفحات کے برابر ہوتے ہیں؟",
            "معیاری 12 پوائنٹ دستاویز میں، مارجن اور سطروں کے درمیانی فاصلے کے لحاظ سے، سنگل اسپیسنگ پر تقریباً دو اور ڈبل اسپیسنگ پر چار صفحات۔"
          ]
        ]
      },
      "text-diff": {
        "tips": [
          "ہر بار ایک تبدیلی کا موازنہ کریں؛ بڑی بازنویسی سے فرق کی بہت سی سطریں بنیں گی جن کا جائزہ لینا مشکل ہوتا ہے۔",
          "جب صرف بڑے اور چھوٹے حروف میں فرق ہو تو Ignore case فعال کریں، اور متن کی فارمیٹنگ بدلی ہو تو Ignore extra spaces فعال کریں۔",
          "کوڈ، پالیسیوں اور فہرستوں کے لیے سطر بہ سطر موازنہ بہتر ہے؛ نثر کی بازنویسی کے لیے لفظی موازنہ کرنے والا ٹول استعمال کریں۔"
        ],
        "faqAdd": [
          [
            "کیا میں اس ٹول سے کوڈ یا JSON کا موازنہ کر سکتا ہوں؟",
            "جی ہاں۔ ہر ورژن کو الگ پینل میں چسپاں کریں۔ سطر بہ سطر منظر کنفیگریشن فائلوں، JSON اور سورس کوڈ کے لیے مفید ہے، لیکن یہ نحو کو نہیں سمجھتا اور نہ ہی خودکار طور پر فارمیٹنگ کو نظرانداز کرتا ہے۔"
          ],
          [
            "معمولی ترمیم سے اتنی سطریں تبدیل شدہ کیوں دکھائی دیتی ہیں؟",
            "فرق کا موازنہ پوری سطروں کی بنیاد پر ہوتا ہے۔ اگر پیراگراف کی سطری ترتیب بدلے یا لائن کے اختتام تبدیل ہوں تو عبارت ملتی جلتی ہونے کے باوجود کئی سطریں مختلف دکھائی دے سکتی ہیں۔ تبدیل شدہ سطروں کا غور سے جائزہ لیں۔"
          ],
          [
            "کیا متن کے حجم کی کوئی حد ہے؟",
            "براؤزر کو تیز رفتار رکھنے کے لیے ہر طرف تقریباً 2,000 سطروں کی حد ہے۔ بڑی دستاویزات کا الگ الگ حصوں میں موازنہ کریں۔"
          ]
        ]
      },
      "base64": {
        "tips": [
          "Base64 خفیہ کاری نہیں ہے۔ اسے پاس ورڈز، ٹوکنز یا ذاتی معلومات محفوظ کرنے کے لیے استعمال نہ کریں۔",
          "URL-safe Base64 میں + اور / کی جگہ - اور _ آتے ہیں، جس سے کوئری اسٹرنگز اور فائل ناموں میں مسائل سے بچا جا سکتا ہے۔",
          "Base64 اسٹرنگ اصل بائٹس کے مقابلے میں تقریباً 33% لمبی ہوتی ہے، اس لیے یہ ڈیٹا کو دبانے کا طریقہ نہیں ہے۔"
        ],
        "faqAdd": [
          [
            "میری Base64 اسٹرنگ کے آخر میں = یا == کیوں آتا ہے؟",
            "پیڈنگ سے انکوڈ شدہ لمبائی چار کے مضرب میں آ جاتی ہے۔ آخر میں ایک یا دو = ہو سکتے ہیں؛ یہ انکوڈنگ کا حصہ ہیں اور ڈی کوڈ کرتے وقت انہیں برقرار رکھنا چاہیے۔"
          ],
          [
            "کیا میں کسی تصویر یا فائل سے Base64 ڈی کوڈ کر سکتا ہوں؟",
            "یہ ٹول متن پر کام کرتا ہے۔ تصاویر کے لیے Image to Base64 کنورٹر استعمال کریں، یا فائل کا ڈیٹا کسی پروگرامنگ زبان یا مخصوص بائنری ٹول سے ڈی کوڈ کریں۔"
          ],
          [
            "کیا Base64 عربی اور ایموجی کو سپورٹ کرتا ہے؟",
            "جی ہاں۔ انکوڈر UTF-8 بائٹس پر کام کرتا ہے، اس لیے عربی، چینی، ایموجی اور دیگر یونیکوڈ متن کو انکوڈ اور ڈی کوڈ کرنے کے بعد بھی درست رہتے ہیں۔"
          ]
        ]
      },
      "json-formatter": {
        "tips": [
          "JSON میں پراپرٹی کے ناموں اور متنی قدروں کے گرد ڈبل کوٹس ضروری ہیں؛ سنگل کوٹس اور بغیر کوٹس کیز درست نہیں ہوتیں۔",
          "} یا ] سے پہلے اضافی کوما پارس کی خرابی کی عام وجہ ہے۔",
          "فارمیٹنگ صرف وائٹ اسپیس بدلتی ہے؛ JSON کو API پر بھیجتے یا مختصر صورت میں محفوظ کرتے وقت Minify استعمال کریں۔"
        ]
      },
      "pdf-merge": {
        "tips": [
          "فائلیں شامل کرنے سے پہلے ان کے نام مطلوبہ ترتیب کے مطابق رکھیں؛ زیادہ تر فائل سلیکٹر انہیں حروفِ تہجی کے لحاظ سے ترتیب دیتے ہیں۔",
          "اصل PDFs اس وقت تک محفوظ رکھیں جب تک ضم شدہ فائل کھول کر ہر صفحہ چیک نہ کر لیں۔",
          "ضم کرنے سے صفحات کمپریس یا ان پر OCR نہیں ہوتا؛ ان کاموں کے لیے PDF compressor یا OCR ٹول استعمال کریں۔"
        ],
        "faqAdd": [
          [
            "کیا مختلف سائز کے صفحات والی PDFs ضم کی جا سکتی ہیں؟",
            "جی ہاں۔ ضم شدہ دستاویز ہر صفحے کا اصل سائز اور رخ برقرار رکھتی ہے، اس لیے پورٹریٹ اور لینڈاسکیپ صفحات باری باری آ سکتے ہیں۔"
          ],
          [
            "کیا ضم کرنے سے فائل کا سائز کم ہوتا ہے؟",
            "نہیں۔ ضم شدہ فائل میں عموماً ماخذ فائلوں کے صفحات کا وہی مواد ہوتا ہے، اس لیے اس کا سائز ان پٹ فائلوں کے مجموعی حجم کے قریب ہوتا ہے۔"
          ],
          [
            "کیا ضم کرنے کے بعد صفحات کی ترتیب بدل سکتا ہوں؟",
            "جی ہاں۔ ضم شدہ فائل میں صفحات کی ترتیب بدلنے، گھمانے یا ہٹانے کے لیے Organize PDF Pages ٹول استعمال کریں۔"
          ]
        ]
      }
    },
    "date-calculator": {
      "faqAdd": [
        [
          "Date Calculator دو تاریخوں کے درمیان دن کیسے شمار کرتا ہے؟",
          "ڈیفالٹ طور پر یہ گزرتے ہوئے کیلنڈر دن دکھاتا ہے۔ دونوں تاریخوں کو شمار کرنے کے لیے Include both the start and end day منتخب کریں؛ اس سے ایک دن کا اضافہ ہو جائے گا۔"
        ],
        [
          "آج سے 30 دن بعد کی تاریخ کیسے نکالوں؟",
          "آج کی تاریخ کو آغاز کی تاریخ منتخب کریں اور جمع یا تفریق والے پینل کے Days خانے میں 30 درج کریں۔ نتیجے میں تاریخ اور ہفتے کا دن دکھائی دے گا۔"
        ]
      ]
    }
  }
});
