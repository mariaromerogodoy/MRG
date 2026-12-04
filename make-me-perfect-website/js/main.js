/* =========================================================
   Make Me Perfect: case study
   One soft fade as things come on screen. Nothing floats or loops.
   ========================================================= */
(() => {
  "use strict";

  const io = new IntersectionObserver(
    (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
  );
  document.querySelectorAll(".fade").forEach((el) => io.observe(el));

  /* only play the video while it is on screen */
  document.querySelectorAll("video[autoplay]").forEach((v) => {
    new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }).observe(v);
  });
})();
