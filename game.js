const T = {
  ar:{m:["سايبر","أسود","أبيض","غروب","غابة","محيط","ذهبي","ياقوتي","زمردي","بنفسجي","جليدي","بركاني","ماتريكس","حلوى","قهوة","فضي","ليموني","سماوي","وردي","نعناعي"],
    label:"العربية",lang:"اختر اللغة",mode:"اختر المود",start:"ابدأ",back:"رجوع",names:"أسماء الفرق",t:["الفريق الأول","الفريق الثاني"],confirm:"تأكيد",same:"لازم كل فريق يكون إله اسم مختلف",pick:"المساعدات",play:"يلا نلعب",soon:"جاهزين! شاشة الأسئلة هي الخطوة الجاية",
    h:["عجلة الحظ","اتصال بصديق","نقاط مضاعفة","تغيير السؤال","وقت إضافي","تلميح","سرقة السؤال","إسكات الخصم","محاولتين","بدون خسارة"]},
  en:{m:["Cyber","Black","White","Sunset","Forest","Ocean","Gold","Ruby","Emerald","Violet","Ice","Lava","Matrix","Candy","Coffee","Silver","Lime","Sky","Rose","Mint"],
    label:"English",lang:"Choose language",mode:"Choose mode",start:"Start",back:"Back",names:"Team names",t:["Team one","Team two"],confirm:"Confirm",same:"Each team needs a different name",pick:"Lifelines",play:"Let's play",soon:"Ready! The question screen is next",
    h:["Lucky wheel","Phone a friend","Double points","Swap question","Extra time","Hint","Steal question","Mute rival","Two tries","No penalty"]},
  de:{m:["Cyber","Schwarz","Weiß","Abendrot","Wald","Ozean","Gold","Rubin","Smaragd","Violett","Eis","Lava","Matrix","Bonbon","Kaffee","Silber","Limette","Himmel","Rosa","Minze"],
    label:"Deutsch",lang:"Sprache wählen",mode:"Modus wählen",start:"Starten",back:"Zurück",names:"Teamnamen",t:["Team eins","Team zwei"],confirm:"Bestätigen",same:"Jedes Team braucht einen eigenen Namen",pick:"Joker",play:"Los geht’s",soon:"Bereit! Als Nächstes kommen die Fragen",
    h:["Glücksrad","Freund anrufen","Doppelte Punkte","Frage tauschen","Extrazeit","Hinweis","Frage klauen","Gegner stumm","Zwei Versuche","Kein Abzug"]}
};
// المود: [الاسم، الخلفية، البطاقة، النص، لون1، لون2]  (الأول هو الافتراضي)
const M = [
  ["Cyber","#050816","#0d1330cc","#eef2ff","#00e5ff","#b14cff"],
  ["Black","#000000","#111111dd","#ffffff","#ffffff","#777777"],
  ["White","#f2f3f7","#ffffffdd","#101014","#111111","#777777"],
  ["Sunset","#1d0a1f","#35102fcc","#fff3ec","#ff8a3d","#ff2d75"],
  ["Forest","#03140d","#0a2a1ccc","#eafff3","#3dffa0","#00a3a3"],
  ["Ocean","#021526","#06294acc","#e8f6ff","#38bdf8","#2563eb"],
  ["Gold","#100c03","#241b07cc","#fff8e1","#ffd54a","#c2740c"],
  ["Ruby","#160307","#2b0710cc","#fff0f2","#ff4d6d","#ff9e7a"],
  ["Emerald","#01110e","#04261fcc","#eafffa","#10e0a0","#b8f34a"],
  ["Violet","#0e0620","#1e0f3dcc","#f4eeff","#a78bfa","#f472b6"],
  ["Ice","#08151c","#102a36cc","#effcff","#a5f3fc","#60a5fa"],
  ["Lava","#120400","#2a0c02cc","#fff2ea","#ff5a1f","#ffc300"],
  ["Matrix","#000800","#011801dd","#d8ffd8","#00ff41","#7dff9a"],
  ["Candy","#1c0820","#32103acc","#fff0fc","#ff7ad9","#6ee7ff"],
  ["Coffee","#140d08","#2a1c12cc","#fbf1e7","#d9a066","#f2d0a4"],
  ["Silver","#14161a","#252a31cc","#f5f7fa","#e2e8f0","#94a3b8"],
  ["Lime","#0b1002","#1b2606cc","#f8ffe8","#c6ff00","#22d3ee"],
  ["Sky","#e8f5ff","#ffffffdd","#06223a","#0369a1","#4338ca"],
  ["Rose","#fff0f4","#ffffffdd","#3b0a18","#be123c","#9d174d"],
  ["Mint","#eafff6","#ffffffdd","#05281c","#047857","#0f766e"]
];
const $ = id => document.getElementById(id);
const teams = [{name:"",h:[null,null,null]},{name:"",h:[null,null,null]}];
let lang = "ar", mode = 0, open = null, choice = null;

