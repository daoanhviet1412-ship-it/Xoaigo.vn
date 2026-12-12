import { benefits } from "@/lib/content";

export default function Benefits() {
  return (
    <section className="benefit-section-frame wrap">
      <section className="intro wrap" id="community">
        <div className="intro-heading">
          <span className="eyebrow">QUYỀN LỢI KHÁCH HÀNG</span>
          <h2>Chi tiêu hằng ngày,<br /><em>nhận lại quyền lợi.</em></h2>
        </div>
      </section>
      <section className="benefit-grid wrap" aria-label="Quyền lợi dành cho khách hàng">
        {benefits.map((b) => (
          <article key={b.index} className={`benefit-card ${b.variant}`}>
            <div className="benefit-image"><img src={b.image} alt={b.alt} width={900} height={1125} loading="lazy" decoding="async" /></div>
            <div className="benefit-content">
              <span className="card-index">{b.index}</span>
              <h3>{b.title[0]}<br /><em>{b.title[1]}</em></h3>
              <p>{b.text}</p>
            </div>
          </article>
        ))}
      </section>
    </section>
  );
}
