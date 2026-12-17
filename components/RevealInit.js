"use client";

import { useEffect } from "react";

// Hiệu ứng khi cuộn: hiện dần, số nhảy, thanh tiến độ, đường kẻ vẽ dần.
// Nếu tắt JavaScript hoặc bật "giảm chuyển động" thì không chạy, nội dung vẫn hiện đủ.
function fmt(v, dec, comma) {
  let s = v.toFixed(dec);
  if (comma) {
    const p = s.split(".");
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    s = p.join(".");
  }
  return s;
}

function countUp(stat) {
  stat.querySelectorAll(".cnt").forEach((c) => {
    const to = parseFloat(c.dataset.to);
    const dec = Number(c.dataset.dec);
    const comma = Number(c.dataset.comma);
    c.style.minWidth = c.offsetWidth + "px"; // giữ chỗ để bố cục không nhảy
    let t0 = null;
    const dur = 1500;
    const step = (t) => {
      if (t0 === null) t0 = t;
      const p = Math.min((t - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      c.textContent = fmt(to * e, dec, comma);
      if (p < 1) requestAnimationFrame(step);
      else c.textContent = fmt(to, dec, comma);
    };
    c.textContent = fmt(0, dec, comma);
    requestAnimationFrame(step);
  });
}

export default function RevealInit() {
  useEffect(() => {
    const d = document.documentElement;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    d.classList.add("js");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          if (e.target.classList.contains("stat") && !e.target.dataset.counted) {
            e.target.dataset.counted = "1";
            countUp(e.target);
          }
          io.unobserve(e.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" }
    );
    document.querySelectorAll(".rv,.tl").forEach((el) => io.observe(el));

    const bar = document.querySelector(".progress i");
    let ticking = false;
    const upd = () => {
      const h = d.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = "scaleX(" + (h > 0 ? Math.min(window.scrollY / h, 1) : 0) + ")";
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(upd);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    upd();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      d.classList.remove("js");
    };
  }, []);

  return null;
}
