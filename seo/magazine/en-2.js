"use strict";
// Batch 2: 5 Image Guides + 1 Developer Guide (Articles 7-12)
module.exports = [
  {
    slug: "convert-iphone-heic-photos-to-jpg-windows",
    toolId: "heic-to-jpg",
    category: "image",
    keyword: "convert iphone heic to jpg on windows",
    intent: "Problem-solving / How-to",
    title: "How to Convert iPhone HEIC Photos to JPG on Windows",
    metaTitle: "Convert iPhone HEIC to JPG on Windows (Free) | Quicktoolls",
    meta: "Convert iPhone HEIC and HEIF photos to universal JPG on Windows 11 or any browser. Batch convert up to 20 photos privately with zero cloud uploads.",
    quickAnswer: "To convert iPhone HEIC photos to JPG on Windows without buying the Microsoft Store HEVC extension, open a local browser-based converter, drop in up to 20 .heic files, choose Balanced (88%) quality, and download the standard JPGs individually or as a ZIP. Your photos decode directly on your device via WebAssembly and never leave your computer.",
    intro: "Apple iPhones capture photos in HEIC (High Efficiency Image Container) by default to save storage space, which works seamlessly inside the Apple ecosystem. The friction starts the moment you transfer those pictures to a Windows 10 or Windows 11 PC—or try to attach them to a government portal (such as USCIS, GOV.UK, IRCC, or myGov), a job application, or an older desktop editor that rejects .heic files outright. Instead of paying for codec extensions or uploading family photos to an unknown server, you can batch-convert up to 20 HEIC photos to universal JPG directly in your browser.",
    sections: [
      {
        h2: "Why Windows 11 and Web Portals Reject HEIC Files",
        p: [
          "HEIC relies on the HEVC (H.265) compression standard, which carries patent licensing fees. Because Microsoft does not bundle the paid HEVC Video Extension on every Windows installation, Windows 11 Photos often displays a prompt asking you to buy a codec from the Microsoft Store before it can even preview an iPhone image.",
          "Web forms face a similar compatibility gap. Most banking, visa, university, and HR portals across the US, UK, Canada, and Australia whitelist only .jpg, .jpeg, and .png uploads. Converting your images with [Quicktoolls HEIC to JPG Converter](/tools/heic-to-jpg/) produces standard JPEG files that open reliably in every operating system, email client, CMS, and print kiosk."
        ],
        callout: {
          label: "Privacy note",
          text: "Passport scans, ID photos, and family pictures should never be sent to third-party conversion servers. Local WebAssembly decoding processes every byte inside your browser tab with zero network uploads."
        }
      },
      {
        h2: "Step-by-Step: Batch Convert HEIC to JPG Privately",
        steps: [
          "Open Quicktoolls HEIC to JPG Converter in Chrome, Edge, Firefox, or Safari on your Windows PC.",
          "Drag up to 20 .heic or .heif photos (up to 30 MB each) from File Explorer into the upload area.",
          "Pick your output quality preset: Smaller file (78%) for strict form limits, Balanced (88%) for everyday sharing and web uploads, or High quality (94%) for printing.",
          "Click Convert HEIC to JPG. The local WebAssembly decoder converts each file on your device in seconds.",
          "Download individual JPGs or click Download all JPGs (ZIP) to save the entire batch at once."
        ],
        p: [
          "If a government or job portal also enforces a strict file-size cap after conversion, run the exported JPG through [Compress Image to 100KB](/tools/compress-image-to-100kb/) or shrink its dimensions with Image Resizer by Pixels before uploading."
        ]
      },
      {
        h2: "HEIC vs. JPG: Quick Comparison",
        table: {
          headers: ["Feature", "HEIC (.heic / .heif)", "JPG (.jpg / .jpeg)"],
          rows: [
            ["Typical file size", "30–50% smaller than JPG", "Slightly larger, easily compressed"],
            ["Windows 10/11 support", "Requires HEIF + HEVC extensions", "Native 100% support out of the box"],
            ["Web portals & forms", "Frequently rejected on upload", "Accepted universally"],
            ["Color & bit depth", "Supports 10-bit and Live Photos", "8-bit standard sRGB"],
            ["Best for", "Saving iPhone storage", "Uploading, emailing, and printing"]
          ]
        }
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        sub: [
          {
            h3: "iPhone USB Transfers Still Export HEIC to Windows",
            p: [
              "Many Windows users assume plugging an iPhone in via USB automatically converts photos. It only does so when iOS transfer conversion is enabled. On your iPhone, open Settings → Photos, scroll to Transfer to Mac or PC, and select Automatic instead of Keep Originals.",
              "If you want your iPhone camera to shoot JPG directly from now on, go to Settings → Camera → Formats and switch from High Efficiency to Most Compatible. Keep in mind that Most Compatible uses roughly twice as much iPhone storage and disables certain ProRAW or high-frame-rate video modes."
            ]
          },
          {
            h3: "Windows 11 Photos Asks for Paid HEVC Extensions",
            p: [
              "Even when you install the free HEIF Image Extensions from the Microsoft Store, Windows still refuses to open HEIC images without the separate HEVC Video Extensions package. Converting the files to JPG in your browser bypasses both extensions permanently and ensures anyone you email the photos to can open them too."
            ]
          },
          {
            h3: "Cloud-Downloaded Files Fail Because They Are Actually AVIF or WebP",
            p: [
              "Photos saved from messaging apps, iCloud web exports, or modern websites sometimes arrive as .avif rather than .heic. If a file will not decode as HEIC, check its extension in File Explorer (View → Show → File name extensions). For .avif downloads, follow our [AVIF to JPG compatibility guide](/articles/convert-avif-images-to-jpg-for-compatibility/) or use the AVIF to JPG Converter."
            ]
          }
        ],
        callout: {
          label: "Practical tip",
          text: "If your converted JPG looks slightly rotated in an older Windows viewer, open it once in a modern browser or run it through a pixel resizer to bake the EXIF orientation into the pixel grid."
        }
      }
    ],
    faq: [
      ["Are my personal iPhone photos uploaded to a cloud server?", "No. Quicktoolls runs the HEIC decoder locally in your browser using WebAssembly, so your photos stay on your Windows PC and never touch an external server."],
      ["Can I convert multiple HEIC photos to JPG at once?", "Yes. You can select up to 20 HEIC or HEIF files (up to 30 MB each) in a single batch and download them individually or together inside one ZIP archive."],
      ["Does converting HEIC to JPG reduce photo quality?", "At Balanced (88%) or High quality (94%), visual differences are virtually invisible to the human eye while keeping file sizes reasonable for email and web uploads."],
      ["Will converting HEIC to JPG keep my photo dimensions intact?", "Yes. The converter preserves the original pixel width and height of your iPhone photo unless you choose to resize it separately afterwards."],
      ["Does this converter work on Mac, Chromebook, and Android too?", "Yes. Because it runs in standard WebAssembly inside your browser, it works identically on Windows, macOS, ChromeOS, Linux, and mobile devices."]
    ],
    relatedTools: ["image-resizer", "compress-image-to-100kb", "avif-to-jpg"],
    relatedArticles: ["convert-avif-images-to-jpg-for-compatibility", "resize-photos-for-websites-without-losing-quality"],
    sources: [
      { label: "Apple Support — Using HEIF/HEVC Media on Apple Devices", url: "https://support.apple.com/en-us/116944" }
    ],
    conclusion: "Stop fighting Windows codec prompts and rejected upload forms. Open Quicktoolls HEIC to JPG Converter to batch-convert your iPhone photos to universal JPG privately in seconds."
  },
  {
    slug: "convert-avif-images-to-jpg-for-compatibility",
    toolId: "avif-to-jpg",
    category: "image",
    keyword: "convert avif to jpg online",
    intent: "Problem-solving / How-to",
    title: "How to Convert AVIF Images to JPG for Any App or Site",
    metaTitle: "Convert AVIF to JPG Online Free & Privately | Quicktoolls",
    meta: "Downloaded a .avif web image that Photoshop, Word, or your CMS rejects? Convert AVIF to standard JPG instantly and privately in your browser.",
    quickAnswer: "To convert an AVIF image to JPG, open a local browser-based AVIF to JPG converter, drop in your .avif file, set JPEG quality between 85% and 92%, and download the output. Because modern browsers decode AVIF natively, conversion happens locally in milliseconds with no file uploads and fills transparent areas with clean white.",
    intro: "Major news sites, Shopify storefronts, and cloud CDNs increasingly deliver images in AVIF format because it cuts page weight dramatically compared with JPEG. The snag appears the moment you right-click and save an image to your computer, only to find that Microsoft Word, PowerPoint, older Adobe Photoshop builds, Canva imports, or Etsy listing forms refuse to open .avif files. Converting AVIF to standard JPG fixes compatibility immediately without installing plugins.",
    sections: [
      {
        h2: "Why Downloaded Web Images Save as .avif",
        p: [
          "AVIF (AV1 Image File Format) uses the royalty-free AV1 video codec to pack sharp photos into files that are often 40–50% smaller than equivalent JPEGs. CDNs such as Cloudflare, Fastly, and Shopify's image pipeline inspect your browser's Accept header and automatically serve AVIF to Chrome, Edge, Firefox, and Safari.",
          "While browsers render AVIF seamlessly, desktop software lags behind. Office suites, print labs, legacy CMS uploaders, and email marketing tools still expect standard JPEG or PNG files. Converting with [Quicktoolls AVIF to JPG Converter](/tools/avif-to-jpg/) bridges that gap in one click."
        ]
      },
      {
        h2: "Step-by-Step: Convert AVIF to JPG Locally",
        steps: [
          "Open Quicktoolls AVIF to JPG Converter in any modern desktop or mobile browser.",
          "Drag your .avif file into the drop zone or click to browse your Downloads folder.",
          "Set the JPG quality slider—85% to 92% preserves crisp text and product detail without bloated file sizes.",
          "Click Convert to JPG. Your browser decodes the AVIF natively on an HTML5 canvas with zero server uploads.",
          "Check the live preview and click Download JPG to save your ready-to-use image."
        ],
        callout: {
          label: "Practical tip",
          text: "Need to publish the image back on your own website? Convert to JPG for desktop editing, or use PNG to WebP when you want small web assets with broad browser support."
        }
      },
      {
        h2: "AVIF vs. WebP vs. JPG: Which Format Should You Use?",
        table: {
          headers: ["Format", "File Size", "Transparency", "Desktop & App Support"],
          rows: [
            ["AVIF (.avif)", "Smallest (best compression)", "Yes (alpha channel)", "Strong in browsers; patchy in desktop apps"],
            ["WebP (.webp)", "25–35% smaller than JPG", "Yes (alpha channel)", "Universal in browsers; mixed in Office/print"],
            ["JPG (.jpg)", "Moderate, widely optimized", "No (filled with white)", "100% universal across every app & platform"]
          ]
        },
        p: [
          "If you are optimizing images for your own blog or storefront rather than inserting them into Word or PowerPoint, check our guide on [how to resize photos for websites without losing quality](/articles/resize-photos-for-websites-without-losing-quality/) and consider exporting to WebP via [PNG to WebP Converter](/tools/png-to-webp/) or resizing directly with Image Resizer by Pixels."
        ],
        bullets: [
          "PowerPoint, Word, and Google Docs decks: convert AVIF to JPG at 88–90% quality so slides stay lightweight and print cleanly.",
          "Etsy, eBay, and Amazon product sheets: convert supplier AVIF shots to JPG so transparent backgrounds fill with crisp white.",
          "Photoshop CS6 / older Elements or GIMP builds: convert to JPG (or PNG for lossless edits) before importing layers."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        sub: [
          {
            h3: "Renaming .avif to .jpg Breaks the File",
            p: [
              "A frequent shortcut people try in Windows File Explorer or macOS Finder is simply changing the file extension from .avif to .jpg. That does not convert the image data—it only tricks the operating system until PowerPoint, Word, or Photoshop throws a 'corrupted file' or 'unsupported marker' error. Always decode and re-encode the pixels properly."
            ]
          },
          {
            h3: "Transparent Product Cutouts Turn Black in Poor Converters",
            p: [
              "AVIF supports alpha transparency, whereas JPEG does not. Basic command-line conversions sometimes composite transparent backgrounds over black, ruining e-commerce product shots. Quicktoolls fills transparent regions with clean white automatically so product photos drop neatly onto PowerPoint slides, Word documents, and marketplace listings."
            ]
          },
          {
            h3: "Browser Cannot Decode an AVIF File or File Is Actually HEIC",
            p: [
              "If conversion fails, confirm your browser is up to date—Chrome 85+, Firefox 93+, Edge 121+, and Safari 16+ all include native AVIF decoding. Also verify the image did not originate from an iPhone camera; Apple photos use .heic rather than .avif and need the HEIC to JPG Converter instead."
            ]
          }
        ],
        callout: {
          label: "Watch out",
          text: "Converting an already heavily compressed AVIF at 100% JPEG quality will not restore lost detail—it only inflates the file size. Stick to 88–92% for the best balance of sharpness and weight."
        }
      }
    ],
    faq: [
      ["What happens to transparent areas when converting AVIF to JPG?", "Because JPEG does not support transparency, transparent pixels are composited onto a clean white background automatically instead of turning black."],
      ["Does AVIF to JPG conversion work offline after the page loads?", "Yes. The converter uses your browser's built-in AVIF decoder and HTML5 canvas locally, so no image data is ever sent to a remote server."],
      ["Why did Photoshop or PowerPoint refuse to open my saved web image?", "Many websites automatically serve AVIF to modern browsers even when the URL looks like a JPEG. Older versions of Photoshop, Word, PowerPoint, and CMS uploaders do not include AVIF importers, so converting to JPG makes them compatible."],
      ["Can I resize the converted JPG to exact website dimensions?", "Yes. After saving your JPG, open Image Resizer by Pixels to set an exact maximum width or height without distorting the aspect ratio."],
      ["Is it better to convert AVIF to JPG or PNG?", "Choose JPG (88–92% quality) for photographs, product shots, and presentations to keep file sizes manageable. Choose PNG only if you need to preserve transparent backgrounds or sharp UI screenshots."]
    ],
    relatedTools: ["heic-to-jpg", "png-to-webp", "image-resizer"],
    relatedArticles: ["convert-iphone-heic-photos-to-jpg-windows", "resize-photos-for-websites-without-losing-quality"],
    sources: [
      { label: "MDN Web Docs — Image File Type & Format Guide (AVIF)", url: "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types#avif_image" }
    ],
    conclusion: "Never let an unopenable .avif download stall a presentation or listing again. Convert any AVIF image to universal JPG privately in seconds with Quicktoolls AVIF to JPG Converter."
  },
  {
    slug: "resize-photos-for-websites-without-losing-quality",
    toolId: "image-resizer",
    category: "image",
    keyword: "resize image for web without losing quality",
    intent: "Practical / Web Performance",
    title: "How to Resize Photos for Websites Without Losing Quality",
    metaTitle: "Resize Photos for Web Without Losing Quality | Quicktoolls",
    meta: "Resize photos to exact web pixel dimensions for Shopify, WordPress, and blogs. Improve Core Web Vitals (LCP) with WebP, JPG, or PNG privately.",
    quickAnswer: "To resize a photo for a website without losing visible quality, scale it down once from the original file to the exact maximum width your layout displays (typically 1200 px for blog images and 1600–1920 px for full-width heroes), lock the aspect ratio, and export as WebP or JPG at 80–85% quality.",
    intro: "Uploading a raw 4000×3000 smartphone photo directly to WordPress, Shopify, Squarespace, or Etsy routinely adds 3 to 5 MB of dead weight to a single page. That oversized file slows down mobile visitors on cellular networks, drags down Google's Largest Contentful Paint (LCP) Core Web Vital, and lowers conversion rates. Resizing photos to the exact pixel dimensions your layout actually renders keeps visuals razor-sharp while cutting file size by 70–90%.",
    sections: [
      {
        h2: "Recommended Pixel Dimensions for Common Web Layouts",
        p: [
          "The right pixel target depends on where the image sits in your layout—and whether you want crisp rendering on high-DPI (Retina) screens. Use the benchmarks below as a practical starting point for US, UK, Canadian, and Australian e-commerce and publishing platforms:"
        ],
        table: {
          headers: ["Placement", "Recommended Width", "Aspect Ratio", "Best Format & Quality"],
          rows: [
            ["Full-width hero banner", "1600–1920 px", "16:9", "WebP or JPG (80–85%)"],
            ["Blog post content image", "1200 px", "16:9 or 4:3", "WebP or JPG (82%)"],
            ["Shopify / Etsy product photo", "1000–1500 px", "1:1 or 4:5", "WebP or JPG (85%)"],
            ["Open Graph / social preview", "1200 × 630 px", "1.91:1", "JPG or PNG"],
            ["Author avatar / profile", "400 × 400 px", "1:1", "WebP or PNG"]
          ]
        },
        callout: {
          label: "Practical tip",
          text: "For hero images that determine your page's LCP score, aim to keep the final resized file under 150–200 KB in WebP format and avoid lazy-loading the above-the-fold hero."
        }
      },
      {
        h2: "Step-by-Step: Resize Images in Pixels Locally",
        steps: [
          "Open [Quicktoolls Image Resizer by Pixels](/tools/image-resizer/) and drop in your full-resolution original photo.",
          "Enter your target Maximum width (for example, 1200 for a blog article) and leave Maximum height blank to scale proportionally—or set both to fit inside a strict bounding box.",
          "Choose Output format: WebP for the smallest web payloads, JPG for universal compatibility, or PNG for crisp UI graphics and logos.",
          "Adjust the quality slider (80–85% is the sweet spot for WebP and JPG) and click Resize image.",
          "Verify the new pixel dimensions and byte size in the preview, then download your optimized file."
        ],
        p: [
          "Need to trim distracting edges or switch a 4:3 photo to a 16:9 banner before resizing? Use [Image Crop & Rotate](/tools/image-crop-rotate/) first so you never stretch pixels. If your images are still iPhone .heic originals, convert them first using our iPhone HEIC to JPG guide."
        ],
        bullets: [
          "WordPress & Ghost blogs: resize feature images to 1200 px wide in WebP (82%) to keep article pages fast on 4G mobile connections.",
          "Shopify, WooCommerce & Etsy stores: standardize product shots to 1200 × 1200 px or 1200 × 1500 px so zoom works cleanly without multi-megabyte delays.",
          "Core Web Vitals (LCP): pair properly sized hero images with explicit width and height HTML attributes to prevent Cumulative Layout Shift (CLS)."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        sub: [
          {
            h3: "Stretching Images to Force a Different Aspect Ratio",
            p: [
              "Typing both a fixed width and a fixed height without preserving proportions warps faces and products. Always crop to your target aspect ratio (such as 1:1 for Shopify cards or 16:9 for blog headers) before resizing, or leave one dimension blank so the resizer calculates the exact proportional value automatically."
            ]
          },
          {
            h3: "Upscaling Small Thumbnails Makes Them Blurry",
            p: [
              "Enlarging a 400 px supplier thumbnail to 1200 px cannot invent missing detail—it only adds soft interpolation blur and inflates byte size. Start from the highest-resolution master photo available, and never upscale past 100% of the source width."
            ]
          },
          {
            h3: "Re-Saving the Same JPEG Multiple Times (Generation Loss)",
            p: [
              "Every time you open a compressed JPG, edit it, and export it as JPG again, lossy compression artifacts compound. Keep your original unedited photo archived, perform cropping and resizing in one pass from that master file, and convert PNG screenshots to WebP with [PNG to WebP Converter](/tools/png-to-webp/) when transparency is required. For strict form limits, pair resizing with Compress Image to 100KB."
            ]
          }
        ],
        callout: {
          label: "Watch out",
          text: "Do not inline large resized photos as Base64 inside HTML or CSS—it adds ~33% overhead and breaks browser caching. Read our guide on when to embed images as Base64 data URIs before inlining assets."
        },
        p: [
          "For tiny UI icons under 2 KB, see [Image to Base64 Data URI: When to Use It](/articles/embed-images-as-base64-data-uri-when-to-use/) to decide whether inlining makes sense."
        ]
      }
    ],
    faq: [
      ["What happens if I enter a maximum width but leave height blank?", "Quicktoolls automatically calculates the exact proportional height based on your photo's original aspect ratio so the image is never stretched or squashed."],
      ["Will the resizer enlarge a photo that is already smaller than my target width?", "No. The tool avoids upscaling smaller images so you never end up with blurry, pixelated files that waste bandwidth."],
      ["Should I export website photos as WebP, JPG, or PNG?", "Use WebP at 80–85% quality for most web photographs—it is typically 25–35% smaller than JPG at equivalent visual sharpness. Use JPG when a platform does not accept WebP, and reserve PNG for sharp UI screenshots or graphics requiring lossless edges."],
      ["How does resizing photos improve Google Core Web Vitals?", "Smaller pixel dimensions dramatically reduce image download and decode time, which directly improves Largest Contentful Paint (LCP) on mobile devices and helps pages load smoothly without layout shifts."],
      ["Are my website or client photos uploaded to a server when resizing?", "No. Resizing and format conversion happen entirely inside your browser's local canvas, so your files never leave your device."]
    ],
    relatedTools: ["png-to-webp", "image-crop-rotate", "compress-image-to-100kb"],
    relatedArticles: ["convert-iphone-heic-photos-to-jpg-windows", "embed-images-as-base64-data-uri-when-to-use"],
    sources: [
      { label: "web.dev — Optimize Largest Contentful Paint (LCP)", url: "https://web.dev/articles/optimize-lcp" }
    ],
    conclusion: "Faster images mean stronger Core Web Vitals, lower bounce rates, and sharper mobile pages. Resize your photos cleanly to exact pixel dimensions with Quicktoolls Image Resizer by Pixels."
  },
  {
    slug: "how-to-watermark-photos-before-posting-online",
    toolId: "image-watermark",
    category: "image",
    keyword: "how to watermark photos online free",
    intent: "Creator Workflow / How-to",
    title: "How to Watermark Photos Before Posting Online (Free)",
    metaTitle: "How to Watermark Photos Online Free & Fast | Quicktoolls",
    meta: "Add clean, subtle text watermarks to photos for Etsy listings, client proofs, portfolios, and real estate—free and 100% private in your browser.",
    quickAnswer: "To watermark a photo before posting online, upload it into a local browser watermark tool, enter your brand name or domain (such as © YourBrand.com), set opacity to 25–35%, place it slightly inset over a textured area or tiled for client proofs, and download the watermarked copy while keeping your original file untouched.",
    intro: "Whether you are sending wedding or portrait proofs to a client, listing handmade goods on Etsy or Shopify, or publishing portfolio photography, a well-placed watermark protects your attribution without distracting buyers. You do not need an Adobe Photoshop subscription or a cloud uploader that keeps copies of your work—you can stamp clean, consistent text watermarks locally in your browser in under a minute.",
    sections: [
      {
        h2: "Where to Place a Watermark So It Actually Works",
        p: [
          "Watermarking is a balancing act between deterrence and presentation. Tucking tiny text into the extreme bottom-right corner takes someone two seconds to crop away, while plastering an opaque 100% banner across the center ruins the photo for genuine customers.",
          "For public marketing images, aim for semi-transparent text (20–35% opacity) placed slightly inset from the edge over a detailed part of the scene—such as fabric, foliage, or a table edge—where simple cropping or healing-brush removal is harder. For unpaid client proofs or digital download previews, use a gentle diagonal or tiled pattern across the frame."
        ]
      },
      {
        h2: "Step-by-Step: Add a Text Watermark in Your Browser",
        steps: [
          "Open [Quicktoolls Image Watermark](/tools/image-watermark/) and select your photo from your computer or phone.",
          "Enter your brand name, domain (for example, © studio.example), or 'PROOF — DO NOT PRINT' in the watermark text field.",
          "Choose font size, text color (light white over dark/varied scenes, dark charcoal over bright white studio backdrops), and opacity (start at 25–35%).",
          "Pick a placement preset—corner, center, or tiled—and check the live preview for readability without overpowering the subject.",
          "Click Apply watermark & download to export a new watermarked image while leaving your original file untouched."
        ],
        callout: {
          label: "Practical tip",
          text: "Resize and crop your photo before watermarking so the text stays crisp and proportionally sized across your entire gallery. Use Image Resizer by Pixels first to standardize widths."
        }
      },
      {
        h2: "Recommended Watermark Settings by Use Case",
        table: {
          headers: ["Use Case", "Opacity", "Placement", "Recommended Text"],
          rows: [
            ["Portfolio / Blog Photos", "20–30%", "Lower right (inset)", "© YourBrand.com"],
            ["Client Photography Proofs", "30–40%", "Center or Tiled", "PROOF — DO NOT PRINT"],
            ["Etsy / Handmade Listings", "20–30%", "Lower center over detail", "ShopName"],
            ["Digital Print Previews", "35–45%", "Diagonal / Tiled", "PREVIEW ONLY"]
          ]
        },
        p: [
          "If you are preparing a batch of website or storefront images, crop and straighten them first with [Image Crop & Rotate](/tools/image-crop-rotate/) and optimize dimensions using our [web photo resizing guide](/articles/resize-photos-for-websites-without-losing-quality/) before stamping your brand name."
        ],
        bullets: [
          "Keep text concise: your domain name or studio handle (for example, © NorthCoastPhoto.ca) reads cleanly at small mobile sizes.",
          "Match resolution first: watermarking a 4000 px photo and later shrinking it to 800 px can make fine text illegible.",
          "Separate deliverables: store clean originals in a master archive and watermarked exports in a separate 'web-proofs' folder."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        sub: [
          {
            h3: "Violating Marketplace or Real Estate Portal Watermark Rules",
            p: [
              "Before watermarking every listing, check platform policies. Major US MLS boards, UK portals like Rightmove, and Australian platforms like realestate.com.au frequently prohibit promotional text or agent logos on property photos, and Google Shopping disapproves product feeds with obstructive overlays. Keep clean master copies for platforms that ban overlays, and reserve watermarks for social media, portfolios, and client proofing."
            ]
          },
          {
            h3: "Overwriting the Original Master Photo",
            p: [
              "Never save a watermarked file on top of your only high-resolution original—you will need the clean master for prints, press kits, and licensed deliveries. Quicktoolls always downloads a new copy, and storing originals in a dedicated '/masters' folder prevents accidental loss."
            ]
          },
          {
            h3: "Unreadable Contrast or Unconverted iPhone HEIC Files",
            p: [
              "White text at 25% opacity vanishes over bright skies or white studio sweeps, while black text disappears in shadows. Check the preview at 100% zoom and switch text color to match the background tone. If your source images are iPhone .heic files on Windows, convert them first using our iPhone HEIC to JPG guide. Need to protect contracts, pitch decks, or lookbooks instead? Use [Add Watermark to PDF](/tools/pdf-watermark/)."
            ]
          }
        ],
        callout: {
          label: "Privacy note",
          text: "Client proofs and unreleased product photography never leave your device—Quicktoolls renders the watermark locally on your browser's canvas with zero cloud storage."
        }
      }
    ],
    faq: [
      ["Does watermarking overwrite or alter my original photo file?", "No. Your browser draws the watermark onto a new copy and downloads it separately, leaving your original high-resolution file completely untouched."],
      ["Should I use white or black text for a photo watermark?", "Use white text at 25–35% opacity over dark, colorful, or detailed scenes, and dark gray or black text over bright skies or white studio backgrounds so the mark stays legible without looking harsh."],
      ["Can Etsy or Google Shopping reject heavily watermarked product photos?", "Yes. Google Shopping prohibits promotional watermarks on product feeds, and Etsy discourages cluttered overlays on main thumbnail images. Keep watermarks subtle on secondary photos and keep clean copies for ad feeds."],
      ["Can I watermark a multi-page PDF document as well as photos?", "Yes. Quicktoolls includes a dedicated Add Watermark to PDF tool that stamps diagonal or tiled text across every page locally in your browser."],
      ["Are my photos uploaded to a server when I add a watermark?", "No. Everything runs locally in your browser using HTML5 canvas, making it safe for private client proofs and unreleased product shots."]
    ],
    relatedTools: ["image-crop-rotate", "image-resizer", "pdf-watermark"],
    relatedArticles: ["resize-photos-for-websites-without-losing-quality", "convert-iphone-heic-photos-to-jpg-windows"],
    sources: [
      { label: "U.S. Copyright Office — Visual Arts Registration", url: "https://www.copyright.gov/registration/visual-arts/" }
    ],
    conclusion: "Protect your photography, client proofs, and digital previews in seconds without heavy software. Add a clean, custom watermark locally with Quicktoolls Image Watermark."
  },
  {
    slug: "embed-images-as-base64-data-uri-when-to-use",
    toolId: "image-to-base64",
    category: "image",
    keyword: "image to base64 data uri html css",
    intent: "Developer Performance Guide",
    title: "Image to Base64 Data URI: When to Use It (and When Not To)",
    metaTitle: "Image to Base64 Data URI: When to Use It | Quicktoolls",
    meta: "Convert images to Base64 data URIs for HTML and CSS locally. Learn the 33% size trade-off, HTTP/2 caching impact, and when inlining helps.",
    quickAnswer: "Embed an image as a Base64 data URI only when the asset is tiny (under 2 KB, such as UI icons or loading spinners) or when you must ship a self-contained single-file HTML report. For photos and assets over 10–20 KB, serve normal WebP or JPG files instead—Base64 inflates size by ~33%, blocks CSS parsing, and prevents independent browser caching.",
    intro: "Converting an image into a Base64 data URI lets you embed it directly inside an HTML <img> tag or CSS background-image rule, eliminating a separate HTTP request. In narrow cases—like tiny interface icons or offline single-file HTML reports—inlining removes request overhead and prevents broken images. Used carelessly on hero photos or product cards, however, Base64 bloats render-blocking stylesheets and wrecks browser caching. Knowing the exact performance cutoff keeps your frontend fast.",
    sections: [
      {
        h2: "How a Base64 Data URI Works Under the Hood",
        p: [
          "A data URI encodes raw binary image bytes into printable ASCII characters prefixed with a MIME type, such as data:image/png;base64,iVBORw0KGgo.... Because the image bytes arrive inside the HTML document or CSS stylesheet itself, the browser can paint the asset immediately without opening another network round trip.",
          "That convenience carries a fixed mathematical cost: Base64 maps every 3 binary bytes (24 bits) into 4 ASCII characters (6 bits each), expanding the raw payload by roughly 33.3% before gzip or Brotli compression. If you want a deeper look at how Base64 padding and character sets work, read [Base64 Encoding Explained for Developers](/articles/base64-encoding-explained-for-developers/)."
        ]
      },
      {
        h2: "When to Inline vs. When to Serve Normal Image Files",
        table: {
          headers: ["Asset Type", "Typical Size", "Use Base64 Data URI?", "Engineering Reason"],
          rows: [
            ["Tiny UI icons / checkboxes", "< 2 KB", "Yes (good fit)", "Avoids request overhead; minimal CSS bloat"],
            ["Single-file HTML reports", "< 20 KB", "Yes", "100% self-contained with zero broken links"],
            ["Hero banners & photos", "> 20 KB", "No", "Bloats HTML/CSS & breaks independent caching"],
            ["Vector logos & icons", "Any", "Prefer inline <svg>", "Smaller, crisp at any DPI, and styleable"]
          ]
        },
        p: [
          "Remember that HTTP/2 and HTTP/3 multiplex dozens of requests over a single TCP or QUIC connection. The old HTTP/1.1 trick of inlining medium images to 'save HTTP requests' usually backfires today because a cached external WebP file beats re-downloading bloated HTML on every page view."
        ]
      },
      {
        h2: "Step-by-Step: Generate Ready-to-Paste HTML & CSS Snippets",
        steps: [
          "Open [Quicktoolls Image to Base64 Converter](/tools/image-to-base64/) and drop your icon or small image (up to 10 MB) into the encoder.",
          "Check the live size comparison showing original binary bytes versus encoded Base64 text length so you can verify it stays under your budget.",
          "Copy the full Data URI, Raw Base64 string, or the ready-to-paste CSS background-image and HTML <img> snippets.",
          "To inspect an existing data URI from a codebase or bug report, paste it into the Data URI → Image decoder panel to preview and download the original image."
        ],
        callout: {
          label: "Practical tip",
          text: "Before encoding a raster PNG icon, convert it to a leaner format with PNG to WebP or keep your stylesheets compact by following our CSS and HTML minification guide."
        },
        p: [
          "For non-image payloads (such as API tokens or UTF-8 strings), use the general-purpose Base64 Encoder & Decoder. Once your CSS is finalized, trim whitespace with CSS Minifier or read [Minify CSS and HTML for Faster Page Loads](/articles/minify-css-and-html-for-faster-page-loads/)."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        sub: [
          {
            h3: "Inlining Large Images Inside Render-Blocking CSS",
            p: [
              "CSS is render-blocking—the browser waits to download and parse your stylesheet before painting the page. Dropping a 60 KB PNG as an 80 KB Base64 string inside styles.css delays First Contentful Paint (FCP) for every visitor, even on pages that never display that background image. Serve larger assets as normal files converted with [PNG to WebP Converter](/tools/png-to-webp/)."
            ]
          },
          {
            h3: "Using Base64 Data URIs in HTML Marketing Emails",
            p: [
              "Many developers try Base64 images to make HTML emails self-contained, only to see broken image icons in Gmail web, Outlook.com, and Yahoo Mail. Major webmail providers strip or block data: URIs for security and anti-tracking reasons. Always host email images over HTTPS or use CID attachments when building email templates."
            ]
          },
          {
            h3: "Missing MIME Prefix or Content Security Policy (CSP) Blocks",
            p: [
              "Pasting a raw Base64 string into an <img src='...'> attribute without the data:image/png;base64, prefix causes the browser to treat it as a broken relative URL. Similarly, if your site sends a strict Content-Security-Policy header, you must include img-src 'self' data:; or the browser will block data URIs with a console error."
            ]
          }
        ],
        callout: {
          label: "Watch out",
          text: "Inlining the same Base64 icon across 15 separate HTML templates duplicates those bytes 15 times and invalidates the cache whenever any HTML line changes."
        }
      }
    ],
    faq: [
      ["Why is a Base64 data URI roughly 33% larger than the original image?", "Base64 encodes every 3 bytes (24 bits) of binary image data into 4 ASCII characters (6 bits each), creating a fixed 4:3 (~33.3%) size expansion before gzip or Brotli compression."],
      ["Does Base64 work reliably in HTML email signatures and newsletters?", "No. Gmail web, Outlook.com, and several corporate mail clients strip or block data: URIs for security reasons. Host email logos over HTTPS on a reliable CDN instead."],
      ["Is inline SVG better than a Base64-encoded PNG for icons?", "Yes, for vector icons and logos. Inline SVG stays sharp on every screen density, can be styled with CSS variables, and is usually smaller than a Base64 PNG."],
      ["Can I decode a Base64 data URI back into a downloadable PNG or JPG?", "Yes. Paste any data:image/...;base64,... string into the bottom decoder panel of Quicktoolls Image to Base64 Converter to preview it and download the decoded image file."],
      ["Is my image uploaded to a server during Base64 conversion?", "No. Conversion runs 100% locally in your browser using the native FileReader API, so proprietary icons or screenshots never leave your machine."]
    ],
    relatedTools: ["base64", "png-to-webp", "css-minifier"],
    relatedArticles: ["base64-encoding-explained-for-developers", "minify-css-and-html-for-faster-page-loads"],
    sources: [
      { label: "MDN Web Docs — Data URLs", url: "https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Schemes/data" }
    ],
    conclusion: "Generate clean HTML and CSS data URIs—or inspect an unfamiliar Base64 image string—locally in seconds with Quicktoolls Image to Base64 Converter."
  },
  {
    slug: "decode-and-inspect-jwt-tokens-safely",
    toolId: "jwt-decoder",
    category: "dev",
    keyword: "how to decode jwt token safely",
    intent: "Developer Debugging & Security",
    title: "How to Decode and Inspect JWT Tokens Safely",
    metaTitle: "Decode & Inspect JWT Tokens Safely Locally | Quicktoolls",
    meta: "Decode JWT headers, payloads, and exp/nbf/iat timestamps 100% locally in your browser—plus key OAuth2, Auth0, and Cognito debugging pitfalls.",
    quickAnswer: "To decode a JWT safely, paste the token into a client-side decoder that runs entirely in your browser with zero network requests—never submit live production tokens to server-side debuggers. Inspect the Base64URL-decoded header and payload for expired exp claims, mismatched aud/iss values, or missing scopes, and remember that decoding never verifies the cryptographic signature.",
    intro: "When an API gateway suddenly returns 401 Unauthorized or 403 Forbidden, inspecting the JSON Web Token (JWT) usually pinpoints the bug in seconds: an expired exp timestamp, a wrong aud audience, a missing OAuth2 scope, or a key rotation mismatch. Because standard JWT headers and payloads are Base64URL-encoded rather than encrypted, anyone who intercepts a token can read its claims—which is why you should always decode tokens locally in your browser instead of pasting them into a remote server.",
    sections: [
      {
        h2: "Anatomy of a JSON Web Token (Header.Payload.Signature)",
        p: [
          "A standard signed JWT (JWS, defined by RFC 7519) consists of three Base64URL-encoded segments separated by dots: the Header (declaring alg such as RS256 or ES256, typ, and often kid for key lookup), the Payload (holding registered claims like iss, sub, aud, exp, nbf, iat alongside custom roles or permissions), and the Signature (cryptographically binding the header and payload together).",
          "By contrast, an encrypted token (JWE) has five dot-separated segments. Its payload is ciphertext and cannot be read without the private decryption key. If you want to understand how Base64URL differs from standard Base64, see [Base64 Encoding Explained for Developers](/articles/base64-encoding-explained-for-developers/)."
        ]
      },
      {
        h2: "Step-by-Step: Inspect a JWT Locally Without Uploading It",
        steps: [
          "Open [Quicktoolls JWT Decoder](/tools/jwt-decoder/)—decoding executes 100% in client-side JavaScript with zero API calls.",
          "Paste your raw token (with or without the 'Bearer ' prefix) into the input box.",
          "Inspect the pretty-printed Header and Payload JSON panels, or copy the payload into JSON Formatter when working with deeply nested claims.",
          "Review the Registered claims table: exp, nbf, and iat Unix timestamps convert automatically to readable ISO 8601 UTC dates so expired or not-yet-active tokens stand out immediately.",
          "Check for red security warnings such as alg: 'none', which signals an unsigned token."
        ],
        callout: {
          label: "Privacy note",
          text: "Even with a 100% client-side decoder, follow least-privilege hygiene: debug with staging, sandbox, or already-expired tokens rather than active production admin credentials."
        }
      },
      {
        h2: "Common Registered JWT Claims Explained",
        table: {
          headers: ["Claim", "Meaning", "Debugging Tip"],
          rows: [
            ["exp", "Expiration Time (Unix seconds)", "Check against current UTC time; server clock skew triggers sudden 401s"],
            ["nbf", "Not Before (Unix seconds)", "Token is rejected until this UTC timestamp passes"],
            ["iat", "Issued At (Unix seconds)", "Verify token age and refresh-token rotation windows"],
            ["iss / aud", "Issuer / Audience", "Must match your Auth0, Cognito, Okta, or Entra ID config character-for-character"],
            ["sub / kid", "Subject / Key ID (Header)", "Identifies the user and matches the public key in your JWKS endpoint"]
          ]
        },
        p: [
          "Need to convert or compare raw epoch numbers from server logs alongside your token? Use [Unix Timestamp Converter](/tools/timestamp-converter/) or check our Unix Timestamp Seconds vs. Milliseconds Guide."
        ]
      },
      {
        h2: "Common Mistakes and Troubleshooting",
        sub: [
          {
            h3: "Treating Client-Side Decoding as Cryptographic Verification",
            p: [
              "Anyone can decode a JWT payload—and anyone can edit the JSON, re-encode it with [Base64 Encoder & Decoder](/tools/base64/), and send a forged token with admin: true. A browser decoder only proves the token is syntactically valid Base64URL JSON. Your backend must always verify the signature against your trusted secret or JWKS public key, enforce an allowlist of algorithms (never accepting alg: 'none'), and validate iss, aud, and exp."
            ]
          },
          {
            h3: "Debugging Auth0, AWS Cognito, and Entra ID 401 Errors",
            p: [
              "In real-world OAuth2 setups across Auth0, AWS Cognito, Okta, and Microsoft Entra ID (Azure AD), two subtle mismatches cause most 401s: a trailing slash difference in iss (for example, https://tenant.us.auth0.com/ vs without the slash) or passing an ID token instead of an Access Token where aud or token_use ('id' vs 'access') fails API validation. Comparing those fields side-by-side in the decoded payload catches the mismatch immediately."
            ]
          },
          {
            h3: "Confusing Unix Seconds with JavaScript Milliseconds",
            p: [
              "RFC 7519 specifies NumericDate claims (exp, nbf, iat) in Unix seconds, not JavaScript Date.now() milliseconds. Multiplying or failing to divide by 1000 produces expiration dates thousands of years in the future—or causes custom middleware to reject valid tokens immediately. Also allow 30–60 seconds of clock skew (leeway) between identity providers and microservices."
            ]
          }
        ],
        callout: {
          label: "Watch out",
          text: "Never store sensitive secrets, passwords, or regulated PII (such as SSNs, NHS numbers, or payment data) inside a standard signed JWT payload—Base64URL is encoding, not encryption."
        }
      }
    ],
    faq: [
      ["Is it safe to paste a JWT into Quicktoolls JWT Decoder?", "Yes—decoding runs 100% locally in your browser's JavaScript engine with zero network requests. Even so, best security practice is to inspect staging or expired tokens rather than live production admin tokens on any website."],
      ["Why does my token have 5 dot-separated parts instead of 3?", "A 5-part token is an encrypted JWE (JSON Web Encryption) token rather than a signed JWS token. Auth0 and other providers issue JWE access tokens when no API audience is specified; you cannot decode the payload without the decryption key."],
      ["Why do exp, nbf, and iat show 10-digit numbers instead of 13-digit timestamps?", "RFC 7519 defines JWT NumericDate values in Unix seconds since January 1, 1970 UTC (10 digits), whereas JavaScript Date.now() returns milliseconds (13 digits)."],
      ["Can a browser-based JWT decoder verify my HMAC or RSA signature?", "No, and you should never paste private signing secrets into a web page. Always verify HS256 secrets or RS256/ES256 JWKS public keys inside your backend or automated test suite."],
      ["Why does my API return 401 even when the JWT is not expired?", "Common causes include an exact-string mismatch on iss or aud (such as a missing trailing slash), sending an ID token instead of an Access Token, clock skew between servers, or an outdated cached JWKS key after key rotation."]
    ],
    relatedTools: ["base64", "timestamp-converter", "json-formatter"],
    relatedArticles: ["unix-timestamp-seconds-vs-milliseconds-guide", "base64-encoding-explained-for-developers"],
    sources: [
      { label: "RFC 7519 — JSON Web Token (JWT) Standard", url: "https://datatracker.ietf.org/doc/html/rfc7519" }
    ],
    conclusion: "Debug OAuth2 and API auth headers in seconds without leaking tokens to third-party servers. Paste your token into Quicktoolls JWT Decoder for instant local inspection."
  }
];
