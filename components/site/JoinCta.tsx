import { APPS, externalLinkProps } from "@/lib/site";

export default function JoinCta() {
  return (
    <section className="join-section" id="join">
      <div className="wrap join-inner">
        <div>
          <span className="eyebrow light">XOÀI GO · ĐÀ NẴNG</span>
          <h2>Trao đổi trực tiếp cùng đội ngũ Xoài Go tại Đà Nẵng.<br /><em>Đưa điểm bán lên hệ thống.</em></h2>
          <p>Cùng thiết lập mức ưu đãi phù hợp, thống nhất quy trình vận hành và đưa điểm bán tiếp cận người tiêu dùng trong mạng lưới đối tác.</p>
        </div>
        <a className="btn btn-light" href={APPS.shop} {...externalLinkProps}>Đăng ký đối tác cửa hàng <span>↗</span></a>
      </div>
    </section>
  );
}
