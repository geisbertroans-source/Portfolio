/* ===== DATA: add or change videos here ===== */
const LABELS = {short:"Short Form Edit",trailers:"Trailer Edit",ads:"Ad",events:"Event Highlight",school:"School Commission"};
const FILTERS = [["all","All"],["short","Short Form"],["trailers","Trailers"],["ads","Ads"],["events","Event Highlights"],["school","School Commissions"]];
// [category, youtube id, vertical?]
const VIDEOS = [
 ["short","i6MIycHae5A",1],["short","3qdmqJNOscI",1],["short","czvI6Q1nj2g",1],
 ["trailers","xK_KV5KoKYA",0],["trailers","7TqxUz9m1HQ",0],
 ["ads","2A-RAq0ovSY",1],["ads","8qaBkXwh0Cg",1],["ads","Li0AigCqzEc",1],
 ["events","l0bhl2TR6fA",0],["events","_kyib2AWqzY",0],["events","6xY6wLcHJAY",0],
 ["school","RUXomVTvOTs",0],["school","uIh0LqdmWRY",0],["school","4FLPAvRO24k",0],["school","Ia30xeDbNsc",0],["school","4VgJthIrI8c",0]
];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ===== LOADER ===== */
let n = 0;
const tick = setInterval(() => {
  n = Math.min(100, n + Math.ceil(Math.random() * 9));
  $("#loaderNum").textContent = String(n).padStart(2, "0");
  $("#loaderBar").style.width = n + "%";
  if (n >= 100) { clearInterval(tick); setTimeout(() => $("#loader").classList.add("done"), 250); }
}, 45);

/* ===== SMOOTH SCROLL (Lenis, optional) ===== */
let lenis;
if (window.Lenis && !calm) {
  lenis = new Lenis({ lerp: 0.09, smoothTouch: false });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}
const scrollTo = el => lenis ? lenis.scrollTo(el, { offset: -20 }) : el.scrollIntoView({ behavior: "smooth" });
$$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
  const t = $(a.getAttribute("href")); if (!t) return;
  e.preventDefault(); scrollTo(t.id === "home" ? 0 : t);
}));

/* ===== MENU ===== */
const burger = $("#menuButton"), menu = $("#mobileMenu");
const setMenu = open => { menu.classList.toggle("active", open); burger.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
burger.addEventListener("click", () => setMenu(!menu.classList.contains("active")));
$$("a", menu).forEach(a => a.addEventListener("click", () => setMenu(false)));

/* ===== HERO TITLE: split letters ===== */
const title = $("#heroTitle");
title.innerHTML = [...title.textContent].map((c, i) => `<span class="ch" aria-hidden="true" style="--i:${i}">${c}</span>`).join("");

/* ===== SOUND + CUT FLASH ===== */
let audio;
function clack(freq = 900, len = 0.07) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = "square"; o.frequency.setValueAtTime(freq, audio.currentTime); o.frequency.exponentialRampToValueAtTime(80, audio.currentTime + len);
    g.gain.setValueAtTime(0.08, audio.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + len);
    o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + len);
  } catch (_) {}
}
const flash = () => { if (calm) return; const f = $("#flash"); f.classList.remove("go"); void f.offsetWidth; f.classList.add("go"); };

/* ===== PAGE TIMELINE: scrub the site like a video ===== */
const rail = $("#rail"), segs = $("#segs"), playhead = $("#playhead"), tc = $("#tc");
const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
function buildSegs() { segs.innerHTML = $$("main > section").map(s => `<i style="flex:${s.offsetHeight}"></i>`).join(""); }
const onScroll = () => {
  const p = Math.min(1, scrollY / maxScroll()), f = Math.round(p * 60 * 24), two = n => String(n).padStart(2, "0");
  playhead.style.left = p * 100 + "%"; tc.textContent = `${two(Math.floor(f / 1440))}:${two(Math.floor(f / 24) % 60)}:${two(f % 24)}`;
  rail.setAttribute("aria-valuenow", Math.round(p * 100));
};
addEventListener("scroll", onScroll, { passive: true }); addEventListener("load", () => { buildSegs(); onScroll(); }); addEventListener("resize", buildSegs);
new ResizeObserver(() => { buildSegs(); onScroll(); }).observe($("main"));
const seek = x => { const r = rail.getBoundingClientRect(), y = Math.max(0, Math.min(1, (x - r.left) / r.width)) * maxScroll(); lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo({ top: y, behavior: "instant" }); };
let scrubbing = false;
rail.addEventListener("pointerdown", e => { scrubbing = true; rail.setPointerCapture(e.pointerId); seek(e.clientX); });
rail.addEventListener("pointermove", e => scrubbing && seek(e.clientX));
["pointerup", "pointercancel"].forEach(t => rail.addEventListener(t, () => scrubbing = false));
rail.addEventListener("keydown", e => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { e.preventDefault(); const y = scrollY + d * innerHeight * 0.4; lenis ? lenis.scrollTo(y) : window.scrollTo(0, y); } });

