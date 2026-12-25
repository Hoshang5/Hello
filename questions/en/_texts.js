// ========================================================
//                     نصوص اللعبة
// ========================================================
// ▸ غيّر بس الكلام اللي بين " " أو ` `
// ▸ لا تغيّر الأسماء اللي قبل : ولا اللي بين ${ }
// ▸ السطور اللي أولها // شرح وما بتأثر على اللعبة
// ========================================================
TEXTS("en", {

  // ========== تشغيل اللغة "on" أو "off" ==========
  STATUS: "off", // اللغة: "off" بيضل زرها ظاهر وبيطلع "قيد التطوير"

  // ========== وسائل المساعدة "on" أو "off" ==========
  HELPERS: [
    // "off" = ظاهرة بس قيد التطوير (لا تغيّر الترتيب، ولازم 6 على الأقل "on")
    "on", // Lucky wheel
    "on", // Phone a friend
    "on", // Point cut
    "on", // Swap question
    "on", // Extra time
    "on", // Hint
    "on", // Steal question
    "on", // Mute rival
    "on", // Two answers
    "on", // Extra turn
  ],

  // ========== اتجاه الكتابة: "rtl" من اليمين، "ltr" من اليسار ==========
  DIR: "ltr",

  // ========== القوائم الرئيسية (البداية، الإعدادات، أسماء الفرق) ==========
  T: {
    // اسم اللغة على الزر
    label: "English",
    // عنوان وسائل المساعدة
    hm: "Lifelines",
    // زر الاختيار اليدوي
    hp: "We choose",
    // زر العشوائي
    hr: "Random",
    // زر لف
    spin: "Spin",
    // زر تمام
    done: "Done",
    // عنوان اختيار اللغة
    lang: "Choose language",
    // عنوان اختيار المود
    mode: "Choose mode",
    // زر ابدأ
    start: "Start",
    // زر رجوع
    back: "Back",
    // عنوان أسماء الفرق
    names: "Team names",
    // الأسماء الافتراضية للفريقين
    t: ["Team one", "Team two"],
    // زر التأكيد
    confirm: "Confirm",
    // تنبيه: الاسمين متل بعض
    same: "Each team needs a different name",
    // عنوان صفحة المساعدات
    pick: "Lifelines",
    // زر يلا نلعب
    play: "Let's play",
    // رسالة جاهزين
    soon: "Ready! The question screen is next",
    // أسماء وسائل المساعدة
    h: [
      "Lucky wheel",
      "Phone a friend",
      "Point cut",
      "Swap question",
      "Extra time",
      "Hint",
      "Steal question",
      "Mute rival",
      "Two answers",
      "Extra turn",
    ],
  },

  // ========== شرح كل وسيلة مساعدة (بنفس ترتيب الوسائل) ==========
  DESC: [
    "Spin to change the question's points",
    "Call someone for help",
    "Answer correctly and the other team loses the points",
    "Swap for another question",
    "More time to think",
    "A clue toward the answer",
    "Take the other team's question",
    "The other team can't answer",
    "Give two answers",
    "Keep the turn and pick one more question",
  ],

  // ========== اسم زر "طريقة اللعب" ==========
  HELPBTN: "How to play",

  // ========== شاشات "طريقة اللعب" ==========
  HOW: {
    next: "Next",
    done: "Let's go!",
    toss: "Who starts?",
    first: (n) => `${n} starts!`,
    steps: [
      ["Pick a look", "Choose your language and mode."],
      ["Name the teams", "Each team enters its name."],
      [
        "3 lifelines",
        "Pick them from the wheel or get random ones.",
      ],
      ["The draw", "It decides who starts."],
    ],
  },

  // ========== لوحة اللعب وشاشة السؤال ==========
  BT: {
    // عنوان اللعبة فوق اللوحة
    title: "Team Challenge",
    // زر تكملة
    stay: "Continue",
    // خلص الوقت
    up: "Time!",
    // الإجابة
    ans: "Answer",
    // زر رجوع
    back: "Back to question",
    // أي فريق؟
    which: "Which team?",
    // مين جاوب صح؟
    who: "Who answered correctly?",
    // العودة للإجابة
    toAns: "Back to answer",
    // كلمة نقطة
    pts: "points",
    // إنهاء اللعبة
    end: "End game",
    // الرجوع للوحة
    board: "Back to board",
    // الخروج
    exit: "Exit",
    // وسائل المساعدة
    help: "Lifelines",
    // تأكيد الخروج
    sure: "Leave the game?",
    // إظهار الإجابة
    show: "Show answer",
    // ولا حدا
    none: "No one",
    // الدور
    turn: "Turn",
    // سؤال تجريبي
    q: "Sample question",
    // سؤال بديل
    q2: "Replacement question",
    // جواب بديل
    a2: "Replacement answer",
    // جواب تجريبي
    a: "Sample answer",
    // لعبة جديدة
    again: "New game",
    // تعادل
    tie: "It's a tie!",
    // رسالة الفوز
    won: (n) => `${n} wins!`,
  },

  // ========== رسائل وسائل المساعدة أثناء اللعب ==========
  LUCK: {
    spin: "Spin",
    extra: (n) =>
      `Extra time (${n}): you get double the set or agreed time`,
    hint: (n) => `Hint (${n}): a clue toward the answer`,
    clue: "Hint",
    sample: "Sample hint",
    ready: "Ready",
    cut: (n) =>
      `Point cut (${n}): answer right to win the points and take them from your rival`,
    call: (n) =>
      `Phone a friend (${n}): call someone for help, one minute`,
    swap: (n) =>
      `Swap question (${n}): new question, same points, no going back`,
    pick: (n) => `${n}: pick one of your questions`,
  },

  // ========== رسالة لما تخلص أسئلة الفئة ==========
  NOQ: "No new questions left in this category on this device",

  // ========== لما يتمرر السؤال ==========
  DRAIN: "Draining points",

  // ========== تنبيه: اختاروا أولاً ==========
  PICK: "Choose a color for the teams",

  // ========== مشهد "خصم من الخصم" ==========
  HACK: {
    alert: "Breach detected",
    lock: "Target locked",
    wall: "Firewall down",
    drain: "Draining points",
    win: "Hack complete",
    log: [
      "Connecting to rival",
      "Decrypting",
      "Bypassing firewall",
      "Seizing points",
    ],
  },

  // ========== مشهد "وقت إضافي" ==========
  EXTRA: {
    stop: "Time frozen",
    back: "Time is rewinding",
    win: "Extra time",
  },

  // ========== شرح "سرقة السؤال" وما يشبهها ==========
  TIP: {
    steal: (me, other) =>
      `${me} answers first and locks it in, then ${other} does. The correct answer takes the points`,
    wheel: (v) => `Answer right to get ${v} points`,
  },

  // ========== نص التخطي ==========
  SKIP: "Tap to skip",

  // ========== كرت التلميح ==========
  FLIP: {
    show: "Tap the card to see the hint",
    back: "Tap the card to return to the question",
  },

  // ========== مشهد "تغيير السؤال" ==========
  PORTAL: {
    out: "Pulling the question away",
    in: "New question",
  },

  // ========== مشهد "إسكات الخصم" ==========
  MUTE: {
    a: "Rival signal found",
    b: "Locking down",
    c: "Silenced",
  },

  // ========== مشهد "جوابين" ==========
  TWO: [
    "Two answers",
    "answer",
    "First answer",
    "Second answer",
  ],

  // ========== مشهد "دور إضافي" ==========
  RAIL: {
    from: "Their turn",
    mid: "Switching tracks",
    to: "The turn is yours",
    turn: "TURN",
  },

  // ========== مشهد "سرقة السؤال" ==========
  TXT: {
    bank: "Midnight… the question bank",
    laser: "Not a single beam",
    open: "The vault is open",
    card: "The question card",
    alarm: "Alarm!",
    run: "Stop him!",
    got: (n) => `${n} has it now`,
    end: "Question stolen!",
    q: "Question",
  },

  // ========== أسماء المودات (الرمز من colors.js : الاسم) ==========
  MODES: {
    cyber: "Cyber",
    black: "Black",
    white: "White",
    sunset: "Sunset",
    forest: "Forest",
    ocean: "Ocean",
    gold: "Gold",
    ruby: "Ruby",
    emerald: "Emerald",
    violet: "Violet",
    ice: "Ice",
    lava: "Lava",
    matrix: "Matrix",
    candy: "Candy",
    coffee: "Coffee",
    silver: "Silver",
    lime: "Lime",
    sky: "Sky",
    rose: "Rose",
    mint: "Mint",
  },

  // ========== رسالة الفئة اللي "off" ==========
  COMING: "Still under development",
});
