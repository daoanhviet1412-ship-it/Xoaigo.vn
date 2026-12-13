"use client";

import { useEffect } from "react";

/**
 * Hiệu ứng hiện dần khi cuộn: các khối trượt lên + rõ dần lúc vào màn hình, nhóm thẻ hiện lần lượt.
 * Chạy trên mọi trình duyệt (IntersectionObserver). Nếu JS lỗi, nội dung vẫn hiện bình thường vì chỉ ẩn
 * khi <html> có class "reveal-on". Máy bật "Giảm chuyển động": chỉ mờ dần → rõ (không trượt) — class "reveal-soft".
 */
const GROUPS = [
  ".hero-stats > div",
  ".intro-heading",
  ".benefit-card",
  ".savings-heading",
  ".savings-card",
  ".merchant-photo",
  ".merchant-copy > *",
  ".how-intro",
  ".step",
  ".faq-heading",
  ".faq-item",
  ".join-inner > *",
];

export default function ScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) document.documentElement.classList.add("reveal-soft");

    const els: HTMLElement[] = [];
    for (const sel of GROUPS) {
      document.querySelectorAll<HTMLElement>(sel).forEach((el, i) => {
        el.classList.add("reveal");
        el.style.setProperty("--i", String(Math.min(i, 6))); // hiện lần lượt trong nhóm
        els.push(el);
      });
    }
    document.documentElement.classList.add("reveal-on");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
