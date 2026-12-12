"use client";

import { useEffect, useRef, useState } from "react";
import { APPS, externalLinkProps } from "@/lib/site";
import { SAVINGS } from "@/lib/content";
import { createFireworks, type Fireworks } from "@/lib/fireworks";
import * as sfx from "@/lib/sfx";

const vnd = new Intl.NumberFormat("vi-VN");
const million = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 });
const short = (value: number) => `${million.format(value / 1_000_000)} triệu`;

/** 4 đợt pháo hoa, mỗi đợt cách nhau 0,8 giây (tổng ~3,5–4 giây). */
const WAVE_GAP_MS = 800;
const WAVES = 4;
const SOUND_KEY = "xoaigo-sound";

/**
 * Thẻ ước tính tiết kiệm.
 * Bố cục từ trên xuống: câu hỏi + số tiền chi tiêu → 3 ô tiết kiệm → thanh kéo ở dưới cùng,
 * để khi khách kéo, ngón tay không che các con số.
 */
export default function SavingsCalculator() {
  const [spend, setSpend] = useState(SAVINGS.defaultSpend);
  const [pop, setPop] = useState(0);
  const [soundOn, setSoundOn] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);
  const boxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const fwRef = useRef<Fireworks | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    try {
      if (localStorage.getItem(SOUND_KEY) === "off") setSoundOn(false);
    } catch {}
    if (canvasRef.current) fwRef.current = createFireworks(canvasRef.current);
    return () => {
      timers.current.forEach(clearTimeout);
      fwRef.current?.destroy();
    };
  }, []);

  const monthly = Math.round(spend * SAVINGS.rate);
  // Làm tròn đến nghìn đồng cho dễ đọc (230.769 -> 231.000)
  const weekly = Math.round((monthly * 12) / 52 / 1000) * 1000;
  const yearly = monthly * 12;
  const fill = ((spend - SAVINGS.min) / (SAVINGS.max - SAVINGS.min)) * 100;

  const figures = [
    { label: "Mỗi tuần", value: weekly },
    { label: "Mỗi tháng", value: monthly, main: true },
    { label: "Mỗi năm", value: yearly },
  ];

  /** Bắn pháo hoa từ nút kéo lên các ô tiết kiệm, kèm âm thanh. */
  const celebrate = () => {
    setPop((n) => n + 1);
    const fw = fwRef.current;
    const canvas = canvasRef.current;
    const range = rangeRef.current;
    if (!fw || !canvas || !range) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    timers.current.forEach(clearTimeout);
    timers.current = [];
    fw.clear();

    const c = canvas.getBoundingClientRect();
    const r = range.getBoundingClientRect();
    const from = { x: r.left + (r.width * fill) / 100 - c.left, y: r.top + r.height / 2 - c.top };
    const boxes = boxRefs.current.filter(Boolean).map((b) => b!.getBoundingClientRect());

    // Âm thanh được hẹn giờ ngay trong bộ âm thanh (chính xác, không bị khựng khi máy bận vẽ pháo).
    // Hình pháo dùng cùng lịch: đợt cách nhau 0,8s, các quả trong đợt lệch nhau 0,13s, nổ sau ~0,27s.
    const ROCKET_S = 0.27;
    if (soundOn) { sfx.unlock(); sfx.keepAwake(WAVES * WAVE_GAP_MS + 2500); }
    for (let wave = 0; wave < WAVES; wave++) {
      // đợt đầu bắn cả 3 ô, các đợt sau bắn 2 ô ngẫu nhiên
      const picks = wave === 0 ? [0, 1, 2] : [0, 1, 2].sort(() => Math.random() - 0.5).slice(0, 2);
      picks.forEach((i, n) => {
        const b = boxes[i];
        if (!b) return;
        const delay = (wave * WAVE_GAP_MS + n * 130) / 1000;
        if (soundOn) {
          sfx.chiu(delay);
          sfx.boom(delay + ROCKET_S);
        }
        const to = {
          x: b.left + b.width / 2 - c.left + (Math.random() - 0.5) * b.width * 0.6,
          y: b.top - c.top - 10 - Math.random() * 45,
        };
        const id = window.setTimeout(() => fw.launch(from, to), delay * 1000);
        timers.current.push(id);
      });
    }
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    try { localStorage.setItem(SOUND_KEY, next ? "on" : "off"); } catch {}
    if (next) { sfx.unlock(); sfx.tick(); } else { sfx.sleep(); }
  };

  return (
    <section className="savings-section wrap" id="tiet-kiem" aria-labelledby="savings-title">
      <div className="savings-heading">
        <span className="eyebrow">ƯỚC TÍNH TIẾT KIỆM</span>
        <h2 id="savings-title">Gia đình bạn<br /><em>tiết kiệm được bao nhiêu?</em></h2>
      </div>
      <div className="savings-card">
        <canvas className="savings-fireworks" ref={canvasRef} aria-hidden="true" />

        <div className="savings-head">
          <label htmlFor="savings-range">Chi tiêu gia đình mỗi tháng</label>
          <output htmlFor="savings-range" className="savings-spend">
            {vnd.format(spend)}đ<small> / tháng</small>
          </output>
        </div>

        <button
          type="button"
          className="savings-sound"
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? "Tắt âm thanh" : "Bật âm thanh"}
          title={soundOn ? "Tắt âm thanh" : "Bật âm thanh"}
        >
          {soundOn ? "🔊" : "🔇"}
        </button>

        <div className="savings-result" aria-live="polite">
          <span className="savings-lead">Tiết kiệm {Math.round(SAVINGS.rate * 100)}%</span>
          <dl className="savings-figures">
            {figures.map((f, i) => (
              <div key={f.label} className={f.main ? "is-main" : undefined} ref={(el) => { boxRefs.current[i] = el; }}>
                <dt>{f.label}</dt>
                <dd key={pop} className={pop ? "pop" : undefined}>{vnd.format(f.value)}đ</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="savings-slider">
          <span aria-hidden="true">{short(SAVINGS.min)}</span>
          <input
            ref={rangeRef}
            id="savings-range"
            className="savings-range"
            type="range"
            min={SAVINGS.min}
            max={SAVINGS.max}
            step={SAVINGS.step}
            value={spend}
            onPointerDown={() => { if (soundOn) sfx.unlock(); }}
            onTouchStart={() => { if (soundOn) sfx.unlock(); }}
            onKeyDown={() => { if (soundOn) sfx.unlock(); }}
            onChange={(event) => {
              setSpend(Number(event.target.value));
              if (soundOn) sfx.tick();
            }}
            onPointerUp={celebrate}
            onKeyUp={(event) => {
              if (event.key.startsWith("Arrow") || event.key === "Home" || event.key === "End" || event.key.startsWith("Page")) celebrate();
            }}
            style={{ "--fill": `${fill}%` } as React.CSSProperties}
            aria-valuetext={`${short(spend)} đồng mỗi tháng`}
          />
          <span aria-hidden="true">{short(SAVINGS.max)}</span>
        </div>

        <p className="savings-note">
          *{SAVINGS.note}{" "}
          <a href={APPS.user} {...externalLinkProps}>Dùng app khách hàng ↗</a>
        </p>
      </div>
    </section>
  );
}
