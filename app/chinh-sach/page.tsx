import type { Metadata } from "next";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { LEGAL_DOCS } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Chính sách & Điều khoản – Xoài Go",
  description: "Điều khoản sử dụng, chính sách bảo vệ thông tin cá nhân và hợp đồng hợp tác cửa hàng của Xoài Go.",
};

export default function PolicyIndex() {
  return (
    <main>
      <SiteHeader active="/chinh-sach" />
      <section className="legal-page wrap">
        <span className="eyebrow">CHÍNH SÁCH & ĐIỀU KHOẢN</span>
        <h1>Văn bản pháp lý của Xoài Go</h1>
        <p className="legal-meta">Các văn bản dưới đây áp dụng cho người dùng và cửa hàng đối tác trên nền tảng Xoài Go.</p>
        <div className="legal-index">
          {LEGAL_DOCS.map((doc) => (
            <a key={doc.slug} className="legal-card" href={`/chinh-sach/${doc.slug}`}>
              <small>{doc.code} · PHIÊN BẢN {doc.version} · HIỆU LỰC {doc.effectiveDate}</small>
              <h2>{doc.title}</h2>
              <p>{doc.summary}</p>
            </a>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