const ICONS = [ // d = تعبئة خفيفة، باقي الأشكال خطوط
  '<circle class="d" cx="12" cy="13" r="9"/><circle cx="12" cy="13" r="2"/><path d="M12 4v7M12 15v7M3 13h7M14 13h7M10 1.500h4L12 4z"/>',
  '<path class="d" d="M6 3h3l2 5-2.5 2a12 12 0 0 0 5.500 5.500L16 13l5 2v3a3 3 0 0 1-3 3C9.700 21 3 14.300 3 6a3 3 0 0 1 3-3z"/><path d="M14 4a6 6 0 0 1 6 6M14 8a2 2 0 0 1 2 2"/>',
  '<path class="d" d="M13 2 4 14h6l-1 8 10-13h-6z"/>',
  '<rect class="d" x="8" y="7" width="8" height="10" rx="2"/><path d="M3 11a9 8 0 0 1 14-6M17 2v3.500h-3.500M21 13a9 8 0 0 1-14 6M7 22v-3.500h3.500"/>',
  '<path class="d" d="M6 3h12c0 5-4 6-4 9s4 4 4 9H6c0-5 4-6 4-9S6 8 6 3z"/><path d="M4 3h16M4 21h16"/>',
  '<path class="d" d="M12 3a6 6 0 0 1 3.500 11c-.8.700-1 1.300-1 2.500h-5c0-1.200-.2-1.800-1-2.500A6 6 0 0 1 12 3z"/><path d="M10 20h4M2.500 9h1.500M20 9h1.500M4.500 3l1 1M19.500 3l-1 1"/>',
  '<path style="fill:var(--bg);stroke:none;fill-rule:evenodd" d="M12 1C7 1 4.500 4.500 4.500 9.500c0 3.500.7 6 2 8L5 20.500C6.500 22.300 9 23 12 23s5.500-.7 7-2.500l-1.500-3c1.300-2 2-4.500 2-8C19.500 4.500 17 1 12 1zM6.500 9c1.500-.8 3.300-.5 4.500.8-1 1.500-3.800 1.500-4.500-.8zM17.500 9c-1.500-.8-3.300-.5-4.500.8 1 1.500 3.800 1.500 4.500-.8zM9.800 15.500a2.200 1.600 0 1 0 4.400 0 2.200 1.600 0 1 0-4.400 0z"/>',
  '<path class="d" d="M3 9h4l6-5v16l-6-5H3z"/><path d="M16.500 9l5 6M21.500 9l-5 6"/>',
  '<circle class="d" cx="10" cy="14" r="8.500"/><circle cx="10" cy="14" r="4.500"/><path d="M10 14 20 4M17.500 3v3.500H21M8 12l3-9M9.500 2.500l1.500 2.500 2.500-1.500"/>',
  '<path class="d" d="M12 2l8 3v6c0 5.500-3.500 9-8 11-4.500-2-8-5.500-8-11V5z"/><path d="M8 12l3 3 5-6"/>'
];

