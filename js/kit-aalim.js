// ʿAlim exam kit viewer. Progress stays in localStorage. No Firestore writes.
import { AALIM_KIT, SUBJECT_ORDER, cardById } from "./kit-aalim-data.js";
import { timeOfDay } from "../theme.js";
import { AK_ART } from "./kit-aalim-art.js";

const KEY = AALIM_KIT.meta.progressKey;
const THEMES = ["dawn", "morning", "afternoon", "golden-hour", "dusk", "night"];
const THEME_KEY = "hb-aalim-kit-theme";

function $(sel, root) { return (root || document).querySelector(sel); }
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null && text !== "") n.textContent = text;
  return n;
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    const data = raw ? JSON.parse(raw) : {};
    if (!data || typeof data !== "object") return { cards: {} };
    if (!data.cards || typeof data.cards !== "object") data.cards = {};
    return data;
  } catch (e) { return { cards: {} }; }
}
function saveProgress(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
}

function cardScore(p, card) {
  const rec = p.cards[card.id];
  if (!rec || !Array.isArray(rec.checked)) return null;
  const got = rec.checked.reduce((n, on, i) => n + (on ? (card.markPoints[i] && card.markPoints[i].marks) || 0 : 0), 0);
  return { got, marks: card.marks, checked: rec.checked };
}

function subjectStats(p, subject) {
  const list = AALIM_KIT.cards.filter((c) => c.subject === subject);
  let seen = 0, graded = 0, marks = 0, got = 0;
  list.forEach((c) => {
    const s = cardScore(p, c);
    if (p.cards[c.id] && p.cards[c.id].seen) seen++;
    if (s) { graded++; got += s.got; marks += s.marks; }
  });
  return { total: list.length, seen, graded, got, marks };
}

function kitThemeFromQuery() {
  const q = new URLSearchParams(location.search);
  const forced = q.get("theme");
  if (forced && THEMES.includes(forced)) return forced;
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved && THEMES.includes(saved)) return saved;
  } catch (e) {}
  return getTheme();
}

function getTheme(h) { return timeOfDay(new Date(2000, 0, 1, h == null ? new Date().getHours() : h)); }

function applyTheme(root, name) {
  const theme = THEMES.includes(name) ? name : kitThemeFromQuery();
  document.documentElement.setAttribute("data-theme", theme);
  if (root) {
    root.classList.add("aalim-kit");
    root.dataset.kitTheme = theme;
    const dark = theme === "dusk" || theme === "night";
    root.dataset.mode = dark ? "dark" : "light";
  }
  return theme;
}

// Homebase stores data-theme as light|dark and data-time as the time-of-day id.
// The kit overwrites data-theme while it is open, so closing it must put the host back.
function restoreHomebaseTheme() {
  const html = document.documentElement;
  const current = html.getAttribute("data-theme");
  if (current === "light" || current === "dark") return;
  const time = html.getAttribute("data-time") || "";
  html.setAttribute("data-theme", time === "dusk" || time === "night" ? "dark" : "light");
}

function hashPrefix(standalone) { return standalone ? "" : "kit/aalim"; }