/* ===== FILE EXPLORER ===== */
const filesEl = $("#files"), treeEl = $("#tree"), pathEl = $("#path"), backBtn = $("#backBtn");
const ROOT = "Things I've edited";
const counts = {};
const ITEMS = VIDEOS.map(([cat, id, v]) => {
  counts[cat] = (counts[cat] || 0) + 1;
  return { cat, id, v, name: `${LABELS[cat]} ${String(counts[cat]).padStart(2, "0")}` };
});
const inFolder = k => k === "all" ? ITEMS : ITEMS.filter(i => i.cat === k);
const folderIcon = '<span class="folder" aria-hidden="true"><i></i></span>';
let folder = null;

treeEl.innerHTML = FILTERS.map(([k, t]) => `<button type="button" data-f="${k}">${folderIcon}<span>${t}</span></button>`).join("");

function render() {
  const title = folder ? FILTERS.find(f => f[0] === folder)[1] : ROOT;
  $("#winTitle").textContent = title;
  pathEl.innerHTML = `<button type="button" data-home>${ROOT}</button>` + (folder ? `<b>›</b><span>${title}</span>` : "");
  backBtn.disabled = !folder;
  $$("button", treeEl).forEach(b => b.classList.toggle("active", b.dataset.f === folder));
  if (!folder) {
    filesEl.className = "files folders";
    filesEl.innerHTML = FILTERS.map(([k, t]) => `<button type="button" class="item dir" data-f="${k}">${folderIcon}<span class="name">${t}</span><small>${inFolder(k).length}</small></button>`).join("");
  } else {
    filesEl.className = "files videos";
    filesEl.innerHTML = inFolder(folder).map((v, i) => `<button type="button" class="item vid" data-id="${v.id}" data-v="${v.v}" aria-label="Play ${v.name}" style="--i:${i}">
      <span class="thumb"><img src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy" draggable="false"><i>▶</i><u></u></span><span class="name">${v.name}</span></button>`).join("");
  }
  $("#count").textContent = filesEl.children.length;
  filesEl.scrollTop = 0;
}
const openFolder = k => { folder = k; flash(); clack(700); render(); const first = $(".item", filesEl); first && first.focus({ preventScroll: true }); };
filesEl.addEventListener("click", e => {
  const b = e.target.closest(".item"); if (!b) return;
  b.classList.contains("dir") ? openFolder(b.dataset.f) : openVideo(b);
});
// move across a thumbnail to skim through the video's frames
filesEl.addEventListener("pointermove", e => {
  const t = e.target.closest(".thumb"); if (!t) return;
  const r = t.getBoundingClientRect(), p = Math.max(0, Math.min(0.999, (e.clientX - r.left) / r.width)), img = $("img", t), id = t.closest(".vid").dataset.id;
  const src = `https://img.youtube.com/vi/${id}/${1 + Math.floor(p * 3)}.jpg`;
  if (img.getAttribute("src") !== src) img.src = src;
  $("u", t).style.width = p * 100 + "%";
});
filesEl.addEventListener("pointerout", e => {
  const t = e.target.closest(".thumb"); if (!t || t.contains(e.relatedTarget)) return;
  $("img", t).src = `https://img.youtube.com/vi/${t.closest(".vid").dataset.id}/hqdefault.jpg`; $("u", t).style.width = 0;
});
treeEl.addEventListener("click", e => { const b = e.target.closest("button"); if (b) openFolder(b.dataset.f); });
pathEl.addEventListener("click", e => { if (e.target.closest("[data-home]")) { folder = null; render(); } });
backBtn.addEventListener("click", () => { folder = null; render(); });
render();

/* ===== VIDEO WINDOW ===== */
const modal = $("#modal"), box = $("#modalBox"), player = $("#player");
let lastItem, clearTimer;
function openVideo(el) {
  lastItem = el; clearTimeout(clearTimer);
  const id = el.dataset.id;
  box.classList.toggle("v", el.dataset.v === "1");
  $("#vidName").textContent = el.getAttribute("aria-label").replace("Play ", "");
  player.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Video player"></iframe>`;
  $("#ytLink").href = `https://www.youtube.com/watch?v=${id}`;
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
  lenis && lenis.stop(); $("#close").focus();
}
const closeVideo = () => {
  modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true");
  clearTimer = setTimeout(() => player.innerHTML = "", 300);
  lenis && lenis.start(); lastItem && lastItem.focus({ preventScroll: true });
};
$("#close").addEventListener("click", closeVideo);
modal.addEventListener("click", e => { if (e.target === modal) closeVideo(); });
addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeVideo(); });

