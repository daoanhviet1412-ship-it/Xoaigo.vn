"use client";

import { useEffect, useRef, useState } from "react";
import { APPS, externalLinkProps } from "@/lib/site";
import { SAVINGS } from "@/lib/content";
import { createFireworks, type Fireworks } from "@/lib/fireworks";
import * as sfx from "@/lib/sfx";
import { normalizeSpend, shareText, shareUrl } from "@/lib/share";

const vnd = new Intl.NumberFormat("vi-VN");
const million = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 });
const short = (value: number) => `${million.format(value / 1_000_000)} triệu`;

/** Số chạy đếm (kiểu đồng hồ số) mỗi khi giá trị đổi — nhìn "sống" hơn số nhảy cụt. */
function Count({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  const current = useRef(value);
  useEffect(() => {
    const a = current.current;
    if (a === value) return;
    const start = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min((t - start) / 480, 1);
      const eased = 1 - Math.pow(1 - k, 3);
      const v = k < 1 ? Math.round((a + (value - a) * eased) / 1000) * 1000 : value;
      current.current = v;
      setShown(v);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{vnd.format(shown)}đ</>;
}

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
  const [touched, setTouched] = useState(false);
  const [toast, setToast] = useState("");
  const touchedRef = useRef(false);
  const cardRef = useRef<HTMLDivElement>(null);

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

    // Mở từ link chia sẻ (?tk=...): đặt sẵn thanh kéo đúng số của người gửi, không chạy demo.
    const preset = normalizeSpend(new URLSearchParams(window.location.search).get("tk"));
    if (preset) {
      touchedRef.current = true;
      setTouched(true);
      setSpend(preset);
    }

    // Lần đầu khung hiện trên màn hình: tự kéo thử từ 2 triệu lên 10 triệu + bắn 1 đợt pháo (không tiếng),
    // để khách hiểu ngay là kéo được.
    const card = cardRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io: IntersectionObserver | null = null;
    if (card && !reduce && "IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        if (!entries[0].isIntersecting || touchedRef.current) return;
        io?.disconnect();
        const startAt = performance.now();
        const from = SAVINGS.min, to = SAVINGS.defaultSpend;
        const run = (t: number) => {
          if (touchedRef.current) return;
          const k = Math.min((t - startAt) / 1400, 1);
          const eased = 1 - Math.pow(1 - k, 3);
          setSpend(Math.round((from + (to - from) * eased) / SAVINGS.step) * SAVINGS.step);
          if (k < 1) requestAnimationFrame(run);
          else window.setTimeout(() => celebrateRef.current({ silent: true, waves: 1, value: to }), 120);
        };
        setSpend(from);
        requestAnimationFrame(run);
      }, { threshold: 0.6 });
      io.observe(card);
    }
    return () => {
      io?.disconnect();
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
  const celebrate = (opts: { silent?: boolean; waves?: number; value?: number } = {}) => {
    const sound = soundOn && !opts.silent;
    const waves = opts.waves ?? WAVES;
    const pct = opts.value !== undefined ? ((opts.value - SAVINGS.min) / (SAVINGS.max - SAVINGS.min)) * 100 : fill;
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
    const from = { x: r.left + (r.width * pct) / 100 - c.left, y: r.top + r.height / 2 - c.top };
    const boxes = boxRefs.current.filter(Boolean).map((b) => b!.getBoundingClientRect());

    // Âm thanh được hẹn giờ ngay trong bộ âm thanh (chính xác, không bị khựng khi máy bận vẽ pháo).
    // Hình pháo dùng cùng lịch: đợt cách nhau 0,8s, các quả trong đợt lệch nhau 0,13s, nổ sau ~0,27s.
    const ROCKET_S = 0.27;
    if (sound) { sfx.unlock(); sfx.keepAwake(waves * WAVE_GAP_MS + 2500); }
    for (let wave = 0; wave < waves; wave++) {
      // đợt đầu bắn cả 3 ô, các đợt sau bắn 2 ô ngẫu nhiên
      const picks = wave === 0 ? [0, 1, 2] : [0, 1, 2].sort(() => Math.random() - 0.5).slice(0, 2);
      picks.forEach((i, n) => {
        const b = boxes[i];
        if (!b) return;
        const delay = (wave * WAVE_GAP_MS + n * 130) / 1000;
        if (sound) {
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

  const celebrateRef = useRef(celebrate);
  celebrateRef.current = celebrate;

  const markTouched = () => {
    touchedRef.current = true;
    setTouched(true);
  };

  /** Chia sẻ: điện thoại mở bảng chia sẻ (Zalo, Messenger…); máy tính sao chép link. */
  const share = async () => {
    const url = shareUrl(spend);
    const text = shareText(spend);
    try {
      if (navigator.share) {
        await navigator.share({ title: "Xoài Go – Ước tính tiết kiệm", text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setToast("Đã sao chép link — dán vào Zalo/Facebook để gửi nhé!");
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return; // khách tự huỷ
      setToast(url);
    }
    window.setTimeout(() => setToast(""), 3500);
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
      <div className="savings-card" ref={cardRef}>
        <canvas className="savings-fireworks" ref={canvasRef} aria-hidden="true" />

        <div className="savings-head">
          <label htmlFor="savings-range">Chi tiêu gia đình mỗi tháng</label>
          <output htmlFor="savings-range" className="savings-spend">
            <Count value={spend} /><small> / tháng</small>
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
                <dd key={pop} className={pop ? "pop" : undefined}><Count value={f.value} /></dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="savings-slider">
          <span aria-hidden="true">{short(SAVINGS.min)}</span>
          <span className="savings-track">
          <input
            ref={rangeRef}
            id="savings-range"
            className="savings-range"
            type="range"
            min={SAVINGS.min}
            max={SAVINGS.max}
            step={SAVINGS.step}
            value={spend}
            onPointerDown={() => { markTouched(); if (soundOn) sfx.unlock(); }}
            onTouchStart={() => { markTouched(); if (soundOn) sfx.unlock(); }}
            onKeyDown={() => { markTouched(); if (soundOn) sfx.unlock(); }}
            onChange={(event) => {
              setSpend(Number(event.target.value));
              if (soundOn) sfx.tick();
            }}
            onPointerUp={() => celebrate()}
            onKeyUp={(event) => {
              if (event.key.startsWith("Arrow") || event.key === "Home" || event.key === "End" || event.key.startsWith("Page")) celebrate();
            }}
            style={{ "--fill": `${fill}%` } as React.CSSProperties}
            aria-valuetext={`${short(spend)} đồng mỗi tháng`}
          />
          {!touched && (
            <span className="savings-hint" style={{ left: `${fill}%` }} aria-hidden="true">
              👆 Kéo thử
            </span>
          )}
          </span>
          <span aria-hidden="true">{short(SAVINGS.max)}</span>
        </div>

        <div className="savings-foot">
          <p className="savings-note">*{SAVINGS.note}</p>
          <div className="savings-actions">
            <button type="button" className="savings-share" onClick={share}>Chia sẻ kết quả 🎉</button>
            <a className="savings-app" href={APPS.user} {...externalLinkProps}>Dùng app khách hàng ↗</a>
          </div>
          {toast && <p className="savings-toast" role="status">{toast}</p>}
        </div>
      </div>
    </section>
  );
}
