import { howSteps } from "@/lib/content";

export default function HowItWorks() {
  return (
    <section className="how-section" id="system">
      <div className="wrap how-layout">
        <div className="how-intro">
          <span className="eyebrow light">CÁCH HOẠT ĐỘNG</span>
          <h2>4 bước vận hành đơn giản</h2>
          <p>Cửa hàng đặt mức ưu đãi, khách tích lũy và dùng quyền lợi, mọi giao dịch được ghi nhận để đối soát rõ ràng.</p>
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