// شرح كل مساعدة بنفس ترتيب الأسماء
const DESC = {
  ar:["بتلفوا العجلة وبتتغير قيمة السؤال","بتتصلوا بحدا يساعدكم","السؤال بينحسب دبل","بتبدلوا السؤال بغيره","وقت زيادة للتفكير","معلومة بتقربكم للجواب","بتاخدوا سؤال الفريق التاني","الفريق التاني ما بيقدر يجاوب","بتجاوبوا مرتين","الغلط ما بيخصم نقاط"],
  en:["Spin to change the question's points","Call someone for help","The question counts double","Swap for another question","More time to think","A clue toward the answer","Take the other team's question","The other team can't answer","Answer twice","A wrong answer costs nothing"],
  de:["Dreht und ändert die Punkte der Frage","Ruft jemanden an","Die Frage zählt doppelt","Frage austauschen","Mehr Bedenkzeit","Ein Tipp zur Antwort","Frage des anderen Teams nehmen","Das andere Team darf nicht antworten","Zweimal antworten","Falsch kostet keine Punkte"]
};

const btn = (text, cls, click) => {
  const b = document.createElement("button");
  b.textContent = text; b.className = cls; b.onclick = click;
  return b;
};
const helperBtn = (n, cls, click) => {
  const b = btn("", cls, click), label = document.createElement("span");
  b.innerHTML = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
  label.textContent = T[lang].h[n];
  b.append(label);
  return b;
};
const iconSlot = (n, click) => { // الدائرة: أيقونة بدون اسم
  const b = helperBtn(n, "slot full", click);
  b.querySelector("span").remove();
  b.setAttribute("aria-label", T[lang].h[n]);
  return b;
};
const STEPS = ["settings", "names", "helpers", "cats"];
const show = id => {
  document.querySelectorAll("main section").forEach(s => s.hidden = s.id !== id);
  const at = STEPS.indexOf(id);
  if (at >= 0) document.documentElement.style.setProperty("--p", (at + 1) / STEPS.length);
};

function render(){
  const t = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t[e.dataset.t]);
  [0,1].forEach(i => $("n"+i).placeholder = t.t[i]);
  document.querySelectorAll(".back").forEach(b => b.setAttribute("aria-label", t.back));
  $("help").setAttribute("aria-label", {ar:"طريقة اللعب", en:"How to play", de:"So wird gespielt"}[lang]);
  $("langs").replaceChildren(...Object.keys(T).map(k =>
    btn(T[k].label, k === lang ? "sel" : "", () => { lang = k; render(); keep(); })));
  $("modes").replaceChildren(...M.map((m, i) => {
    const b = btn(t.m[i], i === mode ? "sel" : "", () => { setMode(i); keep(); });
    b.style.background = `linear-gradient(135deg,${m[1]} 55%,${m[4]},${m[5]})`;
    b.style.color = m[3];
    return b;
  }));
}

function setMode(i){
  mode = i;
  ["--bg","--card","--ink","--a","--b"].forEach((v, n) => document.documentElement.style.setProperty(v, M[i][n+1]));
  render();
}

function boards(){
  $("boards").replaceChildren(...teams.map((team, i) => {
    const d = document.createElement("div");
    const h = document.createElement("h3");
    h.textContent = team.name;
    d.append(h, ...team.h.map((x, s) =>
      x === null ? btn("+", "slot", () => openModal(i, s)) : iconSlot(x, () => openModal(i, s))));
    return d;
  }));
  $("play").disabled = teams.some(t => t.h.includes(null));
}

function openModal(i, s){
  open = [i, s];
  choice = teams[i].h[s];
  options();
  $("modal").showModal();
  document.querySelector("main").classList.add("blur");
}

const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs={}, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.append(e);
  return e;
};
const pt = (r, deg) => [180 + r*Math.sin(deg*Math.PI/180), 180 - r*Math.cos(deg*Math.PI/180)];
let turn = 0; // زاوية العجلة الحالية