function parseRoute(standalone) {
  const q = new URLSearchParams(location.search);
  const raw = (location.hash || "").replace(/^#/, "").replace(/^\//, "");
  const prefix = hashPrefix(standalone);
  let rest = raw;
  if (!standalone) {
    if (raw === "kit/aalim" || raw.startsWith("kit/aalim/") || raw.startsWith("kit/aalim?")) {
      rest = raw.slice("kit/aalim".length).replace(/^\//, "");
    } else if (q.get("view") && standalone) rest = q.get("view");
    else rest = "";
  }
  if (q.get("view") && (standalone || raw.indexOf("kit/aalim") === 0)) {
    const view = q.get("view");
    if (view === "plan") return { view: "plan" };
    if (view === "home") return { view: "home" };
    if (view === "features") return { view: "features" };
    if (view === "outline") return { view: "outline" };
    if (view === "learn") return { view: "learn" };
    if (view === "card") return { view: "card", id: q.get("card") || "", subject: q.get("subject") || "" };
    if (view === "complete") return { view: "complete" };
    if (view === "empty") return { view: "empty" };
    if (view === "day") return { view: "day", n: Number(q.get("day") || "1") || 1 };
  }
  if (!rest || rest === "home") return { view: "home" };
  if (rest === "plan") return { view: "plan" };
  if (rest === "features") return { view: "features" };
  if (rest === "outline") return { view: "outline" };
  if (rest === "learn" || rest.startsWith("learn/")) return { view: "learn" };
  if (rest === "complete") return { view: "complete" };
  if (rest === "empty") return { view: "empty" };
  if (rest.startsWith("day/")) return { view: "day", n: Number(decodeURIComponent(rest.slice(4))) || 1 };
  if (rest.startsWith("card/")) return { view: "card", id: decodeURIComponent(rest.slice(5)), subject: "" };
  if (rest.startsWith("subject/")) return { view: "subject", subject: decodeURIComponent(rest.slice(8)) };
  return { view: "home" };
}

function setHash(standalone, path) {
  const next = standalone ? (path || "home") : (path ? "kit/aalim/" + path : "kit/aalim");
  if (location.hash.slice(1) === next) return;
  location.hash = next;
}


const MOTIF_SVG = {
  aqida: AK_ART["icon-aqida"],
  zad: AK_ART["icon-zad"],
  lughah: AK_ART["icon-lughah"],
  sarf: AK_ART["icon-sarf"],
  fiqh: AK_ART["icon-fiqh"],
};

function artEl(name, cls, idPrefix) {
  const n = el("div", cls || "ak-ill");
  n.setAttribute("aria-hidden", "true");
  if (AK_ART[name]) n.innerHTML = AK_ART[name];
  if (idPrefix) {
    n.querySelectorAll("[id]").forEach((node) => {
      const id = node.getAttribute("id");
      if (id) node.setAttribute("id", idPrefix + id);
    });
    n.querySelectorAll("[href^='#']").forEach((node) => {
      const href = node.getAttribute("href");
      if (href && href.startsWith("#")) node.setAttribute("href", "#" + idPrefix + href.slice(1));
    });
  }
  return n;
}

function pageFrame() {
  return artEl("frame-calligraphy", "ak-page-frame");
}

function subjectBanner(subject, title, sub) {
  const wrap = el("div", "ak-subject-banner ak-subject-banner--" + subject);
  wrap.appendChild(artEl("banner-" + subject, "ak-ill"));
  const text = el("div", "ak-subject-banner__text");
  if (title) text.appendChild(el("h2", "", title));
  if (sub) text.appendChild(el("p", "ak-muted", sub));
  wrap.appendChild(text);
  return wrap;
}

function progressRosette(graded, total) {
  const wrap = el("div", "ak-rosette");
  wrap.setAttribute("role", "img");
  wrap.setAttribute("aria-label", "Cards self-graded: " + graded + " of " + total);
  wrap.appendChild(artEl("progress-rosette", "ak-rosette__svg"));
  const circ = 439.8;
  const pct = total ? Math.max(0, Math.min(1, graded / total)) : 0;
  const fill = wrap.querySelector("#ak-progress-fill circle");
  if (fill) fill.setAttribute("stroke-dashoffset", String(circ * (1 - pct)));
  wrap.appendChild(el("span", "ak-rosette__label", graded + " / " + total));
  return wrap;
}

function progressStars(filled, total) {
  const n = artEl("progress-stars", "ak-stars");
  const max = 7;
  const count = Math.round((total ? filled / total : 0) * max);
  for (let i = 1; i <= max; i++) {
    const star = n.querySelector("#star-" + i);
    if (star && i <= count) star.classList.add("is-on");
  }
  return n;
}

const OUTLINE = [
  { subject: "aqida", units: [
    { title: "Theological definitions", cards: ["aq-def-tawhid","aq-def-wajib-wujud","aq-def-mumkin","aq-def-mustahil","aq-def-huduth","aq-def-imkan"] },
    { title: "Names and short questions", cards: ["aq-arabic-name-parts","aq-tahawi-name","aq-deviant-sects","aq-mutazilah-beliefs","aq-oneness-aspects"] },
    { title: "Argument builders", cards: ["aq-huduth-argument","aq-infinite-regress","aq-tamanu"] },
    { title: "Objections and responses", cards: ["aq-god-cause","aq-infinite-universes","aq-universe-not-nb","aq-first-cause-allah"] },
    { title: "Rūm 30:27", cards: ["aq-rum-3027"] },
    { title: "The 20 necessary attributes", cards: ["aq-20-sets","aq-manawiyya-seven"] },
    { title: "Qadar, kasb, and later Ṭaḥāwiyya", cards: ["aq-jabriyya-qadariyya","aq-kasb","aq-arg-assembly","aq-arg-ai","aq-arg-objective","aq-taqdir-four","aq-tahawiyya-p36"] },
  ]},
  { subject: "zad", units: [
    { title: "Ḥadīth 1 — actions are by intentions", cards: ["zad-h1-recite","zad-h1-words","zad-h1-niyyah","zad-h1-ikhlas","zad-h1-two-meanings","zad-h1-begin-books","zad-h1-umm-qays","zad-h1-three-stages","zad-h1-mixed"] },
    { title: "Ḥadīth 2 — the religion is well-wishing", cards: ["zad-h2-recite","zad-h2-nasiha","zad-h2-types"] },
    { title: "Ḥadīth 3 — a person is with whom he loves", cards: ["zad-h3-recite","zad-h3-meanings"] },
    { title: "Ḥadīth 5 — gatherings are a trust", cards: ["zad-h5-recite","zad-h5-commentary"] },
    { title: "Ḥadīth 6 — ḥayāʾ and the branches of īmān", cards: ["zad-h6-recite","zad-h6-haya-types","zad-77-branches"] },
    { title: "Ḥadīth 7 — khamr", cards: ["zad-h7-recite","zad-h7-commentary"] },
    { title: "Ḥadīth 9 — oppression is darknesses", cards: ["zad-h9-recite","zad-h9-commentary"] },
  ]},
  { subject: "lughah", units: [
    { title: "Translation traps", cards: ["lg-trap-a2","lg-trap-a5","lg-trap-a9","lg-a1-house","lg-a3-book","lg-a6-madrasa","lg-hadha-kitab"] },
    { title: "Grammar rules with two examples", cards: ["lg-rule-mubtada","lg-rule-idafa","lg-rule-sifa","lg-def-nakira","lg-shamsiyya","lg-demonstratives"] },
    { title: "Fix and explain", cards: ["lg-fix-1","lg-fix-2","lg-fix-3","lg-fix-4"] },
    { title: "Later lessons (L10–14)", cards: ["lg-plural-at","lg-inda-vs-li","lg-jumlah-filiyya"] },
  ]},
  { subject: "sarf", units: [
    { title: "Lesson 11 — the active participle", cards: ["sf-l11-fail","sf-l11-states","sf-l11-dual-plural"] },
    { title: "Lesson 12 — the passive participle", cards: ["sf-l12-passive"] },
    { title: "Lesson 13 — noun of time and place", cards: ["sf-l13-time-place"] },
    { title: "Lesson 14 — noun of usage", cards: ["sf-l14-ala"] },
    { title: "Daily oral drill", cards: ["sf-daily-oral"] },
  ]},
  { subject: "fiqh", units: [
    { title: "Legal definitions", cards: ["fq-def-hadath","fq-def-najasah","fq-def-fard-wajib","fq-def-sunnah-mustahabb","fq-def-makruh"] },
    { title: "Integrals and sunan of wuḍūʾ", cards: ["fq-wudu-faraid","fq-wudu-face","fq-wudu-sunan","fq-wudu-mustahabb","fq-wudu-makruh"] },
    { title: "Nullifiers and when wuḍūʾ is required", cards: ["fq-wudu-nullifiers","fq-wudu-categories"] },
    { title: "Ghusl", cards: ["fq-ghusl-faraid","fq-ghusl-sunan"] },
    { title: "Sources and water", cards: ["fq-sources","fq-water"] },
  ]},
];

function motif(subject, extra) {
  const n = el("span", "ak-motif ak-motif--" + subject + (extra ? " " + extra : ""));
  n.setAttribute("aria-hidden", "true");
  n.innerHTML = MOTIF_SVG[subject] || MOTIF_SVG.aqida;
  return n;
}
function divider() {
  const d = el("div", "ak-divider");
  d.setAttribute("aria-hidden", "true");
  return d;
}
function pageBar(opts, title, backPath) {
  const bar = el("div", "ak-bar");
  const back = el("button", "ak-btn ak-btn--ghost", "Back");
  back.type = "button";
  back.dataset.ak = "back";
  back.addEventListener("click", () => setHash(opts.standalone, backPath || "home"));
  bar.append(back, el("h1", "ak-title", title));
  return bar;
}
function syncMotion(root) {
  if (root) root.classList.toggle("ak-paused", document.hidden);
}

function flagLabel(flag) {
  return ({
    discrepancy: "Discrepancy",
    gap: "Gap",
    uncertain: "Uncertain",
    "notes-only": "Notes only",
    "clip-only": "Recording only",
  })[flag] || flag;
}

const WEEK_STEPS = {
  learn: { label: "Learn", detail: "Read each card and its mark points." },
  flash: { label: "Flashcards", detail: "Recall, then self-grade N out of M." },
  review: { label: "Review missed", detail: "Earlier days’ cards not yet at full marks." },
  sarf: { label: "Ṣarf drill", detail: "Recite today’s pattern set aloud." },
  write: { label: "Write-out", detail: "Write on paper, then grade by mark points." },
  test: { label: "Mixed practice test", detail: "Timed, mixed across all subjects." },
};

function weekDays() { return (AALIM_KIT.studyPlan && AALIM_KIT.studyPlan.days) || []; }
function dayDef(n) { return weekDays().find((d) => d.n === Number(n)) || null; }
function minutesLabel(n) {
  n = Number(n) || 0;
  if (n < 60) return n + " min";
  const h = Math.floor(n / 60), m = n % 60;
  return m ? (h + " h " + m + " min") : (h + " h");
}
function formatMs(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const two = (x) => (x < 10 ? "0" + x : String(x));
  return h ? (h + ":" + two(m) + ":" + two(sec)) : (m + ":" + two(sec));
}

function loadWeek(p) {
  if (!p.week || typeof p.week !== "object") p.week = { days: {} };
  if (!p.week.days || typeof p.week.days !== "object") p.week.days = {};
  return p.week;
}
function dayState(p, n) {
  const w = loadWeek(p);
  const key = String(n);
  if (!w.days[key] || typeof w.days[key] !== "object") w.days[key] = { steps: {}, done: false };
  if (!w.days[key].steps || typeof w.days[key].steps !== "object") w.days[key].steps = {};
  return w.days[key];
}
function markDayStarted(n) {
  const p = loadProgress();
  const st = dayState(p, n);
  if (!st.startedAt) st.startedAt = Date.now();
  saveProgress(p);
  return st;
}
function markStepDone(n, step) {
  const p = loadProgress();
  const st = dayState(p, n);
  st.steps[step] = { done: true, at: Date.now() };
  const def = dayDef(n);
  const all = (def && def.steps) || [];
  st.done = all.length > 0 && all.every((s) => st.steps[s] && st.steps[s].done);
  if (st.done && !st.finishedAt) st.finishedAt = Date.now();
  saveProgress(p);
  return st;
}
function stepIsDone(st, step) { return !!(st && st.steps && st.steps[step] && st.steps[step].done); }
function nextIncompleteStep(n, p) {
  const d = dayDef(n);
  const st = dayState(p, n);
  return ((d && d.steps) || []).find((s) => !stepIsDone(st, s)) || null;
}

function missedCardsBefore(n, p) {
  const ids = [];
  const seen = new Set();
  weekDays().forEach((d) => {
    if (d.n >= n) return;
    [...(d.learn || []), ...(d.sarf || [])].forEach((id) => {
      if (seen.has(id)) return;
      seen.add(id);
      const c = cardById(id);
      if (!c) return;
      const s = cardScore(p, c);
      if (!s || s.got < s.marks) ids.push(id);
    });
  });
  return ids.map(cardById).filter(Boolean);
}

function writeOutQueue(p) {
  const missed = [], weak = [], rest = [], used = new Set();
  AALIM_KIT.cards.forEach((c) => {
    const s = cardScore(p, c);
    if (!s || s.got < s.marks) { missed.push(c); used.add(c.id); }
  });
  AALIM_KIT.cards.forEach((c) => {
    if (!used.has(c.id) && c.weak) { weak.push(c); used.add(c.id); }
  });
  AALIM_KIT.cards.forEach((c) => { if (!used.has(c.id)) rest.push(c); });
  return missed.concat(weak, rest);
}

function mixedTestQueue() {
  const buckets = SUBJECT_ORDER.map((sid) => AALIM_KIT.cards.filter((c) => c.subject === sid));
  const out = [];
  let i = 0, added = true;
  while (added) {
    added = false;
    buckets.forEach((b) => { if (b[i]) { out.push(b[i]); added = true; } });
    i++;
  }
  return out;
}

function stepQueue(n, step, p) {
  const d = dayDef(n);
  if (!d) return [];
  if (step === "learn" || step === "flash") return (d.learn || []).map(cardById).filter(Boolean);
  if (step === "review") return missedCardsBefore(n, p);
  if (step === "sarf") return (d.sarf || []).map(cardById).filter(Boolean);
  if (step === "write") return writeOutQueue(p);
  if (step === "test") return mixedTestQueue();
  return [];
}

function cardMode(opts) {
  if (opts && opts.session && opts.session.mode) return opts.session.mode;
  return "flash";
}

function startDayStep(opts, n, step) {
  const p = loadProgress();
  markDayStarted(n);
  const q = stepQueue(n, step, p);
  if (!q.length) {
    markStepDone(n, step);
    const nxt = nextIncompleteStep(n, loadProgress());
    if (nxt) return startDayStep(opts, n, nxt);
    setHash(opts.standalone, "day/" + n);
    return;
  }
  const def = dayDef(n);
  const mode = (step === "learn" || step === "write" || step === "test") ? step : "flash";
  opts.session = {
    kind: "day",
    day: Number(n),
    step,
    ids: q.map((c) => c.id),
    started: Date.now(),
    mode,
    limitMs: (step === "test" && def && def.testMinutes) ? def.testMinutes * 60 * 1000 : 0,
    hiddenPause: 0,
    hiddenAt: 0,
  };
  setHash(opts.standalone, "card/" + q[0].id);
}

function startDay(opts, n) {
  const p = loadProgress();
  const st = dayState(p, n);
  if (st.done) { setHash(opts.standalone, "day/" + n); return; }
  const step = nextIncompleteStep(n, p) || ((dayDef(n) || {}).steps || [])[0];
  if (!step) { setHash(opts.standalone, "day/" + n); return; }
  startDayStep(opts, n, step);
}

function finishDayStep(opts) {
  const sess = opts.session || {};
  const n = sess.day;
  const step = sess.step;
  if (n && step) markStepDone(n, step);
  opts.session = null;
  if (!n) { setHash(opts.standalone, "plan"); return; }
  const nxt = nextIncompleteStep(n, loadProgress());
  if (nxt) startDayStep(opts, n, nxt);
  else setHash(opts.standalone, "day/" + n);
}

function sessionNeighbors(card, opts) {
  if (opts.session && Array.isArray(opts.session.ids) && opts.session.ids.length) {
    const ids = opts.session.ids;
    const i = ids.indexOf(card.id);
    return {
      prev: i > 0 ? cardById(ids[i - 1]) : null,
      next: (i >= 0 && i < ids.length - 1) ? cardById(ids[i + 1]) : null,
      i: i,
      total: ids.length,
    };
  }
  const s = siblings(card);
  return { prev: s.prev, next: s.next, i: s.i, total: s.list.length };
}

function pauseSessionClock(hidden) {
  if (!current || !current.opts || !current.opts.session) return;
  const sess = current.opts.session;
  if (hidden) sess.hiddenAt = Date.now();
  else if (sess.hiddenAt) {
    sess.hiddenPause = (sess.hiddenPause || 0) + (Date.now() - sess.hiddenAt);
    sess.hiddenAt = 0;
  }
}

let timerId = 0;
function bindTimer(node, sess) {
  if (timerId) { clearInterval(timerId); timerId = 0; }
  if (!node || !sess) return;
  const tick = () => {
    const paused = (sess.hiddenPause || 0) + (sess.hiddenAt ? (Date.now() - sess.hiddenAt) : 0);
    const elapsed = Date.now() - sess.started - paused;
    const limit = sess.limitMs || 0;
    if (limit) {
      const remain = Math.max(0, limit - elapsed);
      node.textContent = remain
        ? ("Time left: " + formatMs(remain) + "  ·  elapsed " + formatMs(elapsed))
        : ("Time is up  ·  elapsed " + formatMs(elapsed) + " — you can still finish");
      node.classList.toggle("is-up", remain === 0);
    } else node.textContent = "Elapsed: " + formatMs(elapsed);
  };
  tick();
  timerId = setInterval(tick, 1000);
}



const TYPE_LABEL = {
  definition: "Definition", list: "List", argument: "Argument", objection: "Objection", rum: "Qurʾān",
  recite: "Recitation", "word-by-word": "Word by word", commentary: "Commentary", trap: "Translation trap",
  "rule-examples": "Rule + examples", "fix-explain": "Fix & explain", "plural-drill": "Plural drill", grid: "Pattern grid",
};
function typeLabel(t) { return TYPE_LABEL[t] || String(t || "").replace("-", " "); }

function topNav(root, opts) {
  const nav = el("nav", "ak-topnav");
  nav.dataset.ak = "topnav";
  nav.setAttribute("aria-label", "ʿAlim kit");
  const brand = el("button", "ak-topnav__brand");
  brand.type = "button";
  brand.appendChild(motif("fiqh", "ak-topnav__crest"));
  const bt = el("span", "ak-topnav__brandtext");
  bt.appendChild(el("span", "ak-topnav__eyebrow", "Homebase · Darul Ihsan"));
  bt.appendChild(el("span", "ak-topnav__name", "ʿAlim exam kit"));
  brand.appendChild(bt);
  brand.addEventListener("click", () => setHash(opts.standalone, "home"));
  nav.appendChild(brand);
  const links = el("div", "ak-topnav__links");
  [["home", "Overview", ["home"]], ["plan", "7-Day Plan", ["plan", "day"]], ["learn", "Learn", ["learn", "subject"]], ["outline", "Outline", ["outline"]], ["features", "Features", ["features"]]].forEach((row) => {
    const b = el("button", "ak-topnav__link", row[1]);
    b.type = "button";
    b.dataset.nav = row[0];
    b.dataset.views = row[2].join(" ");
    b.addEventListener("click", () => setHash(opts.standalone, row[0]));
    links.appendChild(b);
  });
  nav.appendChild(links);
  const tg = el("div", "ak-topnav__theme");
  tg.setAttribute("role", "group");
  tg.setAttribute("aria-label", "Time-of-day theme");
  const auto = el("button", "ak-theme-btn ak-theme-btn--auto", "Auto");
  auto.type = "button";
  auto.dataset.themePick = "auto";
  auto.title = "Follow the time of day";
  auto.addEventListener("click", () => {
    try { localStorage.removeItem(THEME_KEY); } catch (e) {}
    opts.theme = null;
    applyTheme(root, getTheme());
    syncThemeButtons(root);
  });
  tg.appendChild(auto);
  [["dawn", "Dawn"], ["morning", "Morning"], ["afternoon", "Afternoon"], ["golden-hour", "Golden"], ["dusk", "Dusk"], ["night", "Night"]].forEach((row) => {
    const b = el("button", "ak-theme-btn", row[1]);
    b.type = "button";
    b.dataset.themePick = row[0];
    b.title = row[1] + " theme";
    b.addEventListener("click", () => {
      try { localStorage.setItem(THEME_KEY, row[0]); } catch (e) {}
      opts.theme = row[0];
      applyTheme(root, row[0]);
      syncThemeButtons(root);
    });
    tg.appendChild(b);
  });
  nav.appendChild(tg);
  return nav;
}
function syncThemeButtons(root) {
  const t = root.dataset.kitTheme;
  let manual = false;
  try { manual = THEMES.includes(localStorage.getItem(THEME_KEY)); } catch (e) {}
  if (new URLSearchParams(location.search).get("theme")) manual = true;
  root.querySelectorAll("[data-theme-pick]").forEach((b) => {
    const on = b.dataset.themePick === "auto" ? !manual : (manual && b.dataset.themePick === t);
    b.classList.toggle("is-on", on);
    b.classList.toggle("is-current", b.dataset.themePick === t);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
}
function syncNav(root, view) {
  root.querySelectorAll("[data-nav]").forEach((b) => {
    const on = (b.dataset.views || "").split(" ").includes(view);
    b.classList.toggle("is-on", on);
    if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });
}

function renderLearn(opts) {
  const p = loadProgress();
  const wrap = el("div", "ak-learn");
  wrap.appendChild(pageBar(opts, "Learn", "home"));
  const intro = el("div", "ak-learn__intro");
  intro.appendChild(el("p", "ak-eyebrow", "Subject by subject"));
  intro.appendChild(el("h1", "", "Learn each subject"));
  intro.appendChild(el("p", "ak-muted", "Every card opens with a one-line takeaway, then the answer in short lines, then the mark points. Pick a subject to browse its cards."));
  wrap.appendChild(intro);
  const grid = el("div", "ak-learn-grid");
  SUBJECT_ORDER.forEach((sid) => {
    const meta = AALIM_KIT.subjects[sid];
    const st = subjectStats(p, sid);
    const card = el("article", "ak-learn-card");
    card.dataset.subject = sid;
    const art = el("div", "ak-learn-card__art");
    art.appendChild(artEl("banner-" + sid, "ak-ill", "lb-" + sid + "-"));
    art.appendChild(motif(sid, "ak-learn-card__motif"));
    card.appendChild(art);
    const body = el("div", "ak-learn-card__body");
    body.appendChild(el("p", "ak-eyebrow", "Subject " + meta.order + " · " + st.total + " cards"));
    body.appendChild(el("h2", "", meta.name));
    body.appendChild(el("p", "ak-learn-card__blurb", meta.blurb));
    const prog = el("div", "ak-learn-card__prog");
    const bar = el("div", "ak-progress");
    const fill = el("span");
    fill.style.width = (st.total ? Math.round((st.graded / st.total) * 100) : 0) + "%";
    bar.appendChild(fill);
    prog.appendChild(bar);
    prog.appendChild(el("span", "ak-learn-card__count", st.graded + " / " + st.total + " graded"));
    body.appendChild(prog);
    const actions = el("div", "ak-actions");
    const browse = el("button", "ak-btn ak-btn--primary", "Browse cards");
    browse.type = "button";
    browse.dataset.subject = sid;
    browse.addEventListener("click", () => setHash(opts.standalone, "subject/" + sid));
    actions.appendChild(browse);
    body.appendChild(actions);
    card.appendChild(body);
    grid.appendChild(card);
  });
  wrap.appendChild(grid);
  return wrap;
}

function relatedArabic(card) {
  if (card.arabic) return card.arabic;
  const m = /^zad-(h\d+)-/.exec(card.id);
  if (!m) return null;
  const rec = cardById("zad-" + m[1] + "-recite");
  return rec && rec.arabic ? rec.arabic : null;
}

const AR_RUN = /[\u0600-\u06FF\u0750-\u077F][\u0600-\u06FF\u0750-\u077F\u064B-\u065F\u0670\s،؛؟ـ]*[\u0600-\u06FF\u0750-\u077F\u064B-\u065F\u0670؟،.]|[\u0600-\u06FF]/g;
function withArabic(node, text) {
  let last = 0;
  String(text).replace(AR_RUN, (m, off) => {
    if (off > last) node.appendChild(document.createTextNode(text.slice(last, off)));
    const sp = el("span", "ak-ar-inline", m);
    sp.lang = "ar";
    sp.dir = "rtl";
    node.appendChild(sp);
    last = off + m.length;
    return m;
  });
  if (last < text.length) node.appendChild(document.createTextNode(text.slice(last)));
  return node;
}

function renderAnswer(card) {
  const box = el("div", "ak-answer");
  const lines = String(card.answer || "").split("\n").map((l) => l.trim()).filter(Boolean);
  let list = null;
  lines.forEach((line) => {
    const bullet = /^[-•]\s+/.test(line);
    const num = /^(\d+(?:[–-]\d+)?)[).]\s+/.exec(line);
    if (bullet || num) {
      if (!list) { list = el(num ? "ol" : "ul", "ak-answer__list"); box.appendChild(list); }
      const li = el("li", "ak-answer__item" + (num ? " ak-answer__item--num" : ""));
      if (num) li.appendChild(el("span", "ak-answer__num", num[1]));
      else li.appendChild(el("span", "ak-answer__dot"));
      const tx = el("span", "ak-answer__text");
      withArabic(tx, line.replace(/^[-•]\s+/, "").replace(/^(\d+(?:[–-]\d+)?)[).]\s+/, ""));
      li.appendChild(tx);
      list.appendChild(li);
      return;
    }
    list = null;
    const head = /[:：]$/.test(line) && line.split(/\s+/).length <= 9;
    const para = el("p", head ? "ak-answer__head" : "ak-answer__p");
    withArabic(para, line);
    box.appendChild(para);
  });
  return box;
}

function patternTable(card) {
  const seen = [];
  const src = [card.answer, card.prompt, card.arabic || ""].join(" ");
  (src.match(/[\u0600-\u06FF][\u0600-\u06FF\u064B-\u065F\u0670]*/g) || []).forEach((w) => { if (!seen.includes(w)) seen.push(w); });
  const latin = [];
  (src.match(/\b(fāʿil(?:a|āni|ūna)?|mafʿūl(?:a|āni)?|mafʿal|mafʿil|mifʿal(?:a|ah)?|mifʿāl|afʿalu|afʿalāni|afʿalūna|afāʿilu|fuʿlā|fuʿlayāni|fuʿlayātun|faʿala|faʿila|faʿula|yafʿalu|yafʿilu|yafʿulu|yufʿalu|khayrun|sharrun)\b/g) || []).forEach((w) => { if (!latin.includes(w)) latin.push(w); });
  if (!seen.length && !latin.length) return null;
  const wrap = el("div", "ak-pattern");
  wrap.appendChild(el("p", "ak-eyebrow", "Pattern set · recite aloud"));
  const grid = el("div", "ak-pattern__grid");
  const items = seen.length ? seen : latin;
  items.slice(0, 8).forEach((w) => {
    const cell = el("div", "ak-pattern__cell");
    const t = el("span", seen.length ? "ak-pattern__ar" : "ak-pattern__lat", w);
    if (seen.length) { t.lang = "ar"; t.dir = "rtl"; }
    cell.appendChild(t);
    grid.appendChild(cell);
  });
  wrap.appendChild(grid);
  return wrap;
}

function renderHome(root, opts) {
  const p = loadProgress();
  const wrap = el("div");

  const hero = el("div", "ak-hero");
  hero.appendChild(artEl("hero-starry-night", "ak-hero__sky"));
  hero.appendChild(artEl("hero-composition", "ak-hero__scene"));
  hero.appendChild(artEl("hero-lanterns", "ak-hero__lanterns"));
  hero.appendChild(artEl("hero-minaret", "ak-hero__minaret ak-hero__minaret--l", "l-"));
  hero.appendChild(artEl("hero-minaret", "ak-hero__minaret ak-hero__minaret--r", "r-"));
  const inner = el("div", "ak-hero__inner");
  inner.appendChild(motif("aqida", "ak-motif--hero"));
  const kick = el("p", "ak-kicker", "Aalim");
  kick.appendChild(el("span", "ak-chip", "ʿAlim"));
  inner.appendChild(kick);
  inner.appendChild(el("h1", "", AALIM_KIT.meta.title));
  inner.appendChild(el("p", "ak-muted", AALIM_KIT.meta.subtitle));
  hero.appendChild(inner);
  wrap.appendChild(hero);
  wrap.appendChild(divider());

  const a = AALIM_KIT.meta.assessment;
  const banner = el("div", "ak-card ak-score-banner");
  banner.appendChild(el("h2", "", "Assessment I · " + a.score + " / " + a.total));
  banner.appendChild(el("p", "ak-muted", "4 November 2026. Self-grade against the actual mark points, not “got it / shaky.”"));
  const row = el("div", "ak-score-row");
  SUBJECT_ORDER.forEach((sid) => {
    const s = a.subjects[sid];
    const pill = el("div", "ak-score-pill");
    pill.appendChild(el("strong", "", AALIM_KIT.subjects[sid].short));
    pill.appendChild(el("span", "", s.score == null ? "No separate paper" : s.score + " / " + s.total));
    row.appendChild(pill);
  });
  banner.appendChild(row);
  wrap.appendChild(banner);

  let graded = 0, total = AALIM_KIT.cards.length;
  AALIM_KIT.cards.forEach((c) => { if (cardScore(p, c)) graded++; });
  wrap.appendChild(el("p", "ak-progress-label", "Cards self-graded: " + graded + " of " + total));
  const prow = el("div", "ak-progress-row");
  prow.appendChild(progressRosette(graded, total));
  const bar = el("div", "ak-progress");
  const fill = el("span");
  fill.style.width = (total ? Math.round((graded / total) * 100) : 0) + "%";
  bar.appendChild(fill);
  prow.appendChild(bar);
  wrap.appendChild(prow);

  const actions = el("div", "ak-actions");
  const plan = el("button", "ak-btn ak-btn--primary", "Open the 7-day plan");
  plan.type = "button";
  plan.dataset.ak = "plan";
  plan.addEventListener("click", () => setHash(opts.standalone, "plan"));
  const start = el("button", "ak-btn ak-btn--ghost", "Short practice (10 minutes)");
  start.type = "button";
  start.dataset.ak = "start";
  start.addEventListener("click", () => startSession(root, opts));
  const outline = el("button", "ak-btn ak-btn--ghost", "Course outline");
  outline.type = "button";
  outline.dataset.ak = "outline";
  outline.addEventListener("click", () => setHash(opts.standalone, "outline"));
  const features = el("button", "ak-btn ak-btn--ghost", "Features");
  features.type = "button";
  features.dataset.ak = "features";
  features.addEventListener("click", () => setHash(opts.standalone, "features"));
  actions.append(plan, start, outline, features);
  wrap.appendChild(actions);

  wrap.appendChild(divider());
  wrap.appendChild(el("h2", "", "Subjects"));
  const ul = el("ul", "ak-subject-list");
  SUBJECT_ORDER.forEach((sid) => {
    const meta = AALIM_KIT.subjects[sid];
    const st = subjectStats(p, sid);
    const li = el("li");
    const btn = el("button", "ak-subject");
    btn.type = "button";
    btn.dataset.subject = sid;
    const sart = el("span", "ak-subject__art");
    sart.appendChild(artEl("banner-" + sid, "ak-ill", "hs-" + sid + "-"));
    btn.appendChild(sart);
    btn.appendChild(motif(sid));
    const text = el("span", "ak-subject__text");
    text.appendChild(el("span", "", meta.name));
    btn.appendChild(text);
    btn.appendChild(el("small", "", st.graded + " / " + st.total + " graded"));
    btn.addEventListener("click", () => setHash(opts.standalone, "subject/" + sid));
    li.appendChild(btn);
    ul.appendChild(li);
  });
  wrap.appendChild(ul);
  wrap.appendChild(el("p", "ak-keys", "Keyboard: Enter or Space flips a card, 1–9 ticks mark points, ← → moves between cards, Escape goes back."));
  return wrap;
}

function renderFeatures(opts) {
  const p = loadProgress();
  const wrap = el("div");
  wrap.appendChild(pageBar(opts, "Features", "home"));
  wrap.appendChild(pageFrame());
  wrap.appendChild(el("p", "ak-muted", "What this kit does, in short. Nothing here changes your saved scores except the real cards themselves."));
  wrap.appendChild(divider());
  const list = el("div", "ak-feature-list");
  const FEAT_SUBJ = ["aqida", "zad", "lughah", "sarf", "fiqh"];

  const grade = el("div", "ak-card");
  grade.appendChild(el("h2", "", "Self-grade against mark points"));
  grade.appendChild(el("p", "", "After you flip a card, tick each mark point you actually had. The score is N out of M — not “got it” or “shaky.”"));
  const demo = el("ul", "ak-points ak-demo-points");
  [["Declare / affirm the oneness of Allah", true], ["A full definition, not a one-word gloss", true], ["Do not confuse Tawḥīd with Wahda", false]].forEach((row, i) => {
    const li = el("li");
    const lab = el("label", "ak-point");
    const input = el("input");
    input.type = "checkbox";
    input.checked = row[1];
    input.disabled = true;
    input.dataset.demo = "1";
    lab.appendChild(input);
    lab.appendChild(el("span", "", row[0] + "  ·  1 mark"));
    li.appendChild(lab);
    demo.appendChild(li);
  });
  grade.appendChild(demo);
  grade.appendChild(el("p", "ak-grade", "Your mark on this card: 2 / 3"));
  list.appendChild(grade);

  const prog = el("div", "ak-card");
  prog.appendChild(el("h2", "", "Progress stays on this device"));
  let graded = 0, total = AALIM_KIT.cards.length;
  AALIM_KIT.cards.forEach((c) => { if (cardScore(p, c)) graded++; });
  prog.appendChild(el("p", "", "Cards you have self-graded: " + graded + " of " + total + ". Saved in this browser only (not in Firestore)."));
  const prow = el("div", "ak-progress-row");
  prow.appendChild(progressRosette(graded, total));
  const bar = el("div", "ak-progress");
  const fill = el("span");
  fill.style.width = (total ? Math.round((graded / total) * 100) : 0) + "%";
  bar.appendChild(fill);
  prow.appendChild(bar);
  prog.appendChild(prow);
  list.appendChild(prog);

  const sess = el("div", "ak-card");
  sess.appendChild(el("h2", "", "A 7-day intensive to learn every card"));
  sess.appendChild(el("p", "", "The study plan is one week, starting after finals. Days 1–5 cover all " + AALIM_KIT.cards.length + " cards: learn, then flashcards with N/M self-grades, a review of earlier missed cards, and a daily Ṣarf drill. Day 6 is a write-out on paper. Day 7 is a timed mixed practice test. There is no Assessment II date or countdown in this kit. A 10-minute practice session is still available from the home screen if you want a short pass."));
  list.appendChild(sess);

  const rec = el("div", "ak-card");
  rec.appendChild(el("h2", "", "Recitation with fading hints"));
  rec.appendChild(el("p", "", "On Zād recitation cards the Arabic is hidden at first. Reveal the next word if you stall, then translate — watching traps such as hijrah, not “pilgrimage.”"));
  list.appendChild(rec);

  const sarf = el("div", "ak-card");
  sarf.appendChild(el("h2", "", "Daily Ṣarf oral drills"));
  sarf.appendChild(el("p", "", "Recite the patterns from Lessons 11–16 aloud (fāʿil, mafʿūl, mafʿal, mifʿal). This kit does not invent a 12-pronoun grid — check examples against the book."));
  const sarfBtn = el("button", "ak-btn ak-btn--ghost", "Open the daily oral drill");
  sarfBtn.type = "button";
  sarfBtn.addEventListener("click", () => setHash(opts.standalone, "card/sf-daily-oral"));
  sarf.appendChild(sarfBtn);
  list.appendChild(sarf);

  const traps = el("div", "ak-card");
  traps.appendChild(el("h2", "", "Translation traps and fix-and-explain"));
  traps.appendChild(el("p", "", "Lughah cards target the mistakes from Assessment I: iḍāfa where there is none, missing agreement, and sentences to correct with a short explanation."));
  list.appendChild(traps);

  const args = el("div", "ak-card");
  args.appendChild(el("h2", "", "Numbered argument builders"));
  args.appendChild(el("p", "", "ʿAqīda argument cards ask for numbered premises and a conclusion — the mark points that were missing on Assessment I, including dalīl al-ḥudūth and burhān al-tamānuʿ."));
  list.appendChild(args);

  const flags = el("div", "ak-card");
  flags.appendChild(el("h2", "", "Flags for gaps and discrepancies"));
  flags.appendChild(el("p", "", "Where the notes and the recording disagree (77 vs 70 branches of īmān, seven vs six maʿnawiyya), or a ruling is not in the sources, the card says so. Nothing is invented."));
  list.appendChild(flags);

  const listenFeat = el("div", "ak-card");
  listenFeat.appendChild(el("h2", "", "Listen on the card"));
  listenFeat.appendChild(el("p", "", "When a card has a class recording, a Listen control plays a short clip inside the card. It never opens a new tab or leaves Homebase."));
  list.appendChild(listenFeat);

  const keys = el("div", "ak-card");
  keys.appendChild(el("h2", "", "Keyboard and tap friendly"));
  keys.appendChild(el("p", "", "Enter or Space flips a card, 1–9 ticks mark points, arrows move between cards, Escape goes back. Buttons are at least 44 pixels tall."));
  list.appendChild(keys);

  const look = el("div", "ak-card");
  look.appendChild(el("h2", "", "Time-of-day colour and girih art"));
  look.appendChild(el("p", "", "The accent follows the time of day, with contrast fixed for AA. Cards stay solid and raised so the text stays readable. The kit is drawn with girih tiles, a mosque-and-kitāb hero (a starry night on dusk and night), subject banners, a rosette for progress, and a quiet celebration when a session ends."));
  list.appendChild(look);

  [...list.children].forEach((c, i) => {
    const sid = FEAT_SUBJ[i % FEAT_SUBJ.length];
    c.dataset.subject = sid;
    c.appendChild(artEl("banner-" + sid, "ak-feature-art", "ft-" + i + "-"));
  });
  wrap.appendChild(list);
  return wrap;
}

function renderOutline(opts) {
  const p = loadProgress();
  const wrap = el("div");
  wrap.appendChild(pageBar(opts, "Course outline", "home"));
  wrap.appendChild(pageFrame());
  wrap.appendChild(el("p", "ak-muted", "Every unit in the kit, with card counts. ʿAqīda, then Zād, then Lughah, plus a little Ṣarf daily and Fiqh as light upkeep."));
  wrap.appendChild(divider());
  const board = el("div", "ak-outline");
  OUTLINE.forEach((block) => {
    const meta = AALIM_KIT.subjects[block.subject];
    const st = subjectStats(p, block.subject);
    const card = el("div", "ak-card ak-outline-card");
    card.dataset.subject = block.subject;
    card.appendChild(subjectBanner(block.subject, meta.name, st.graded + " / " + st.total + " cards graded"));
    const oprog = el("div", "ak-progress ak-outline-prog");
    const ofill = el("span");
    ofill.style.width = (st.total ? Math.round((st.graded / st.total) * 100) : 0) + "%";
    oprog.appendChild(ofill);
    card.appendChild(oprog);
    const head = el("div", "ak-outline-head");
    head.appendChild(motif(block.subject));
    const titles = el("div");
    titles.appendChild(el("p", "ak-muted", "Units in this subject"));
    head.appendChild(titles);
    card.appendChild(head);
    if (meta.blurb) card.appendChild(el("p", "", meta.blurb));
    block.units.forEach((unit) => {
      const box = el("div", "ak-unit");
      const btn = el("button");
      btn.type = "button";
      btn.appendChild(document.createTextNode(unit.title));
      btn.appendChild(el("span", "ak-count", unit.cards.length + (unit.cards.length === 1 ? " card" : " cards")));
      btn.addEventListener("click", () => setHash(opts.standalone, "card/" + unit.cards[0]));
      box.appendChild(btn);
      const ol = el("ol");
      unit.cards.forEach((id) => {
        const c = cardById(id);
        if (!c) return;
        const li = el("li");
        const link = el("button", "ak-btn--text");
        link.type = "button";
        const scored = cardScore(p, c);
        link.textContent = c.title + (scored ? "  (" + scored.got + "/" + scored.marks + ")" : "");
        link.addEventListener("click", () => setHash(opts.standalone, "card/" + id));
        li.appendChild(link);
        ol.appendChild(li);
      });
      box.appendChild(ol);
      card.appendChild(box);
    });
    board.appendChild(card);
  });
  wrap.appendChild(board);
  return wrap;
}

function renderPlan(opts) {
  const plan = AALIM_KIT.studyPlan;
  const p = loadProgress();
  const wrap = el("div", "ak-plan");
  wrap.appendChild(pageBar(opts, "Study plan", "home"));
  wrap.appendChild(pageFrame());
  wrap.appendChild(el("h1", "", plan.title || "One-week intensive"));
  wrap.appendChild(el("p", "", plan.intro));
  wrap.appendChild(divider());

  const list = el("div", "ak-week");
  weekDays().forEach((d) => {
    const st = dayState(p, d.n);
    const card = el("div", "ak-card ak-day-card" + (st.done ? " is-done" : (st.startedAt ? " is-active" : "")));
    const daySubj = ({ 1: "aqida", 2: "aqida", 3: "zad", 4: "lughah", 5: "fiqh", 6: "sarf", 7: "sarf" })[d.n] || "aqida";
    card.dataset.subject = daySubj;
    const ribbon = el("div", "ak-day-card__ribbon");
    ribbon.appendChild(artEl("banner-" + daySubj, "ak-ill", "day-" + d.n + "-"));
    ribbon.appendChild(el("span", "ak-day-card__num", String(d.n).padStart(2, "0")));
    card.appendChild(ribbon);
    const head = el("div", "ak-day-card__head");
    const titles = el("div");
    titles.appendChild(el("h2", "", d.title));
    const learnN = (d.learn || []).length;
    const sarfN = (d.sarf || []).length;
    const countBits = [];
    if (learnN) countBits.push(learnN + " new card" + (learnN === 1 ? "" : "s"));
    if (d.n <= 5 && sarfN) countBits.push(sarfN + " Ṣarf");
    countBits.push("about " + minutesLabel(d.estimateMin));
    titles.appendChild(el("p", "ak-muted", countBits.join(" · ")));
    head.appendChild(titles);
    const badge = el("span", "ak-chip" + (st.done ? " ak-chip--done" : ""), st.done ? "Done" : (st.startedAt ? "In progress" : "Not started"));
    head.appendChild(badge);
    card.appendChild(head);
    card.appendChild(el("p", "", d.blurb));
    const steps = el("ul", "ak-step-list");
    (d.steps || []).forEach((s) => {
      const li = el("li", "ak-step" + (stepIsDone(st, s) ? " is-done" : ""));
      const meta = WEEK_STEPS[s] || { label: s, detail: "" };
      li.appendChild(el("strong", "", meta.label));
      li.appendChild(document.createTextNode(" — " + meta.detail));
      steps.appendChild(li);
    });
    card.appendChild(steps);
    const dsteps = d.steps || [];
    const ddone = dsteps.filter((x) => stepIsDone(st, x)).length;
    const dprog = el("div", "ak-day-card__prog");
    const dbar = el("div", "ak-progress");
    const dfill = el("span");
    dfill.style.width = (dsteps.length ? Math.round((ddone / dsteps.length) * 100) : 0) + "%";
    dbar.appendChild(dfill);
    dprog.append(dbar, el("span", "ak-day-card__pcount", ddone + " / " + dsteps.length + " steps"));
    card.appendChild(dprog);
    const actions = el("div", "ak-actions");
    const open = el("button", "ak-btn ak-btn--ghost", "Open Day " + d.n);
    open.type = "button";
    open.addEventListener("click", () => setHash(opts.standalone, "day/" + d.n));
    const start = el("button", "ak-btn ak-btn--primary", st.done ? "Review Day " + d.n : (st.startedAt ? "Continue Day " + d.n : "Start Day " + d.n));
    start.type = "button";
    start.dataset.ak = "start-day";
    start.dataset.day = String(d.n);
    start.addEventListener("click", () => {
      if (st.done) setHash(opts.standalone, "day/" + d.n);
      else startDay(opts, d.n);
    });
    actions.append(start, open);
    card.appendChild(actions);
    list.appendChild(card);
  });
  wrap.appendChild(list);

  const gaps = el("div", "ak-card");
  gaps.appendChild(el("h2", "", "Known gaps and discrepancies"));
  const ul = el("ul", "ak-gap-list");
  AALIM_KIT.gaps.forEach((g) => {
    const li = el("li", "ak-flag");
    const lab = (g.flags || []).map(flagLabel).join(" · ");
    li.appendChild(el("strong", "", (lab ? lab + " · " : "") + g.title));
    li.appendChild(document.createTextNode(g.body));
    ul.appendChild(li);
  });
  gaps.appendChild(ul);
  wrap.appendChild(gaps);
  const src = el("div", "ak-card");
  src.appendChild(el("h2", "", "Sources"));
  Object.values(AALIM_KIT.sources).forEach((txt) => src.appendChild(el("p", "", txt)));
  src.appendChild(el("p", "ak-muted", "There is no Assessment II date in this kit. Start this week after finals; nothing here is added to your calendar."));
  wrap.appendChild(src);
  return wrap;
}

function renderDay(n, opts) {
  const d = dayDef(n);
  const wrap = el("div", "ak-plan ak-day-view");
  wrap.appendChild(pageBar(opts, d ? d.title : ("Day " + n), "plan"));
  wrap.appendChild(pageFrame());
  if (!d) {
    wrap.appendChild(el("p", "", "That day is not in the plan."));
    return wrap;
  }
  const p = loadProgress();
  const st = dayState(p, d.n);
  wrap.appendChild(el("h1", "", d.title));
  wrap.appendChild(el("p", "", d.blurb));
  const learnN = (d.learn || []).length;
  const bits = [];
  if (learnN) bits.push(learnN + " cards to learn and then flash");
  bits.push("about " + minutesLabel(d.estimateMin));
  if (d.testMinutes) bits.push("timer target " + minutesLabel(d.testMinutes));
  wrap.appendChild(el("p", "ak-muted", bits.join(" · ")));
  wrap.appendChild(divider());

  if (st.done) {
    const done = el("div", "ak-card");
    done.appendChild(el("h2", "", "Day " + d.n + " is complete"));
    done.appendChild(el("p", "", "Every step on this day is ticked off. You can reopen a step if you want another pass."));
    wrap.appendChild(done);
  }

  const list = el("div", "ak-week");
  (d.steps || []).forEach((s) => {
    const meta = WEEK_STEPS[s] || { label: s, detail: "" };
    const done = stepIsDone(st, s);
    const card = el("div", "ak-card ak-step-card" + (done ? " is-done" : ""));
    const head = el("div", "ak-day-card__head");
    const titles = el("div");
    titles.appendChild(el("h2", "", meta.label));
    titles.appendChild(el("p", "ak-muted", meta.detail));
    head.appendChild(titles);
    head.appendChild(el("span", "ak-chip" + (done ? " ak-chip--done" : ""), done ? "Done" : "To do"));
    card.appendChild(head);
    let qn = 0;
    if (s === "learn" || s === "flash") qn = (d.learn || []).length;
    else if (s === "sarf") qn = (d.sarf || []).length;
    else if (s === "review") qn = missedCardsBefore(d.n, p).length;
    else if (s === "write" || s === "test") qn = AALIM_KIT.cards.length;
    if (s === "review" && qn === 0) card.appendChild(el("p", "", "No missed cards from earlier days — this step will tick off when you start it."));
    else if (qn) card.appendChild(el("p", "ak-muted", qn + " card" + (qn === 1 ? "" : "s") + " in this step."));
    const btn = el("button", "ak-btn " + (done ? "ak-btn--ghost" : "ak-btn--primary"), done ? "Redo this step" : "Start this step");
    btn.type = "button";
    btn.addEventListener("click", () => {
      if (done) {
        const p2 = loadProgress();
        const st2 = dayState(p2, d.n);
        st2.steps[s] = { done: false };
        st2.done = false;
        st2.finishedAt = null;
        saveProgress(p2);
      }
      startDayStep(opts, d.n, s);
    });
    card.appendChild(btn);
    list.appendChild(card);
  });
  wrap.appendChild(list);

  const actions = el("div", "ak-actions");
  const start = el("button", "ak-btn ak-btn--primary", st.done ? "All steps done" : (st.startedAt ? "Continue Day " + d.n : "Start Day " + d.n));
  start.type = "button";
  start.dataset.ak = "start-day";
  start.dataset.day = String(d.n);
  start.disabled = !!st.done;
  start.addEventListener("click", () => startDay(opts, d.n));
  const back = el("button", "ak-btn ak-btn--ghost", "Back to the 7-day plan");
  back.type = "button";
  back.addEventListener("click", () => setHash(opts.standalone, "plan"));
  actions.append(start, back);
  wrap.appendChild(actions);
  return wrap;
}

function firstCardOf(subject) {
  return AALIM_KIT.cards.find((c) => c.subject === subject) || AALIM_KIT.cards[0];
}

function renderSubject(subject, opts) {
  const meta = AALIM_KIT.subjects[subject];
  const p = loadProgress();
  const wrap = el("div", "ak-subject-view");
  wrap.dataset.subject = subject;
  wrap.appendChild(pageBar(opts, meta ? meta.name : subject, "home"));
  if (meta) {
    const st = subjectStats(p, subject);
    wrap.appendChild(subjectBanner(subject, meta.name, st.graded + " / " + st.total + " cards graded"));
    const head = el("div", "ak-outline-head");
    head.appendChild(motif(subject));
    head.appendChild(el("p", "ak-muted", meta.blurb));
    wrap.appendChild(head);
  }
  const ul = el("ul", "ak-subject-list");
  AALIM_KIT.cards.filter((c) => c.subject === subject).forEach((c) => {
    const st = cardScore(p, c);
    const li = el("li");
    const btn = el("button", "ak-subject");
    btn.type = "button";
    btn.dataset.card = c.id;
    btn.dataset.subject = subject;
    btn.appendChild(document.createTextNode(c.title));
    const bit = st ? (st.got + " / " + st.marks) : (c.weak ? "Weak on Assessment I" : c.marks + " marks");
    btn.appendChild(el("small", "", bit));
    btn.addEventListener("click", () => setHash(opts.standalone, "card/" + c.id));
    li.appendChild(btn);
    ul.appendChild(li);
  });
  wrap.appendChild(ul);
  return wrap;
}

function siblings(card) {
  const list = AALIM_KIT.cards.filter((c) => c.subject === card.subject);
  const i = list.findIndex((c) => c.id === card.id);
  return { list, i, prev: list[i - 1] || null, next: list[i + 1] || null };
}


function driveStreamUrl(id) {
  // Use the usercontent host directly. drive.google.com/uc?export=download
  // 303s with content-type application/binary, which Chromium ORB blocks
  // (MEDIA_ELEMENT_ERROR / net::ERR_BLOCKED_BY_ORB). The usercontent URL
  // returns audio/mp4. Safari typically does not apply ORB the same way.
  return "https://drive.usercontent.google.com/download?id=" + encodeURIComponent(id) + "&export=download";
}
function drivePreviewUrl(id) {
  return "https://drive.google.com/file/d/" + encodeURIComponent(id) + "/preview";
}

/** Inline class-clip player. No new tabs, no links out of the kit. Do not set
 *  crossorigin on the audio element: a CORS Origin header makes Drive return 403.
 *  HTML5 audio can stream the file without CORS. Seek in JS (#t= can be lost on Drive's 303). */
const WA_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10.4-6.8c.6-.4.6-1.4 0-1.8L9.6 4.3C8.9 3.9 8 4.4 8 5.2z" fill="currentColor"/></svg>';
const WA_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4.5" width="4.2" height="15" rx="1.2" fill="currentColor"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.2" fill="currentColor"/></svg>';
const WA_BARS = 36;
let waActive = null;

function waSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function waHeights(id) {
  let x = waSeed(id) || 1;
  const rnd = () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; };
  const out = [];
  let prev = 0.5;
  for (let i = 0; i < WA_BARS; i++) {
    const env = 0.55 + 0.45 * Math.sin((Math.PI * (i + 0.5)) / WA_BARS);
    const phrase = 0.7 + 0.3 * Math.sin(i * 0.55 + (waSeed(id) % 7));
    let v = (0.25 + 0.75 * rnd()) * env * phrase;
    v = prev * 0.35 + v * 0.65;
    if (rnd() < 0.08) v *= 0.45;
    prev = v;
    out.push(Math.round(Math.max(0.14, Math.min(1, v * 1.35)) * 100));
  }
  return out;
}
function waStopAll(except) {
  document.querySelectorAll(".aalim-kit audio[data-ak='audio'], audio[data-ak='audio']").forEach((a) => {
    if (a !== except && !a.paused) { try { a.pause(); } catch (_) {} }
  });
}

/** WhatsApp-style voice-message player for class clips. No new tabs, no links out of the kit.
 *  Do not set crossorigin on the audio element: a CORS Origin header makes Drive return 403. */
function attachListenPlayer(wrap, card) {
  const L = card.listen;
  if (!L || !L.driveId) return;
  const fileId = L.clipDriveId || L.driveId;
  const start = L.clipDriveId ? 0 : (Number(L.start) || 0);
  const end = L.clipDriveId ? 0 : (Number(L.end) || 0);
  const streamUrl = driveStreamUrl(fileId);

  const box = el("div", "ak-player ak-wa");
  box.dataset.ak = "player";
  box.dataset.akState = "idle";
  box.dataset.subject = card.subject;

  const audio = document.createElement("audio");
  audio.setAttribute("preload", "none");
  audio.setAttribute("playsinline", "");
  audio.dataset.ak = "audio";
  audio.hidden = true;

  const bubble = el("div", "ak-wa__bubble");
  const btn = el("button", "ak-wa__play");
  btn.type = "button";
  btn.dataset.ak = "listen";
  btn.setAttribute("aria-label", "Play class clip");
  btn.innerHTML = WA_PLAY;

  const mid = el("div", "ak-wa__mid");
  const wave = el("div", "ak-wa__wave");
  wave.dataset.ak = "wave";
  wave.setAttribute("role", "slider");
  wave.setAttribute("tabindex", "0");
  wave.setAttribute("aria-label", "Clip progress");
  wave.setAttribute("aria-valuemin", "0");
  wave.setAttribute("aria-valuemax", "100");
  wave.setAttribute("aria-valuenow", "0");
  const bars = [];
  waHeights(card.id).forEach((h) => {
    const bar = el("span", "ak-wa__bar");
    bar.style.height = h + "%";
    wave.appendChild(bar);
    bars.push(bar);
  });
  const dot = el("span", "ak-wa__dot");
  dot.setAttribute("aria-hidden", "true");
  wave.appendChild(dot);
  const meta = el("div", "ak-wa__meta");
  const time = el("span", "ak-wa__time", "0:00");
  time.dataset.ak = "wa-time";
  const label = el("span", "ak-wa__label", "Ustādh · " + (L.label || "Class clip"));
  meta.append(time, label);
  mid.append(wave, meta);

  const speed = el("div", "ak-wa__speeds");
  speed.dataset.ak = "wa-speed";
  speed.setAttribute("role", "group");
  speed.setAttribute("aria-label", "Playback speed");
  const speedBtns = [];
  bubble.append(btn, mid, speed);

  const fallback = el("div", "ak-player-fallback");
  fallback.hidden = true;
  fallback.dataset.ak = "audio-fallback";
  const frame = document.createElement("iframe");
  frame.className = "ak-player-frame";
  frame.dataset.ak = "audio-frame";
  frame.setAttribute("title", "Class clip");
  frame.setAttribute("allow", "autoplay");
  frame.setAttribute("referrerpolicy", "no-referrer-when-downgrade");
  frame.setAttribute("loading", "lazy");
  frame.src = "about:blank";
  fallback.appendChild(frame);

  box.append(bubble, fallback, audio);

  const SPEEDS = [1, 1.25, 1.5, 2];
  SPEEDS.forEach((v) => {
    const sb = el("button", "ak-wa__speed" + (v === 1 ? " is-on" : ""), v + "×");
    sb.type = "button";
    sb.dataset.rate = String(v);
    sb.setAttribute("aria-pressed", v === 1 ? "true" : "false");
    sb.setAttribute("aria-label", "Playback speed " + v + "×");
    sb.addEventListener("click", () => {
      rate = v;
      audio.playbackRate = v;
      speedBtns.forEach((x) => {
        const on = Number(x.dataset.rate) === v;
        x.classList.toggle("is-on", on);
        x.setAttribute("aria-pressed", on ? "true" : "false");
      });
    });
    speed.appendChild(sb);
    speedBtns.push(sb);
  });
  let rate = 1;
  let loaded = false;
  let userTried = false;
  let pendingSeek = null;
  let sought = false;

  function clipLen() {
    const d = audio.duration;
    if (!isFinite(d) || d <= 0) return Number(L.durationSec) || ((Number(L.end) || 0) > (Number(L.start) || 0) ? Number(L.end) - Number(L.start) : 0);
    return (end ? Math.min(end, d) : d) - start;
  }
  function elapsed() { return Math.max(0, (audio.currentTime || 0) - start); }
  function paint() {
    const len = clipLen();
    const e = elapsed();
    const playing = !audio.paused && !audio.ended;
    const frac = len ? Math.max(0, Math.min(1, e / len)) : 0;
    const started = playing || e > 0.05 || box.dataset.akState === "paused";
    bars.forEach((bar, i) => bar.classList.toggle("is-played", started && (i + 0.5) / WA_BARS <= frac));
    dot.style.left = (frac * 100) + "%";
    dot.classList.toggle("is-active", started);
    wave.setAttribute("aria-valuenow", String(Math.round(frac * 100)));
    time.textContent = started ? formatMs(e * 1000) : (len ? formatMs(len * 1000) : "0:00");
    btn.innerHTML = playing ? WA_PAUSE : WA_PLAY;
    btn.setAttribute("aria-label", playing ? "Pause class clip" : "Play class clip");
  }
  function ensureLoaded() {
    if (loaded) return;
    loaded = true;
    audio.src = streamUrl;
    audio.addEventListener("error", showFallback);
  }
  function seekIfNeeded() {
    try {
      if (!sought && start > 0 && audio.seekable && audio.seekable.length) { audio.currentTime = start; sought = true; }
      if (pendingSeek != null && audio.readyState >= 1) { audio.currentTime = start + pendingSeek; pendingSeek = null; sought = true; }
    } catch (_) {}
  }
  function showFallback() {
    if (!fallback.hidden && frame.src.indexOf("/preview") !== -1) return;
    fallback.hidden = false;
    frame.src = drivePreviewUrl(fileId);
    box.dataset.akState = "fallback";
    paint();
  }
  function playNow() {
    userTried = true;
    waStopAll(audio);
    waActive = audio;
    ensureLoaded();
    if (box.dataset.akState === "ended") { try { audio.currentTime = start; } catch (_) {} }
    box.dataset.akState = "loading";
    seekIfNeeded();
    audio.playbackRate = rate;
    const pr = audio.play();
    if (pr && pr.catch) pr.catch(() => { if (box.dataset.akState === "loading") showFallback(); });
    setTimeout(() => { if (box.dataset.akState === "loading" && audio.readyState < 2) showFallback(); }, 12000);
  }

  btn.addEventListener("click", () => {
    if (!audio.paused && !audio.ended) { audio.pause(); return; }
    playNow();
  });


  function seekToFraction(f) {
    f = Math.max(0, Math.min(1, f));
    const len = clipLen();
    if (!len) { pendingSeek = null; return; }
    const t = f * len;
    if (loaded && audio.readyState >= 1) { try { audio.currentTime = start + t; } catch (_) { pendingSeek = t; } }
    else pendingSeek = t;
    if (box.dataset.akState === "ended") box.dataset.akState = "paused";
    if (box.dataset.akState === "idle") box.dataset.akState = "paused";
    // paint with override when metadata not ready
    const frac = f;
    bars.forEach((bar, i) => bar.classList.toggle("is-played", (i + 0.5) / WA_BARS <= frac));
    dot.style.left = (frac * 100) + "%";
    dot.classList.add("is-active");
    time.textContent = formatMs(t * 1000);
  }
  function fracFromEvent(ev) {
    const r = wave.getBoundingClientRect();
    return r.width ? (ev.clientX - r.left) / r.width : 0;
  }
  let dragging = false;
  wave.addEventListener("pointerdown", (ev) => {
    dragging = true;
    try { wave.setPointerCapture(ev.pointerId); } catch (_) {}
    seekToFraction(fracFromEvent(ev));
    ev.preventDefault();
  });
  wave.addEventListener("pointermove", (ev) => { if (dragging) seekToFraction(fracFromEvent(ev)); });
  const endDrag = () => { dragging = false; paint(); };
  wave.addEventListener("pointerup", endDrag);
  wave.addEventListener("pointercancel", endDrag);
  wave.addEventListener("keydown", (ev) => {
    const len = clipLen();
    if (!len) return;
    if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
      seekToFraction((elapsed() + (ev.key === "ArrowRight" ? 5 : -5)) / len);
      ev.preventDefault();
    }
  });

  audio.addEventListener("loadedmetadata", () => { seekIfNeeded(); paint(); });
  audio.addEventListener("durationchange", paint);
  audio.addEventListener("canplay", seekIfNeeded);
  audio.addEventListener("play", () => { waStopAll(audio); });
  audio.addEventListener("playing", () => { box.dataset.akState = "playing"; paint(); });
  audio.addEventListener("pause", () => {
    if (box.dataset.akState === "playing" || box.dataset.akState === "loading") box.dataset.akState = "paused";
    paint();
  });
  audio.addEventListener("timeupdate", () => {
    if (end && audio.currentTime >= end) { audio.pause(); box.dataset.akState = "ended"; }
    if (!dragging) paint();
  });
  audio.addEventListener("ended", () => {
    box.dataset.akState = "ended";
    try { audio.currentTime = start; } catch (_) {}
    bars.forEach((b) => b.classList.remove("is-played"));
    paint();
    box.dataset.akState = "idle";
    time.textContent = clipLen() ? formatMs(clipLen() * 1000) : "0:00";
  });
  // Preload metadata lazily when the card is shown so the ready state shows the real duration.
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) {
        io.disconnect();
        if (!loaded) { loaded = true; audio.preload = "metadata"; audio.src = streamUrl; audio.addEventListener("error", () => { if (userTried) showFallback(); }); }
      }
    });
    io.observe(wrap);
  }

  wrap.appendChild(box);
  box._akPaint = paint;
}

