import { consultLink, externalLinkProps } from "@/lib/site";
import { merchantPoints } from "@/lib/content";
import { optimized, optimizedSrcSet } from "@/lib/image";

const MERCHANT_IMAGE = "https://i.ibb.co/pvKYRDNQ/Bu-a-to-i-a-m-cu-ng-du-o-i-e-n-ma-y.png";

export default function Merchant() {
  const consult = consultLink();
  return (
    <section className="merchant-section" id="merchant">
      <div className="wrap merchant-layout">
        <div className="merchant-photo">
          <img
            src={optimized(MERCHANT_IMAGE, 828)}
            srcSet={optimizedSrcSet(MERCHANT_IMAGE)}
            sizes="(max-width: 860px) 100vw, 560px"
            loading="lazy"
            decoding="async"
            alt="Nữ nhân viên Việt Nam đứng tại quầy cà phê, chào khách; phía sau là kệ cà phê và bảng menu" />
        </div>
        <div className="merchant-copy">
          <span className="eyebrow">DÀNH CHO CỬA HÀNG ĐỊA PHƯƠNG</span>
          <h2>Khách hàng mới.<br /><em>Cơ hội phát triển mới.</em></h2>
          <p>Xoài Go giúp cửa hàng chủ động thiết lập mức ưu đãi theo phần trăm trên hóa đơn, phù hợp với biên lợi nhuận thực tế. Hệ thống hỗ trợ thu hút khách hàng địa phương, khuyến khích khách quay lại và theo dõi giao dịch, đối soát minh bạch theo từng chương trình.</p>
          <div className="merchant-points">
            {merchantPoints.map((point, i) => (
              <div key={point}><b>{String(i + 1).padStart(2, "0")}</b><span>{point}</span></div>
            ))}
          </div>
          <a className="btn btn-primary" href={consult.href} {...(consult.external ? externalLinkProps : {})}>{consult.label} <span>↗</span></a>
        </div>
      </div>
    </section>
  );
}
