"use client";

import { useState } from "react";
import { APPS, externalLinkProps } from "@/lib/site";
import { SAVINGS } from "@/lib/content";

const vnd = new Intl.NumberFormat("vi-VN");
const million = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 });

/** 10.000.000 -> "10tr", 12.500.000 -> "12,5tr" */
const short = (value: number) => `${million.format(value / 1_000_000)}tr`;

/** Thẻ gọn: câu hỏi + thanh kéo + tiết kiệm tuần/tháng/năm trên một hàng. */
export default function SavingsCalculator() {
  const [spend, setSpend] = useState(SAVINGS.defaultSpend);

  const monthly = Math.round(spend * SAVINGS.rate);
  // Làm tròn đến nghìn đồng cho dễ đọc (230.769 -> 231.000)
  const weekly = Math.round((monthly * 12) / 52 / 1000) * 1000;
  const yearly = monthly * 12;
  const fill = ((spend - SAVINGS.min) / (SAVINGS.max - SAVINGS.min)) * 100;

  return (
    <section className="savings-section wrap" id="tiet-kiem" aria-label="Ước tính tiết kiệm">
      <div className="savings-card">
        <div className="savings-ask">
          <label htmlFor="savings-range">Một tháng gia đình bạn chi tiêu bao nhiêu?</label>
          <div className="savings-slider">
            <input
              id="savings-range"
              className="savings-range"
              type="range"
              min={SAVINGS.min}
              max={SAVINGS.max}
              step={SAVINGS.step}
              value={spend}
              onChange={(event) => setSpend(Number(event.target.value))}
              style={{ "--fill": `${fill}%` } as React.CSSProperties}
              aria-valuetext={`${short(spend)} đồng mỗi tháng`}
            />
            <output htmlFor="savings-range" className="savings-spend">{short(spend)}</output>
          </div>
        </div>

        <div className="savings-result" aria-live="polite">
          <span className="savings-lead">Tiết kiệm {Math.round(SAVINGS.rate * 100)}%</span>
          <dl className="savings-figures">
            <div><dt>Tuần</dt><dd>{vnd.format(weekly)}đ</dd></div>
            <div className="is-main"><dt>Tháng</dt><dd>{vnd.format(monthly)}đ</dd></div>
            <div><dt>Năm</dt><dd>{vnd.format(yearly)}đ</dd></div>
          </dl>
        </div>

        <p className="savings-note">
          *{SAVINGS.note}{" "}
          <a href={APPS.user} {...externalLinkProps}>Dùng app khách hàng ↗</a>
        </p>
      </div>
    </section>
  );
}