function options(){
  const [i, s] = open, box = $("options");
  const svg = el("svg", {viewBox:"0 0 360 360", class:"wheel"});
  const g = el("linearGradient", {id:"wg", x1:0, y1:0, x2:1, y2:1}, el("defs", {}, svg));
  el("stop", {offset:0, style:"stop-color:var(--a)"}, g);
  el("stop", {offset:1, style:"stop-color:var(--b)"}, g);
  el("circle", {cx:180, cy:180, r:174, class:"rim"}, svg);
  const rot = el("g", {class:"rot"}, svg);
  T[lang].h.forEach((name, n) => {
    const a = n*36, [x1,y1] = pt(166, a-17), [x2,y2] = pt(166, a+17), [x3,y3] = pt(105, a+16), [x4,y4] = pt(105, a-16);
    const off = teams[i].h.some((v, k) => k !== s && v === n);
    const seg = el("g", {class:"seg"+(off ? " off" : ""), role:"button", tabindex:off ? -1 : 0, "aria-label":name, "aria-disabled":off}, rot);
    const [ox, oy] = pt(8, a);
    seg.style.setProperty("--dx", ox-180+"px");
    seg.style.setProperty("--dy", oy-180+"px");
    el("path", {d:`M${x1} ${y1}A166 166 0 0 1 ${x2} ${y2}L${x3} ${y3}A105 105 0 0 0 ${x4} ${y4}Z`}, seg);
    const [cx, cy] = pt(136, a);
    const up = el("g", {class:"up"}, seg);
    up.style.transformOrigin = `${cx}px ${cy}px`;
    el("svg", {x:cx-16, y:cy-16, width:32, height:32, viewBox:"0 0 24 24", class:"wi"}, up).innerHTML = ICONS[n];
    seg.onclick = () => { if (!off) pick(n); };
    seg.onkeydown = e => { if (!off && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); moved = false; pick(n); } };
  });
  el("path", {d:"M167 0h26l-13 22z", class:"pin"}, svg);
  const hub = document.createElement("div");
  hub.className = "hub";
  hub.setAttribute("aria-live", "polite");
  hub.append(document.createElement("b"), document.createElement("span"));
  box.replaceChildren(svg, hub);
  cancelAnimationFrame(raf);
  box.classList.remove("drag");
  drag(svg);
  update();
}

// سحب العجلة بالإصبع أو الماوس، مع دوران بالقصور الذاتي
let raf = 0, moved = false;

const taken = n => teams[open[0]].h.some((v, k) => k !== open[1] && v === n);
const under = () => ((Math.round(-turn/36) % 10) + 10) % 10; // القطاع يلي تحت المؤشر

function paint(){
  const n = under();
  if (n !== lastSeg) { lastSeg = n; tick(); }
  if (!taken(n)) choice = n;
  show_wheel();
}

function settle(){ // تثبيت على أقرب مساعدة متاحة
  $("options").classList.remove("drag");
  const at = -turn/36;
  const far = n => Math.abs((((n - at) % 10) + 15) % 10 - 5);
  choice = [...Array(10).keys()].filter(n => !taken(n)).sort((a, b) => far(a) - far(b))[0];
  update();
}

function drag(svg){
  let id = null, last, time, speed, total;
  const angle = e => {
    const r = svg.getBoundingClientRect();
    return Math.atan2(e.clientY - r.top - r.height/2, e.clientX - r.left - r.width/2) * 180 / Math.PI;
  };
  svg.onpointerdown = e => {
    if (id !== null) return;
    cancelAnimationFrame(raf);
    // إذا كانت العجلة عم تتحرك، منمسكها من مكانها الحالي
    const m = new DOMMatrix(getComputedStyle(svg.querySelector(".rot")).transform);
    const now = Math.atan2(m.b, m.a) * 180 / Math.PI;
    turn += ((now - turn) % 360 + 540) % 360 - 180;
    lastSeg = under();
    id = e.pointerId; last = angle(e); time = e.timeStamp; speed = 0; total = 0; moved = false;
    $("options").classList.add("drag");
    show_wheel();
  };
  svg.onpointermove = e => {
    if (e.pointerId !== id) return;
    const a = angle(e), d = ((a - last) % 360 + 540) % 360 - 180;
    last = a; total += Math.abs(d);
    if (total > 4 && !moved) { moved = true; svg.setPointerCapture(id); }
    speed = speed * .3 + .7 * d / Math.max(e.timeStamp - time, 8); time = e.timeStamp;
    turn += d;
    paint();
  };
  svg.onpointerup = svg.onpointercancel = e => {
    if (e.pointerId !== id) return;
    id = null;
    if (!moved) { $("options").classList.remove("drag"); return update(); }
    let v = e.timeStamp - time > 80 ? 0 : Math.max(-3, Math.min(3, speed * 1.4)), prev = performance.now();
    const spin = t => {
      const dt = Math.max(0, Math.min(t - prev, 40)); prev = t;
      turn += v * dt;
      v *= Math.pow(.998, dt);
      paint();
      if (Math.abs(v) > .04) raf = requestAnimationFrame(spin); else settle();
    };
    raf = requestAnimationFrame(spin);
  };
}

