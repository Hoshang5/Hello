// قائمة الرؤوس والفئات (ar) — من هون بتضيف أو بتعدل أو بتحذف فئة
// file = اسم ملف أسئلة الفئة بنفس المجلد (بدون .js)
// status: "on" شغالة | "off" ظاهرة بس قيد التطوير | اسم فاضي "" = مخفية
// صورة الفئة: img: "images/cat.jpg" (فاضي "" = الاسم بس)
LANG("ar", "العربية", [

{ status: "on", name: "دول", cats: [
  { status: "on", name: "خريطة", img: "", file: "map" },
  { status: "on", name: "أعلام", img: "", file: "flags" },
  { status: "on", name: "عواصم", img: "", file: "capitals" },
  { status: "off", name: "مدن", img: "", file: "cities" },
  { status: "off", name: "بما تشتهر", img: "", file: "famous-for" },
  { status: "off", name: "رؤساء دول", img: "", file: "presidents" },
]},

{ status: "on", name: "كرة قدم", cats: [
  { status: "on", name: "دوري إسباني", img: "", file: "laliga" },
  { status: "on", name: "دوري إنكليزي", img: "", file: "premier" },
  { status: "off", name: "دوري أبطال", img: "", file: "champions-league" },
  { status: "on", name: "كلاسيكو", img: "", file: "clasico" },
  { status: "off", name: "دمج لاعبين", img: "", file: "merged-players" },
  { status: "off", name: "لاعبين صغار", img: "", file: "young-players" },
  { status: "on", name: "مدربين", img: "", file: "coaches" },
  { status: "off", name: "مسيرة لاعب", img: "", file: "player-career" },
  { status: "off", name: "تسريحة لاعب", img: "", file: "player-hairstyle" },
]},

]);