/* ===== HANGING ID: rope + ragdoll physics (verlet) ===== */
(() => {
  const hero = $("#home"), spot = $("#idSpot"), card = $("#idCard"), svg = $("#lace"), tapHint = $("#tapHint");
  const SEG = 9, STEP = 1 / 120, GRAV = 2200, DAMP = 0.994;
  let pts = [], links = [], ropes = [], corners, clip, anchors, W, H, DROP, ropeLen;
  let stretch = 1, vel = 0, peak = 1, palette = 0;
  let grab = null, acc = 0, last = 0, visible = true;
  const P = (x, y, m, fixed) => { const p = { x, y, px: x, py: y, w: fixed ? 0 : 1 / m }; pts.push(p); return p; };
  const L = (a, b) => links.push({ a, b, d: Math.hypot(a.x - b.x, a.y - b.y) });

  function build() {
    pts = []; links = []; ropes = []; grab = null; stretch = 1; vel = 0;
    const hr = hero.getBoundingClientRect(), sr = spot.getBoundingClientRect();
    const ax = sr.left - hr.left + sr.width / 2, top = sr.top - hr.top;
    const small = innerWidth <= 900;
    W = small ? Math.min(230, innerWidth * 0.62) : Math.max(230, Math.min(290, sr.width * 0.8, (innerHeight - 250) / 1.5));
    H = W * 1.5;
    const clipY = small ? 175 : Math.max(165, Math.min(230, innerHeight - H - 90));
    spot.style.height = (small ? clipY + H + 30 - top : Math.max(520, clipY + H)) + "px";
    card.style.width = W + "px"; card.style.height = H + "px"; card.style.fontSize = (W / 18) + "px";
    DROP = 26;
    const ay = -30, spread = small ? 62 : 85;
    anchors = [ax - spread, ax + spread].map(x => P(x, ay, 1, true));
    // start slightly off to the side so it swings in
    const off = calm ? 0 : 90;
    clip = P(ax + off, clipY - 20, 1.5);
    anchors.forEach(a => {
      const chain = [a];
      for (let i = 1; i < SEG; i++) chain.push(P(a.x + (clip.x - a.x) * i / SEG, a.y + (clip.y - a.y) * i / SEG, 0.5));
      chain.push(clip);
      const len = Math.hypot(ax - a.x, clipY - ay) / SEG;
      for (let i = 0; i < SEG; i++) links.push({ a: chain[i], b: chain[i + 1], d: len, elastic: true });
      ropeLen = len * SEG; ropes.push(chain);
    });
    const y = clip.y + DROP;
    corners = [P(clip.x - W / 2, y, 2), P(clip.x + W / 2, y, 2), P(clip.x - W / 2, y + H, 1.6), P(clip.x + W / 2, y + H, 1.6)];
    const [a, b, c, d] = corners;
    L(a, b); L(c, d); L(a, c); L(b, d); L(a, d); L(b, c); L(clip, a); L(clip, b); L(clip, c); L(clip, d);
    svg.style.setProperty("--sw", (small ? 15 : 19) + "px");
    draw();
  }

  const mix = (u, v) => [(1 - u) * (1 - v), u * (1 - v), (1 - u) * v, u * v];

  function step() {
    if (grab) {
      const want = Math.max(1, Math.min(2.2, (Math.hypot(grab.x - (anchors[0].x + anchors[1].x) / 2, grab.y - anchors[0].y) - grab.reach) / ropeLen));
      stretch += (want - stretch) * 0.25; vel = 0; peak = Math.max(peak, stretch);
    } else {
      vel += ((1 - stretch) * 110 - vel * 9) * STEP; stretch = Math.max(0.85, stretch + vel * STEP);
    }
    pts.forEach(p => {
      if (!p.w) return;
      const vx = (p.x - p.px) * DAMP, vy = (p.y - p.py) * DAMP;
      p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + GRAV * STEP * STEP;
    });
    for (let k = 0; k < 24; k++) {
      if (grab) {
        const k4 = grab.k, gx = corners.reduce((s, p, i) => s + p.x * k4[i], 0), gy = corners.reduce((s, p, i) => s + p.y * k4[i], 0);
        const n = k4.reduce((s, v) => s + v * v, 0);
        corners.forEach((p, i) => { p.x += (grab.x - gx) * k4[i] / n * 0.35; p.y += (grab.y - gy) * k4[i] / n * 0.35; });
      }
      links.forEach(({ a, b, d: rest, elastic }) => {
        const d = elastic ? rest * stretch : rest;
        const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1, sum = a.w + b.w;
        if (!sum) return;
        const f = (len - d) / len / sum;
        a.x += dx * f * a.w; a.y += dy * f * a.w; b.x -= dx * f * b.w; b.y -= dy * f * b.w;
      });
    }
    // soften the snap-back and keep the card inside the hero
    pts.forEach(p => { const dy = p.y - p.py; if (!grab && dy < -9) p.py = p.y + 9; if (p.w && p.y < -40) { p.y = -40; p.py = p.y; } });
    const maxX = hero.clientWidth, maxY = hero.clientHeight;
    corners.forEach(p => {
      if (p.x < 0) { p.x = 0; p.px = p.x + (p.px - p.x) * 0.4; }
      if (p.x > maxX) { p.x = maxX; p.px = p.x + (p.px - p.x) * 0.4; }
      if (p.y > maxY) { p.y = maxY; p.py = p.y; p.px += (p.x - p.px) * 0.2; }
    });
  }

  function draw() {
    const [a, b, c, d] = corners;
    const cx = (a.x + b.x + c.x + d.x) / 4, cy = (a.y + b.y + c.y + d.y) / 4;
    const ang = Math.atan2(b.y - a.y + d.y - c.y, b.x - a.x + d.x - c.x);
    card.style.transform = `translate(${cx - W / 2}px,${cy - H / 2}px) rotate(${ang}rad)`;
    svg.style.setProperty("--thin", Math.max(0.65, 1 / Math.sqrt(Math.max(1, stretch))).toFixed(3));
    ropes.forEach((chain, n) => {
      let s = `M${chain[0].x.toFixed(1)} ${chain[0].y.toFixed(1)}`;
      for (let i = 1; i < chain.length - 1; i++) s += ` Q${chain[i].x.toFixed(1)} ${chain[i].y.toFixed(1)} ${((chain[i].x + chain[i + 1].x) / 2).toFixed(1)} ${((chain[i].y + chain[i + 1].y) / 2).toFixed(1)}`;
      s += ` L${clip.x.toFixed(1)} ${clip.y.toFixed(1)}`;
      $(n ? "#strapR" : "#strapL").setAttribute("d", s); $(n ? "#edgeR" : "#edgeL").setAttribute("d", s);
    });
  }

  function frame(t) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
    if (!visible && !grab) return;
    acc += dt; while (acc >= STEP) { step(); acc -= STEP; }
    draw();
  }

  const local = e => { const r = hero.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  // limit the pull so the lace can only stretch a little
  const leash = (x, y) => {
    const ax = (anchors[0].x + anchors[1].x) / 2, ay = anchors[0].y;
    const max = ropeLen * 2.2 + grab.reach, dx = x - ax, dy = y - ay, l = Math.hypot(dx, dy);
    if (l > max) { x = ax + dx / l * max; y = ay + dy / l * max; }
    grab.x = x; grab.y = y;
  };
  const poke = (dir) => corners.forEach((p, i) => { p.px -= dir * (i > 1 ? 9 : 4); p.py += i > 1 ? 2 : 0; });
  // a hard pull "switches the reel": the whole site changes its retro colors
  const REELS = [["#1d6f6a", "#d9541e", "#eda921"], ["#2f4b8f", "#c8362f", "#f0b43c"], ["#5b6b2a", "#a8432a", "#e3a13b"], ["#6d2f57", "#d4622b", "#e9b949"]];
  function yank() {
    palette = (palette + 1) % REELS.length;
    ["--teal", "--orange", "--mustard"].forEach((k, i) => document.documentElement.style.setProperty(k, REELS[palette][i]));
    flash(); clack(1200, 0.12); setTimeout(() => clack(600, 0.1), 110);
  }
  let sx, sy, st;
  card.addEventListener("pointerdown", e => {
    if (e.button > 0) return;
    e.preventDefault();
    const m = local(e), [a, b, c] = corners;
    const proj = (q) => ((m.x - a.x) * (q.x - a.x) + (m.y - a.y) * (q.y - a.y)) / ((q.x - a.x) ** 2 + (q.y - a.y) ** 2);
    const u = Math.max(0, Math.min(1, proj(b))), v = Math.max(0, Math.min(1, proj(c)));
    grab = { k: mix(u, v), x: m.x, y: m.y, reach: Math.hypot((u - 0.5) * W, v * H + DROP) };
    sx = e.clientX; sy = e.clientY; st = performance.now();
    card.setPointerCapture(e.pointerId); card.classList.add("held"); tapHint.classList.add("gone");
  });
  card.addEventListener("pointermove", e => { if (grab) { const m = local(e); leash(m.x, m.y); } });
  const drop = e => {
    if (!grab) return;
    const tapped = e.type === "pointerup" && Math.hypot(e.clientX - sx, e.clientY - sy) < 6 && performance.now() - st < 350;
    const side = grab.k[0] + grab.k[2] > 0.5 ? 1 : -1;
    grab = null; card.classList.remove("held");
    if (tapped) { poke(side); clack(500, 0.05); }
    else if (peak > 1.3) yank();
    peak = 1;
  };
  card.addEventListener("pointerup", drop); card.addEventListener("pointercancel", drop); card.addEventListener("lostpointercapture", drop);
  let flip = 1;
  card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tapHint.classList.add("gone"); poke(flip = -flip); } });

  if ("IntersectionObserver" in window) new IntersectionObserver(es => visible = es[0].isIntersecting).observe(hero);
  let lastW = innerWidth;
  addEventListener("resize", () => { if (innerWidth !== lastW) { lastW = innerWidth; build(); } });
  build();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(build);
  requestAnimationFrame(frame);
})();