function pick(n){
  if (moved) return; // كان سحب مو كبسة
  tick();
  cancelAnimationFrame(raf);
  $("options").classList.remove("drag");
  choice = n;
  update();
}

// تدوير العجلة لحتى يوصل الاختيار تحت المؤشر، من أقصر طريق
function update(){
  if (choice !== null) turn += ((-choice*36 - turn) % 360 + 540) % 360 - 180;
  show_wheel();
}

function show_wheel(){
  const box = $("options"), hubTitle = box.querySelector(".hub b");
  box.querySelector(".rot").style.transform = `rotate(${turn}deg)`;
  box.querySelectorAll(".up").forEach(u => u.style.transform = `rotate(${-turn}deg)`);
  const title = choice === null ? "؟" : T[lang].h[choice];
  if (hubTitle.textContent === title && box.querySelector(".seg.sel")) return;
  box.querySelectorAll(".seg").forEach((g, n) => {
    g.classList.toggle("sel", n === choice);
    g.setAttribute("aria-pressed", n === choice);
  });
  hubTitle.textContent = title;
  box.querySelector(".hub span").textContent = choice === null ? "" : DESC[lang][choice];
}

function closeModal(){
  if (!open) return;
  cancelAnimationFrame(raf);
  teams[open[0]].h[open[1]] = choice;
  const [i, s] = open;
  open = null;
  $("modal").close();
  document.querySelector("main").classList.remove("blur");
  boards();
  $("boards").children[i].querySelectorAll("button")[s].focus(); // رجّع التركيز لنفس الدائرة
}
// زر Esc: بيسكر بدون ما يحفظ
$("modal").oncancel = () => {
  cancelAnimationFrame(raf);
  open = null;
  document.querySelector("main").classList.remove("blur");
};