function renderCard(card, opts) {
  const p = loadProgress();
  if (!p.cards[card.id]) p.cards[card.id] = {};
  p.cards[card.id].seen = true;
  p.lastId = card.id;
  p.lastView = "card";
  saveProgress(p);

  const rec = p.cards[card.id];
  const checked = Array.isArray(rec.checked) ? rec.checked.slice() : card.markPoints.map(() => false);
  while (checked.length < card.markPoints.length) checked.push(false);

  const mode = cardMode(opts);
  const wrap = el("div", "ak-cardview");
  wrap.dataset.cardId = card.id;
  wrap.dataset.subject = card.subject;
  const bar = el("div", "ak-bar");
  const back = el("button", "ak-btn ak-btn--ghost", "Back");
  back.type = "button";
  back.dataset.ak = "back";
  const sess = opts.session;
  back.addEventListener("click", () => {
    if (sess && sess.kind === "day") setHash(opts.standalone, "day/" + sess.day);
    else setHash(opts.standalone, "subject/" + card.subject);
  });
  bar.appendChild(back);
  const heading = el("h1", "ak-title", card.title);
  bar.appendChild(heading);
  wrap.appendChild(bar);
  if (sess && sess.kind === "day") {
    const navInfo = sessionNeighbors(card, opts);
    const stepMeta = WEEK_STEPS[sess.step] || { label: sess.step };
    const kicker = el("p", "ak-session-kicker", "Day " + sess.day + " · " + stepMeta.label + " · " + (navInfo.i + 1) + " of " + navInfo.total);
    wrap.appendChild(kicker);
    if (sess.mode === "test" || sess.limitMs) {
      const timer = el("p", "ak-timer");
      timer.dataset.ak = "timer";
      wrap.appendChild(timer);
      bindTimer(timer, sess);
    }
  }

  const meta = el("p", "ak-kicker");
  meta.appendChild(motif(card.subject));
  meta.appendChild(document.createTextNode(AALIM_KIT.subjects[card.subject].short));
  meta.appendChild(el("span", "ak-chip", typeLabel(card.type)));
  if (card.weak) meta.appendChild(el("span", "ak-chip ak-chip--flag", "Weak on Assessment I"));
  (card.flags || []).forEach((f) => meta.appendChild(el("span", "ak-chip ak-chip--flag", flagLabel(f))));
  wrap.appendChild(meta);
  attachListenPlayer(wrap, card);

  const front = el("div", "ak-card ak-flash ak-flash--front");
  front.dataset.ak = "front";
  front.dataset.subject = card.subject;
  const fcrest = el("div", "ak-flash__crest");
  fcrest.appendChild(artEl("banner-" + card.subject, "ak-ill", "cf-" + card.id + "-"));
  const fbadge = el("div", "ak-flash__badge");
  fbadge.appendChild(motif(card.subject));
  fbadge.appendChild(el("span", "", AALIM_KIT.subjects[card.subject].name));
  fcrest.appendChild(fbadge);
  fcrest.appendChild(el("span", "ak-flash__type", typeLabel(card.type)));
  front.appendChild(fcrest);
  front.appendChild(el("p", "ak-eyebrow", "Prompt · recall before you reveal"));
  if (mode === "write") front.appendChild(el("p", "ak-muted", "Write your answer on paper first. When you are ready, show the mark points and tick what you actually wrote."));
  else if (mode === "learn") front.appendChild(el("p", "ak-muted", "Read the prompt, then open the mark points and study them. You will grade yourself in the flashcards step."));
  else if (mode === "test") front.appendChild(el("p", "ak-muted", "Practice-test mode. Answer from memory, then grade N out of M."));
  front.appendChild(withArabic(el("p", "ak-flash__prompt"), card.prompt));
  const hasWords = card.words && card.words.length;
  if (card.arabic && !hasWords) {
    const ar = el("p", "ak-arabic", card.arabic);
    ar.lang = "ar";
    ar.dir = "rtl";
    front.appendChild(ar);
  }
  let wordBox = null;
  if (hasWords) {
    wordBox = el("div", "ak-words");
    wordBox.dataset.ak = "words";
    card.words.forEach((w, i) => {
      const s = el("span", "ak-word", w);
      s.dataset.i = String(i);
      wordBox.appendChild(s);
    });
    front.appendChild(wordBox);
  }
  if (card.examples && card.examples.length) {
    card.examples.forEach((ex) => {
      if (!ex.arabic) return;
      const ar = el("p", "ak-arabic", ex.arabic);
      ar.lang = "ar";
      ar.dir = "rtl";
      front.appendChild(ar);
    });
  }
  const sticky = el("div", "ak-sticky");
  if (wordBox) {
    const hint = el("button", "ak-btn ak-btn--ghost", "Reveal the next word");
    hint.type = "button";
    hint.dataset.ak = "hint";
    hint.addEventListener("click", () => revealWord(wordBox));
    sticky.appendChild(hint);
  }
  const flipLabel = mode === "learn" ? "Show the mark points" : (mode === "write" ? "I’ve written it — show the mark points" : "Reveal answer");
  const flip = el("button", "ak-btn ak-btn--primary", flipLabel);
  flip.type = "button";
  flip.dataset.ak = "flip";
  flip.addEventListener("click", () => showBack());
  sticky.appendChild(flip);
  front.appendChild(sticky);
  wrap.appendChild(front);

  const backCard = el("div", "ak-card ak-flash ak-flash--back");
  backCard.dataset.ak = "back";
  backCard.dataset.subject = card.subject;
  backCard.hidden = true;
  const bcrest = el("div", "ak-flash__crest ak-flash__crest--back");
  bcrest.appendChild(artEl("banner-" + card.subject, "ak-ill", "cb-" + card.id + "-"));
  const bbadge = el("div", "ak-flash__badge");
  bbadge.appendChild(motif(card.subject));
  bbadge.appendChild(el("span", "", AALIM_KIT.subjects[card.subject].name));
  bcrest.appendChild(bbadge);
  bcrest.appendChild(el("span", "ak-flash__type", typeLabel(card.type)));
  backCard.appendChild(bcrest);
  if (card.takeaway) {
    const tk = el("div", "ak-takeaway");
    tk.dataset.ak = "takeaway";
    tk.appendChild(el("p", "ak-eyebrow", "Core takeaway"));
    tk.appendChild(withArabic(el("p", "ak-takeaway__text"), card.takeaway));
    backCard.appendChild(tk);
  }
  const spot = relatedArabic(card);
  if (spot) {
    const sb = el("figure", "ak-spotlight");
    sb.appendChild(artEl("frame-calligraphy", "ak-spotlight__frame", "sp-" + card.id + "-"));
    sb.appendChild(el("figcaption", "ak-eyebrow", card.subject === "zad" ? "Ḥadīth · Arabic" : "Arabic"));
    const sa = el("p", "ak-spotlight__ar", spot);
    sa.lang = "ar";
    sa.dir = "rtl";
    sb.appendChild(sa);
    backCard.appendChild(sb);
  }
  if (card.flagNote) {
    const flag = el("div", "ak-flag");
    const labs = (card.flags || []).map(flagLabel).join(" · ") || "Note";
    flag.appendChild(el("strong", "", labs));
    flag.appendChild(document.createTextNode(card.flagNote));
    backCard.appendChild(flag);
  }
  if (card.arabicNote) backCard.appendChild(el("p", "ak-muted", card.arabicNote));
  if (card.type === "grid") {
    const pt = patternTable(card);
    if (pt) backCard.appendChild(pt);
  }
  backCard.appendChild(renderAnswer(card));
  if (card.examples && card.examples.length) {
    const exs = el("div", "ak-examples");
    exs.appendChild(el("p", "ak-eyebrow", "Examples"));
    card.examples.forEach((ex) => {
      const ar = typeof ex === "string" ? ex.split(" — ")[0] : ex.arabic;
      const note = typeof ex === "string" ? (ex.split(" — ")[1] || "") : (ex.note || "");
      if (!ar) return;
      const row = el("div", "ak-example");
      const a = el("span", "ak-example__ar", ar);
      a.lang = "ar"; a.dir = "rtl";
      row.appendChild(a);
      if (note) row.appendChild(withArabic(el("span", "ak-example__note"), note));
      exs.appendChild(row);
    });
    backCard.appendChild(exs);
  }
  const mhead = el("div", "ak-marks-head");
  mhead.appendChild(el("h2", "", mode === "learn" ? "Mark points — study these" : "Mark points — tick what you had"));
  const scoreBadge = el("span", "ak-score-badge");
  scoreBadge.dataset.ak = "score-badge";
  mhead.appendChild(scoreBadge);
  backCard.appendChild(mhead);
  const mbar = el("div", "ak-progress ak-marks-bar");
  const mfill = el("span");
  mbar.appendChild(mfill);
  backCard.appendChild(mbar);
  const list = el("ul", "ak-points");
  card.markPoints.forEach((pt, i) => {
    const li = el("li");
    const lab = el("label", "ak-point");
    const input = el("input");
    input.type = "checkbox";
    input.checked = !!checked[i];
    input.dataset.i = String(i);
    input.disabled = mode === "learn";
    input.setAttribute("aria-label", "Mark point " + (i + 1));
    lab.appendChild(input);
    const body = el("span");
    body.appendChild(document.createTextNode(pt.text + "  ·  " + pt.marks + (pt.marks === 1 ? " mark" : " marks")));
    if (pt.tip) body.appendChild(el("small", "", pt.tip));
    lab.appendChild(body);
    lab.addEventListener("change", () => {
      checked[i] = input.checked;
      updateGrade();
    });
    li.appendChild(lab);
    list.appendChild(li);
  });
  backCard.appendChild(list);
  const grade = el("p", "ak-grade");
  grade.dataset.ak = "grade";
  backCard.appendChild(grade);
  const saveBtn = el("button", "ak-btn ak-btn--primary", mode === "learn" ? "I’ve read this" : "Save this score");
  saveBtn.type = "button";
  saveBtn.dataset.ak = "save";
  saveBtn.addEventListener("click", () => {
    const now = loadProgress();
    if (mode === "learn") {
      now.cards[card.id] = { ...(now.cards[card.id] || {}), seen: true, studied: true, studiedAt: Date.now() };
      now.lastId = card.id;
      saveProgress(now);
      saveBtn.textContent = "Read";
      return;
    }
    const got = checked.reduce((n, on, i) => n + (on ? (card.markPoints[i].marks || 0) : 0), 0);
    now.cards[card.id] = { ...(now.cards[card.id] || {}), checked, score: got, marks: card.marks, at: Date.now(), seen: true };
    now.lastId = card.id;
    saveProgress(now);
    saveBtn.textContent = "Saved";
  });
  backCard.appendChild(saveBtn);
  if (card.sources && card.sources.length) {
    backCard.appendChild(el("p", "ak-muted", "Sources: " + card.sources.join(" · ")));
  }
  backCard.appendChild(artEl("card-back", "ak-card-back-art"));
  wrap.appendChild(backCard);

  const nav = el("div", "ak-actions");
  const neigh = sessionNeighbors(card, opts);
  const prevBtn = el("button", "ak-btn ak-btn--ghost", "Previous");
  prevBtn.type = "button";
  prevBtn.dataset.ak = "prev";
  prevBtn.disabled = !neigh.prev;
  prevBtn.addEventListener("click", () => neigh.prev && setHash(opts.standalone, "card/" + neigh.prev.id));
  const lastInSession = !!(opts.session && !neigh.next);
  const nextBtn = el("button", "ak-btn ak-btn--primary", lastInSession ? (opts.session.kind === "day" ? "Finish this step" : "Finish session") : "Next");
  nextBtn.type = "button";
  nextBtn.dataset.ak = "next";
  nextBtn.disabled = !neigh.next && !opts.session;
  nextBtn.addEventListener("click", () => {
    if (opts.session && !neigh.next) {
      if (opts.session.kind === "day") finishDayStep(opts);
      else finishSession(rootFrom(wrap), opts);
    } else if (neigh.next) setHash(opts.standalone, "card/" + neigh.next.id);
  });
  nav.append(prevBtn, nextBtn);
  wrap.appendChild(nav);

  function updateGrade() {
    const got = checked.reduce((n, on, i) => n + (on ? (card.markPoints[i].marks || 0) : 0), 0);
    grade.textContent = "Your mark on this card: " + got + " / " + card.marks;
    const ticked = checked.filter(Boolean).length;
    scoreBadge.textContent = ticked + "/" + card.markPoints.length;
    mfill.style.width = (card.markPoints.length ? Math.round((ticked / card.markPoints.length) * 100) : 0) + "%";
    backCard.classList.toggle("is-full", card.markPoints.length > 0 && ticked === card.markPoints.length);
  }
  function showBack() {
    front.hidden = true;
    backCard.hidden = false;
    sticky.hidden = true;
    updateGrade();
    saveBtn.focus({ preventScroll: true });
  }
  wrap._akShowBack = showBack;
  wrap._akChecked = checked;
  wrap._akCard = card;
  updateGrade();
  return wrap;
}

