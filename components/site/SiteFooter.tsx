import { COMPANY, FOOTER_NAV } from "@/lib/site";
import { LEGAL_DOCS } from "@/lib/legal";

export default function SiteFooter() {
  return (
    <footer>
      <div className="wrap footer-main">
        <a className="brand footer-brand" href="/">
          <img className="brand-primary" src="/xoai-logo.svg" alt="Xoài Go — Kết nối tiêu dùng địa phương." />
        </a>
        <div className="footer-tagline">Kết nối tiêu dùng địa phương.</div>
        <nav>{FOOTER_NAV.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}</nav>
      </div>

      <div className="wrap footer-legal">
        <div className="footer-company">
          <strong>{COMPANY.name}</strong>
          <span>MST: {COMPANY.taxCode}</span>
          <span>Trụ sở: {COMPANY.address}</span>
          <span>Đại diện pháp luật: {COMPANY.representative}</span>
          <span>
            Hotline: <a href={`tel:${COMPANY.hotline.replace(/\s/g, "")}`}>{COMPANY.hotline}</a> · Email:{" "}
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </span>
        </div>
        <nav className="footer-policies" aria-label="Chính sách">
          {LEGAL_DOCS.filter((doc) => doc.showInFooter !== false).map((doc) => <a key={doc.slug} href={`/chinh-sach/${doc.slug}`}>{doc.title}</a>)}
        </nav>
      </div>

      <div className="wrap footer-bottom">
        <span>© 2026 Xoài Go. Kết nối cửa hàng và người tiêu dùng tại Đà Nẵng.</span>
        <span>Made for local communities <b>✳</b></span>
      </div>
    </footer>
  );
}