document.querySelectorAll(".back").forEach(b => b.onclick = () => {
  $("play").textContent = T[lang].play;
  show(b.dataset.to);
});
$("save").onclick = closeModal;
$("enter").onclick = () => show("settings");
$("start").onclick = () => show("names");
$("ok").onclick = () => {
  const names = [0,1].map(i => $("n"+i).value.trim() || T[lang].t[i]);
  const [first, second] = names.map(n => n.replace(/\s+/g, " ").toLowerCase());
  if (first === second) { $("err").textContent = T[lang].same; return $("n1").focus(); }
  $("err").textContent = "";
  teams.forEach((t, i) => t.name = names[i]);
  boards();
  show("helpers");
};
$("modal").onclick = e => { if (e.target === $("modal")) closeModal(); };
// طريقة اللعب وقرعة البداية
const HOW = {
  ar:{next:"التالي",done:"يلا!",toss:"قرعة البداية",first:n => `${n} ببدأ!`,steps:[
    ["اختاروا الشكل","اللغة والمود يلي بيعجبكم."],["سمّوا الفرق","كل فريق يكتب اسمه."],
    ["3 مساعدات","كل فريق بيختارهم من العجلة."],["القرعة","بتحدد مين ببدأ."]]},
  en:{next:"Next",done:"Let's go!",toss:"Who starts?",first:n => `${n} starts!`,steps:[
    ["Pick a look","Choose your language and mode."],["Name the teams","Each team enters its name."],
    ["3 lifelines","Each team picks them from the wheel."],["The draw","It decides who starts."]]},
  de:{next:"Weiter",done:"Los!",toss:"Wer beginnt?",first:n => `${n} beginnt!`,steps:[
    ["Aussehen wählen","Sprache und Modus aussuchen."],["Teams benennen","Jedes Team gibt seinen Namen ein."],
    ["3 Joker","Jedes Team wählt sie am Rad."],["Auslosung","Sie entscheidet, wer beginnt."]]}
};
const HOWICONS = [
  '<path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2.500S14 16 15.500 16H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10z"/><path d="M7.500 11h.01M10 7h.01M15 7.500h.01"/>',
  '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500a6 6 0 0 1 3.500 5.500"/>',
  '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/>',
  '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1.500 4 3.500 4M17 6h3c0 3-1.500 4-3.500 4M12 14v4M8 20h8"/>'
];
let page = 0;
function howPage(){
  const h = HOW[lang], [title, body] = h.steps[page], d = document.createElement("div");
  d.className = "page";
  d.innerHTML = `<svg class="big" viewBox="0 0 24 24" aria-hidden="true">${HOWICONS[page]}</svg><h3></h3><p></p>`;
  d.querySelector("h3").textContent = title;
  d.querySelector("p").textContent = body;
  $("howBody").replaceChildren(d);
  d.animate([{opacity:0, transform:"translateY(10px)"}, {opacity:1, transform:"none"}], 250);
  const dots = $("how").querySelector(".dots");
  if (!dots.children.length) dots.append(...h.steps.map(() => document.createElement("i")));
  [...dots.children].forEach((e, n) => e.classList.toggle("on", n === page));
  $("next").textContent = page === 3 ? h.done : h.next;
}
$("help").onclick = () => { page = 0; howPage(); $("how").showModal(); };
$("how").onclick = e => { if (e.target === $("how")) $("how").close(); }; // كبسة برا بتسكر
$("next").onclick = () => { if (page === 3) return $("how").close(); page++; howPage(); };

// عشوائي صافي: كل قرعة 50/50 وما إلها علاقة بيلي قبلها
const flip = () => crypto.getRandomValues(new Uint8Array(1))[0] & 1;
let turnAt = 0;
$("play").onclick = () => {
  const h = HOW[lang], coin = $("coin"), ok = $("toss").querySelector("button"), win = flip();
  $("toss").querySelector("h2").textContent = h.toss;
  [...coin.children].forEach((e, i) => e.textContent = teams[i].name);
  $("winner").textContent = "";
  ok.disabled = true;
  $("toss").showModal();
  spin?.cancel();
  starter = win;
  // ست لفات وبعدين بتوقف على نص الفائز (مع انحراف بسيط حتى تبين طبيعية)
  const end = 2160 - win*180 + (Math.random()*100 - 50);
  const quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
  spin = coin.animate([{transform:`rotate(${turnAt}deg)`}, {transform:`rotate(${end}deg)`}],
    {duration:quick ? 1 : 5000, easing:"cubic-bezier(.12,.7,.1,1)", fill:"forwards"});
  turnAt = end % 360;
  spin.onfinish = () => { $("winner").textContent = h.first(teams[win].name); ok.disabled = false; };
};
let spin;
document.querySelectorAll("#toss button").forEach(b => b.onclick = () => {
  $("toss").close();
  cats();
  show("cats");
});