function rootFrom(node) { return node.closest(".aalim-kit"); }

function revealWord(box) {
  const words = [...box.querySelectorAll(".ak-word")];
  const next = words.find((w) => !w.classList.contains("is-on"));
  words.forEach((w) => w.classList.remove("is-current"));
  if (!next) { words.forEach((w) => w.classList.add("is-on")); return; }
  next.classList.add("is-on", "is-current");
}

function sessionQueue() {
  const p = loadProgress();
  const weakFirst = [];
  const rest = [];
  SUBJECT_ORDER.forEach((sid) => {
    const daily = sid === "sarf";
    const list = AALIM_KIT.cards.filter((c) => c.subject === sid);
    list.forEach((c, idx) => {
      const s = cardScore(p, c);
      const done = s && s.got === s.marks;
      if (done && !(daily && idx === 0)) return;
      if (c.weak && !s) weakFirst.push(c);
      else rest.push(c);
    });
  });
  const q = weakFirst.concat(rest);
  // A little Ṣarf daily: ensure one ṣarf card near the start if any remain
  const sarf = q.find((c) => c.subject === "sarf");
  if (sarf) {
    const without = q.filter((c) => c.id !== sarf.id);
    return [without[0], sarf].filter(Boolean).concat(without.slice(1)).filter((c, i, a) => a.findIndex((x) => x.id === c.id) === i).slice(0, 8);
  }
  return q.slice(0, 8);
}

