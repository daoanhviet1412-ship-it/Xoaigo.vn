import { APPS, CITY, CTA, externalLinkProps } from "@/lib/site";
import StatCards from "@/components/site/StatCards";
import { optimized, optimizedSrcSet } from "@/lib/image";

const HERO_IMAGE = "https://i.ibb.co/JW6qRQSr/5c20bff2-6a73-41ab-a43f-f21bd99693e3.png";

export default function Hero() {
  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><i /> CỘNG ĐỒNG TIÊU DÙNG {CITY.toUpperCase()}</div>
          <h1>Kết nối tiêu dùng<br /><em>địa phương.</em></h1>
          <p className="hero-lead">
            Một nền tảng – nhiều điểm bán – một hệ thống quyền lợi.<br className="desktop-break" /> Tích lũy ưu đãi khi chi tiêu hằng ngày và<br className="desktop-break" /> sử dụng linh hoạt trên mạng lưới đối tác.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={APPS.shop} {...externalLinkProps}>{CTA.shop} <span>→</span></a>
            <a className="btn btn-soft" href={APPS.user} {...externalLinkProps}>{CTA.user} <span>↗</span></a>
          </div>
          <StatCards variant="desktop" />
        </div>
      </section>

      <div className="mobile-hero-art" aria-label="Hình ảnh giới thiệu Xoài Go">
        <img
          src={optimized(HERO_IMAGE, 828)}
          srcSet={optimizedSrcSet(HERO_IMAGE)}
          sizes="100vw"
          alt="Hình ảnh giới thiệu cộng đồng Xoài Go"
          fetchPriority="high"
          decoding="async"
        />
        <div className="mobile-hero-overlay-actions">
          <a className="mobile-hero-cta mobile-hero-cta-primary" href={APPS.shop} {...externalLinkProps}>{CTA.shop} <span>→</span></a>
          <a className="mobile-hero-cta mobile-hero-cta-secondary" href={APPS.user} {...externalLinkProps}>{CTA.user}</a>
        </div>
      </div>
      <StatCards variant="mobile" />
    </>
  );
}
