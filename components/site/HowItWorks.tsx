import { APPS, externalLinkProps } from "@/lib/site";
import { howSteps } from "@/lib/content";

export default function HowItWorks() {
  return (
    <section className="how-section" id="system">
      <div className="wrap how-layout">
        <div className="how-intro">
          <span className="eyebrow light">ỨNG DỤNG XOÀI GO</span>
          <h2>Hệ thống vận hành thống nhất cho cửa hàng và người tiêu dùng</h2>
          <p>Xoài Go vận hành trên nền tảng ứng dụng giúp kết nối trực tiếp cửa hàng và khách hàng, ghi nhận ưu đãi minh bạch và hỗ trợ theo dõi – đối soát tập trung. Thao tác được tối ưu gọn nhẹ để cửa hàng dễ áp dụng vào vận hành hằng ngày mà không làm gián đoạn nhịp phục vụ.</p>
          <div className="how-trust-note">Đội ngũ Xoài Go hỗ trợ trực tiếp tại Đà Nẵng, đồng hành cùng cửa hàng từ bước thiết lập chương trình đến hướng dẫn theo dõi và đối soát.</div>
          <div className="hero-actions" style={{ marginTop: 26 }}>
            <a className="btn btn-primary" href={APPS.shop} {...externalLinkProps}>Đăng ký mở gian hàng <span>↗</span></a>
            <a className="btn btn-soft" href={APPS.user} {...externalLinkProps}>Tham gia hệ thống ưu đãi <span>↗</span></a>
          </div>
        </div>
        <div className="how-steps">
          {howSteps.map((step, i) => (
            <article key={step.title} className="step">
              <span className="step-no">{String(i + 1).padStart(2, "0")}</span>
              <div><h3>{step.title}</h3><p>{step.text}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
