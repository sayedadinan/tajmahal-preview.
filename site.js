/* ===== EDIT HERE ===== */
const WA_NUMBER = "971588994397"; // WhatsApp, international format, no +
const TYPES = { // English, Arabic, cover photo
  coffee: ["Coffee tables", "طاولات قهوة", "photos/04.jpg"],
  console: ["Console tables", "طاولات كونسول", "photos/03.jpg"],
  trolley: ["Serving trolleys", "عربات تقديم", "photos/08.jpg"]
};
const ITEMS = [ // number, photo, type, English name, Arabic name
  [1, "photos/01.jpg", "coffee", "Two-level coffee table", "طاولة قهوة بمستويين"],
  [2, "photos/04.jpg", "coffee", "Wood-look table set", "طقم طاولات بلون الخشب"],
  [3, "photos/08.jpg", "trolley", "Gold two-shelf trolley", "عربة ذهبية برفّين"],
  [4, "photos/07.jpg", "console", "Black pillar console", "كونسول بقاعدتين سوداوين"],
  [5, "photos/05.jpg", "coffee", "Curved table set", "طقم طاولات منحنية"],
  [6, "photos/06.jpg", "coffee", "Marble-look coffee table", "طاولة قهوة بنقشة الرخام"],
  [7, "photos/09.jpg", "trolley", "Three-shelf trolley", "عربة بثلاثة رفوف"],
  [8, "photos/02.jpg", "coffee", "Wave-shape table set", "طقم طاولات بشكل الموج"],
  [9, "photos/03.jpg", "console", "Gold frame console", "كونسول بإطار ذهبي"]
];
const SLIDES = [["photos/hero-1.jpg", 1], ["photos/hero-2.jpg", 9], ["photos/hero-3.jpg", 8]]; // photo, item number
const ROOMS = [["photos/room-1.jpg", 2], ["photos/room-2.jpg", 4], ["photos/room-3.jpg", 6]];
const FAQ = [
  ["How do I get a price?", "كيف أعرف السعر؟", "Tap the heart on the pieces you like and send your list on WhatsApp. We reply with the price.", "اضغط على القلب عند القطع التي تعجبك وأرسل قائمتك عبر واتساب، ونرد عليك بالسعر."],
  ["Can I ask for another size or colour?", "هل يمكنني طلب مقاس أو لون آخر؟", "Send us the size or colour you want and we will tell you what is possible.", "أرسل المقاس أو اللون الذي تريده وسنخبرك بما هو ممكن."],
  ["Do you deliver to my area?", "هل توصلون إلى منطقتي؟", "Tell us your area on WhatsApp and we will tell you if we can deliver, and the cost.", "أخبرنا بمنطقتك عبر واتساب وسنخبرك بإمكانية التوصيل وتكلفته."],
  ["Can I see a piece before I order?", "هل يمكنني رؤية القطعة قبل الطلب؟", "Message us first and we will tell you which pieces are here to see.", "راسلنا أولاً وسنخبرك بالقطع المتوفرة للمعاينة."],
  ["How do I pay?", "كيف أدفع؟", "We will tell you how to pay when we confirm your order on WhatsApp.", "سنخبرك بطريقة الدفع عند تأكيد طلبك عبر واتساب."]
];
/* ===================== */

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], H = document.documentElement;
const two = (e, a) => `<span lang="en">${e}</span><span lang="ar">${a}</span>`;
const ar = () => H.lang === "ar", tr = (e, a) => ar() ? a : e;
const item = n => ITEMS.find(i => i[0] === n);
const wa = t => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`;
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const ASK = two("Ask the price", "اسأل عن السعر");
let fav = store.get("tm-list", []).filter(item), cur = null;
H.classList.add("js");

/* moving strips */
const strip = (id, w) => { $(id).innerHTML = `<div>${w.map(x => `<span class="w">${x}</span>`).join("").repeat(8)}</div>`; };
const kinds = Object.values(TYPES).map(t => two(t[0], t[1]));
strip("#run1", [...kinds, two("Ask the price on WhatsApp", "اسأل عن السعر عبر واتساب"), two("Falaj Al Mualla, Umm Al Quwain", "فلج المعلا، أم القيوين")]);
strip("#run2", kinds);

/* hero photos */
$("#sl").innerHTML = SLIDES.map((s, j) => `<figure class="${j ? "" : "on"}"><img src="${s[0]}" alt="${item(s[1])[3]}"></figure>`).join("") +
  `<div class="sc"><button class="tag" id="tag"></button><div class="dots">${SLIDES.map((_, j) => `<button aria-label="Photo ${j + 1}" data-k="${j}"></button>`).join("")}</div></div>`;
let k = 0, timer;
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
function show(i) {
  k = (i + SLIDES.length) % SLIDES.length;
  $$("#sl figure").forEach((f, j) => f.classList.toggle("on", j === k));
  $$(".dots button").forEach((b, j) => b.setAttribute("aria-current", j === k));
  const t = item(SLIDES[k][1]);
  $("#tag").innerHTML = two(t[3], t[4]) + `<em>${ASK}</em>`;
  clearInterval(timer);
  if (!still) timer = setInterval(() => show(k + 1), 5500);
}
$$(".dots button").forEach(b => b.onclick = () => show(+b.dataset.k));
$("#tag").onclick = () => openPhoto(SLIDES[k][1]);
show(0);

/* categories, tabs, pieces, rooms, form choices, questions */
$("#cats").innerHTML = Object.entries(TYPES).map(([t, v]) => {
  const c = ITEMS.filter(i => i[2] === t).length;
  return `<button class="cat" data-t="${t}"><img src="${v[2]}" alt="" loading="lazy"><div><span><h3>${two(v[0], v[1])}</h3><span class="c">${two(c + " to see", "عدد القطع: " + c)}</span></span><span class="go"><svg class="ic"><use href="#i-a"/></svg></span></div></button>`;
}).join("");
$("#tabs").innerHTML = [["all", "All", "الكل"], ...Object.entries(TYPES).map(([t, v]) => [t, v[0], v[1]])].map(t => `<button data-t="${t[0]}">${two(t[1], t[2])}</button>`).join("");
$("#gal").innerHTML = ITEMS.map(i => `<article class="item" data-t="${i[2]}"><button class="ph" data-o="${i[0]}" aria-label="${i[3]}"><img src="${i[1]}" alt="${i[3]}" loading="lazy"></button><button class="fav" data-f="${i[0]}" aria-label="Save ${i[3]}"><svg class="ic"><use href="#i-h"/></svg></button><div class="cap"><div><b>${two(i[3], i[4])}</b><small dir="ltr">#${i[0]}</small></div><button class="askp" data-o="${i[0]}">${ASK}</button></div></article>`).join("");
$("#room").innerHTML = ROOMS.map(r => { const i = item(r[1]); return `<button data-o="${i[0]}"><img src="${r[0]}" alt="${i[3]}" loading="lazy"><span class="l">${two(i[3], i[4])}</span></button>`; }).join("");
$("#pick").innerHTML = [...Object.entries(TYPES), ["other", ["Something else", "شيء آخر"]]].map(([t, v], j) => `<label><input type="radio" name="type" value="${t}" ${j ? "" : "checked"}><span class="x">${two(v[0], v[1])}</span></label>`).join("");
$("#faq").innerHTML = FAQ.map(f => `<details><summary>${two(f[0], f[1])}</summary><p>${two(f[2], f[3])}</p></details>`).join("");