function startSession(root, opts) {
  const q = sessionQueue();
  if (!q.length) { setHash(opts.standalone, "empty"); return; }
  opts.session = { ids: q.map((c) => c.id), started: Date.now() };
  setHash(opts.standalone, "card/" + q[0].id);
}

function finishSession(root, opts) {
  const sess = opts.session || {};
  const ids = Array.isArray(sess.ids) ? sess.ids : [];
  const p = loadProgress();
  let graded = 0;
  ids.forEach((id) => {
    const c = cardById(id);
    if (c && cardScore(p, c)) graded++;
  });
  opts.lastSession = { ids, graded, started: sess.started || Date.now(), ended: Date.now() };
  opts.session = null;
  setHash(opts.standalone, "complete");
}

function sessionSummary(opts) {
  if (opts.lastSession && Array.isArray(opts.lastSession.ids)) return opts.lastSession;
  const p = loadProgress();
  let graded = 0;
  AALIM_KIT.cards.forEach((c) => { if (cardScore(p, c)) graded++; });
  return { ids: AALIM_KIT.cards.map((c) => c.id), graded, preview: true };
}

function renderComplete(opts) {
  const sum = sessionSummary(opts);
  const wrap = el("div", "ak-complete");
  wrap.appendChild(pageBar(opts, "Session complete", "home"));
  const scene = el("div", "ak-complete__scene");
  scene.appendChild(artEl("session-complete", "ak-ill"));
  wrap.appendChild(scene);
  const copy = el("div", "ak-complete__copy");
  const titleRow = el("div", "ak-complete__title");
  titleRow.appendChild(artEl("complete-lantern", "ak-complete__lantern"));
  titleRow.appendChild(el("h1", "", "Session complete"));
  copy.appendChild(titleRow);
  const n = sum.ids.length;
  const line = sum.preview
    ? ("Cards self-graded in this kit: " + sum.graded + " of " + AALIM_KIT.cards.length + ".")
    : ("You went through " + n + " card" + (n === 1 ? "" : "s") + " in this session. " + sum.graded + " of them " + (sum.graded === 1 ? "is" : "are") + " already graded.");
  copy.appendChild(el("p", "", line));
  copy.appendChild(progressStars(sum.graded, n || AALIM_KIT.cards.length));
  const actions = el("div", "ak-actions");
  const home = el("button", "ak-btn ak-btn--primary", "Back to the kit home");
  home.type = "button";
  home.addEventListener("click", () => setHash(opts.standalone, "home"));
  const again = el("button", "ak-btn ak-btn--ghost", "Start another session");
  again.type = "button";
  again.addEventListener("click", () => startSession(null, opts));
  actions.append(home, again);
  copy.appendChild(actions);
  wrap.appendChild(copy);
  return wrap;
}

