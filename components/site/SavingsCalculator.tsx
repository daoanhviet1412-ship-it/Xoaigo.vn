"use client";

import { useState } from "react";
import { APPS, CTA, externalLinkProps } from "@/lib/site";
import { SAVINGS } from "@/lib/content";

const vnd = new Intl.NumberFormat("vi-VN");

/** 10.000.000 -> "10 triệu", 12.500.000 -> "12,5 triệu" */
function shortMillion(value: number) {
  return `${new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 }).format(value / 1_000_000)} triệu`;
}

export default function SavingsCalculator() {
  const [spend, setSpend] = useState(SAVINGS.defaultSpend);

  const monthly = Math.round(spend * SAVINGS.rate);
  // Làm tròn đến nghìn đồng cho dễ đọc (230.769 -> 231.000)
  const weekly = Math.round((monthly * 12) / 52 / 1000) * 1000;
  const yearly = monthly * 12;
  const fill = ((spend - SAVINGS.min) / (SAVINGS.max - SAVINGS.min)) * 100;

  return (
    <section className="savings-section wrap" id="tiet-kiem" aria-labelledby="savings-title">
      <div className="savings-card">
        <div className="savings-input">
          <span className="eyebrow">ƯỚC TÍNH TIẾT KIỆM</span>
          <h2 id="savings-title">Một tháng gia đình bạn<br /><em>chi tiêu bao nhiêu?</em></h2>

          <output className="savings-spend" htmlFor="savings-range">
            {vnd.format(spend)} <small>đ / tháng</small>
          </output>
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
            aria-label="Chi tiêu mỗi tháng của gia đình"
            aria-valuetext={`${shortMillion(spend)} đồng mỗi tháng`}
          />
          <div className="savings-scale" aria-hidden="true">
            <span>{shortMillion(SAVINGS.min)}</span>
            <span>{shortMillion(SAVINGS.max)}</span>
          </div>
        </div>

        <div className="savings-result" aria-live="polite">
          <p className="savings-lead">Với ưu đãi {Math.round(SAVINGS.rate * 100)}%, gia đình bạn tiết kiệm khoảng</p>
          <div className="savings-figures">
            <div><span>Mỗi tuần</span><strong>{vnd.format(weekly)} đ</strong></div>
            <div className="is-main"><span>Mỗi tháng</span><strong>{vnd.format(monthly)} đ</strong></div>
            <div><span>Mỗi năm</span><strong>{vnd.format(yearly)} đ</strong></div>
          </div>
          <a className="btn btn-primary" href={APPS.user} {...externalLinkProps}>{CTA.user} <span>↗</span></a>
          <p className="savings-note">{SAVINGS.note}</p>
        </div>
      </div>
    </section>
  );
}
