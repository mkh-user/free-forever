/* Free Forever: bilingual UI dictionary (en / fa) + RTL switcher.
 *
 * English stays baked into index.html for SEO and no-JS readers. Switching to
 * Persian ("fa") flips <html lang="fa" dir="rtl">, translates all UI chrome
 * and sections in place, and lets assets/app.js render translated rows from
 * window.TOOLS_FA (data/tools.fa.js).
 */
(function () {
  "use strict";

  var STORAGE_KEY = "ff-lang";

  var FA = {
    langName: "فارسی",
    switchLabel: "English",
    switchAria: "تغییر زبان به انگلیسی",
    docTitle: "ابزارهای رایگان کدنویسی هوش مصنوعی: {forever} رایگان همیشگی، {limited} محدود",

    tierLabel: { forever: "رایگان همیشگی", limited: "محدود", reference: "مرجع" },
    tierFull: { forever: "رایگان همیشگی", limited: "رایگان محدود", reference: "مرجع" },
    howLabel: {
      ads: "تبلیغ در ابزار",
      "ads+offers": "تبلیغ + دیوار پیشنهاد",
      "ads+share": "تبلیغ + تقسیم درآمد",
      vendor: "بودجه شرکت",
      gateway: "استخر مدل رایگان",
      local: "سخت‌افزار خودتان",
      none: "اعلام نشده"
    },
    howShort: {
      ads: "تبلیغ",
      "ads+offers": "پیشنهاد",
      "ads+share": "درآمد مشترک",
      vendor: "شرکت",
      gateway: "استخر",
      local: "محلی"
    },
    catShort: {
      agent: "ترمینال", ide: "ویرایشگر", chat: "چت", api: "API",
      local: "محلی", earn: "درآمد", directory: "فهرست", student: "دانشجویی"
    },
    catLabel: {
      agent: "ایجنت ترمینال", ide: "ویرایشگر / IDE", chat: "چت",
      api: "API / کلید", local: "اجرای محلی", earn: "درآمد حین کدنویسی",
      directory: "دایرکتوری", student: "بسته دانشجویی"
    },

    skip: "رفتن به فهرست",
    navAll: 'همه <span data-count="all">{all}</span>',
    navTiers: "سطح‌ها",
    navFunding: "تأمین هزینه",
    navMethod: "روش بررسی",
    navAria: "بخش‌ها",
    headSearch: 'جستجو <kbd>/</kbd>',
    checkedPrefix: "بررسی ",
    heroTitle: "رایگان، یا فقط <em>فعلاً رایگان؟</em>",
    heroLede: "چهل‌وسه ابزار کدنویسی هوش مصنوعی، هر کدام بررسی‌شده از صفحه رسمی فروشنده و مرتب‌شده بر اساس اینکه واقعاً چه کسی هزینه را می‌پردازد. نکته پنهانی که صفحه قیمت‌گذاری نمی‌گوید زیر هر ردیف نوشته شده است.",
    heroStats: [
      { jump: "all", html: '<b data-count="all">{all}</b> مورد' },
      { jump: "forever", html: '<b data-count="forever">{forever}</b> رایگان همیشگی' },
      { jump: "limited", html: '<b data-count="limited">{limited}</b> رایگان محدود' },
      { jump: "reference", html: '<b data-count="reference">{reference}</b> مرجع' }
    ],
    heroNote: "گردآوری ۶ نوامبر ۲۰۲۶، بازبینی ۲۶ نوامبر و به‌روزرسانی ۱۸ دسامبر ۲۰۲۶. هیچ چیز اینجا کاملاً مجانی نیست: هر ابزار مصرف را محدود می‌کند و بیشترشان پرامپت‌های شما را در ازای آن می‌گیرند.",
    listTitle: "فهرست ابزارهای رایگان کدنویسی هوش مصنوعی",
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
      read: "جدیدترین بررسی"
    },

    freePrefix: "رایگان شامل: ",
    catchTag: "نکته مهم",
    moreSuffix: " مورد دیگر",
    fewerLabel: "کمتر",
    allCatches: "همه نکات",
    fewerCatches: "بستن نکات",
    runsAs: "نوع ابزار",
    runsOn: "پلتفرم‌ها",
    paidBy: "تأمین هزینه",
    licence: "مجوز",
    read: "تاریخ بررسی",
    whyHeading: "چرا در این فهرست است",
    sourcesLabel: "منابع: ",
    detailsAria: "جزئیات و منابع برای ",
    detailsTitle: "جزئیات و منابع",
    vendorBadge: "صفحه رسمی",
    vendorTitle: "خوانده‌شده از صفحه رسمی فروشنده",
    dirBadge: "دایرکتوری",
    dirTitle: "جزئیات از یک دایرکتوری بررسی‌شونده",
    entrySingular: " مورد",
    entryPlural: " مورد",
    andMore: " · و {n} مورد دیگر",
    countAll: "<b>{n}</b> مورد، همه سطح‌ها",
    countFiltered: "<b>{n}</b> از {total}",
    srcSite: "سایت",

    // Sections (01 - 05)
    sec01Kicker: "۰۱ · سطح‌ها",
    sec01Title: "سه سطح، چون «رایگان» یک چیز نیست",
    sec01Lede: "یک ابزار می‌تواند به این معنی رایگان باشد که هیچ‌وقت پولی نمی‌دهید، یا به این معنی که <em>هنوز</em> پولی نداده‌اید. قاطی کردن این دو باعث می‌شود یک آزمایش ۵ اعتباری را جایگزین اشتراک ۲۰ دلاری معرفی کنیم.",
    defs: [
      {
        title: 'رایگان همیشگی <span data-count="forever">{forever}</span>',
        body: "هزینه از جیب شما نمی‌آید و تاریخ انقضا ندارد: تبلیغ، بودجه شرکت، گرنت دانشگاهی یا سخت‌افزار خودتان.",
        note: "<b>چگونه آزمایشش کنیم</b>بپرسید ماه آینده چه کسی قبض پردازش را می‌دهد. اگر پاسخ تبلیغ‌دهنده یا فروشنده است، دوام می‌آورد."
      },
      {
        title: 'رایگان محدود <span data-count="limited">{limited}</span>',
        body: "سهمیه رایگان واقعی که تمام می‌شود: اعتبار ماهانه، گرنت یک‌باره، سقف اعلام‌نشده یا دوره تبلیغاتی که شرکت می‌تواند قطعش کند.",
        note: "<b>چگونه آزمایشش کنیم</b>زمان ریست را پیدا کنید. اگر یک‌باره است یا عددش اعلام نشده، آن را یک دوره آزمایشی بدانید."
      },
      {
        title: 'مرجع <span data-count="reference">{reference}</span>',
        body: "ابزار نیستند. دایرکتوری‌هایی که ردیف‌هایشان را خودکار بررسی می‌کنند و بسته‌های دانشجویی که نیاز به تأیید هویت دارند.",
        note: "<b>چگونه آزمایشش کنیم</b>لینک منبع را دنبال کنید، نه عدد روی تیتر را."
      }
    ],

    sec02Kicker: "۰۲ · چه کسی می‌پردازد",
    sec02Title: "شش راهی که یک ابزار برای شما رایگان می‌شود",
    sec02Lede: "هزینه همه ابزارهای این صفحه را کسی می‌پردازد. نوار هر گروه سهم آن از کل ابزارهای واقعی صفحه است.",
    funds: [
      {
        title: "تبلیغ در ابزار",
        body: "یک خط یا کارت اسپانسر داخل محیط کار. شما توجه می‌دهید و تبلیغ‌دهنده هزینه مدل را می‌پردازد.",
        cost: "<b>هزینه‌اش برای شما:</b> اجازه تحلیل نشست برای هدف‌گیری تبلیغ. حتماً میزانش را بخوانید."
      },
      {
        title: "دیوار پیشنهاد (Offerwall)",
        body: "کاری را در یک تب مرورگر انجام می‌دهید و درآمدش پس از کسر سهم پلتفرم تبدیل به اعتبار می‌شود.",
        cost: "<b>هزینه‌اش برای شما:</b> زمان، و رد شدن در نظرسنجی‌هایی که هیچ پرداختی ندارند."
      },
      {
        title: "پرداخت توسط شرکت",
        body: "گوگل، AWS، انویدیا یا یک دانشگاه هزینه پردازش را جذب می‌کند تا حساب کاربری شما را به‌دست بیاورد.",
        cost: "<b>هزینه‌اش برای شما:</b> ساخت حساب کاربری و ریسک کاهش ناگهانی سهمیه. پلن رایگان Gemini CLI در ۱۸ ژوئن ۲۰۲۶ متوقف شد."
      },
      {
        title: "استخر مدل رایگان چرخشی",
        body: "یک گیت‌وی چند مدل متن‌باز را رایگان قیمت‌گذاری می‌کند و فهرست را با تغییر هزینه‌ها عوض می‌کند.",
        cost: "<b>هزینه‌اش برای شما:</b> ممکن است مدلی که انتخاب کرده‌اید وسط پروژه ناپدید شود."
      },
      {
        title: "بازگشت درآمد به شما",
        body: "درآمد تبلیغات با کاربر تقسیم می‌شود: ۵۰٪ در ADCode و idlepay، و ۷۰٪ در Idlen.",
        cost: "<b>هزینه‌اش برای شما:</b> هیچی، اما درآمد تابع تقاضای تبلیغ‌دهنده است نه ساعت کاری شما."
      },
      {
        title: "سخت‌افزار خودتان",
        body: "اجرای محلی و مدل‌های متن‌باز. بدون حساب، بدون کلید و بدون ارسال تله‌متری.",
        cost: "<b>هزینه‌اش برای شما:</b> کارت گرافیک و برق، و کیفیت پایین‌تر از مدل‌های پرچم‌دار."
      }
    ],

    sec03Kicker: "۰۳ · پیش از چسباندن کد",
    sec03Title: "شش سؤالی که صفحه محصول جواب نمی‌دهد",
    sec03Lede: "سؤالی که به کارتان مربوط است را باز کنید. پاسخ‌ها همان دلیلی هستند که این صفحه ساخته شده است.",
    checks: [
      {
        q: "چه کسی پرامپت‌های من را می‌خواند؟",
        a: "پاسخ‌ها بسیار متفاوت‌اند: free-pi نشست‌ها را ذخیره می‌کند و ممکن است بفروشد؛ Freebuff می‌گوید پیام‌ها ممکن است برای آموزش مدل تبلیغ استفاده شوند؛ VibeFree تنها ۱٬۵۰۰ کاراکتر اول را برای برچسب موضوعی می‌خواند؛ idlepay فقط یک زمان‌سنج می‌خواند. پیش از چسباندن کد شرکت، حتماً این را بخوانید."
      },
      {
        q: "سهمیه بر چه اساسی شمرده می‌شود؟",
        a: "ساعت (Freebuff)، زمان ایجنت (Tenzy)، اعتبار هر نوبت (Clixad)، ضریب نرخ پایه (free-pi)، یا پاسخ در هر ۵ ساعت (Autohand). دو ابزار که می‌گویند «سهمیه روزانه» می‌توانند ۵۰ برابر با هم فرق داشته باشند."
      },
      {
        q: "آیا مدل رایگان همان مدل خوب است؟",
        a: "معمولاً نه. بیشتر پلن‌های رایگان روی مدل‌های سبک‌تر یا سریع‌تر اجرا می‌شوند و مدل‌های قدرتمندتر پشت پرداخت قرار دارند."
      },
      {
        q: "وقتی سهمیه تمام شود چه اتفاقی می‌افتد؟",
        a: "سه حالت دارد: زمان ریست را می‌گوید (freecode)، سهمیه آن روز تمام می‌شود (Freebuff و Tenzy)، یا شما را به دیوار پیشنهاد یا کارت بانکی دعوت می‌کند (Clixad و ADCode)."
      },
      {
        q: "آیا ممکن است این پلن رایگان حذف شود؟",
        a: "بله. پلن رایگان Gemini CLI در مارس ۲۰۲۶ محدود و در ۱۸ ژوئن ۲۰۲۶ خاموش شد. ابزارهای متن‌باز با مجوز MIT یا Apache-2.0 را در اولویت بگذارید."
      },
      {
        q: "آیا کارت بانکی یا حساب کاربری لازم است؟",
        a: "هیچ‌کدام از {forever} ابزار رایگان همیشگی کارت بانکی نمی‌خواهند، اما برخی حساب کاربری لازم دارند (مانند GitHub، Google یا AWS)."
      }
    ],

    sec04Kicker: "۰۴ · روش بررسی",
    sec04Title: "چه چیزهایی بررسی شد و چه چیزهایی نه",
    methodLeftTitle: "آنچه انجام شد",
    methodLeft: [
      "صفحه رسمی، قیمت‌گذاری و مستندات هر فروشنده در ۶ نوامبر ۲۰۲۶ خوانده شد و در ۲۶ نوامبر و ۱۸ دسامبر ۲۰۲۶ دوباره بررسی و به‌روزرسانی شد.",
      "به‌جای خلاصه صفحه اول، اسناد حریم خصوصی و رضایت‌نامه خوانده شد. عبارت «ممکن است به اشخاص ثالث فروخته شود» در free-pi فقط داخل صفحه رضایت‌نامه دیده می‌شود.",
      "جایی که خود فروشنده محدودیت را اعلام نکرده بود، برچسب دایرکتوری خورده و به منابع بررسی‌شونده ارجاع شده است.",
      "فهرست‌های وبلاگی و سایت‌های تبلیغاتی به‌عنوان مدرک نادیده گرفته شدند."
    ],
    methodRightTitle: "آنچه انجام نشد",
    methodRight: [
      "ابزارهای CLI نصب یا ثبت‌نام نشدند؛ پس سرعت، کیفیت کد و سهمیه دقیق هر نوبت اندازه‌گیری نشده است.",
      "هیچ بنچمارک کیفیتی انجام نشده؛ این فهرست یک رتبه‌بندی کیفیت نیست.",
      "پلن‌های رایگان بدون اطلاع عوض می‌شوند. تاریخ بررسی روی هر مورد هست؛ پیش از اعتماد دوباره لینک را ببینید.",
      "هیچ لینک همکاری در فروش، کد معرفی یا اسپانسر در این صفحه وجود ندارد."
    ],

    sec05Kicker: "۰۵ · تنها قانون",
    sec05Title: "تنها قانونی که از همه این‌ها جان سالم به در می‌برد",
    sec05Body: "هر ابزاری در این فهرست پرامپت شما را جایی خارج از کنترل شما پردازش می‌کند. رمزها و کلیدهای API را بیرون از پرامپت نگه دارید و برای کد شرکت از کارفرما اجازه بگیرید. رایگان بودن معامله خوبی است، به شرطی که دقیقاً بدانید چه چیزی در ازایش داده‌اید."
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