function renderEmpty(opts) {
  const wrap = el("div", "ak-empty");
  wrap.appendChild(pageBar(opts, "All caught up", "home"));
  wrap.appendChild(artEl("empty-state", "ak-empty__scene"));
  const copy = el("div", "ak-empty__copy");
  copy.appendChild(el("h1", "", "Every card in this pass is graded"));
  copy.appendChild(el("p", "", "Nothing is waiting in the ten-minute queue. Open the outline to review a subject, or the plan if you want to see what is left to tighten."));
  const actions = el("div", "ak-actions");
  const outline = el("button", "ak-btn ak-btn--primary", "Course outline");
  outline.type = "button";
  outline.addEventListener("click", () => setHash(opts.standalone, "outline"));
  const plan = el("button", "ak-btn ak-btn--ghost", "Study plan");
  plan.type = "button";
  plan.addEventListener("click", () => setHash(opts.standalone, "plan"));
  actions.append(outline, plan);
  copy.appendChild(actions);
  wrap.appendChild(copy);
  return wrap;
}

function renderShell(root, opts) {
  root.textContent = "";
  root.className = "aalim-kit";
  applyTheme(root, opts.theme || kitThemeFromQuery());
  const tile = el("div", "aalim-kit__tile");
  tile.setAttribute("aria-hidden", "true");
  const band = el("div", "aalim-kit__band");
  band.setAttribute("aria-hidden", "true");
  const bg = el("div", "aalim-kit__bg");
  bg.setAttribute("aria-hidden", "true");
  const art = el("div", "aalim-kit__art");
  art.setAttribute("aria-hidden", "true");
  root.append(tile, band, bg, art);
  root.appendChild(topNav(root, opts));
  syncMotion(root);
  const inner = el("div", "aalim-kit__inner");
  inner.dataset.ak = "inner";
  if (!opts.standalone) {
    const close = el("button", "ak-btn ak-btn--text", "Close kit");
    close.type = "button";
    close.dataset.ak = "close";
    close.addEventListener("click", () => { location.hash = "study"; });
    inner.appendChild(close);
  }
  const view = el("div");
  view.dataset.ak = "view";
  inner.appendChild(view);
  root.appendChild(inner);
  root.hidden = false;
}

