/* Free Forever: bilingual UI dictionary (en / fa) + RTL switcher.
 *
 * English stays baked into index.html for SEO and no-JS readers. Switching to
 * Persian ("fa") flips <html lang="fa" dir="rtl">, updates UI copy in place,
 * and lets assets/app.js render translated rows from window.TOOLS_FA.
 *
 * Persian copy follows ali2000hos/persian-writing: formal-but-human register,
 * no bureaucratic/AI tells, strict ZWNJ, Persian punctuation/digits, and no
 * Persian line opening with a Latin word.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "ff-lang";

  var FA = {
    langName: "فارسی",
    switchLabel: "English",
    switchAria: "تغییر زبان به انگلیسی",
    docTitle: "ابزارهای رایگان کدنویسی: {forever} رایگان همیشگی، {limited} محدود",

    tierLabel: { forever: "رایگان همیشگی", limited: "محدود", reference: "مرجع" },
    tierFull: { forever: "رایگان همیشگی", limited: "رایگان محدود", reference: "مرجع" },
    howLabel: {
      ads: "تبلیغ در ابزار",
      "ads+offers": "تبلیغ و دیوار پیشنهاد",
      "ads+share": "تبلیغ و سهم درآمد",
      vendor: "بودجه شرکت",
      gateway: "استخر مدل رایگان",
      local: "سخت‌افزار خودتان",
      none: "اعلام نشده"
    },
    howShort: {
      ads: "تبلیغ",
      "ads+offers": "پیشنهاد",
      "ads+share": "سهم درآمد",
      vendor: "شرکت",
      gateway: "استخر",
      local: "محلی"
    },
    catShort: {
      agent: "ترمینال", ide: "ویرایشگر", chat: "چت", api: "رابط API",
      local: "محلی", earn: "درآمد", directory: "فهرست", student: "دانشجویی"
    },
    catLabel: {
      agent: "ایجنت ترمینال", ide: "ویرایشگر کد", chat: "چت",
      api: "کلید و رابط API", local: "اجرای محلی", earn: "درآمد حین کدنویسی",
      directory: "فهرست مرجع", student: "بسته دانشجویی"
    },

    skip: "رفتن به فهرست",
    navAll: 'همه <span data-count="all">{all}</span>',
    navTiers: "سطح‌ها",
    navFunding: "منبع هزینه",
    navMethod: "روش بررسی",
    navAria: "بخش‌های صفحه",
    headSearch: 'جستجو <kbd>/</kbd>',
    checkedPrefix: "بررسی ",
    heroTitle: "رایگان، یا فقط <em>فعلاً رایگان؟</em>",
    heroLede: "چهل‌وسه ابزار کدنویسی هوش مصنوعی؛ هر کدام از صفحه رسمی خودش خوانده شده و بر اساس پرداخت‌کننده واقعی دسته‌بندی شده است. نکته ناگفته‌ای که صفحه قیمت پنهان می‌کند، زیر هر ردیف آمده است.",
    heroStats: [
      { jump: "all", html: '<b data-count="all">{all}</b> مورد' },
      { jump: "forever", html: '<b data-count="forever">{forever}</b> رایگان همیشگی' },
      { jump: "limited", html: '<b data-count="limited">{limited}</b> رایگان محدود' },
      { jump: "reference", html: '<b data-count="reference">{reference}</b> مرجع' }
    ],
    heroNote: "گردآوری ۶ نوامبر ۲۰۲۶، بازبینی ۲۶ نوامبر و به‌روزرسانی ۱۸ دسامبر ۲۰۲۶. هیچ چیز اینجا بی‌قیدوشرط رایگان نیست: هر ابزار مصرف را می‌سنجد و بیشترشان در ازای آن پرامپت‌هایتان را می‌گیرند.",
    listTitle: "فهرست ابزارهای رایگان کدنویسی",
    searchPlaceholder: "جستجو در {all} ابزار: تبلیغ، آفلاین، Gemini",
    searchAria: "جستجوی ابزارها",
    clearSearchAria: "پاک کردن جستجو",
    tabAll: 'همه <b data-count="all">{all}</b>',
    tabForever: 'رایگان همیشگی <b data-count="forever">{forever}</b>',
    tabLimited: 'محدود <b data-count="limited">{limited}</b>',
    tabReference: 'مرجع <b data-count="reference">{reference}</b>',
    filtersBtn: "فیلترها",
    sortLabel: "مرتب‌سازی",
    sortOptions: {
      tier: "سطح، سپس نام",
      name: "نام، الف تا ی",
      read: "تازه‌ترین بررسی"
    },

    freePrefix: "رایگان شامل: ",
    catchTag: "نکته مهم",
    moreSuffix: " مورد دیگر",
    fewerLabel: "بستن",
    allCatches: "همه نکات",
    fewerCatches: "بستن نکات",
    runsAs: "نوع ابزار",
    runsOn: "پلتفرم‌ها",
    paidBy: "منبع هزینه",
    licence: "مجوز",
    read: "تاریخ بررسی",
    whyHeading: "دلیل حضور در فهرست",
    sourcesLabel: "منابع: ",
    detailsAria: "جزئیات و منابع برای ",
    detailsTitle: "جزئیات و منابع",
    vendorBadge: "صفحه رسمی",
    vendorTitle: "خوانده‌شده از صفحه رسمی شرکت",
    dirBadge: "فهرست مرجع",
    dirTitle: "برداشته از یک فهرست مرجع",
    entrySingular: " مورد",
    entryPlural: " مورد",
    andMore: " · و {n} مورد دیگر",
    countAll: "<b>{n}</b> مورد در همه سطح‌ها",
    countFiltered: "<b>{n}</b> از {total}",
    srcSite: "سایت",

    // Sections (01 - 05)
    sec01Kicker: "۰۱ · سطح‌ها",
    sec01Title: "سه سطح؛ چون «رایگان» یک معنی ندارد",
    sec01Lede: "یک ابزار گاهی یعنی هیچ‌وقت پولی نمی‌دهید و گاهی یعنی <em>هنوز</em> پولی نداده‌اید. قاطی کردن این دو باعث می‌شود یک آزمایش ۵ اعتباری را جایگزین اشتراک ۲۰ دلاری معرفی کنیم.",
    defs: [
      {
        title: 'رایگان همیشگی <span data-count="forever">{forever}</span>',
        body: "پول از جیب کاربر نمی‌آید و تاریخ انقضا ندارد: تبلیغ، بودجه شرکت، حمایت دانشگاه یا سخت‌افزار خودتان.",
        note: "<b>سنجش سریع</b>بپرسید ماه آینده قبض پردازش را چه کسی می‌دهد. اگر پاسخ تبلیغ‌دهنده یا شرکت سازنده است، دوام می‌آورد."
      },
      {
        title: 'رایگان محدود <span data-count="limited">{limited}</span>',
        body: "سهمیه واقعی است، اما تمام می‌شود: اعتبار ماهانه، گرنت یک‌باره، سقف پنهان یا دوره تبلیغاتی که شرکت می‌تواند قطع کند.",
        note: "<b>سنجش سریع</b>زمان ریست را پیدا کنید. اگر یک‌باره است یا عددش اعلام نشده، آن را نسخه آزمایشی بدانید."
      },
      {
        title: 'مرجع <span data-count="reference">{reference}</span>',
        body: "این‌ها ابزار نیستند. فهرست‌هایی که ردیف‌های خود را خودکار می‌سنجند و بسته‌های دانشجویی که تأیید هویت می‌خواهند.",
        note: "<b>سنجش سریع</b>به‌جای عدد روی تیتر، لینک منبع را باز کنید."
      }
    ],

    sec02Kicker: "۰۲ · چه کسی می‌پردازد",
    sec02Title: "شش راهی که هزینه از دوش کاربر برداشته می‌شود",
    sec02Lede: "هزینه همه این موارد را کسی می‌پردازد. نوار هر گروه، سهم آن از ابزارهای واقعی صفحه است.",
    funds: [
      {
        title: "تبلیغ در ابزار",
        body: "یک خط یا کارت اسپانسر داخل محیط کار. توجه از کاربر است و هزینه مدل از تبلیغ‌دهنده.",
        cost: "<b>هزینه واقعی:</b> اجازه تحلیل نشست برای هدف‌گیری تبلیغ. حتماً جزئیاتش را بخوانید."
      },
      {
        title: "دیوار پیشنهاد",
        body: "کار کوچکی در مرورگر انجام می‌دهید و پاداش پس از کسر کارمزد به اعتبار تبدیل می‌شود.",
        cost: "<b>هزینه واقعی:</b> زمان، و نظرسنجی‌هایی که وسط راه رد می‌شوند و پولی نمی‌دهند."
      },
      {
        title: "بودجه شرکت",
        body: "گوگل، AWS، انویدیا یا یک دانشگاه هزینه پردازش را می‌دهد تا کاربر جذب کند.",
        cost: "<b>هزینه واقعی:</b> ساخت حساب و ریسک کاهش ناگهانی سهمیه. پلن رایگان Gemini CLI در ۱۸ ژوئن ۲۰۲۶ متوقف شد."
      },
      {
        title: "استخر مدل رایگان چرخشی",
        body: "گیت‌وی چند مدل متن‌باز را رایگان عرضه می‌کند و با تغییر هزینه‌ها فهرست را عوض می‌کند.",
        cost: "<b>هزینه واقعی:</b> مدلی که انتخاب کرده‌اید ممکن است وسط پروژه از فهرست حذف شود."
      },
      {
        title: "برگشت درآمد به کاربر",
        body: "درآمد تبلیغ بین پلتفرم و کاربر تقسیم می‌شود: ۵۰٪ در ADCode و idlepay، و ۷۰٪ در Idlen.",
        cost: "<b>هزینه واقعی:</b> هیچ‌چیز مستقیم، اما درآمد تابع بازار تبلیغ است نه ساعت کار."
      },
      {
        title: "سخت‌افزار خودتان",
        body: "اجرای محلی با مدل‌های متن‌باز؛ بدون حساب، کلید یا ارسال تله‌متری.",
        cost: "<b>هزینه واقعی:</b> کارت گرافیک، برق و کیفیتی پایین‌تر از مدل‌های پرچم‌دار."
      }
    ],

    sec03Kicker: "۰۳ · پیش از چسباندن کد",
    sec03Title: "شش سؤالی که صفحه محصول بی‌پاسخ می‌گذارد",
    sec03Lede: "سؤال مرتبط با کارتان را باز کنید. پاسخ‌ها دقیقاً دلیل ساخته شدن این فهرست هستند.",
    checks: [
      {
        q: "چه کسی پرامپت‌ها را می‌خواند؟",
        a: "پاسخ‌ها زمین تا آسمان فرق دارند: ابزار free-pi نشست‌ها را ذخیره می‌کند و ممکن است بفروشد؛ ابزار Freebuff می‌گوید پیام‌ها برای آموزش مدل تبلیغ بررسی می‌شوند؛ ابزار VibeFree فقط ۱٬۵۰۰ کاراکتر اول را برای برچسب موضوعی می‌خواند؛ ابزار idlepay فقط یک زمان‌سنج ثبت می‌کند. پیش از چسباندن کد شرکت، این بند را بخوانید."
      },
      {
        q: "واحد سهمیه چیست؟",
        a: "ساعت (Freebuff)، زمان اجرای ایجنت (Tenzy)، اعتبار هر نوبت (Clixad)، ضریب نرخ پایه (free-pi) یا تعداد پاسخ در هر ۵ ساعت (Autohand). دو ابزار با وعده «سهمیه روزانه» گاهی ۵۰ برابر با هم اختلاف دارند."
      },
      {
        q: "آیا مدل رایگان همان مدل خوب است؟",
        a: "معمولاً نه. بیشتر پلن‌های رایگان روی مدل‌های سبک‌تر اجرا می‌شوند و مدل‌های قدرتمند پشت پرداخت می‌مانند."
      },
      {
        q: "بعد از تمام شدن سهمیه چه می‌شود؟",
        a: "سه حالت پیش می‌آید: زمان ریست نشان داده می‌شود (freecode)، سهمیه آن روز تمام می‌شود (Freebuff و Tenzy)، یا دعوت به دیوار پیشنهاد و پرداخت می‌شود (Clixad و ADCode)."
      },
      {
        q: "آیا ممکن است پلن رایگان جمع شود؟",
        a: "بله. پلن رایگان Gemini CLI در مارس ۲۰۲۶ محدود و در ۱۸ ژوئن ۲۰۲۶ خاموش شد. ابزارهای متن‌باز با مجوز MIT یا Apache-2.0 انتخاب امن‌تری هستند."
      },
      {
        q: "آیا کارت بانکی یا حساب لازم است؟",
        a: "هیچ‌کدام از {forever} ابزار رایگان همیشگی کارت بانکی نمی‌خواهند، اما برخی ساخت حساب (مثل GitHub، Google یا AWS) لازم دارند."
      }
    ],

    sec04Kicker: "۰۴ · روش بررسی",
    sec04Title: "چه چیزهایی بررسی شد و چه چیزهایی نه",
    methodLeftTitle: "آنچه انجام شد",
    methodLeft: [
      "صفحه رسمی، قیمت‌گذاری و مستندات هر ابزار در ۶ نوامبر ۲۰۲۶ خوانده شد و در ۲۶ نوامبر و ۱۸ دسامبر ۲۰۲۶ دوباره بازبینی و به‌روزرسانی شد.",
      "به‌جای تیتر صفحه اول، اسناد حریم خصوصی و متن رضایت‌نامه خوانده شد. عبارت «ممکن است به اشخاص ثالث فروخته شود» در free-pi فقط در صفحه رضایت‌نامه آمده است.",
      "هرجا سازنده عددی اعلام نکرده بود، برچسب «فهرست مرجع» خورده و به منبع رصدشونده لینک شده است.",
      "فهرست‌های وبلاگی و مقاله‌های تبلیغاتی به‌عنوان سند پذیرفته نشدند."
    ],
    methodRightTitle: "آنچه انجام نشد",
    methodRight: [
      "هیچ CLI نصب یا ثبت‌نام نشد؛ بنابراین سرعت، کیفیت کد و سهمیه واقعی هر نوبت اندازه‌گیری نشده است.",
      "هیچ بنچمارک کیفیتی گرفته نشده؛ این صفحه رتبه‌بندی کیفیت نیست.",
      "پلن‌های رایگان بی‌خبر تغییر می‌کنند. تاریخ بررسی کنار هر مورد هست؛ پیش از تکیه بر عددها، لینک منبع را دوباره ببینید.",
      "هیچ لینک همکاری در فروش، کد معرفی یا اسپانسری در این صفحه نیست."
    ],

    sec05Kicker: "۰۵ · تنها قانون",
    sec05Title: "تنها قانونی که همیشه درست می‌ماند",
    sec05Body: "هر ابزاری در این فهرست پرامپت‌ها را جایی بیرون از کنترل شما پردازش می‌کند. رمزها و کلیدهای API را وارد پرامپت نکنید و درباره کد شرکت از کارفرما بپرسید. رایگان بودن معامله منصفانه‌ای است، به شرطی که دقیقاً بدانید چه چیزی در ازایش داده‌اید."
  };

  // Snapshot original English markup once so switching back to "en" is exact.
  var snapshot = null;

  function captureSnapshot() {
    if (snapshot) return;
    var q = function (s) { return document.querySelector(s); };
    var qa = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
    snapshot = {
      title: document.title,
      skip: q(".skip") ? q(".skip").textContent : "",
      navAria: q(".head-nav") ? q(".head-nav").getAttribute("aria-label") : "",
      nav: qa(".head-nav a").map(function (a) { return a.innerHTML; }),
      headSearch: q("#jump-search") ? q("#jump-search").innerHTML : "",
      heroTitle: q(".hero h1") ? q(".hero h1").innerHTML : "",
      heroLede: q(".hero .lede") ? q(".hero .lede").innerHTML : "",
      heroStats: qa(".hero .stats li a").map(function (a) { return a.innerHTML; }),
      heroNote: q(".hero-note") ? q(".hero-note").innerHTML : "",
      listTitle: q("#list-title") ? q("#list-title").textContent : "",
      searchPlaceholder: q("#search") ? q("#search").getAttribute("placeholder") : "",
      searchAria: q("#search") ? q("#search").getAttribute("aria-label") : "",
      clearSearchAria: q("#clear-search") ? q("#clear-search").getAttribute("aria-label") : "",
      tabs: qa("#filters button").map(function (b) { return b.innerHTML; }),
      filtersBtn: q("#filters-btn") ? q("#filters-btn").childNodes[0].textContent : "",
      sortLabel: q(".sort .vh") ? q(".sort .vh").textContent : "",
      sortOptions: qa("#sort option").map(function (o) { return o.textContent; }),
      sec01: captureSection("#tiers"),
      sec02: captureSection("#funding"),
      sec03: captureSection("#checks"),
      sec04: captureSection("#method"),
      defs: qa("#tiers .def").map(function (el) {
        return {
          h3: el.querySelector("h3").innerHTML,
          p: el.querySelector("p:not(.def-note)").innerHTML,
          note: el.querySelector(".def-note").innerHTML
        };
      }),
      funds: qa("#funding .fund").map(function (el) {
        return {
          h3: el.querySelector("h3").textContent,
          body: el.querySelector("p:not(.fund-cost):not(.fund-who)").innerHTML,
          cost: el.querySelector(".fund-cost").innerHTML
        };
      }),
      checks: qa("#checks details").map(function (el) {
        return {
          q: el.querySelector("summary").innerHTML,
          a: el.querySelector(".q-a").innerHTML
        };
      }),
      method: qa("#method .method > div").map(function (el) {
        return {
          h3: el.querySelector("h3").textContent,
          items: Array.prototype.slice.call(el.querySelectorAll("li")).map(function (li) { return li.innerHTML; })
        };
      }),
      closing: q(".closing") ? {
        kicker: q(".closing .kicker").textContent,
        h2: q(".closing h2").textContent,
        p: q(".closing p:not(.kicker)").innerHTML
      } : null
    };
  }

  function captureSection(sel) {
    var s = document.querySelector(sel + " .sechead");
    if (!s) return null;
    var lede = s.querySelector(".seclede");
    return {
      kicker: s.querySelector(".kicker").textContent,
      h2: s.querySelector("h2").textContent,
      lede: lede ? lede.innerHTML : null
    };
  }

  function fmt(str, counts) {
    return String(str).replace(/\{(\w+)\}/g, function (_, k) {
      return counts && counts[k] !== undefined ? counts[k] : "";
    });
  }

  function getCounts() {
    var c = { forever: 0, limited: 0, reference: 0 };
    var list = window.TOOLS || [];
    list.forEach(function (t) { c[t.tier] = (c[t.tier] || 0) + 1; });
    c.all = list.length;
    return c;
  }

  function applyStatic(lang) {
    captureSnapshot();
    var c = getCounts();
    var q = function (s) { return document.querySelector(s); };
    var qa = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
    var isFa = lang === "fa";

    document.documentElement.lang = isFa ? "fa" : "en";
    document.documentElement.dir = isFa ? "rtl" : "ltr";

    var sw = q("#lang-switch");
    if (sw) {
      sw.textContent = isFa ? FA.switchLabel : FA.langName;
      sw.setAttribute("aria-label", isFa ? FA.switchAria : "Switch language to Persian");
      sw.setAttribute("lang", isFa ? "en" : "fa");
    }

    if (isFa) {
      document.title = fmt(FA.docTitle, c);
      if (q(".skip")) q(".skip").textContent = FA.skip;
      if (q(".head-nav")) q(".head-nav").setAttribute("aria-label", FA.navAria);
      var navLinks = qa(".head-nav a");
      [fmt(FA.navAll, c), FA.navTiers, FA.navFunding, FA.navMethod].forEach(function (html, i) {
        if (navLinks[i]) navLinks[i].innerHTML = html;
      });
      if (q("#jump-search")) {
        var svg = q("#jump-search svg");
        q("#jump-search").innerHTML = (svg ? svg.outerHTML : "") + " " + FA.headSearch;
      }
      if (q(".hero h1")) q(".hero h1").innerHTML = FA.heroTitle;
      if (q(".hero .lede")) q(".hero .lede").innerHTML = FA.heroLede;
      qa(".hero .stats li a").forEach(function (a, i) {
        if (FA.heroStats[i]) a.innerHTML = fmt(FA.heroStats[i].html, c);
      });
      if (q(".hero-note")) q(".hero-note").innerHTML = FA.heroNote;
      if (q("#list-title")) q("#list-title").textContent = FA.listTitle;
      if (q("#search")) {
        q("#search").setAttribute("placeholder", fmt(FA.searchPlaceholder, c));
        q("#search").setAttribute("aria-label", FA.searchAria);
      }
      if (q("#clear-search")) q("#clear-search").setAttribute("aria-label", FA.clearSearchAria);
      var tabBtns = qa("#filters button");
      [FA.tabAll, FA.tabForever, FA.tabLimited, FA.tabReference].forEach(function (html, i) {
        if (tabBtns[i]) tabBtns[i].innerHTML = fmt(html, c);
      });
      if (q("#filters-btn")) q("#filters-btn").childNodes[0].textContent = FA.filtersBtn + " ";
      if (q(".sort .vh")) q(".sort .vh").textContent = FA.sortLabel;
      qa("#sort option").forEach(function (o) {
        if (FA.sortOptions[o.value]) o.textContent = FA.sortOptions[o.value];
      });

      setSec("#tiers", FA.sec01Kicker, FA.sec01Title, FA.sec01Lede);
      setSec("#funding", FA.sec02Kicker, FA.sec02Title, FA.sec02Lede);
      setSec("#checks", FA.sec03Kicker, FA.sec03Title, FA.sec03Lede);
      setSec("#method", FA.sec04Kicker, FA.sec04Title, null);

      qa("#tiers .def").forEach(function (el, i) {
        var d = FA.defs[i]; if (!d) return;
        el.querySelector("h3").innerHTML = fmt(d.title, c);
        el.querySelector("p:not(.def-note)").innerHTML = d.body;
        el.querySelector(".def-note").innerHTML = d.note;
      });
      qa("#funding .fund").forEach(function (el, i) {
        var f = FA.funds[i]; if (!f) return;
        el.querySelector("h3").textContent = f.title;
        el.querySelector("p:not(.fund-cost):not(.fund-who)").innerHTML = f.body;
        el.querySelector(".fund-cost").innerHTML = f.cost;
      });
      qa("#checks details").forEach(function (el, i) {
        var ch = FA.checks[i]; if (!ch) return;
        var num = el.querySelector(".q-n");
        el.querySelector("summary").innerHTML = (num ? num.outerHTML : "") + ch.q;
        el.querySelector(".q-a").innerHTML = fmt(ch.a, c);
      });
      var mCols = qa("#method .method > div");
      if (mCols[0]) {
        mCols[0].querySelector("h3").textContent = FA.methodLeftTitle;
        mCols[0].querySelectorAll("li").forEach(function (li, i) { if (FA.methodLeft[i]) li.textContent = FA.methodLeft[i]; });
      }
      if (mCols[1]) {
        mCols[1].querySelector("h3").textContent = FA.methodRightTitle;
        mCols[1].querySelectorAll("li").forEach(function (li, i) { if (FA.methodRight[i]) li.textContent = FA.methodRight[i]; });
      }
      if (q(".closing")) {
        q(".closing .kicker").textContent = FA.sec05Kicker;
        q(".closing h2").textContent = FA.sec05Title;
        q(".closing p:not(.kicker)").textContent = FA.sec05Body;
      }
    } else if (snapshot) {
      document.title = snapshot.title;
      if (q(".skip")) q(".skip").textContent = snapshot.skip;
      if (q(".head-nav")) q(".head-nav").setAttribute("aria-label", snapshot.navAria);
      qa(".head-nav a").forEach(function (a, i) { if (snapshot.nav[i] !== undefined) a.innerHTML = snapshot.nav[i]; });
      if (q("#jump-search")) q("#jump-search").innerHTML = snapshot.headSearch;
      if (q(".hero h1")) q(".hero h1").innerHTML = snapshot.heroTitle;
      if (q(".hero .lede")) q(".hero .lede").innerHTML = snapshot.heroLede;
      qa(".hero .stats li a").forEach(function (a, i) { if (snapshot.heroStats[i] !== undefined) a.innerHTML = snapshot.heroStats[i]; });
      if (q(".hero-note")) q(".hero-note").innerHTML = snapshot.heroNote;
      if (q("#list-title")) q("#list-title").textContent = snapshot.listTitle;
      if (q("#search")) {
        q("#search").setAttribute("placeholder", snapshot.searchPlaceholder);
        q("#search").setAttribute("aria-label", snapshot.searchAria);
      }
      if (q("#clear-search")) q("#clear-search").setAttribute("aria-label", snapshot.clearSearchAria);
      qa("#filters button").forEach(function (b, i) { if (snapshot.tabs[i] !== undefined) b.innerHTML = snapshot.tabs[i]; });
      if (q("#filters-btn")) q("#filters-btn").childNodes[0].textContent = snapshot.filtersBtn;
      if (q(".sort .vh")) q(".sort .vh").textContent = snapshot.sortLabel;
      qa("#sort option").forEach(function (o, i) { if (snapshot.sortOptions[i] !== undefined) o.textContent = snapshot.sortOptions[i]; });

      restoreSec("#tiers", snapshot.sec01);
      restoreSec("#funding", snapshot.sec02);
      restoreSec("#checks", snapshot.sec03);
      restoreSec("#method", snapshot.sec04);

      qa("#tiers .def").forEach(function (el, i) {
        var d = snapshot.defs[i]; if (!d) return;
        el.querySelector("h3").innerHTML = d.h3;
        el.querySelector("p:not(.def-note)").innerHTML = d.p;
        el.querySelector(".def-note").innerHTML = d.note;
      });
      qa("#funding .fund").forEach(function (el, i) {
        var f = snapshot.funds[i]; if (!f) return;
        el.querySelector("h3").textContent = f.h3;
        el.querySelector("p:not(.fund-cost):not(.fund-who)").innerHTML = f.body;
        el.querySelector(".fund-cost").innerHTML = f.cost;
      });
      qa("#checks details").forEach(function (el, i) {
        var ch = snapshot.checks[i]; if (!ch) return;
        el.querySelector("summary").innerHTML = ch.q;
        el.querySelector(".q-a").innerHTML = ch.a;
      });
      qa("#method .method > div").forEach(function (el, i) {
        var m = snapshot.method[i]; if (!m) return;
        el.querySelector("h3").textContent = m.h3;
        el.querySelectorAll("li").forEach(function (li, j) { if (m.items[j] !== undefined) li.innerHTML = m.items[j]; });
      });
      if (snapshot.closing && q(".closing")) {
        q(".closing .kicker").textContent = snapshot.closing.kicker;
        q(".closing h2").textContent = snapshot.closing.h2;
        q(".closing p:not(.kicker)").innerHTML = snapshot.closing.p;
      }
    }
  }

  function setSec(sel, kicker, h2, lede) {
    var s = document.querySelector(sel + " .sechead");
    if (!s) return;
    s.querySelector(".kicker").textContent = kicker;
    s.querySelector("h2").textContent = h2;
    if (lede && s.querySelector(".seclede")) s.querySelector(".seclede").innerHTML = lede;
  }

  function restoreSec(sel, snap) {
    if (!snap) return;
    setSec(sel, snap.kicker, snap.h2, snap.lede);
  }

  function detectLang() {
    try {
      var p = new URLSearchParams(window.location.search).get("lang");
      if (p === "fa" || p === "en") return p;
    } catch (e) {}
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "fa" || saved === "en") return saved;
    } catch (e) {}
    return "en";
  }

  window.I18N = {
    STORAGE_KEY: STORAGE_KEY,
    fa: FA,
    detectLang: detectLang,
    saveLang: function (lang) {
      try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
      try {
        var url = new URL(window.location.href);
        if (lang === "fa") url.searchParams.set("lang", "fa");
        else url.searchParams.delete("lang");
        window.history.replaceState(null, "", url);
      } catch (e) {}
    },
    applyStatic: applyStatic
  };
})();
