import { APPS, CTA, externalLinkProps } from "@/lib/site";
import { appSteps } from "@/lib/content";

/** Dùng app 3 bước: ảnh chụp app thật trong khung điện thoại. Điện thoại: vuốt ngang; máy tính: 4 khung một hàng. */
export default function HowItWorks() {
  return (
    <section className="how-section app-section" id="system">
      <div className="wrap">
        <div className="app-intro">
          <span className="eyebrow light">ỨNG DỤNG XOÀI GO</span>
          <h2>Dùng app Xoài Go,<br /><em>chỉ 3 bước đơn giản.</em></h2>
          <p>Từ tìm quán đến nhận điểm thưởng, mọi thứ nằm gọn trong một ứng dụng.</p>
        </div>

        <ol className="app-steps" aria-label="Các bước dùng app Xoài Go">
          {appSteps.map((step, i) => (
            <li key={step.title} className="app-step">
              <div className="phone">
                <img src={step.image} alt={step.alt} width={600} height={1128} loading="lazy" decoding="async" />
              </div>
              <div className="app-step-text">
                <span className="app-step-no">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="app-cta">
          <a className="btn btn-primary" href={APPS.user} {...externalLinkProps}>{CTA.user} <span>↗</span></a>
          <span className="app-swipe-hint" aria-hidden="true">← Vuốt để xem →</span>
        </div>
      </div>
    </section>
  );
}