function paint(root, opts) {
  if (!root.querySelector("[data-ak='view']")) renderShell(root, opts);
  applyTheme(root, opts.theme || kitThemeFromQuery());
  const route = parseRoute(opts.standalone);
  root.dataset.akPage = route.view || "home";
  waStopAll(null);
  const view = root.querySelector("[data-ak='view']");
  view.textContent = "";
  let node;
  if (route.view === "plan") node = renderPlan(opts);
  else if (route.view === "features") node = renderFeatures(opts);
  else if (route.view === "outline") node = renderOutline(opts);
  else if (route.view === "learn") node = renderLearn(opts);
  else if (route.view === "complete") node = renderComplete(opts);
  else if (route.view === "empty") node = renderEmpty(opts);
  else if (route.view === "day") node = renderDay(route.n, opts);
  else if (route.view === "subject") node = renderSubject(route.subject, opts);
  else if (route.view === "card") {
    let card = cardById(route.id);
    if (!card && route.subject) card = firstCardOf(route.subject);
    if (!card) card = AALIM_KIT.cards[0];
    node = renderCard(card, opts);
  } else node = renderHome(root, opts);
  node.dataset.view = route.view;
  view.appendChild(node);
  syncNav(root, route.view);
  syncThemeButtons(root);
  const heading = view.querySelector("h1");
  if (heading) heading.setAttribute("tabindex", "-1");
  if (opts.focusTitle && heading) heading.focus();
}

