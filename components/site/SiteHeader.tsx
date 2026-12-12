"use client";

import { useState } from "react";
import { APPS, CITY, CTA, MAIN_NAV, SHOW_MAIN_NAV, externalLinkProps } from "@/lib/site";

export default function SiteHeader({ active }: { active?: string }) {
  const [city, setCity] = useState(CITY);

  return (
    <header className="nav wrap">
      <a className="brand" href="/" aria-label="Xoài Go trang chủ">
        <img className="brand-primary" src="/xoai-logo.svg" alt="Xoài Go — Kết nối tiêu dùng địa phương." />
      </a>
      {SHOW_MAIN_NAV && (
        <nav aria-label="Điều hướng chính">
          {MAIN_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={item.href === active ? "active" : undefined}
              {...(item.external ? externalLinkProps : {})}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
      <div className="nav-actions">
        <label className="location-pill location-picker">
          <span>⌖</span>
          <select aria-label="Chọn thành phố" value={city} onChange={(event) => setCity(event.target.value)}>
            <option>{CITY}</option>
          </select>
          <b>⌄</b>
        </label>
        <a className="nav-cta" href={APPS.shop} {...externalLinkProps}>{CTA.shop}</a>
      </div>
    </header>
  );
}
