import { APPS, CTA, externalLinkProps } from "@/lib/site";

export default function JoinCta() {
  return (
    <section className="join-section" id="join">
      <div className="wrap join-inner">
        <div>
          <span className="eyebrow light">XOÀI GO · ĐÀ NẴNG</span>
          <h2>Đưa quán của bạn<br /><em>lên Xoài Go.</em></h2>
          <p>Đội ngũ Xoài Go tại Đà Nẵng hỗ trợ trực tiếp từ thiết lập ưu đãi đến đối soát.</p>
        </div>
        <a className="btn btn-light" href={APPS.shop} {...externalLinkProps}>{CTA.shop} <span>↗</span></a>
      </div>
    </section>
  );
}