let wired = false;
let current = null;

function onKey(e) {
  if (!current) return;
  const root = current.root;
  if (root.hidden) return;
  const wrap = root.querySelector("[data-card-id]");
  if (e.key === "Escape") {
    e.preventDefault();
    const route = parseRoute(current.opts.standalone);
    if (route.view === "home") {
      if (!current.opts.standalone) location.hash = "study";
      return;
    }
    if (route.view === "card") {
      if (current.opts.session && current.opts.session.kind === "day") {
        setHash(current.opts.standalone, "day/" + current.opts.session.day);
      } else {
        const card = cardById(route.id);
        setHash(current.opts.standalone, card ? "subject/" + card.subject : "home");
      }
    } else if (route.view === "day") setHash(current.opts.standalone, "plan");
    else setHash(current.opts.standalone, "home");
    return;
  }
  if (!wrap) return;
  if (e.key === " " || e.key === "Enter") {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "BUTTON" || e.target.tagName === "A")) return;
    e.preventDefault();
    if (wrap._akShowBack) wrap._akShowBack();
  }
  if (e.key === "ArrowRight") { const b = root.querySelector("[data-ak='next']"); if (b && !b.disabled) b.click(); }
  if (e.key === "ArrowLeft") { const b = root.querySelector("[data-ak='prev']"); if (b && !b.disabled) b.click(); }
  if (/^[1-9]$/.test(e.key)) {
    const box = root.querySelector('.ak-point input[data-i="' + (Number(e.key) - 1) + '"]');
    if (box) { box.click(); }
  }
}

export function isAalimHash(hash) {
  const h = String(hash || "").replace(/^#/, "").replace(/^\//, "");
  return h === "kit/aalim" || h.startsWith("kit/aalim/");
}

export function mountAalimKit(root, opts) {
  if (!root) return;
  const options = { standalone: false, theme: null, session: null, focusTitle: false, ...(opts || {}) };
  current = { root, opts: options };
  if (!wired) {
    wired = true;
    document.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", () => {
      if (current && current.root) syncMotion(current.root);
      pauseSessionClock(document.hidden);
    });
  }
  document.body.classList.add("ak-open");
  paint(root, options);
  syncMotion(root);
}

export function unmountAalimKit(root) {
  const embedded = !(current && current.opts && current.opts.standalone);
  document.body.classList.remove("ak-open");
  if (root) {
    root.hidden = true;
    root.textContent = "";
    root.className = "aalim-kit";
    delete root.dataset.kitTheme;
    delete root.dataset.mode;
    delete root.dataset.akPage;
  }
  if (current && current.root === root) current = null;
  if (embedded) restoreHomebaseTheme();
}

export function routeAalimKit(root, opts) {
  if (!root) return;
  if (!isAalimHash(location.hash) && !(opts && opts.standalone)) {
    unmountAalimKit(root);
    return false;
  }
  mountAalimKit(root, opts);
  return true;
}

export function bootStandalone() {
  const root = document.getElementById("aalim-kit-root") || document.body;
  const opts = { standalone: true, theme: kitThemeFromQuery(), focusTitle: false };
  const q = new URLSearchParams(location.search);
  // Preview hooks: ?view=card&subject=aqida already handled in parseRoute
  if (q.get("card") && !location.hash) location.hash = "card/" + q.get("card");
  else if (q.get("subject") && q.get("view") === "card" && !q.get("card")) {
    const c = firstCardOf(q.get("subject"));
    if (c && !location.hash) location.hash = "card/" + c.id;
  } else if (q.get("view") === "plan" && !location.hash) location.hash = "plan";
  else if (q.get("view") === "features" && !location.hash) location.hash = "features";
  else if (q.get("view") === "outline" && !location.hash) location.hash = "outline";
  else if (q.get("view") === "complete" && !location.hash) location.hash = "complete";
  else if (q.get("view") === "empty" && !location.hash) location.hash = "empty";
  else if (q.get("view") === "day" && !location.hash) location.hash = "day/" + (q.get("day") || "1");
  mountAalimKit(root, opts);
  window.addEventListener("hashchange", () => paint(root, opts));
}

export { loadProgress, saveProgress, applyTheme, THEMES, AALIM_KIT, OUTLINE };