/* ===== EDIT BAY: color grade ===== */
const GRADES = [
  ["Teal & Orange", "contrast(1.15) saturate(1.35)", "linear-gradient(160deg,#ff8a2a,#007c80)"],
  ["VHS", "saturate(1.6) contrast(.9) blur(.6px) hue-rotate(-12deg)", "repeating-linear-gradient(0deg,rgba(0,0,0,.55) 0 1px,transparent 1px 4px)"],
  ["Noir", "grayscale(1) contrast(1.5) brightness(.95)", "none"],
  ["Sunset", "sepia(.55) saturate(1.7) hue-rotate(-18deg)", "linear-gradient(180deg,#ffb23e,#b0235f)"]
];
const after = $("#after"), presets = $("#presets");
const setGrade = i => {
  const [, f, o] = GRADES[i];
  $("img", after).style.filter = f; after.style.setProperty("--over", o);
  $$("button", presets).forEach((b, k) => b.classList.toggle("active", k === i));
};
presets.innerHTML = GRADES.map(g => `<button type="button">${g[0]}</button>`).join("");
presets.addEventListener("click", e => { const i = $$("button", presets).indexOf(e.target); if (i >= 0) { setGrade(i); clack(800, 0.04); } });
$("#wipe").addEventListener("input", e => $("#grade").style.setProperty("--w", e.target.value + "%"));
setGrade(0);

