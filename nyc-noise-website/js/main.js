/* =========================================================
   NYC Noise · Noise Code: case study
   Soft reveals and scroll scenes (every [data-scene] gets --p from 0 to 1).
   All shapes and the map are Maria's original design files.
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* the six complaint types, with their original shape files */
  const TYPES = [
    { name: "Residential", file: "shape-residential.png" },
    { name: "Street / sidewalk", file: "shape-street.svg" },
    { name: "Vehicle", file: "shape-vehicle.png" },
    { name: "Construction", file: "shape-construction.svg" },
    { name: "Commercial", file: "shape-commercial.svg" },
    { name: "Other", file: "shape-other.svg" },
  ];
  const shapeImg = (t) => `<img src="assets/${t.file}" alt="" loading="lazy" />`;

  /* ---------- Statement: one span per word ---------- */
  $$("[data-split]").forEach((el) => {
    const text = el.textContent.trim().replace(/\s+/g, " ");
    const words = text.split(" ");
    el.textContent = "";
    const sr = document.createElement("span");
    sr.className = "sr-only";
    sr.textContent = text;
    el.append(sr);
    words.forEach((w, i) => {
      const s = document.createElement("span");
      s.className = "w";
      s.setAttribute("aria-hidden", "true");
      s.style.setProperty("--i", i);
      s.textContent = w;
      el.append(s, " ");
    });
    el.style.setProperty("--n", words.length);
  });

  /* ---------- Shape cards ---------- */
  const grid = $("#shapeGrid");
  grid.innerHTML = TYPES.map((t, k) =>
    `<li class="shape-card" style="--k:${k}"><div class="shape-stage">${shapeImg(t)}</div><p class="name">${t.name}</p></li>`
  ).join("");

  /* ---------- Problem table (a short sample in the shape of the public dataset) ---------- */
  const ROWS = [
    [0, "Night", "2–5", "Open"], [3, "Day", "1", "Closed"], [1, "Evening", "1", "Closed"],
    [2, "Night", "1", "Open"], [0, "Night", "6+", "Open"], [4, "Evening", "2–5", "Closed"],
    [5, "Day", "1", "Closed"], [0, "Evening", "2–5", "Closed"], [3, "Day", "2–5", "Open"],
    [1, "Night", "1", "Closed"], [2, "Day", "1", "Closed"], [0, "Night", "1", "Open"],
    [4, "Night", "6+", "Open"], [1, "Evening", "2–5", "Closed"], [0, "Day", "1", "Closed"],
  ];
  $("#sheetRows").innerHTML = ROWS.map(([t, time, count, status]) =>
    `<div class="sheet-row"><span class="ty">${shapeImg(TYPES[t])}<span>Noise: ${TYPES[t].name}</span></span><span>${time}</span><span>${count}</span><span>${status}</span></div>`
  ).join("");

  /* ---------- Soft reveal on enter ---------- */
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
    { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
  );
  $$("[data-reveal], .steps, #shapeGrid").forEach((el) => io.observe(el));

  /* ---------- Scroll scenes ---------- */
  const scenes = $$("[data-scene]").map((el) => ({ el, name: el.dataset.scene, p: -1 }));
  const shots = $$(".shot");
  const steps = $$("#screenSteps li");
  const track = $("#flowTrack");
  const flows = scenes.find((s) => s.name === "flows");
  let flowDist = 0;
  function sizeFlows() {
    flowDist = Math.max(0, track.scrollWidth - window.innerWidth);
    flows.el.style.height = `${flowDist + window.innerHeight * 1.4}px`;
  }
  const handlers = {
    data(p, s) {
      s.el.classList.toggle("is-solved", p > 0.5);
    },
    screens(p) {
      const i = Math.min(shots.length - 1, Math.floor(p * shots.length * 0.999));
      shots.forEach((im, k) => im.classList.toggle("on", k === i));
      steps.forEach((li, k) => li.classList.toggle("on", k === i));
    },
    flows(p) {
      track.style.setProperty("--tx", `${(-clamp((p - 0.12) / 0.8) * flowDist).toFixed(1)}px`);
    },
  };
  let ticking = false;
  function frame() {
    ticking = false;
    const vh = window.innerHeight;
    for (const s of scenes) {
      const r = s.el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) continue;
      const total = r.height - vh;
      const p = total > 1 ? clamp(-r.top / total) : clamp((vh - r.top) / (vh + r.height));
      if (Math.abs(p - s.p) < 0.0002) continue;
      s.p = p;
      s.el.style.setProperty("--p", p.toFixed(4));
      if (handlers[s.name]) handlers[s.name](p, s);
    }
  }
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", () => { sizeFlows(); scenes.forEach((s) => (s.p = -1)); request(); });
  window.addEventListener("load", () => { sizeFlows(); request(); });
  sizeFlows();
  frame();

  /* only play videos while they are on screen */
  $$("video[autoplay]").forEach((v) => {
    new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }).observe(v);
  });
})();
