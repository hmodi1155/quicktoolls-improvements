/*!
 * English static pages for the primary, indexable site version.
 * Contact placeholders are filled from site.json by build.js.
 */
window.QT_PAGES_EN = {
  about: ["About Quicktoolls", [
    "<p>Quicktoolls is a free collection of browser-based tools for working with text, images, PDF files, data, dates and everyday calculations. We built it around a simple idea: you should not have to send a private file to an unknown server just to resize an image or count words.</p>",
    "<h2>How the tools work</h2>",
    "<p>Each tool is built with HTML, CSS and JavaScript. Text is processed in the page, images are handled by your browser with a canvas, and PDF files are processed using an open-source engine served from this website. The tools do not upload the content you enter or select to Quicktoolls. The site has no user accounts, file-upload endpoint or database of user files.</p>",
    "<h2>What we will not do</h2>",
    "<ul><li>We will not require an account to use a tool.</li><li>We will not put downloads behind a countdown, email form or paid subscription.</li><li>We will not claim that a tool is private if it sends your data to another service.</li><li>We will not knowingly publish a tool that we have not tested.</li></ul>",
    "<h2>Editorial approach</h2>",
    "<p>Each tool page is intended to explain what the tool does, how to use it, who it may help, and where its limitations are. Examples show how a result is produced. Limitations are included so you can decide whether a result is suitable for your task. When a tool cannot do something, we aim to say so clearly.</p>",
    "<h2>Cost and advertising</h2>",
    "<p>Quicktoolls is free to use, and Google AdSense ads are not currently enabled. We use Google Analytics to understand site visits and improve the experience; analytics is not loaded until a visitor gives consent. If Google AdSense is added in the future, we will update the relevant policies and implement an appropriate consent platform wherever Google requires one before enabling ads.</p>",
    "<h2>Site operator</h2>",
    "<p>Quicktoolls is operated by {{OPERATOR}}. For questions, suggestions or bug reports, contact us at {{EMAIL_REF}}.</p>"
  ].join("")],

  contact: ["Contact Quicktoolls", [
    "<p>{{CONTACT_BLOCK}}</p>",
    "<h2>Report a problem</h2>",
    "<p>A useful report includes the tool name, browser, operating system, the steps that caused the problem and what you expected to happen. If a particular file causes an issue, describe its type and size rather than sending the file itself.</p>",
    "<h2>Suggest a tool</h2>",
    "<p>We welcome suggestions. The most useful requests explain the task you need to complete, not just the name of a tool you saw elsewhere. Our goal is to provide something that solves the actual problem.</p>",
    "<h2>Email privacy</h2>",
    "<p>If you email us, we use the message to respond to your request. Do not send passwords, private keys, identity documents or confidential files.</p>"
  ].join("")],

  privacy: ["Privacy Policy", [
    "<p><b>Summary:</b> Quicktoolls processes tool inputs in your browser. Text, images and PDF files are not uploaded to Quicktoolls. Google Analytics is used to measure site usage, but it stays disabled until you choose to allow analytics in the privacy controls. Google AdSense ads are not currently enabled.</p>",
    "<h2>Files and text used in a tool</h2>",
    "<p>Text is processed in JavaScript memory in the current page. Images are decoded by your browser and redrawn on a canvas. PDF files are read with an open-source engine hosted on this website, not a third-party CDN. These operations do not send your content to a server operated by Quicktoolls; the site does not provide a file-upload endpoint.</p>",
    "<h2>Data stored on your device</h2>",
    "<p>Quicktoolls uses your browser's local storage for a small number of preferences:</p>",
    "<ul><li><code>qt-theme</code> — your light or dark theme choice.</li><li><code>qt-locale</code> — the interface language you selected.</li><li><code>qt-fav</code> — the tools you mark as favourites.</li><li><code>qt-recent</code> — up to 12 tools you opened recently.</li><li><code>qt-checklist</code> — tasks saved in the checklist tool, if you use it.</li><li><code>qt-analytics-consent-v1</code> — your choice to allow or reject analytics.</li></ul>",
    "<p>These values remain in your browser. They are not sent to Quicktoolls, synchronised or linked to an account. You can remove them by clearing this site's data in your browser settings.</p>",
    "<h2>Analytics and cookies</h2>",
    "<p>Quicktoolls uses Google Analytics (measurement ID G-KEBEMYK6TE) to understand visits, pages viewed and general device and browser information. Google Analytics is not loaded and analytics data is not sent before you select “Allow analytics”. You can reject analytics or change your choice later using the Privacy settings control at the bottom of the page. After consent, Google may use cookies or similar technologies under its own policies. Text, images and files processed inside the tools are not sent to Google Analytics.</p>",
    "<h2>Advertising and Google AdSense</h2>",
    "<p>Google AdSense ads are not currently displayed on Quicktoolls. When AdSense code or ads are active, Google, its third-party vendors and advertising partners may place and read cookies in your browser, use web beacons, IP addresses or similar identifiers, and process device or usage information. These technologies may be used to deliver ads, limit how often an ad appears, measure performance and, where permitted, personalise ads based on visits to this site or other sites.</p>",
    "<p>You can read <a href='https://policies.google.com/technologies/partner-sites?hl=en'>How Google uses data when you use our partners’ sites or apps</a> and manage personalised advertising in <a href='https://adssettings.google.com/'>Google Ads Settings</a>. You can also visit <a href='https://www.aboutads.info/choices/'>aboutads.info choices</a> for information about opting out of some participating companies’ personalised advertising.</p>",
    "<p>For visitors in the European Economic Area, the United Kingdom and Switzerland, Google requires a CMP certified by Google and integrated with the IAB Transparency and Consent Framework when serving personalised ads. The current banner controls Google Analytics only and is not an advertising CMP. We will configure an appropriate certified CMP and meet applicable consent requirements before serving ads where required.</p>",
    "<h2>Third-party requests</h2>",
    "<p>The site loads its CSS, JavaScript, PDF engine and QR-code library from this website. Google Analytics is loaded only after consent to measure site usage. Google may process that usage information under its own policies. The contents of files and text you process in a tool are not sent to the analytics service.</p>",
    "<h2>Clipboard and downloads</h2>",
    "<p>Copy buttons use the browser Clipboard API only after you click them. Files you download are created through a temporary link in your device's memory and do not pass through a Quicktoolls file server.</p>",
    "<h2>Children</h2>",
    "<p>Quicktoolls is a general-purpose set of utilities and is not directed to children. The site does not ask users to create accounts or submit personal details to use its tools.</p>",
    "<h2>Your choices</h2>",
    "<p>Because Quicktoolls does not maintain user-file accounts or store tool inputs on its servers, there is no server-side file profile to access, correct or delete. You control the local preferences described above through your browser. You can change your analytics choice using the Privacy settings control or clear this site's browser data.</p>",
    "<h2>Changes to this policy</h2>",
    "<p>If the way this site handles data changes, this page will be updated to explain the change. The page's update date indicates the latest review.</p>",
    "<h2>Contact</h2>",
    "<p>For privacy questions, contact {{EMAIL_REF}}.</p>"
  ].join("")],

  terms: ["Terms of Use", [
    "<p>By using Quicktoolls, you agree to these terms. Please do not use the site if you do not agree with them.</p>",
    "<h2>Permitted use</h2>",
    "<p>You may use the tools for personal, educational and commercial tasks at no charge. You must not use the site to break the law, infringe other people's rights, distribute malware, disrupt the service or interfere with other users.</p>",
    "<h2>No professional guarantee</h2>",
    "<p>The tools are provided as available and without express or implied warranties, including warranties of fitness for a particular purpose or accuracy. Calculations, conversions and file processing can contain errors. Check important results before relying on them.</p>",
    "<h2>Your files remain yours</h2>",
    "<p>You retain your rights to the content you process. Quicktoolls does not claim a licence to your text, images or documents. Tool inputs are processed in your browser and are not uploaded to a Quicktoolls file server.</p>",
    "<h2>Limitation of liability</h2>",
    "<p>To the extent permitted by applicable law, the site operator is not liable for indirect or consequential losses, loss of data or loss of profit arising from use of the site. Nothing in these terms limits rights that cannot be excluded under applicable consumer-protection law.</p>",
    "<h2>Availability and changes</h2>",
    "<p>Tools may be added, changed or removed. The site may be temporarily unavailable during maintenance or hosting interruptions. These terms may be updated; the current version will remain available on this page.</p>",
    "<h2>Intellectual property</h2>",
    "<p>The Quicktoolls name, design and original source code are protected by copyright. Open-source components remain subject to their own licences, which are included with the relevant project files.</p>",
    "<h2>Contact</h2>",
    "<p>Questions about these terms can be sent to {{EMAIL_REF}}.</p>"
  ].join("")],

  disclaimer: ["Disclaimer", [
    "<p>Quicktoolls provides general-purpose tools for everyday tasks. Information and results on this website are not professional advice.</p>",
    "<h2>Financial calculators</h2>",
    "<p>Loan, interest, discount, tax and tip calculators provide estimates for planning. They depend on the values you enter and simplified assumptions, such as a constant rate and no extra fees. They are not a loan offer, tax filing or financial advice. Check important figures with your lender, accountant or tax authority.</p>",
    "<h2>Health calculators</h2>",
    "<p>BMI and similar tools are screening aids, not medical diagnoses. They do not account for muscle mass, age, pregnancy or individual medical conditions. Speak with a qualified health professional about health decisions.</p>",
    "<h2>Files and conversions</h2>",
    "<p>Keep a backup of original files before converting, compressing or editing them. Some operations can reduce quality, and a PDF may not preserve every feature of the original document. Quicktoolls cannot recover a file deleted by your browser or device.</p>",
    "<h2>Dates and time zones</h2>",
    "<p>Date calculations use the calendar rules described on each page. Time-zone conversion depends on the time-zone database built into your browser, which may not include the latest official changes.</p>",
    "<h2>External links</h2>",
    "<p>When this site links to another website, that website is responsible for its own content and privacy practices.</p>"
  ].join("")],

  cookies: ["Cookie Policy", [
    "<p>Quicktoolls uses local browser storage to remember your analytics choice. Google Analytics is not loaded and usage data is not sent before you consent. After consent, Google may use cookies or similar technologies to measure visits.</p>",
    "<h2>What is stored locally?</h2>",
    "<p>The site uses Local Storage, which is similar to cookies but is not automatically sent to a server. It remembers your theme, selected interface language, favourite tools, up to 12 recently opened tools, checklist items and analytics choice. These values are stored in your browser for this website.</p>",
    "<h2>How to clear stored data</h2>",
    "<p>In most browsers, open the site settings using the lock or information icon beside the address, find cookies and site data, and choose the clear option. You can also use a private browsing window, where local storage is cleared when the private window is closed.</p>",
    "<h2>Analytics preferences</h2>",
    "<p>Use the Privacy settings control at the bottom of the page to allow or reject analytics, or to change your choice later. Analytics remains disabled unless you allow it.</p>",
    "<h2>Google advertising cookies</h2>",
    "<p>Google AdSense ads are not currently displayed. When AdSense code or ads are active, Google and third-party advertising vendors may place and read cookies, use web beacons or IP addresses, and process similar identifiers to deliver ads, limit frequency, measure performance and, where permitted, personalise ads. Read <a href='https://policies.google.com/technologies/partner-sites?hl=en'>How Google uses data on partner sites</a>, manage personalised ads through <a href='https://adssettings.google.com/'>Google Ads Settings</a>, or visit <a href='https://www.aboutads.info/choices/'>aboutads.info choices</a>. For personalised ads in the EEA, UK and Switzerland, a Google-certified CMP integrated with the IAB TCF is required. The site's analytics banner is not an advertising CMP; an appropriate certified CMP will be configured before serving ads where required.</p>",
    "<h2>Third parties</h2>",
    "<p>Google Analytics is loaded only after you consent. You can change your choice at any time using the Privacy settings control at the bottom of the page.</p>"
  ].join("")],

  accessibility: ["Accessibility", [
    "<p>Quicktoolls aims to be usable with a keyboard, screen readers and a range of screen sizes. This page describes the measures in place and known limitations.</p>",
    "<h2>What we provide</h2>",
    "<ul><li>A skip link on every page to move past navigation to the main content.</li><li>Visible focus indicators and keyboard support for forms and buttons.</li><li>Labels for input fields and live regions for results that change.</li><li>Interface colour-contrast checks against WCAG AA, plus a dedicated contrast-checking tool.</li><li>Support for the operating system's reduced-motion preference.</li><li>Semantic headings, clear sections and breadcrumbs on tool pages.</li></ul>",
    "<h2>Known limitations</h2>",
    "<ul><li>Some tools draw results on a canvas, including image previews and QR codes. Text descriptions are provided, but a screen reader cannot inspect the canvas itself.</li><li>We avoid drag-only interactions, but some tools use a colour picker that may be harder to operate without a mouse.</li><li>Available voices in the text-to-speech tool depend on the operating system and browser.</li></ul>",
    "<h2>Feedback</h2>",
    "<p>If you encounter an accessibility barrier, please report it through the Contact page and include the tool name and assistive technology you use. We treat accessibility problems as issues to investigate and fix.</p>"
  ].join("")],

  editorial: ["How We Build and Test Tools", [
    "<p>This page explains the standards a tool should meet before it is published on Quicktoolls, so you can judge how much to rely on its results.</p>",
    "<h2>Development process</h2>",
    "<p>Tools are written in JavaScript without a paid framework or external API. The automated build creates the pages, validates the tool registry, checks that every public tool has editorial content, and stops when a link points to an unknown tool. The test suite also runs the build and tests tools and shared components.</p>",
    "<h2>What we test</h2>",
    "<ul><li>Each tool page loads and renders without JavaScript errors in the supported browser test environment.</li><li>Internal links, canonical URLs and structured data are generated consistently.</li><li>Unit tests cover number parsing, CSV files, encoding tools, colour conversion and date calculations.</li><li>File-size limits and error messages are checked with representative files.</li></ul>",
    "<h2>What we do not claim</h2>",
    "<p>We do not claim that a tool is certified, audited or endorsed by an official standards body. When a calculation relies on a published standard, the page identifies it where applicable, such as WCAG contrast thresholds or World Health Organization BMI categories. When a result is an estimate, we say so.</p>",
    "<h2>Corrections</h2>",
    "<p>When a result or explanation is found to be wrong, we aim to correct the page and update its revision date. Reports can be sent through the Contact page.</p>"
  ].join("")]
};

/* Task-relevant cross-links: keep policy and support information easy to find. */
window.QT_PAGES_EN.about[1] += "<p>Read <a href='../editorial/'>how we build and test tools</a> and our <a href='../privacy/'>privacy policy</a>, or <a href='../contact/'>contact the site operator</a>.</p>";
window.QT_PAGES_EN.contact[1] += "<p>Before sending a message, review our <a href='../privacy/'>privacy policy</a>. For calculation and file-processing limitations, read the <a href='../disclaimer/'>disclaimer</a>.</p>";
window.QT_PAGES_EN.privacy[1] += "<p>For privacy questions, use the <a href='../contact/'>contact page</a>. See also our <a href='../cookies/'>cookie policy</a> and <a href='../terms/'>terms of use</a>.</p>";
window.QT_PAGES_EN.terms[1] += "<p>Read the <a href='../privacy/'>privacy policy</a> and <a href='../disclaimer/'>tool disclaimer</a>. Questions about these terms can be sent through the <a href='../contact/'>contact page</a>.</p>";
