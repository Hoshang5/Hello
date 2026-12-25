// ========================================================
//                     نصوص اللعبة
// ========================================================
// ▸ غيّر بس الكلام اللي بين " " أو ` `
// ▸ لا تغيّر الأسماء اللي قبل : ولا اللي بين ${ }
// ▸ السطور اللي أولها // شرح وما بتأثر على اللعبة
// ========================================================
TEXTS("de", {

  // ========== تشغيل اللغة "on" أو "off" ==========
  STATUS: "off", // اللغة: "off" بيضل زرها ظاهر وبيطلع "قيد التطوير"

  // ========== وسائل المساعدة "on" أو "off" ==========
  HELPERS: [
    // "off" = ظاهرة بس قيد التطوير (لا تغيّر الترتيب، ولازم 6 على الأقل "on")
    "on", // Glücksrad
    "on", // Freund anrufen
    "on", // Punktabzug
    "on", // Frage tauschen
    "on", // Extrazeit
    "on", // Hinweis
    "on", // Frage klauen
    "on", // Gegner stumm
    "on", // Zwei Antworten
    "on", // Extrazug
  ],

  // ========== اتجاه الكتابة: "rtl" من اليمين، "ltr" من اليسار ==========
  DIR: "ltr",

  // ========== القوائم الرئيسية (البداية، الإعدادات، أسماء الفرق) ==========
  T: {
    // اسم اللغة على الزر
    label: "Deutsch",
    // عنوان وسائل المساعدة
    hm: "Joker",
    // زر الاختيار اليدوي
    hp: "Selbst wählen",
    // زر العشوائي
    hr: "Zufällig",
    // زر لف
    spin: "Drehen",
    // زر تمام
    done: "Fertig",
    // عنوان اختيار اللغة
    lang: "Sprache wählen",
    // عنوان اختيار المود
    mode: "Modus wählen",
    // زر ابدأ
    start: "Starten",
    // زر رجوع
    back: "Zurück",
    // عنوان أسماء الفرق
    names: "Teamnamen",
    // الأسماء الافتراضية للفريقين
    t: ["Team eins", "Team zwei"],
    // زر التأكيد
    confirm: "Bestätigen",
    // تنبيه: الاسمين متل بعض
    same: "Jedes Team braucht einen eigenen Namen",
    // عنوان صفحة المساعدات
    pick: "Joker",
    // زر يلا نلعب
    play: "Los geht’s",
    // رسالة جاهزين
    soon: "Bereit! Als Nächstes kommen die Fragen",
    // أسماء وسائل المساعدة
    h: [
      "Glücksrad",
      "Freund anrufen",
      "Punktabzug",
      "Frage tauschen",
      "Extrazeit",
      "Hinweis",
      "Frage klauen",
      "Gegner stumm",
      "Zwei Antworten",
      "Extrazug",
    ],
  },

  // ========== شرح كل وسيلة مساعدة (بنفس ترتيب الوسائل) ==========
  DESC: [
    "Dreht und ändert die Punkte der Frage",
    "Ruft jemanden an",
    "Bei richtiger Antwort verliert das andere Team die Punkte",
    "Frage austauschen",
    "Mehr Bedenkzeit",
    "Ein Tipp zur Antwort",
    "Frage des anderen Teams nehmen",
    "Das andere Team darf nicht antworten",
    "Zwei Antworten geben",
    "Ihr bleibt am Zug und wählt noch eine Frage",
  ],

  // ========== اسم زر "طريقة اللعب" ==========
  HELPBTN: "So wird gespielt",

  // ========== شاشات "طريقة اللعب" ==========
  HOW: {
    next: "Weiter",
    done: "Los!",
    toss: "Wer beginnt?",
    first: (n) => `${n} beginnt!`,
    steps: [
      ["Aussehen wählen", "Sprache und Modus aussuchen."],
      [
        "Teams benennen",
        "Jedes Team gibt seinen Namen ein.",
      ],
      ["3 Joker", "Am Rad wählen oder zufällig verteilen."],
      ["Auslosung", "Sie entscheidet, wer beginnt."],
    ],
  },

  // ========== لوحة اللعب وشاشة السؤال ==========
  BT: {
    // عنوان اللعبة فوق اللوحة
    title: "Team Challenge",
    // زر تكملة
    stay: "Weiter",
    // خلص الوقت
    up: "Aus!",
    // الإجابة
    ans: "Antwort",
    // زر رجوع
    back: "Zur Frage",
    // أي فريق؟
    which: "Welches Team?",
    // مين جاوب صح؟
    who: "Wer hat richtig geantwortet?",
    // العودة للإجابة
    toAns: "Zur Antwort",
    // كلمة نقطة
    pts: "Punkte",
    // إنهاء اللعبة
    end: "Spiel beenden",
    // الرجوع للوحة
    board: "Zum Spielfeld",
    // الخروج
    exit: "Verlassen",
    // وسائل المساعدة
    help: "Joker",
    // تأكيد الخروج
    sure: "Spiel verlassen?",
    // إظهار الإجابة
    show: "Antwort zeigen",
    // ولا حدا
    none: "Niemand",
    // الدور
    turn: "Am Zug",
    // سؤال تجريبي
    q: "Beispielfrage",
    // سؤال بديل
    q2: "Ersatzfrage",
    // جواب بديل
    a2: "Ersatzantwort",
    // جواب تجريبي
    a: "Beispielantwort",
    // لعبة جديدة
    again: "Neues Spiel",
    // تعادل
    tie: "Unentschieden!",
    // رسالة الفوز
    won: (n) => `${n} gewinnt!`,
  },

  // ========== رسائل وسائل المساعدة أثناء اللعب ==========
  LUCK: {
    spin: "Drehen",
    extra: (n) =>
      `Extrazeit (${n}): ihr habt doppelt so viel Zeit wie festgelegt oder vereinbart`,
    hint: (n) => `Hinweis (${n}): ein Tipp zur Antwort`,
    clue: "Hinweis",
    sample: "Beispielhinweis",
    ready: "Bereit",
    cut: (n) =>
      `Punktabzug (${n}): richtig = Punkte für euch und Abzug beim Gegner`,
    call: (n) =>
      `Freund anrufen (${n}): holt euch Hilfe, eine Minute`,
    swap: (n) =>
      `Frage tauschen (${n}): neue Frage, gleiche Punkte, kein Zurück`,
    pick: (n) => `${n}: wählt eine eurer Fragen`,
  },

  // ========== رسالة لما تخلص أسئلة الفئة ==========
  NOQ: "Keine neuen Fragen mehr in dieser Kategorie auf diesem Gerät",

  // ========== لما يتمرر السؤال ==========
  DRAIN: "Punkte werden abgesaugt",

  // ========== تنبيه: اختاروا أولاً ==========
  PICK: "Wählt eine Farbe für die Teams",

  // ========== مشهد "خصم من الخصم" ==========
  HACK: {
    alert: "Angriff erkannt",
    lock: "Ziel erfasst",
    wall: "Firewall gefallen",
    drain: "Punkte werden abgezogen",
    win: "Hack erfolgreich",
    log: [
      "Verbinde mit Gegner",
      "Entschlüssle",
      "Umgehe Firewall",
      "Übernehme Punkte",
    ],
  },

  // ========== مشهد "وقت إضافي" ==========
  EXTRA: {
    stop: "Zeit angehalten",
    back: "Die Zeit läuft zurück",
    win: "Extrazeit",
  },

  // ========== شرح "سرقة السؤال" وما يشبهها ==========
  TIP: {
    steal: (me, other) =>
      `${me} antwortet zuerst und legt sich fest, dann ${other}. Die richtige Antwort bekommt die Punkte`,
    wheel: (v) => `Richtig geantwortet gibt es ${v} Punkte`,
  },

  // ========== نص التخطي ==========
  SKIP: "Zum Überspringen tippen",

  // ========== كرت التلميح ==========
  FLIP: {
    show: "Karte antippen für den Hinweis",
    back: "Karte antippen, zurück zur Frage",
  },

  // ========== مشهد "تغيير السؤال" ==========
  PORTAL: {
    out: "Frage wird eingesaugt",
    in: "Neue Frage",
  },

  // ========== مشهد "إسكات الخصم" ==========
  MUTE: {
    a: "Gegnersignal erfasst",
    b: "Wird gefesselt",
    c: "Stummgeschaltet",
  },

  // ========== مشهد "جوابين" ==========
  TWO: [
    "Zwei Antworten",
    "Antwort",
    "Erste Antwort",
    "Zweite Antwort",
  ],

  // ========== مشهد "دور إضافي" ==========
  RAIL: {
    from: "Gegner ist dran",
    mid: "Weiche umstellen",
    to: "Ihr seid dran",
    turn: "ZUG",
  },

  // ========== مشهد "سرقة السؤال" ==========
  TXT: {
    bank: "Mitternacht… die Fragenbank",
    laser: "Kein Strahl erwischt ihn",
    open: "Der Tresor ist offen",
    card: "Die Fragenkarte",
    alarm: "Alarm!",
    run: "Haltet ihn!",
    got: (n) => `Jetzt bei ${n}`,
    end: "Frage geklaut!",
    q: "Frage",
  },

  // ========== أسماء المودات (الرمز من colors.js : الاسم) ==========
  MODES: {
    cyber: "Cyber",
    black: "Schwarz",
    white: "Weiß",
    sunset: "Abendrot",
    forest: "Wald",
    ocean: "Ozean",
    gold: "Gold",
    ruby: "Rubin",
    emerald: "Smaragd",
    violet: "Violett",
    ice: "Eis",
    lava: "Lava",
    matrix: "Matrix",
    candy: "Bonbon",
    coffee: "Kaffee",
    silver: "Silber",
    lime: "Limette",
    sky: "Himmel",
    rose: "Rosa",
    mint: "Minze",
  },

  // ========== رسالة الفئة اللي "off" ==========
  COMING: "Noch in Entwicklung",
});