function filter(t) {
  $$("#tabs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === t));
  $$(".item").forEach(x => x.hidden = t !== "all" && x.dataset.t !== t);
}
$$("#tabs button").forEach(b => b.onclick = () => filter(b.dataset.t));
$$(".cat").forEach(b => b.onclick = () => { filter(b.dataset.t); $("#pieces").scrollIntoView(); });

/* my list */
function toggle(n) { fav = fav.includes(n) ? fav.filter(x => x !== n) : [...fav, n]; store.set("tm-list", fav); paint(); }
function paint() {
  $$(".fav").forEach(b => b.setAttribute("aria-pressed", fav.includes(+b.dataset.f)));
  $$(".n").forEach(n => n.textContent = fav.length || "");
  $("#li").innerHTML = fav.length
    ? fav.map(n => { const i = item(n); return `<div class="lr"><img src="${i[1]}" alt=""><b>${two(i[3], i[4])}</b><button data-r="${n}">${two("Remove", "إزالة")}</button></div>`; }).join("")
    : `<p>${two("Nothing saved yet. Tap the heart on a piece you like.", "لا توجد قطع محفوظة بعد. اضغط على القلب عند قطعة تعجبك.")}</p>`;
  $$("#li [data-r]").forEach(b => b.onclick = () => toggle(+b.dataset.r));
  $("#sendlist").style.display = fav.length ? "" : "none";
  $("#sendlist").href = wa(tr("Hello, I would like the price of these pieces:", "مرحباً، أود معرفة أسعار هذه القطع:") + "\n" + fav.map(n => `#${n} ${tr(item(n)[3], item(n)[4])}`).join("\n"));
  $$("a.wa").forEach(a => { a.href = wa(tr("Hello Taj Mahal, I would like to ask about your tables.", "مرحباً تاج محل، أود الاستفسار عن طاولاتكم.")); a.target = "_blank"; a.rel = "noopener"; });
  if (cur) {
    const i = item(cur);
    $("#lbt").innerHTML = two(i[3], i[4]);
    $("#lbw").href = wa(tr(`Hello, what is the price of this piece?\n#${i[0]} ${i[3]}`, `مرحباً، كم سعر هذه القطعة؟\n#${i[0]} ${i[4]}`));
    $("#lbf").innerHTML = fav.includes(cur) ? two("Saved to my list", "محفوظة في قائمتي") : two("Save to my list", "احفظ في قائمتي");
  }
}

/* drawer and photo pop-up */
let back;
function openVeil(v) { back = document.activeElement; v.classList.add("on"); document.body.classList.add("lock"); setTimeout(() => v.querySelector(".cl").focus(), 60); }
function closeVeil() { if (!$(".veil.on")) return; $$(".veil").forEach(v => v.classList.remove("on")); document.body.classList.remove("lock"); cur = null; if (back) back.focus({ preventScroll: true }); }
function openPhoto(n) { cur = n; const i = item(n); $("#lbi").src = i[1]; $("#lbi").alt = i[3]; paint(); openVeil($("#lb")); }
$$("[data-o]").forEach(b => b.onclick = () => openPhoto(+b.dataset.o));
$$("[data-f]").forEach(b => b.onclick = () => toggle(+b.dataset.f));
$("#lbf").onclick = () => toggle(cur);
$$(".openlist").forEach(b => b.onclick = () => openVeil($("#drawer")));
$$(".veil").forEach(v => v.addEventListener("click", e => { if (e.target === v) closeVeil(); }));
$$(".veil .cl").forEach(b => b.onclick = closeVeil);
addEventListener("keydown", e => { if (e.key === "Escape") closeVeil(); });

/* request form: writes a WhatsApp message */
$("#form").onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target), t = TYPES[d.get("type")], size = d.get("size").trim(), note = d.get("note").trim();
  const L = [tr("Hello Taj Mahal, I am looking for: ", "مرحباً تاج محل، أبحث عن: ") + (t ? tr(t[0], t[1]) : tr("something else", "شيء آخر"))];
  if (size) L.push(tr("Size: ", "المقاس: ") + size);
  if (note) L.push(tr("Details: ", "التفاصيل: ") + note);
  window.open(wa(L.join("\n")), "_blank", "noopener");
};

/* language */
function setLang(l) { H.lang = l; H.dir = l === "ar" ? "rtl" : "ltr"; store.set("tm-lang", l); paint(); }
$("#lang").onclick = () => setLang(ar() ? "en" : "ar");
filter("all");
setLang(store.get("tm-lang", (navigator.language || "").startsWith("ar") ? "ar" : "en"));

/* gentle reveal on scroll */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in-v"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$(".rv").forEach(x => io.observe(x));
} else $$(".rv").forEach(x => x.classList.add("in-v"));
