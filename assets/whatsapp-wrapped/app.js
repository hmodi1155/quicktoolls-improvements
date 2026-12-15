(function () {
  const SITE_BRAND = "quicktoolls.com";
  const TARGET_YEAR = 2026;

  const I18N = {
    ar: {
      dir: "rtl",
      brandTitle: "ملخص واتساب 2026",
      privacyPill: "🔒 100% داخل جهازك — لا تُرفع محادثتك لأي سيرفر (تعمل حتى بدون إنترنت)",
      heroTitle: "ملخص محادثات واتساب 2026",
      heroSub: "اكتشف الثرثار، صاحب أطول سحبة، وبومة الليل في قروبك — واحفظ بطاقة جاهزة للستوري بثوانٍ.",
      uploadTitle: "اسحب ملف المحادثة هنا (.zip أو .txt)",
      uploadHint: "يدعم تصدير الآيفون المضغوط (.zip) والأندرويد (.txt) مباشرة",
      chooseBtn: "📂 اختر ملف المحادثة",
      demoBtn: "⚡ جرّب بمحادثة جاهزة",
      iosTitle: "📱 طريقة التصدير من الآيفون:",
      iosSteps: "افتح المحادثة ← اضغط على الاسم بالأعلى ← تصدير الدردشة ← بدون وسائط ← احفظ الملف (.zip) واختره هنا.",
      andTitle: "🤖 طريقة التصدير من الأندرويد:",
      andSteps: "افتح المحادثة ← الثلاث نقاط بالأعلى ← المزيد ← نقل الدردشة ← بلا وسائط ← احفظ ملف (.txt) واختره هنا.",
      filter2026: "✨ ملخص 2026",
      filterAll: "📅 كل الوقت",
      maskToggle: "🕵️ إخفاء الأسماء",
      maskActive: "🕵️ الأسماء مخفية",
      openStoryBtn: "🎬 عرض ستوري تفاعلي",
      resetBtn: "🔄 محادثة جديدة",
      awardsTitle: "🏆 ألقاب المحادثة المضحكة",
      membersTitle: "👥 الأكثر تفاعلاً",
      hoursTitle: "⏰ أوقات الذروة (24 ساعة)",
      wordsTitle: "🗣️ أكثر الكلمات تكراراً",
      emojisTitle: "😂 أكثر الإيموجي استخداماً",
      exportTitle: "📸 احفظ بطاقة الملخص وشاركها في القروب!",
      exportSub: "بطاقة جاهزة بجودة عالية — فعّل زر \"إخفاء الأسماء\" بالأعلى إذا أردت نشرها علناً.",
      dlStoryBtn: "⬇️ تحميل بطاقة ستوري (9:16)",
      dlSquareBtn: "⬇️ تحميل بطاقة مربعة (1:1)",
      shareNativeBtn: "🚀 مشاركة مباشرة",
      shareToolBtn: "🔗 شارك رابط الأداة",
      shareToolText: "افتح أداة ملخص واتساب وحلّل قروبك مجاناً:",
      shareToolCopied: "تم نسخ رابط الأداة — أرسله لأصدقائك.",
      prev: "السابق", next: "التالي", done: "حفظ البطاقة 📸",
      loading: "⏳ جاري تحليل المحادثة داخل جهازك...",
      errNoZip: "مكتبة فك الضغط لم تُحمّل بعد، حاول بعد ثانية أو ارفع ملف .txt مباشرة.",
      errNoTxt: "لم يتم العثور على ملف محادثة (.txt) داخل الملف المضغوط.",
      errEmpty: "لم نتمكن من قراءة رسائل في هذا الملف. تأكد أنه ملف تصدير واتساب رسمي.",
      errNo2026: "لا توجد رسائل في عام 2026، تم التحويل تلقائياً إلى (كل الوقت).",
      memberAlias: "عضو",
      kpis: { msgs: "إجمالي الرسائل", words: "عدد الكلمات", days: "الأيام النشطة", media: "الوسائط والصور", peak: "ساعة الذروة", busiest: "أكثر يوم زحمة" },
      awards: {
        chatterbox: { t: "الثرثار الرسمي", d: (n, p) => `أرسل ${n} رسالة (${p}% من المحادثة!)` },
        ghost: { t: "صاحب أطول سحبة", d: (m) => `متوسط وقت رده ${m} — يرد إذا تذكّر` },
        flash: { t: "الرد الفوري ⚡", d: (m) => `يرد خلال ${m} فقط — الجوال بيده 24 ساعة` },
        owl: { t: "بومة الليل", d: (n) => `${n} رسالة بعد منتصف الليل (12ص - 5ص)` },
        novelist: { t: "كاتب الجرائد", d: (w) => `متوسط ${w} كلمة في كل رسالة` },
        starter: { t: "مفتتح السوالف", d: (n) => `كسر الصمت وبدأ المحادثة ${n} مرة` },
        emojiKing: { t: "ملك الإيموجي", d: (n) => `استخدم ${n} إيموجي في المحادثة` }
      },
      story: {
        s1k: "ملخص محادثتكم", s1s: (days, members) => `رسالة خلال ${days} يوم نشط بين ${members} أشخاص`,
        s2k: "أكثر شخص يسولف 👑", s3k: "صاحب أطول سحبة 👻", s4k: "بومة الليل 🦉",
        s5k: "أشهر كلماتكم وإيموجياتكم 🔥", s5s: (peak) => `أكثر وقت شغال فيه القروب: الساعة ${peak}`
      },
      cardHeader: "ملخص واتساب", cardAll: "كل الوقت", cardMsgs: "رسالة", cardWords: "كلمة", cardDays: "يوم نشط", cardFooter: "جرّب قروبك مجاناً:"
    },
    en: {
      dir: "ltr",
      brandTitle: "WhatsApp Wrapped 2026",
      privacyPill: "🔒 100% On-Device — Your chat never leaves your browser (works offline)",
      heroTitle: "WhatsApp Chat Wrapped 2026",
      heroSub: "Find the biggest chatterbox, the slowest replier, and the night owl in your group — and export a story card in seconds.",
      uploadTitle: "Drop your chat export here (.zip or .txt)",
      uploadHint: "Directly supports iPhone (.zip) and Android (.txt) exports",
      chooseBtn: "📂 Choose Chat File",
      demoBtn: "⚡ Try Demo Chat",
      iosTitle: "📱 Export from iPhone:",
      iosSteps: "Open chat → Tap chat name at top → Export Chat → Without Media → Save (.zip) and drop it here.",
      andTitle: "🤖 Export from Android:",
      andSteps: "Open chat → Tap 3 dots → More → Export chat → Without media → Save (.txt) and drop it here.",
      filter2026: "✨ 2026 Wrapped",
      filterAll: "📅 All Time",
      maskToggle: "🕵️ Hide Names",
      maskActive: "🕵️ Names Hidden",
      openStoryBtn: "🎬 Play Story Mode",
      resetBtn: "🔄 New Chat",
      awardsTitle: "🏆 Funny Chat Awards",
      membersTitle: "👥 Most Active Members",
      hoursTitle: "⏰ Peak Activity Hours (24h)",
      wordsTitle: "🗣️ Top Repeated Words",
      emojisTitle: "😂 Most Used Emojis",
      exportTitle: "📸 Save & Share Your Wrapped Card!",
      exportSub: "High-res shareable card — toggle \"Hide Names\" above before exporting if posting publicly.",
      dlStoryBtn: "⬇️ Download Story Card (9:16)",
      dlSquareBtn: "⬇️ Download Square Card (1:1)",
      shareNativeBtn: "🚀 Share Directly",
      shareToolBtn: "🔗 Share this tool",
      shareToolText: "Open WhatsApp Wrapped and analyze your group for free:",
      shareToolCopied: "Tool link copied — send it to your friends.",
      prev: "Back", next: "Next", done: "Save Card 📸",
      loading: "⏳ Analyzing your chat locally...",
      errNoZip: "ZIP library is still loading. Try again in a second or upload a .txt file.",
      errNoTxt: "No .txt chat file found inside the uploaded ZIP.",
      errEmpty: "Could not parse messages. Please upload an official WhatsApp export.",
      errNo2026: "No messages found in 2026 — switched automatically to All Time.",
      memberAlias: "Member",
      kpis: { msgs: "Total Messages", words: "Total Words", days: "Active Days", media: "Media Shared", peak: "Peak Hour", busiest: "Busiest Day" },
      awards: {
        chatterbox: { t: "The Chatterbox", d: (n, p) => `Sent ${n} messages (${p}% of the chat!)` },
        ghost: { t: "The Ghost", d: (m) => `Avg reply time: ${m} — replies eventually` },
        flash: { t: "Instant Replier ⚡", d: (m) => `Replies in ${m} avg — glued to the phone` },
        owl: { t: "The Night Owl", d: (n) => `${n} messages after midnight (12AM - 5AM)` },
        novelist: { t: "The Novelist", d: (w) => `Averages ${w} words per message` },
        starter: { t: "Conversation Starter", d: (n) => `Broke the silence ${n} times` },
        emojiKing: { t: "Emoji Royalty", d: (n) => `Dropped ${n} emojis in this chat` }
      },
      story: {
        s1k: "YOUR CHAT WRAPPED", s1s: (days, members) => `messages across ${days} active days by ${members} people`,
        s2k: "BIGGEST CHATTERBOX 👑", s3k: "SLOWEST REPLIER 👻", s4k: "THE NIGHT OWL 🦉",
        s5k: "SIGNATURE VIBES 🔥", s5s: (peak) => `Group peak hour: ${peak}`
      },
      cardHeader: "WhatsApp Wrapped", cardAll: "All Time", cardMsgs: "Messages", cardWords: "Words", cardDays: "Active Days", cardFooter: "Try your chat free:"
    },
    es: {
      dir: "ltr",
      brandTitle: "WhatsApp Wrapped 2026",
      privacyPill: "🔒 100% en tu dispositivo — Tu chat nunca se sube a ningún servidor",
      heroTitle: "Resumen de WhatsApp 2026",
      heroSub: "Descubre quién habla más, quién tarda horas en responder y el búho nocturno de tu grupo.",
      uploadTitle: "Arrastra tu chat exportado aquí (.zip o .txt)",
      uploadHint: "Compatible directamente con iPhone (.zip) y Android (.txt)",
      chooseBtn: "📂 Elegir archivo",
      demoBtn: "⚡ Probar chat de ejemplo",
      iosTitle: "📱 Exportar en iPhone:",
      iosSteps: "Abre el chat → Toca el nombre arriba → Exportar chat → Sin archivos → Guarda el (.zip) y súbelo aquí.",
      andTitle: "🤖 Exportar en Android:",
      andSteps: "Abre el chat → 3 puntos arriba → Más → Exportar chat → Sin archivos → Guarda el (.txt) y súbelo aquí.",
      filter2026: "✨ Resumen 2026",
      filterAll: "📅 Todo el historial",
      maskToggle: "🕵️ Ocultar nombres",
      maskActive: "🕵️ Nombres ocultos",
      openStoryBtn: "🎬 Ver modo Story",
      resetBtn: "🔄 Nuevo chat",
      awardsTitle: "🏆 Premios del Grupo",
      membersTitle: "👥 Más activos",
      hoursTitle: "⏰ Horas pico (24h)",
      wordsTitle: "🗣️ Palabras más repetidas",
      emojisTitle: "😂 Emojis favoritos",
      exportTitle: "📸 ¡Guarda y comparte tu tarjeta en el grupo!",
      exportSub: "Tarjeta en alta resolución — activa \"Ocultar nombres\" arriba si quieres publicarla.",
      dlStoryBtn: "⬇️ Descargar Story (9:16)",
      dlSquareBtn: "⬇️ Descargar Cuadrada (1:1)",
      shareNativeBtn: "🚀 Compartir ahora",
      shareToolBtn: "🔗 Compartir esta herramienta",
      shareToolText: "Abre WhatsApp Wrapped y analiza tu grupo gratis:",
      shareToolCopied: "Enlace copiado — compártelo con tus amigos.",
      prev: "Atrás", next: "Siguiente", done: "Guardar Tarjeta 📸",
      loading: "⏳ Analizando tu chat localmente...",
      errNoZip: "Cargando lector ZIP, intenta de nuevo o sube el archivo .txt.",
      errNoTxt: "No se encontró ningún archivo .txt dentro del ZIP.",
      errEmpty: "No pudimos leer mensajes. Asegúrate de usar un archivo exportado de WhatsApp.",
      errNo2026: "No hay mensajes en 2026 — cambiado automáticamente a Todo el historial.",
      memberAlias: "Miembro",
      kpis: { msgs: "Mensajes totales", words: "Palabras", days: "Días activos", media: "Multimedia", peak: "Hora pico", busiest: "Día récord" },
      awards: {
        chatterbox: { t: "El Parlanchín", d: (n, p) => `Envió ${n} mensajes (${p}% del chat)` },
        ghost: { t: "El Fantasma", d: (m) => `Tarda ${m} en promedio en responder` },
        flash: { t: "Respuesta Flash ⚡", d: (m) => `Responde en solo ${m} promedio` },
        owl: { t: "Búho Nocturno", d: (n) => `${n} mensajes de madrugada (12AM - 5AM)` },
        novelist: { t: "El Novelista", d: (w) => `Promedio de ${w} palabras por mensaje` },
        starter: { t: "Iniciador de Charlas", d: (n) => `Rompió el silencio ${n} veces` },
        emojiKing: { t: "Rey del Emoji", d: (n) => `Usó ${n} emojis en el chat` }
      },
      story: {
        s1k: "RESUMEN DE TU CHAT", s1s: (days, members) => `mensajes en ${days} días activos entre ${members} personas`,
        s2k: "EL MÁS HABLADOR 👑", s3k: "EL FANTASMA DEL GRUPO 👻", s4k: "BÚHO NOCTURNO 🦉",
        s5k: "VUESTRO SELLO 🔥", s5s: (peak) => `Hora pico del grupo: ${peak}`
      },
      cardHeader: "WhatsApp Wrapped", cardAll: "Historial", cardMsgs: "Mensajes", cardWords: "Palabras", cardDays: "Días activos", cardFooter: "Prueba tu chat gratis:"
    }
  };

  const STOP_WORDS = new Set([
    "في","من","على","إلى","الى","عن","مع","هذا","هذه","ذلك","التي","الذي","ما","لا","لم","لن","ان","إن","أن","كان","كانت","هو","هي","هم","انا","أنا","انت","أنت","بس","يعني","والله","خلاص","طيب","بعد","قبل","عند","عندي","فيها","فيه","علي","عليه","منه","لها","له","يا","كل","وش","ايش","كيف","ليش","وين","متى","حتى","لكن","او","أو","ثم","هنا","هناك","اذا","إذا","لو","عشان","علشان","مره","جدا","جداً","الي","اللي","شي","شئ","كذا","انه","إنها","ممكن","لازم","الحين","اليوم","بكره","امس","تمام","اوكي","هههه","ههههه","هههههه",
    "the","and","for","that","this","with","you","your","are","was","were","have","has","had","not","but","what","all","can","just","like","from","they","them","their","about","would","there","when","will","more","out","one","get","got","how","know","yeah","yes","nah","okay","lol","lmao","haha","hahaha","really","dont","don't","cant","can't","its","it's","i'm","you're","that's",
    "que","los","las","una","uno","por","para","con","como","pero","mas","más","este","esta","esto","eso","ese","esa","del","todo","toda","bien","muy","aqui","aquí","donde","dónde","cuando","cuándo","porque","hola","jaja","jajaja","jajajaja","bueno","pues","solo","sólo","nada","algo","creo","tengo","estoy","está","estan","están","hay","son","fue","era","nos","les","mis","sus","voy","vas","van","hacer","hace","ahora"
  ]);

  const MEDIA_REGEX = /(media omitted|image omitted|video omitted|audio omitted|sticker omitted|gif omitted|document omitted|contact card omitted|attached>|الوسائط غير مدرجة|تم استبعاد|صورة غير مدرجة|ملصق غير مدرج|فيديو غير مدرج|مرفق>|multimedia omitido|imagen omitida|audio omitido|video omitido|sticker omitido|archivo omitido)/i;
  const DELETED_REGEX = /(this message was deleted|you deleted this message|تم حذف هذه الرسالة|حذفت هذه الرسالة|se eliminó este mensaje|eliminaste este mensaje)/i;
  const SYSTEM_REGEX = /(messages and calls are end-to-end encrypted|الرسائل والمكالمات مشفرة|los mensajes y las llamadas están cifrados|created group|added |removed |left$|changed the subject|changed this group|أضاف |غادر$|أنشأ المجموعة|غيرت موضوع|cambió el asunto|añadió a |salió$)/i;

  const initialLang = document.documentElement.getAttribute("data-default-lang") || document.documentElement.lang || "en";
  const state = {
    lang: I18N[initialLang] ? initialLang : "en",
    allMessages: [],
    filterMode: "2026",
    maskNames: false,
    stats: null,
    storyIdx: 0,
    storySlides: []
  };

  const $ = id => document.getElementById(id);

  function normalizeDigits(str) {
    return str
      .replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632)
      .replace(/[۰-۹]/g, d => d.charCodeAt(0) - 1776);
  }

  function cleanLine(str) {
    return normalizeDigits(str)
      .replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, "")
      .replace(/[\u00a0\u202f]/g, " ")
      .trimEnd();
  }

  function parseWhatsAppText(rawText) {
    const lines = rawText.split(/\r?\n/);
    const iosRe = /^\[(\d{1,4}[\/\.\-]\d{1,2}[\/\.\-]\d{1,4})[,،]?\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*(?:AM|PM|am|pm|a\.?\s*m\.?|p\.?\s*m\.?|ص|م))?)\]\s+([^:]+?):\s([\s\S]*)$/;
    const andRe = /^(\d{1,4}[\/\.\-]\d{1,2}[\/\.\-]\d{1,4})[,،]?\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*(?:AM|PM|am|pm|a\.?\s*m\.?|p\.?\s*m\.?|ص|م))?)\s*[-–]\s*([^:]+?):\s([\s\S]*)$/;
    const sysLineRe = /^\[?\d{1,4}[\/\.\-]\d{1,2}[\/\.\-]\d{1,4}[,،]?\s+\d{1,2}:\d{2}/;

    const rawMsgs = [];
    let current = null;

    for (let i = 0; i < lines.length; i++) {
      const line = cleanLine(lines[i]);
      if (!line) continue;
      const m = line.match(iosRe) || line.match(andRe);
      if (m) {
        const [, dateStr, timeStr, authorRaw, text] = m;
        const author = authorRaw.trim();
        if (SYSTEM_REGEX.test(text) || SYSTEM_REGEX.test(author)) {
          current = null;
          continue;
        }
        current = { dateStr, timeStr, author, text: text.trim() };
        rawMsgs.push(current);
      } else if (sysLineRe.test(line)) {
        current = null;
      } else if (current) {
        current.text += "\n" + line.trim();
      }
    }

    if (!rawMsgs.length) return [];

    let firstGt12 = false, secondGt12 = false;
    for (let i = 0; i < Math.min(rawMsgs.length, 600); i++) {
      const parts = rawMsgs[i].dateStr.split(/[\/\.\-]/).map(Number);
      if (parts[0] <= 31 && parts[0] > 12) firstGt12 = true;
      if (parts[1] <= 31 && parts[1] > 12) secondGt12 = true;
    }
    const isMDY = secondGt12 && !firstGt12;

    const parsed = [];
    for (const item of rawMsgs) {
      const dp = item.dateStr.split(/[\/\.\-]/).map(Number);
      let y, mo, d;
      if (dp[0] > 1000) { [y, mo, d] = dp; }
      else if (isMDY) { [mo, d, y] = dp; }
      else { [d, mo, y] = dp; }
      if (y < 100) y += 2000;

      const tp = item.timeStr.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(.*)/);
      if (!tp) continue;
      let hr = Number(tp[1]), mn = Number(tp[2]), sc = Number(tp[3] || 0);
      const mer = (tp[4] || "").toLowerCase().replace(/\s|\./g, "");
      if ((mer === "pm" || mer === "م") && hr < 12) hr += 12;
      if ((mer === "am" || mer === "ص") && hr === 12) hr = 0;

      const dt = new Date(y, mo - 1, d, hr, mn, sc);
      if (isNaN(dt.getTime())) continue;

      const isMedia = MEDIA_REGEX.test(item.text);
      const isDeleted = DELETED_REGEX.test(item.text);

      parsed.push({
        ts: dt.getTime(),
        year: y,
        dateKey: `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
        hour: hr,
        author: item.author,
        text: isMedia || isDeleted ? "" : item.text,
        isMedia,
        isDeleted
      });
    }
    return parsed.sort((a, b) => a.ts - b.ts);
  }

  function computeStats(messages) {
    const authorMap = new Map();
    const hours = new Array(24).fill(0);
    const daysCount = new Map();
    const wordCounts = new Map();
    const emojiCounts = new Map();
    let totalWords = 0, totalMedia = 0;
    const emojiRe = /\p{Extended_Pictographic}/gu;

    const getA = name => {
      if (!authorMap.has(name)) {
        authorMap.set(name, {
          name, msgs: 0, textMsgs: 0, words: 0, night: 0,
          emojis: 0, starters: 0, replyMins: []
        });
      }
      return authorMap.get(name);
    };

    let prev = null;
    for (const m of messages) {
      const a = getA(m.author);
      a.msgs++;
      hours[m.hour]++;
      daysCount.set(m.dateKey, (daysCount.get(m.dateKey) || 0) + 1);
      if (m.hour >= 0 && m.hour < 5) a.night++;
      if (m.isMedia) totalMedia++;

      if (prev) {
        const diffMin = (m.ts - prev.ts) / 60000;
        if (diffMin >= 240) a.starters++;
        if (m.author !== prev.author && diffMin > 0.2 && diffMin <= 1440) {
          a.replyMins.push(diffMin);
        }
      }
      prev = m;

      if (m.text) {
        a.textMsgs++;
        const ems = m.text.match(emojiRe);
        if (ems) {
          a.emojis += ems.length;
          for (const e of ems) emojiCounts.set(e, (emojiCounts.get(e) || 0) + 1);
        }
        const cleaned = m.text.replace(/https?:\/\/\S+/gi, "").replace(/[^\p{L}\p{N}\s']/gu, " ");
        const words = cleaned.split(/\s+/).filter(Boolean);
        a.words += words.length;
        totalWords += words.length;
        for (let w of words) {
          w = w.toLowerCase();
          if (w.length < 3 || /^\d+$/.test(w) || STOP_WORDS.has(w)) continue;
          wordCounts.set(w, (wordCounts.get(w) || 0) + 1);
        }
      }
    }

    const authors = [...authorMap.values()].sort((a, b) => b.msgs - a.msgs);
    const aliasMap = new Map();
    authors.forEach((a, i) => aliasMap.set(a.name, `${I18N[state.lang].memberAlias} ${i + 1}`));

    const totalMsgs = messages.length;
    const peakHour = hours.indexOf(Math.max(...hours));
    let busiestDay = "-", busiestCount = 0;
    for (const [k, v] of daysCount.entries()) {
      if (v > busiestCount) { busiestCount = v; busiestDay = k; }
    }

    const chatterbox = authors[0];
    const withReplies = authors.filter(a => a.replyMins.length >= 2).map(a => ({
      ...a,
      avgReply: a.replyMins.reduce((s, x) => s + x, 0) / a.replyMins.length
    }));
    const ghost = withReplies.length ? [...withReplies].sort((a, b) => b.avgReply - a.avgReply)[0] : null;
    const flash = withReplies.length > 1 ? [...withReplies].sort((a, b) => a.avgReply - b.avgReply)[0] : null;
    const owl = [...authors].sort((a, b) => b.night - a.night)[0];
    const novelistPool = authors.filter(a => a.textMsgs >= 5);
    const novelist = (novelistPool.length ? novelistPool : authors)
      .map(a => ({ ...a, avgW: a.textMsgs ? a.words / a.textMsgs : 0 }))
      .sort((a, b) => b.avgW - a.avgW)[0];
    const starter = [...authors].sort((a, b) => b.starters - a.starters)[0];
    const emojiKing = [...authors].sort((a, b) => b.emojis - a.emojis)[0];

    const topWords = [...wordCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12);
    const topEmojis = [...emojiCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);

    return {
      totalMsgs, totalWords, totalMedia,
      activeDays: daysCount.size,
      peakHour, busiestDay, busiestCount,
      hours, authors, aliasMap,
      awards: { chatterbox, ghost, flash, owl, novelist, starter, emojiKing },
      topWords, topEmojis
    };
  }

  function displayName(raw) {
    if (!raw) return "-";
    if (!state.maskNames) return raw;
    return state.stats?.aliasMap.get(raw) || raw;
  }

  function fmtNum(n) { return new Intl.NumberFormat(state.lang === "ar" ? "en-US" : state.lang).format(n); }

  function fmtHour(h) {
    if (state.lang === "ar") {
      if (h === 0) return "12 ص";
      if (h < 12) return `${h} ص`;
      if (h === 12) return "12 م";
      return `${h - 12} م`;
    }
    const suffix = h >= 12 ? "PM" : "AM";
    const hr = h % 12 || 12;
    return `${hr} ${suffix}`;
  }

  function fmtMins(mins) {
    const m = Math.round(mins);
    if (m < 60) return state.lang === "ar" ? `${m} دقيقة` : state.lang === "es" ? `${m} min` : `${m}m`;
    const h = (m / 60).toFixed(1);
    return state.lang === "ar" ? `${h} ساعة` : state.lang === "es" ? `${h} h` : `${h}h`;
  }

  function setStatus(type, msg) {
    const el = $("statusMsg");
    if (!el) return;
    if (!msg) { el.className = "status-msg"; el.textContent = ""; return; }
    el.className = `status-msg ${type}`;
    el.textContent = msg;
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) return;
    state.lang = lang;
    const t = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;

    document.querySelectorAll(".lang-btn[data-lang]").forEach(b => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    const ids = [
      "brandTitle","privacyPill","heroTitle","heroSub","uploadTitle","uploadHint",
      "chooseBtn","demoBtn","iosTitle","iosSteps","andTitle","andSteps",
      "filter2026","filterAll","openStoryBtn","resetBtn","awardsTitle",
      "membersTitle","hoursTitle","wordsTitle","emojisTitle","exportTitle",
      "exportSub","dlStoryBtn","dlSquareBtn","shareNativeBtn"
    ];
    ids.forEach(id => { if ($(id) && t[id]) $(id).textContent = t[id]; });
    if ($("maskToggle")) $("maskToggle").textContent = state.maskNames ? t.maskActive : t.maskToggle;

    if (state.allMessages.length) {
      runFilterAndRender(false);
    }
  }

  function runFilterAndRender(autoFallback = true) {
    const t = I18N[state.lang];
    let filtered = state.allMessages;
    if (state.filterMode === "2026") {
      const yMsgs = state.allMessages.filter(m => m.year === TARGET_YEAR);
      if (yMsgs.length) {
        filtered = yMsgs;
      } else if (autoFallback) {
        state.filterMode = "all";
        setStatus("loading", t.errNo2026);
        setTimeout(() => setStatus("", ""), 4000);
      } else {
        filtered = [];
      }
    }

    $("filter2026").classList.toggle("active", state.filterMode === "2026");
    $("filterAll").classList.toggle("active", state.filterMode === "all");
    $("maskToggle").classList.toggle("active", state.maskNames);
    $("maskToggle").textContent = state.maskNames ? t.maskActive : t.maskToggle;

    if (!filtered.length) {
      setStatus("error", t.errEmpty);
      return;
    }

    state.stats = computeStats(filtered);
    renderDashboard();
    $("results").style.display = "block";
    $("cardPreview").style.display = "none";
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, m => ({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" }[m]));
  }

  function renderDashboard() {
    const s = state.stats;
    const t = I18N[state.lang];

    const kpis = [
      [fmtNum(s.totalMsgs), t.kpis.msgs],
      [fmtNum(s.totalWords), t.kpis.words],
      [fmtNum(s.activeDays), t.kpis.days],
      [fmtNum(s.totalMedia), t.kpis.media],
      [fmtHour(s.peakHour), t.kpis.peak],
      [s.busiestDay, `${t.kpis.busiest} (${fmtNum(s.busiestCount)})`]
    ];
    $("kpiGrid").innerHTML = kpis.map(([v, l]) => `
      <div class="kpi-card"><div class="kpi-val">${v}</div><div class="kpi-label">${l}</div></div>
    `).join("");

    const aw = s.awards;
    const cards = [];
    if (aw.chatterbox) {
      const pct = Math.round((aw.chatterbox.msgs / s.totalMsgs) * 100);
      cards.push(["👑", t.awards.chatterbox.t, displayName(aw.chatterbox.name), t.awards.chatterbox.d(fmtNum(aw.chatterbox.msgs), pct)]);
    }
    if (aw.ghost) {
      cards.push(["👻", t.awards.ghost.t, displayName(aw.ghost.name), t.awards.ghost.d(fmtMins(aw.ghost.avgReply))]);
    }
    if (aw.flash && (!aw.ghost || aw.flash.name !== aw.ghost.name)) {
      cards.push(["⚡", t.awards.flash.t, displayName(aw.flash.name), t.awards.flash.d(fmtMins(aw.flash.avgReply))]);
    }
    if (aw.owl && aw.owl.night > 0) {
      cards.push(["🦉", t.awards.owl.t, displayName(aw.owl.name), t.awards.owl.d(fmtNum(aw.owl.night))]);
    }
    if (aw.novelist && aw.novelist.avgW > 0) {
      cards.push(["📜", t.awards.novelist.t, displayName(aw.novelist.name), t.awards.novelist.d(aw.novelist.avgW.toFixed(1))]);
    }
    if (aw.starter && aw.starter.starters > 0) {
      cards.push(["🔥", t.awards.starter.t, displayName(aw.starter.name), t.awards.starter.d(fmtNum(aw.starter.starters))]);
    }
    if (aw.emojiKing && aw.emojiKing.emojis > 0) {
      cards.push(["😂", t.awards.emojiKing.t, displayName(aw.emojiKing.name), t.awards.emojiKing.d(fmtNum(aw.emojiKing.emojis))]);
    }
    $("awardsGrid").innerHTML = cards.slice(0, 6).map(([e, title, win, desc]) => `
      <div class="award-card">
        <div class="award-emoji">${e}</div>
        <div class="award-title">${title}</div>
        <div class="award-winner">${escapeHtml(win)}</div>
        <div class="award-desc">${desc}</div>
      </div>
    `).join("");

    const topMembers = s.authors.slice(0, 7);
    const maxM = topMembers[0]?.msgs || 1;
    $("membersChart").innerHTML = topMembers.map(a => {
      const pct = Math.round((a.msgs / s.totalMsgs) * 100);
      const w = Math.max(4, Math.round((a.msgs / maxM) * 100));
      return `
        <div class="bar-item">
          <div class="bar-head">
            <span>${escapeHtml(displayName(a.name))}</span>
            <span style="color:var(--green)">${fmtNum(a.msgs)} (${pct}%)</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${w}%"></div></div>
        </div>
      `;
    }).join("");

    const maxH = Math.max(...s.hours, 1);
    $("hoursChart").innerHTML = s.hours.map((cnt, hr) => {
      const pct = Math.max(3, Math.round((cnt / maxH) * 100));
      const lbl = hr % 3 === 0 ? hr : "";
      return `
        <div class="hour-col" title="${fmtHour(hr)}: ${fmtNum(cnt)}">
          <div class="hour-bar" style="height:${pct}%"></div>
          <div class="hour-lbl">${lbl}</div>
        </div>
      `;
    }).join("");

    $("wordsChips").innerHTML = s.topWords.length
      ? s.topWords.map(([w, c]) => `<div class="chip">${escapeHtml(w)} <span>${fmtNum(c)}</span></div>`).join("")
      : `<span style="color:var(--muted)">-</span>`;

    $("emojisChips").innerHTML = s.topEmojis.length
      ? s.topEmojis.map(([e, c]) => `<div class="chip">${e} <span>${fmtNum(c)}</span></div>`).join("")
      : `<span style="color:var(--muted)">-</span>`;
  }

  function buildStorySlides() {
    const s = state.stats, t = I18N[state.lang], aw = s.awards;
    const slides = [
      {
        bg: "linear-gradient(155deg, #064e3b, #0f172a 65%, #1e1b4b)",
        kicker: `${t.story.s1k} ${state.filterMode === "2026" ? "2026" : ""}`,
        big: fmtNum(s.totalMsgs),
        sub: t.story.s1s(fmtNum(s.activeDays), fmtNum(s.authors.length))
      }
    ];
    if (aw.chatterbox) {
      const pct = Math.round((aw.chatterbox.msgs / s.totalMsgs) * 100);
      slides.push({
        bg: "linear-gradient(155deg, #581c87, #0f172a 65%, #831843)",
        kicker: t.story.s2k,
        big: displayName(aw.chatterbox.name),
        sub: t.awards.chatterbox.d(fmtNum(aw.chatterbox.msgs), pct)
      });
    }
    if (aw.ghost) {
      slides.push({
        bg: "linear-gradient(155deg, #0c4a6e, #0f172a 65%, #312e81)",
        kicker: t.story.s3k,
        big: displayName(aw.ghost.name),
        sub: t.awards.ghost.d(fmtMins(aw.ghost.avgReply))
      });
    }
    if (aw.owl && aw.owl.night > 0) {
      slides.push({
        bg: "linear-gradient(155deg, #1e1b4b, #020617 70%, #4c1d95)",
        kicker: t.story.s4k,
        big: displayName(aw.owl.name),
        sub: t.awards.owl.d(fmtNum(aw.owl.night))
      });
    }
    const topE = s.topEmojis.slice(0, 4).map(x => x[0]).join(" ");
    const topW = s.topWords.slice(0, 3).map(x => `"${x[0]}"`).join(" • ");
    slides.push({
      bg: "linear-gradient(155deg, #7c2d12, #0f172a 60%, #065f46)",
      kicker: t.story.s5k,
      big: topE || "💬🔥",
      sub: `${topW}\n${t.story.s5s(fmtHour(s.peakHour))}`
    });
    return slides;
  }

  function openStory() {
    if (!state.stats) return;
    state.storySlides = buildStorySlides();
    state.storyIdx = 0;
    renderStorySlide();
    $("storyModal").classList.add("open");
  }

  function renderStorySlide() {
    const t = I18N[state.lang];
    const sl = state.storySlides[state.storyIdx];
    $("storyFrame").style.background = sl.bg;
    $("storyBars").innerHTML = state.storySlides.map((_, i) =>
      `<div class="story-bar ${i < state.storyIdx ? "done" : i === state.storyIdx ? "current" : ""}"></div>`
    ).join("");
    $("storyBody").innerHTML = `
      <div class="story-kicker">${escapeHtml(sl.kicker)}</div>
      <div class="story-big">${escapeHtml(sl.big)}</div>
      <div class="story-sub" style="white-space:pre-line">${escapeHtml(sl.sub)}</div>
    `;
    $("storyPrev").textContent = t.prev;
    $("storyPrev").style.visibility = state.storyIdx === 0 ? "hidden" : "visible";
    $("storyNext").textContent = state.storyIdx === state.storySlides.length - 1 ? t.done : t.next;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function fitText(ctx, text, maxWidth) {
    if (ctx.measureText(text).width <= maxWidth) return text;
    let s = text;
    while (s.length > 3 && ctx.measureText(s + "…").width > maxWidth) {
      s = s.slice(0, -1);
    }
    return s + "…";
  }

  async function generateCardBlob(ratio = "story") {
    if (document.fonts) await document.fonts.ready;
    const W = 1080;
    const H = ratio === "story" ? 1920 : 1080;
    const canvas = document.createElement("canvas");
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");

    const t = I18N[state.lang];
    const s = state.stats;
    const isRTL = t.dir === "rtl";
    const font = isRTL ? "Cairo, sans-serif" : "Inter, sans-serif";
    ctx.direction = isRTL ? "rtl" : "ltr";

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#07111f");
    grad.addColorStop(0.5, "#111633");
    grad.addColorStop(1, "#051914");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const glow = (x, y, r, color) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, color);
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    };
    glow(180, 220, 420, "rgba(37, 211, 102, 0.24)");
    glow(920, H * 0.45, 450, "rgba(168, 85, 247, 0.24)");
    glow(540, H - 180, 420, "rgba(34, 211, 238, 0.18)");

    const pad = 70;
    const center = W / 2;

    const yearLabel = state.filterMode === "2026" ? "2026" : t.cardAll;
    ctx.textAlign = "center";
    ctx.fillStyle = "#86efac";
    ctx.font = `800 34px ${font}`;
    ctx.fillText(`💬 ${t.cardHeader} ${yearLabel}`, center, ratio === "story" ? 130 : 88);

    ctx.fillStyle = "#ffffff";
    ctx.font = `900 ${ratio === "story" ? 128 : 90}px ${font}`;
    ctx.fillText(fmtNum(s.totalMsgs), center, ratio === "story" ? 280 : 190);
    ctx.fillStyle = "#94a3b8";
    ctx.font = `700 32px ${font}`;
    ctx.fillText(`${t.cardMsgs}  •  ${fmtNum(s.totalWords)} ${t.cardWords}  •  ${fmtNum(s.activeDays)} ${t.cardDays}`, center, ratio === "story" ? 345 : 242);

    const aw = s.awards;
    const awardRows = [];
    if (aw.chatterbox) {
      const pct = Math.round((aw.chatterbox.msgs / s.totalMsgs) * 100);
      awardRows.push(["👑", t.awards.chatterbox.t, displayName(aw.chatterbox.name), t.awards.chatterbox.d(fmtNum(aw.chatterbox.msgs), pct)]);
    }
    if (aw.ghost) awardRows.push(["👻", t.awards.ghost.t, displayName(aw.ghost.name), t.awards.ghost.d(fmtMins(aw.ghost.avgReply))]);
    if (aw.owl && aw.owl.night > 0) awardRows.push(["🦉", t.awards.owl.t, displayName(aw.owl.name), t.awards.owl.d(fmtNum(aw.owl.night))]);
    if (aw.novelist && aw.novelist.avgW > 0) awardRows.push(["📜", t.awards.novelist.t, displayName(aw.novelist.name), t.awards.novelist.d(aw.novelist.avgW.toFixed(1))]);

    const maxRows = ratio === "story" ? 4 : 3;
    let y = ratio === "story" ? 420 : 285;
    const boxH = ratio === "story" ? 215 : 170;
    const gap = ratio === "story" ? 28 : 20;
    const maxTextW = W - pad * 2 - 84;

    for (const [emoji, title, winner, desc] of awardRows.slice(0, maxRows)) {
      roundRect(ctx, pad, y, W - pad * 2, boxH, 32);
      ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
      ctx.lineWidth = 2;
      ctx.stroke();

      const tx = isRTL ? W - pad - 42 : pad + 42;
      ctx.textAlign = isRTL ? "right" : "left";

      ctx.fillStyle = "#22d3ee";
      ctx.font = `800 30px ${font}`;
      ctx.fillText(fitText(ctx, `${emoji}  ${title}`, maxTextW), tx, y + (ratio === "story" ? 64 : 52));

      ctx.fillStyle = "#ffffff";
      ctx.font = `900 ${ratio === "story" ? 46 : 38}px ${font}`;
      ctx.fillText(fitText(ctx, winner, maxTextW), tx, y + (ratio === "story" ? 128 : 104));

      ctx.fillStyle = "#cbd5e1";
      ctx.font = `600 26px ${font}`;
      ctx.fillText(fitText(ctx, desc, maxTextW), tx, y + (ratio === "story" ? 178 : 146));

      y += boxH + gap;
    }

    if (ratio === "story") {
      roundRect(ctx, pad, y + 10, W - pad * 2, 260, 32);
      ctx.fillStyle = "rgba(37, 211, 102, 0.1)";
      ctx.fill();
      ctx.strokeStyle = "rgba(37, 211, 102, 0.35)";
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = "#86efac";
      ctx.font = `800 30px ${font}`;
      ctx.fillText(`${t.kpis.peak}: ${fmtHour(s.peakHour)}`, center, y + 72);

      const topEm = s.topEmojis.slice(0, 5).map(e => e[0]).join("   ") || "💬 🔥 ✨";
      ctx.font = `700 54px ${font}`;
      ctx.fillText(topEm, center, y + 150);

      const topWd = s.topWords.slice(0, 4).map(w => `#${w[0]}`).join("   ");
      ctx.fillStyle = "#e2e8f0";
      ctx.font = `700 28px ${font}`;
      ctx.fillText(fitText(ctx, topWd, W - pad * 2 - 40), center, y + 225);
    }

    ctx.textAlign = "center";
    ctx.fillStyle = "#94a3b8";
    ctx.font = `700 26px ${font}`;
    ctx.fillText(`${t.cardFooter}  ${window.location.host}${window.location.pathname}`, center, H - 55);

    return new Promise(resolve => canvas.toBlob(resolve, "image/png"));
  }

  async function exportCard(ratio, nativeShare = false) {
    if (!state.stats) return;
    const blob = await generateCardBlob(ratio);
    const url = URL.createObjectURL(blob);
    $("cardPreview").src = url;
    $("cardPreview").style.display = "block";

    const fileName = `whatsapp-wrapped-${state.filterMode}-${ratio}.png`;
    const shareUrl = window.location.href.split("#")[0];
    const shareText = {
      ar: "حلّل محادثة قروبك مجاناً وبخصوصية تامة عبر أداة WhatsApp Wrapped:",
      en: "Create your free, private WhatsApp chat Wrapped:",
      es: "Crea tu resumen de WhatsApp gratis y de forma privada:"
    }[state.lang] || "Try WhatsApp Wrapped:";
    if (nativeShare && navigator.share) {
      const shareData = { title: "WhatsApp Wrapped 2026", text: `${shareText}\n${shareUrl}`, url: shareUrl };
      if (typeof File !== "undefined" && navigator.canShare) {
        const file = new File([blob], fileName, { type: "image/png" });
        if (navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({ ...shareData, files: [file] });
            return;
          } catch (e) {
            if (e && e.name === "AbortError") return;
          }
        }
      }
      try {
        await navigator.share(shareData);
        return;
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.click();
  }

  async function handleFile(file) {
    if (!file) return;
    const t = I18N[state.lang];
    setStatus("loading", t.loading);

    // Yield one frame so the loading message renders before heavy parsing
    await new Promise(r => setTimeout(r, 40));

    try {
      let text = "";
      if (file.name.toLowerCase().endsWith(".zip")) {
        if (typeof JSZip === "undefined") {
          setStatus("error", t.errNoZip);
          return;
        }
        const zip = await JSZip.loadAsync(file);
        const txtEntry = Object.values(zip.files).find(f => !f.dir && f.name.toLowerCase().endsWith(".txt"));
        if (!txtEntry) {
          setStatus("error", t.errNoTxt);
          return;
        }
        text = await txtEntry.async("string");
      } else {
        text = await file.text();
      }

      const msgs = parseWhatsAppText(text);
      if (!msgs.length) {
        setStatus("error", t.errEmpty);
        return;
      }
      state.allMessages = msgs;
      state.filterMode = "2026";
      setStatus("", "");
      runFilterAndRender(true);
      $("results").scrollIntoView({ behavior: "smooth" });
    } catch (err) {
      console.error(err);
      setStatus("error", t.errEmpty);
    }
  }

  function loadDemoChat() {
    const demos = {
      ar: [
        ["أبو فهد", "شباب وين الطلعة الليلة؟ 🚗🔥"],
        ["خالد", "أنا جاهز بس لا تتأخرون مثل كل مرة 😂"],
        ["سعد", "القهوة علي اليوم بس اختاروا مكان رايق ☕"],
        ["أبو فهد", "طيب خلونا نتجمع الساعة 9 عند الكوفي الجديد بالمخطط ونشوف وش نسوي بعدها، ولا أحد يسحب تكفون مثل طلعة الأسبوع اللي راح"],
        ["فيصل", "سمعتوا بالمباراة بكرة؟ والله شكلها نارية ⚽🔥"],
        ["خالد", "خلك من المباراة الحين تعال معنا أول 😂😂"],
        ["أبو فهد", "فيصل كالعادة يرد بعد 6 ساعات ويغير الموضوع 😂"],
        ["سعد", "شباب تراني وصلت والمكان زحمة شوي"],
        ["خالد", "جاي بالطريق 5 دقايق وأكون عندكم 🚀"],
        ["أبو فهد", "المقهى رهيب والقهوة عالمية ☕✨"]
      ],
      en: [
        ["Alex", "Guys where are we going tonight? 🚗🔥"],
        ["Sam", "I'm ready, just don't be late like last time 😂"],
        ["Maya", "Coffee is on me today if we pick a good spot ☕"],
        ["Alex", "Okay let's meet at 9 near downtown and decide after, please nobody ghost this time like last Friday"],
        ["Leo", "Did you guys see the game highlights? Insane ⚽🔥"],
        ["Sam", "Bro ignore the game and come hang out first 😂😂"],
        ["Alex", "Leo disappearing for 6 hours then changing the topic as usual 😂"],
        ["Maya", "Just arrived and the place is packed!"],
        ["Sam", "On my way, 5 minutes out 🚀"],
        ["Alex", "Best coffee spot this year hands down ☕✨"]
      ],
      es: [
        ["Carlos", "Chicos ¿dónde vamos esta noche? 🚗🔥"],
        ["Sofía", "Yo lista, pero no lleguen tarde como siempre 😂"],
        ["Mateo", "El café va por mi cuenta si elegimos buen sitio ☕"],
        ["Carlos", "Quedamos a las 9 en el centro y luego vemos, por favor nadie desaparezca como el viernes pasado"],
        ["Diego", "¿Vieron el partido de ayer? Qué locura ⚽🔥"],
        ["Sofía", "Deja el partido y ven primero 😂😂"],
        ["Carlos", "Diego tarda 6 horas en responder y cambia de tema 😂"],
        ["Mateo", "Ya llegué y está lleno el lugar"],
        ["Sofía", "Voy en camino, 5 minutos 🚀"],
        ["Carlos", "El mejor café del año sin duda ☕✨"]
      ]
    };

    const seed = demos[state.lang];
    const lines = [];
    let base = new Date(2026, 0, 5, 19, 15);

    for (let i = 0; i < 340; i++) {
      const pick = seed[i % seed.length];
      const author = pick[0];
      let stepMins = 4 + (i * 13) % 45;
      if (i % 19 === 0) stepMins = 360;
      if (author === seed[4][0]) stepMins += 190;
      base = new Date(base.getTime() + stepMins * 60000);
      if (author === seed[1][0] && i % 4 === 0) base.setHours(1 + (i % 3), 20);
      if (base.getFullYear() > 2026) base = new Date(2026, 11, 10, 22, 10);

      const d = `${String(base.getDate()).padStart(2, "0")}/${String(base.getMonth() + 1).padStart(2, "0")}/${base.getFullYear()}`;
      const tm = `${String(base.getHours()).padStart(2, "0")}:${String(base.getMinutes()).padStart(2, "0")}`;
      lines.push(`[${d}, ${tm}:00] ${author}: ${pick[1]}`);
      if (i % 25 === 0) lines.push(`[${d}, ${tm}:10] ${author}: Media omitted`);
    }

    state.allMessages = parseWhatsAppText(lines.join("\n"));
    state.filterMode = "2026";
    setStatus("", "");
    runFilterAndRender(true);
    $("results").scrollIntoView({ behavior: "smooth" });
  }

  // Bind buttons (supports both SPA button lang-switch and multi-page anchor lang-switch)
  document.querySelectorAll("button.lang-btn[data-lang]").forEach(btn => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  const dropZone = $("dropZone");
  const fileInput = $("fileInput");

  $("chooseBtn").addEventListener("click", e => { e.stopPropagation(); fileInput.click(); });
  $("demoBtn").addEventListener("click", e => { e.stopPropagation(); loadDemoChat(); });
  dropZone.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", e => handleFile(e.target.files[0]));

  dropZone.addEventListener("dragover", e => { e.preventDefault(); dropZone.classList.add("dragover"); });
  dropZone.addEventListener("dragleave", () => dropZone.classList.remove("dragover"));
  dropZone.addEventListener("drop", e => {
    e.preventDefault(); dropZone.classList.remove("dragover");
    handleFile(e.dataTransfer.files[0]);
  });

  $("filter2026").addEventListener("click", () => { state.filterMode = "2026"; runFilterAndRender(false); });
  $("filterAll").addEventListener("click", () => { state.filterMode = "all"; runFilterAndRender(false); });
  $("maskToggle").addEventListener("click", () => { state.maskNames = !state.maskNames; runFilterAndRender(false); });
  $("resetBtn").addEventListener("click", () => {
    state.allMessages = []; fileInput.value = ""; $("results").style.display = "none";
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  $("openStoryBtn").addEventListener("click", openStory);
  $("storyClose").addEventListener("click", () => $("storyModal").classList.remove("open"));
  $("storyPrev").addEventListener("click", () => {
    if (state.storyIdx > 0) { state.storyIdx--; renderStorySlide(); }
  });
  $("storyNext").addEventListener("click", () => {
    if (state.storyIdx < state.storySlides.length - 1) {
      state.storyIdx++; renderStorySlide();
    } else {
      $("storyModal").classList.remove("open");
      exportCard("story", false);
    }
  });

  document.addEventListener("keydown", e => {
    if (!$("storyModal").classList.contains("open")) return;
    if (e.key === "Escape") $("storyModal").classList.remove("open");
    if (e.key === "ArrowRight") {
      if (state.lang === "ar") $("storyPrev").click(); else $("storyNext").click();
    }
    if (e.key === "ArrowLeft") {
      if (state.lang === "ar") $("storyNext").click(); else $("storyPrev").click();
    }
  });

  $("dlStoryBtn").addEventListener("click", () => exportCard("story", false));
  $("dlSquareBtn").addEventListener("click", () => exportCard("square", false));
  $("shareNativeBtn").addEventListener("click", () => exportCard("story", true));
  $("shareToolBtn").addEventListener("click", async () => {
    const t = I18N[state.lang];
    const shareUrl = window.location.href.split("#")[0];
    const shareData = { title: "WhatsApp Wrapped 2026", text: t.shareToolText + "\n" + shareUrl, url: shareUrl };
    if (navigator.share) {
      try { await navigator.share(shareData); return; }
      catch (e) { if (e && e.name === "AbortError") return; }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setStatus("", t.shareToolCopied);
    } catch (e) {
      const field = document.createElement("textarea");
      field.value = shareUrl;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try { document.execCommand("copy"); setStatus("", t.shareToolCopied); }
      finally { field.remove(); }
    }
  });

  applyLanguage(state.lang);
})();