// اختيار الفئات: كل فريق 3 بالدور، ويبدأ الفائز بالقرعة
const picks = [[], []];
let starter = 0;
const picker = () => picks[0].length === picks[1].length ? starter : +(picks[0].length > picks[1].length);
function cats(){
  const li = ["ar","en","de"].indexOf(lang);
  const done = picks.every(p => p.length === 3);
  let id = 0;
  $("catList").replaceChildren(...GROUPS.flatMap(g => {
    const h = document.createElement("h3"), grid = document.createElement("div");
    h.textContent = g.name[li];
    grid.className = "cgrid";
    grid.append(...g.cats.map(c => {
      const n = id++, owner = picks.findIndex(p => p.includes(n));
      const b = btn(c[li], owner < 0 ? "" : "sel t" + owner, () => {
        if (owner < 0) picks[picker()].push(n);
        else picks[owner].splice(picks[owner].indexOf(n), 1); // كبسة تانية بتلغي الاختيار
        cats();
        $("catList").querySelectorAll("button")[n].focus({preventScroll:true});
      });
      if (owner >= 0) b.dataset.team = teams[owner].name;
      b.disabled = owner < 0 && done;
      b.setAttribute("aria-pressed", owner >= 0);
      return b;
    }));
    return [h, grid];
  }));
  $("turn").textContent = done ? "✓" : `${teams[picker()].name} (${picks[picker()].length}/3)`;
  $("go").textContent = T[lang].confirm;
  $("go").disabled = !done;
}
$("go").onclick = () => { $("go").textContent = T[lang].soon; };

// خلفية متحركة: نقاط متصلة بلون المود
const c = $("fx"), x = c.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const dots = Array.from({length:60}, () => ({x:Math.random(), y:Math.random(), vx:(Math.random()-.5)/900, vy:(Math.random()-.5)/900}));
function draw(){
  if (document.querySelector("dialog[open]") && !still) return requestAnimationFrame(draw);
  x.clearRect(0, 0, c.width, c.height);
  x.fillStyle = x.strokeStyle = M[mode][4];
  dots.forEach((d, i) => {
    d.x = (d.x + d.vx + 1) % 1; d.y = (d.y + d.vy + 1) % 1;
    const px = d.x * c.width, py = d.y * c.height;
    x.globalAlpha = .7;
    x.beginPath(); x.arc(px, py, 2, 0, 7); x.fill();
    dots.slice(i+1).forEach(e => {
      const ex = e.x * c.width, ey = e.y * c.height, dist = Math.hypot(px-ex, py-ey);
      if (dist < 110) {
        x.globalAlpha = (1 - dist/110) * .5;
        x.beginPath(); x.moveTo(px, py); x.lineTo(ex, ey); x.stroke();
      }
    });
  });
  if (!still) requestAnimationFrame(draw);
}
// صوت العجلة: تكّة خشبية متل ريشة عجلة الحظ، بس للعجلة
let audio, click, lastTick = 0, lastSeg = 0;
function tick(){
  if (performance.now() - lastTick < 35) return;
  lastTick = performance.now();
  try {
    audio ||= new AudioContext();
    if (audio.state === "suspended") audio.resume();
    if (!click) { // ضجة قصيرة بتخمد بسرعة
      const n = Math.floor(audio.sampleRate * .02);
      click = audio.createBuffer(1, n, audio.sampleRate);
      click.getChannelData(0).forEach((_, i, d) => d[i] = (Math.random()*2 - 1) * Math.exp(-i / (n/8)));
    }
    const src = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
    src.buffer = click;
    f.type = "bandpass"; f.frequency.value = 1700; f.Q.value = 4;
    g.gain.value = .6;
    src.connect(f).connect(g).connect(audio.destination);
    src.start();
  } catch {}
}

// حفظ اللغة والمود والأسماء بمتصفح الجهاز
const KEY = "team-challenge";
function keep(){
  try { localStorage.setItem(KEY, JSON.stringify({lang, mode, names:[$("n0").value, $("n1").value]})); } catch {}
}
try {
  const d = JSON.parse(localStorage.getItem(KEY)) || {};
  if (Object.hasOwn(T, d.lang)) lang = d.lang;
  if (M[d.mode]) mode = d.mode;
  [0,1].forEach(i => $("n"+i).value = d.names?.[i] ?? "");
} catch {}
setMode(mode);
$("n0").oninput = $("n1").oninput = () => { $("err").textContent = ""; keep(); };
// ضبط حجم الخلفية بس عند التحميل أو تغيير حجم الشاشة
function size(){
  c.width = innerWidth; c.height = innerHeight;
  if (still) draw();
}
addEventListener("resize", size);
size();
if (!still) draw();
