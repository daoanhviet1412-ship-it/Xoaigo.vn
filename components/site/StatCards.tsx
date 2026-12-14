"use client";

import { useEffect, useRef, useState } from "react";
import { heroStats } from "@/lib/content";

const ICONS: Record<string, React.ReactNode> = {
  qr: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" />
      <path d="M14 14h2v2M20 14v.01M14 20h2M18 18h2v2M18 14v2" />
    </svg>
  ),
  megaphone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 8a3 3 0 0 1 0 6" /><path d="M10 8v11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-5" />
      <path d="M12 8h0l4.4-3.7A1 1 0 0 1 18 5v12a1 1 0 0 1-1.6.8L12 14H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h8" />
    </svg>
  ),
  discount: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 15l6-6" /><circle cx="9.5" cy="9.5" r=".6" fill="currentColor" /><circle cx="14.5" cy="14.5" r=".6" fill="currentColor" />
      <path d="M5 7.2A2.2 2.2 0 0 1 7.2 5h1a2.2 2.2 0 0 0 1.55-.64l.7-.7a2.2 2.2 0 0 1 3.12 0l.7.7c.41.41.97.64 1.55.64h1a2.2 2.2 0 0 1 2.2 2.2v1c0 .58.23 1.14.64 1.55l.7.7a2.2 2.2 0 0 1 0 3.12l-.7.7a2.2 2.2 0 0 0-.64 1.55v1a2.2 2.2 0 0 1-2.2 2.2h-1a2.2 2.2 0 0 0-1.55.64l-.7.7a2.2 2.2 0 0 1-3.12 0l-.7-.7a2.2 2.2 0 0 0-1.55-.64h-1A2.2 2.2 0 0 1 5 16.8v-1a2.2 2.2 0 0 0-.64-1.55l-.7-.7a2.2 2.2 0 0 1 0-3.12l.7-.7A2.2 2.2 0 0 0 5 8.2v-1" />
    </svg>
  ),
};

/** "Tới 30%" → số chạy từ 0 lên 30 khi thẻ hiện trên màn hình. Chữ khác giữ nguyên. */
function Value({ text }: { text: string }) {
  const m = text.match(/^(.*?)(\d+)(%.*)$/);
  const target = m ? Number(m[2]) : 0;
  const [n, setN] = useState(target);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!m || !ref.current || !("IntersectionObserver" in window)) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (t: number) => {
        const k = Math.min((t - start) / 1100, 1);
        setN(Math.round(target * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <strong ref={ref}>{m ? `${m[1]}${n}${m[3]}` : text}</strong>;
}

export default function StatCards({ variant }: { variant: "desktop" | "mobile" }) {
  return (
    <div className={`stat-cards ${variant === "desktop" ? "desktop-hero-stats" : "mobile-hero-stats"}`}>
      {heroStats.map((s) => (
        <div key={s.value} className={`stat-card tone-${s.tone}`}>
          <span className={`stat-icon${s.icon === "qr" ? " is-pulse" : ""}`}>{ICONS[s.icon]}</span>
          <div className="stat-text">
            <Value text={s.value} />
            <span>{variant === "desktop" ? s.desktop : s.mobile}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
