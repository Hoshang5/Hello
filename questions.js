// الأقسام والفئات: [عربي، English، Deutsch]
const GROUPS = [
 {
  "name": [
   "رياضة وكرة قدم",
   "Sports & football",
   "Sport & Fußball"
  ],
  "cats": [
   [
    "دوري أبطال أوروبا",
    "Champions League",
    "Champions League"
   ],
   [
    "كأس العالم",
    "World Cup",
    "Weltmeisterschaft"
   ],
   [
    "الانتقالات واللاعبين",
    "Transfers & players",
    "Transfers & Spieler"
   ],
   [
    "ملاعب وشعارات أندية",
    "Stadiums & club badges",
    "Stadien & Vereinswappen"
   ],
   [
    "أرقام قياسية وجوائز فردية",
    "Records & awards",
    "Rekorde & Auszeichnungen"
   ],
   [
    "دوري الملوك",
    "Kings League",
    "Kings League"
   ],
   [
    "الدوريات العربية",
    "Arab leagues",
    "Arabische Ligen"
   ]
  ]
 },
 {
  "name": [
   "أفلام، مسلسلات، وأنمي",
   "Movies, series & anime",
   "Filme, Serien & Anime"
  ],
  "cats": [
   [
    "أفلام أكشن وإثارة",
    "Action & thrillers",
    "Action & Thriller"
   ],
   [
    "مسلسلات أجنبية شهيرة",
    "Famous foreign series",
    "Bekannte Serien"
   ],
   [
    "أفلام رعب وغموض",
    "Horror & mystery",
    "Horror & Mystery"
   ],
   [
    "شخصيات خيالية وأبطال خارقين",
    "Fictional heroes",
    "Superhelden & Figuren"
   ],
   [
    "عالم الأنمي والمانجا",
    "Anime & manga",
    "Anime & Manga"
   ],
   [
    "أفلام كرتون وذكريات الطفولة",
    "Cartoons & childhood",
    "Zeichentrick & Kindheit"
   ],
   [
    "مسلسلات عربية وخليجية",
    "Arab & Gulf series",
    "Arabische Serien"
   ],
   [
    "دراما تركية",
    "Turkish drama",
    "Türkische Serien"
   ],
   [
    "مقولات واقتباسات سينمائية",
    "Movie quotes",
    "Filmzitate"
   ]
  ]
 },
 {
  "name": [
   "ثقافة عامة وتاريخ وجغرافيا",
   "Culture, history & geography",
   "Kultur, Geschichte & Geografie"
  ],
  "cats": [
   [
    "عواصم ودول",
    "Capitals & countries",
    "Hauptstädte & Länder"
   ],
   [
    "أعلام وخرائط",
    "Flags & maps",
    "Flaggen & Karten"
   ],
   [
    "معالم سياحية حول العالم",
    "World landmarks",
    "Sehenswürdigkeiten"
   ],
   [
    "تاريخ قديم وحضارات",
    "Ancient civilizations",
    "Alte Kulturen"
   ],
   [
    "حروب ومعارك تاريخية",
    "Wars & battles",
    "Kriege & Schlachten"
   ],
   [
    "شخصيات تاريخية وقادة",
    "Historical leaders",
    "Historische Persönlichkeiten"
   ],
   [
    "اختراعات ومخترعون",
    "Inventions & inventors",
    "Erfindungen & Erfinder"
   ],
   [
    "ثقافة عربية وتراث",
    "Arab heritage",
    "Arabisches Erbe"
   ],
   [
    "معلومات دينية وإسلامية",
    "Religion & Islam",
    "Religion & Islam"
   ],
   [
    "لغات ولهجات عربية",
    "Arabic dialects",
    "Arabische Dialekte"
   ]
  ]
 },
 {
  "name": [
   "علوم، تقنية، وألعاب فيديو",
   "Science, tech & gaming",
   "Wissenschaft, Technik & Gaming"
  ],
  "cats": [
   [
    "الفضاء والفلك",
    "Space & astronomy",
    "Weltraum & Astronomie"
   ],
   [
    "جسم الإنسان والطب",
    "Human body & medicine",
    "Körper & Medizin"
   ],
   [
    "الطبيعة وعالم الحيوان",
    "Nature & animals",
    "Natur & Tiere"
   ],
   [
    "الفيزياء والكيمياء",
    "Physics & chemistry",
    "Physik & Chemie"
   ],
   [
    "تقنية وبرمجة",
    "Tech & coding",
    "Technik & Programmieren"
   ],
   [
    "شركات وعلامات تجارية",
    "Brands & logos",
    "Marken & Logos"
   ],
   [
    "ألعاب الفيديو",
    "Video games",
    "Videospiele"
   ],
   [
    "ماين كرافت",
    "Minecraft",
    "Minecraft"
   ],
   [
    "يوتيوب وصناع المحتوى",
    "YouTube & creators",
    "YouTube & Creator"
   ]
  ]
 },
 {
  "name": [
   "فن، موسيقى، وأدب",
   "Art, music & literature",
   "Kunst, Musik & Literatur"
  ],
  "cats": [
   [
    "أغاني عربية",
    "Arabic songs",
    "Arabische Lieder"
   ],
   [
    "أغاني أجنبية وراب",
    "Foreign songs & rap",
    "Internationale Songs & Rap"
   ],
   [
    "كتب وروايات عالمية",
    "World books & novels",
    "Weltliteratur"
   ],
   [
    "أدب وشعر عربي",
    "Arabic literature & poetry",
    "Arabische Dichtung"
   ],
   [
    "فن تشكيلي ولوحات شهيرة",
    "Art & famous paintings",
    "Kunst & Gemälde"
   ]
  ]
 },
 {
  "name": [
   "منوعات وتحديات خفيفة",
   "Fun & mixed",
   "Buntes & Spaß"
  ],
  "cats": [
   [
    "أكلات ومطابخ عالمية",
    "World food",
    "Küchen der Welt"
   ],
   [
    "سيارات وعلاماتها",
    "Cars & car brands",
    "Autos & Marken"
   ],
   [
    "ألغاز وفوازير",
    "Riddles",
    "Rätsel"
   ],
   [
    "أمثال وحكم شعبية",
    "Proverbs",
    "Sprichwörter"
   ],
   [
    "خمن من الصورة",
    "Guess the picture",
    "Bilderrätsel"
   ],
   [
    "تحدي الإيموجي",
    "Emoji challenge",
    "Emoji-Rätsel"
   ],
   [
    "خمن السنة",
    "Guess the year",
    "Welches Jahr?"
   ],
   [
    "تخصصات ومهن",
    "Professions",
    "Berufe"
   ],
   [
    "اقتصاد ومال وأعمال",
    "Economy & business",
    "Wirtschaft & Finanzen"
   ],
   [
    "كوكتيل عشوائي",
    "Random mix",
    "Bunte Mischung"
   ]
  ]
 }
];