/* ===== EDIT BAY: timeline puzzle ===== */
const STEPS = ["Understand", "Plan", "Edit", "Refine"];
const track = $("#track"), monitor = $("#monitor"), monBig = $("#monBig"), monText = $("#monText"), renderBar = $("#renderBar");
let order = [2, 0, 3, 1], picked = null, playing = false, drag = null, skipClick = false;
const HINTS = [
  "Clip 1: you can't start until you learn the project's purpose and audience.",
  "Clip 2: go through the footage and set the structure before editing.",
  "Clip 3: now the cuts, captions, sound effects and transitions happen.",
  "Clip 4: last comes reviewing, revisions and the final clean-up."
];
const puzzleHint = $("#puzzleHint"), START_HINT = puzzleHint.textContent;
// each press explains the first clip that is still wrong, and highlights where it is and where it goes
$("#hintBtn").addEventListener("click", () => {
  if (playing) return;
  const slot = order.findIndex((s, i) => s !== i);
  picked = null; drawTrack(); clack(850, 0.04);
  if (slot < 0) { puzzleHint.textContent = "Your order is correct. Hit Play my cut!"; return; }
  puzzleHint.textContent = "Hint: " + HINTS[slot] + " Swap the two glowing clips.";
  const clips = $$(".clipx", track);
  [clips[slot], clips[order.indexOf(slot)]].forEach(el => el.classList.add("glow"));
});
const drawTrack = () => track.innerHTML = order.map((s, i) => `<button type="button" class="clipx c${s}${picked === i ? " picked" : ""}" data-i="${i}">${STEPS[s]}</button>`).join("");
const swap = (a, b) => { [order[a], order[b]] = [order[b], order[a]]; picked = null; clack(650, 0.05); drawTrack(); };
track.addEventListener("pointerdown", e => { const b = e.target.closest(".clipx"); if (!b || playing) return; drag = { b, i: +b.dataset.i, x: e.clientX, y: e.clientY, moved: false }; b.setPointerCapture(e.pointerId); skipClick = false; });
track.addEventListener("pointermove", e => {
  if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (Math.hypot(dx, dy) > 8) drag.moved = true;
  if (drag.moved) { drag.b.style.transform = `translate(${dx}px,${dy}px) rotate(3deg)`; drag.b.style.zIndex = 5; }
});
const dropClip = e => {
  if (!drag) return; const d = drag; drag = null; if (!d.moved) return;
  skipClick = true;
  const t = $$(".clipx", track).find(c => { if (c === d.b) return false; const r = c.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; });
  t && e.type === "pointerup" ? swap(d.i, +t.dataset.i) : drawTrack();
};
track.addEventListener("pointerup", dropClip); track.addEventListener("pointercancel", dropClip);
track.addEventListener("click", e => {
  const b = e.target.closest(".clipx"); if (!b || playing) return;
  if (skipClick) { skipClick = false; return; }
  const i = +b.dataset.i;
  if (picked === null || picked === i) { picked = picked === i ? null : i; drawTrack(); } else swap(picked, i);
});
const wait = ms => new Promise(r => setTimeout(r, ms));
$("#playCut").addEventListener("click", async () => {
  if (playing) return; playing = true; picked = null; drawTrack(); monitor.classList.remove("win-state");
  for (let i = 0; i < 4; i++) {
    $$(".clipx", track).forEach((c, k) => c.classList.toggle("on", k === i));
    monBig.textContent = "0" + (i + 1); monText.textContent = STEPS[order[i]]; flash(); clack(500 + i * 150);
    renderBar.style.width = (i + 1) * 25 + "%"; await wait(750);
  }
  const good = order.every((s, i) => s === i);
  monBig.textContent = good ? "★" : "✕"; monText.textContent = good ? "Final cut! That's my process." : "Not quite. Reorder the clips and play it again.";
  monitor.classList.toggle("win-state", good);
  const right = order.filter((s, i) => s === i).length;
  puzzleHint.textContent = good ? "All 4 clips are in the right place." : `${right} of 4 clips are in the right place (marked ✓). Press Hint if you're stuck.`;
  $$(".clipx", track).forEach((el, i) => el.classList.toggle("ok", order[i] === i)); $$(".clipx", track).forEach(c => c.classList.remove("on")); playing = false;
});
$("#shuffle").addEventListener("click", () => {
  if (playing) return;
  do order.sort(() => Math.random() - 0.5); while (order.every((s, i) => s === i));
  picked = null; puzzleHint.textContent = START_HINT; renderBar.style.width = 0; monitor.classList.remove("win-state"); monBig.textContent = "▶"; monText.textContent = "Drag the clips into order, or tap two to swap them."; drawTrack(); clack(400);
});
drawTrack();

