"use client";

import { useState } from "react";
import { APPS, externalLinkProps } from "@/lib/site";
import { SAVINGS } from "@/lib/content";

const vnd = new Intl.NumberFormat("vi-VN");
const million = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 });
const short = (value: number) => `${million.format(value / 1_000_000)} triệu`;

/**
 * Pháo hoa: 4 đợt nổ nối nhau (~3,5 giây), mỗi đợt ở một vị trí lệch quanh ô số.
 * Chỉnh số đợt / số hạt ở đây; thời gian và độ xa chỉnh trong styles/calculator.css.
 */
const WAVES = [
  { x: "0%", y: "0%" },
  { x: "-38%", y: "-30%" },
  { x: "36%", y: "-22%" },
  { x: "0%", y: "-46%" },
];
const SPARKS = Array.from({ length: 16 }, (_, i) => i);

function Burst({ id }: { id: number }) {
  if (!id) return null;
  return (
    <span className="spark-layer" key={id} aria-hidden="true">
      {WAVES.map((w, wave) => (
        <span
          key={wave}
          className="spark-burst"
          style={{ "--x": w.x, "--y": w.y, "--w": wave } as React.CSSProperties}
        >
          {SPARKS.map((i) => (
            <i key={i} style={{ "--a": `${i * 22.5 + wave * 11}deg`, "--r": `${0.7 + (i % 4) * 0.15}` } as React.CSSProperties} />
          ))}
        </span>
      ))}
    </span>
  );
}

/**
 * Thẻ ước tính tiết kiệm.
 * Bố cục từ trên xuống: câu hỏi + số tiền chi tiêu → 3 ô tiết kiệm → thanh kéo ở dưới cùng,
 * để khi khách kéo, ngón tay không che các con số.
 */
export default function SavingsCalculator() {
  const [spend, setSpend] = useState(SAVINGS.defaultSpend);
  const [burst, setBurst] = useState(0);

  const monthly = Math.round(spend * SAVINGS.rate);
  // Làm tròn đến nghìn đồng cho dễ đọc (230.769 -> 231.000)
  const weekly = Math.round((monthly * 12) / 52 / 1000) * 1000;
  const yearly = monthly * 12;
  const fill = ((spend - SAVINGS.min) / (SAVINGS.max - SAVINGS.min)) * 100;

  // Bắn pháo hoa khi khách thả tay / chọn xong số
  const celebrate = () => setBurst((n) => n + 1);

  const figures = [
    { label: "Mỗi tuần", value: weekly },
    { label: "Mỗi tháng", value: monthly, main: true },
    { label: "Mỗi năm", value: yearly },
  ];

  return (
    <section className="savings-section wrap" id="tiet-kiem" aria-label="Ước tính tiết kiệm">
      <div className="savings-card">
        <div className="savings-head">
          <label htmlFor="savings-range">Một tháng gia đình bạn chi tiêu bao nhiêu?</label>
          <output htmlFor="savings-range" className="savings-spend">
            {vnd.format(spend)}đ<small> / tháng</small>
          </output>
        </div>

        <div className="savings-result" aria-live="polite">
          <span className="savings-lead">Tiết kiệm {Math.round(SAVINGS.rate * 100)}%</span>
          <dl className="savings-figures">
            {figures.map((f) => (
              <div key={f.label} className={f.main ? "is-main" : undefined}>
                <dt>{f.label}</dt>
                <dd key={burst} className={burst ? "pop" : undefined}>{vnd.format(f.value)}đ</dd>
                <Burst id={burst} />
              </div>
            ))}
          </dl>
        </div>

        <div className="savings-slider">
          <span aria-hidden="true">{short(SAVINGS.min)}</span>
          <input
            id="savings-range"
            className="savings-range"
            type="range"
            min={SAVINGS.min}
            max={SAVINGS.max}
            step={SAVINGS.step}
            value={spend}
            onChange={(event) => setSpend(Number(event.target.value))}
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