/* ===== SECTION REVEAL ===== */
if (!calm && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.animate([{ opacity: 0, transform: "translateY(32px)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }); io.unobserve(en.target); } }), { threshold: 0.08 });
  $$(".head, .lab > .win, .explorer, .client, .step, .svc details, .contact > *").forEach(el => io.observe(el));
}


/* =========================================================
   ASK GEISX — simple question-and-answer chat
   Edit the answers below to say whatever you want.
   "k" = words that trigger the answer, "a" = the reply (HTML allowed).
========================================================= */
const MAIL = "geisbertroans@gmail.com";
const KB = [
  { k: ["hi", "hello", "hey", "yo", "sup", "good morning", "good evening"], a: "Hey! Ask me about my work, my services, or how to hire me." },
  { k: ["start", "started", "began", "begin", "how long have you", "since when", "pandemic", "2020", "experience", "how old were you"], a: "I started editing in 2020, when I was 12, during the pandemic. My first editing work was in high school as the SSLG video editor, and in senior high school I was a video editor for the Paraluman PCU Dasma Official Media Team." },
  { k: ["first work", "first project", "first edit", "first video", "first job", "sslg", "senior high", "high school", "shs", "paraluman", "media team", "official media"], a: "My first editing work was in my high school days as the SSLG video editor. In senior high school, I was a video editor for the Paraluman PCU Dasma Official Media Team." },
  { k: ["club", "clubs", "organization", "organizations", "member", "members"], a: "I'm not in a club right now since I'm a college freshman. In high school I was part of the SSLG and the Paraluman PCU Dasma Official Media Team." },
  { k: ["how old", "your age", "years old", "age"], a: "I'm 18 years old." },
  { k: ["full name", "your name", "real name", "complete name", "geisbert", "sabater", "roan"], a: "My full name is Geisbert Roan S. Sabater, but you can call me Geis." },
  { k: ["college", "university", "pcu", "dasma", "cavite", "course", "bsit", "study", "studying", "student", "freshman", "degree", "where do you go"], a: "I'm a college freshman at PCU Dasma in Cavite, taking BSIT." },
  { k: ["what do you work on", "work on", "what do you use", "what pc", "specs", "spec", "pc", "computer", "processor", "cpu", "ram", "gpu", "graphics", "storage", "ryzen", "rx 6600", "laptop"], a: "I edit on a dual-monitor desktop with speakers and a headset, and I also use a Xiaomi Pad 7 Pro tablet. My PC specs:<br>Processor: AMD Ryzen 7 3700X 8-Core (3.60 GHz)<br>RAM: 16 GB<br>Graphics: AMD Radeon RX 6600 (8 GB)<br>Storage: 466 GB, with about 382 GB in use" },
  { k: ["setup", "set up", "equipment", "gear", "monitor", "monitors", "speaker", "speakers", "headset", "tablet", "xiaomi", "tools"], a: "My setup is a dual-monitor desktop with speakers and a headset. I also use a Xiaomi Pad 7 Pro tablet. Ask me about my PC specs if you want the details." },
  { k: ["hobby", "hobbies", "free time", "for fun", "interests", "like to do", "love to do", "bouquet", "boquet", "ribbon", "fuzzy wire", "gaming", "games", "game", "movies", "movie", "photography", "filming", "cats", "dogs", "cat", "dog", "pets", "pet"], a: "Outside of editing I love gaming, filming and photography, and watching movies. I also make bouquets using ribbon or fuzzy wire, and I'm a big cat and dog lover." },
  { k: ["who are", "about", "yourself", "introduce", "geis", "geisx", "name"], a: "I'm Geis, a video editor and multimedia creative from the Philippines. I focus on short-form content, social media videos, trailers, ads, event highlights, and creative edits." },
  { k: ["service", "offer", "what do you", "what can you", "help with", "edit"], a: "I can help with short-form content, long-form videos and trailers, ads and promo videos, event and highlight videos, and simple motion graphics and visual effects." },
  { k: ["short", "tiktok", "reels", "shorts", "vertical", "captions", "hook"], a: "Short-form is my main thing: TikToks, Reels and Shorts with captions, strong hooks, tight pacing, and retention-focused editing. You can see examples in the <a href=\"#work\">work section</a>." },
  { k: ["trailer", "teaser", "cinematic"], a: "I edit trailers and teasers with storytelling, music, and pacing that build a mood. Check the Trailers filter in my <a href=\"#work\">work section</a>." },
  { k: ["longform", "long form", "long-form", "longer video", "youtube video", "documentary", "vlog"], a: "Yes, I still edit long-form videos. <a href=\"mailto:" + MAIL + "\">Email me</a> the details of your project and we can talk about it." },
  { k: ["ad", "ads", "advert", "promo", "product", "commercial"], a: "I make product-focused ads and promo videos that explain an idea clearly and keep people watching. See the Ads filter in my <a href=\"#work\">work section</a>." },
  { k: ["event", "highlight", "recap", "program", "celebration"], a: "I cut event recaps and highlight videos for school programs, celebrations, and other memorable moments." },
  { k: ["school", "commission", "student", "project"], a: "I've done school commission projects too. You can watch some under the School Commissions filter in my <a href=\"#work\">work section</a>." },
  { k: ["motion", "graphic", "animation", "animated", "effects", "vfx", "transition"], a: "I add simple motion graphics, animated text, transitions, visual effects, and overlays to make edits feel more polished." },
  { k: ["work", "portfolio", "sample", "example", "show", "see", "watch"], a: "You can watch everything in my <a href=\"#work\">work section</a>. Tap any card to play the video right on the page." },
  { k: ["process", "how do you work", "workflow", "steps", "revision", "revisions"], a: "I understand the project first, then plan the structure and pacing, build the edit, and refine it with revisions before delivery. More in the <a href=\"#process\">process section</a>." },
  { k: ["price", "rate", "cost", "how much", "quote", "budget", "pay", "fee"], a: "Pricing depends on the length, style, and amount of work. <a href=\"mailto:" + MAIL + "\">Email me</a> the details and I'll send you a quote." },
  { k: ["how long", "turnaround", "deadline", "rush", "fast", "days", "time"], a: "It depends on the project. Tell me your deadline when you <a href=\"mailto:" + MAIL + "\">email me</a> and I'll let you know what's possible." },
  { k: ["where", "location", "country", "philippines", "based", "from"], a: "I'm based in the Philippines and work with clients online." },
  { k: ["hire", "contact", "email", "reach", "message", "collab", "work with", "book", "available", "phone", "number", "call", "facebook", "linkedin"], a: "Easiest is email: <a href=\"mailto:" + MAIL + "\">" + MAIL + "</a>. You can also call or text +63 977 743 2588, or find me on <a href=\"https://www.facebook.com/profile.php?id=61576937462979\" target=\"_blank\" rel=\"noopener noreferrer\">Facebook</a> and <a href=\"https://www.linkedin.com/in/geis-sabater/\" target=\"_blank\" rel=\"noopener noreferrer\">LinkedIn</a>." },
  { k: ["thank", "thanks", "ty", "cool", "nice", "great", "awesome"], a: "Anytime! Let me know if there's anything else you'd like to ask." },
  { k: ["bye", "goodbye", "see you"], a: "Thanks for stopping by!" }
];
const CHIPS = ["What do you edit?", "When did you start?", "What's your setup?", "How do I hire you?"];

const tip = $("#askTip"), askBtn = $("#askBtn"), chat = $("#chat"), msgs = $("#msgs"), chatForm = $("#chatForm"), chatInput = $("#chatInput"), chips = $("#chips");
const addMsg = (html, who, isText) => {
  const d = document.createElement("div"); d.className = "msg " + who;
  isText ? d.textContent = html : d.innerHTML = html;
  msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d;
};
const answer = q => {
  const t = " " + q.toLowerCase().replace(/[^a-z0-9' ]/g, " ") + " ";
  let best = null, score = 0;
  KB.forEach(e => {
    const s = e.k.reduce((n, w) => n + (t.includes(" " + w + " ") || (w.length > 3 && t.includes(w)) ? 1 + w.split(" ").length * 0.1 : 0), 0);
    if (s > score) { score = s; best = e; }
  });
  return best ? best.a : `I don't have an answer for that one yet. <a href="mailto:${MAIL}?subject=${encodeURIComponent("Question from your website")}&body=${encodeURIComponent(q)}">Send it to me by email</a> and I'll reply personally.`;
};
const ask = q => {
  q = q.trim(); if (!q) return;
  addMsg(q, "me", true); chips.style.display = "none"; chatInput.value = "";
  const dots = addMsg('<span class="dots"><i></i><i></i><i></i></span>', "bot"); dots.style.padding = "0";
  setTimeout(() => { dots.remove(); addMsg(answer(q), "bot"); }, calm ? 100 : 700 + Math.random() * 500);
};
const openChat = open => {
  chat.classList.toggle("open", open); if (open) tip.classList.remove("show"); chat.setAttribute("aria-hidden", !open);
  askBtn.classList.toggle("hidden", open); askBtn.setAttribute("aria-expanded", open);
  if (open) { if (!msgs.children.length) addMsg("Hi! I'm Geisx. Ask me about my work, my services, or how to hire me.", "bot"); setTimeout(() => chatInput.focus({ preventScroll: true }), 400); }
  else askBtn.focus({ preventScroll: true });
};
chips.innerHTML = CHIPS.map(c => `<button type="button">${c}</button>`).join("");
chips.addEventListener("click", e => { if (e.target.tagName === "BUTTON") ask(e.target.textContent); });
askBtn.addEventListener("click", () => openChat(true));
$("#chatClose").addEventListener("click", () => openChat(false));
chatForm.addEventListener("submit", e => { e.preventDefault(); ask(chatInput.value); });
addEventListener("keydown", e => { if (e.key === "Escape" && chat.classList.contains("open") && !modal.classList.contains("open")) openChat(false); });
msgs.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  e.preventDefault(); openChat(false); const t = $(a.getAttribute("href")); t && scrollTo(t);
});

/* teaser bubble that pops up now and then */
const TIPS = ["You can ask me anything!", "Curious about my work? Ask away.", "Need a quote? Just ask me.", "Wondering how I work? Ask me."];
let tipI = 0, tipTimer;
const showTip = () => {
  if (chat.classList.contains("open") || modal.classList.contains("open")) return;
  tip.textContent = TIPS[tipI++ % TIPS.length]; tip.classList.add("show");
  clearTimeout(tipTimer); tipTimer = setTimeout(() => tip.classList.remove("show"), 5500);
};
tip.addEventListener("click", () => openChat(true));
setTimeout(function loop() { showTip(); setTimeout(loop, 24000); }, 6000);
