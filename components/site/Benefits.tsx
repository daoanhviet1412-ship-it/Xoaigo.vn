import { benefits, features } from "@/lib/content";

export function FeatureRibbon() {
  return (
    <section className="feature-ribbon wrap">
      {features.map((f) => (
        <article key={f.title}>
          <span className="feature-icon">{f.icon}</span>
          <div><b>{f.title}</b><small>{f.lines[0]}<br />{f.lines[1]}</small></div>
        </article>
      ))}
    </section>
  );
}

export default function Benefits() {
  return (
    <section className="benefit-section-frame wrap">
      <section className="intro wrap" id="community">
        <div className="intro-heading">
          <span className="eyebrow">KHÔNG CHỈ LÀ MỘT ỨNG DỤNG ƯU ĐÃI</span>
          <h2>Một nền tảng,<br /><em>nhiều điểm bán kết nối.</em></h2>
        </div>
        <div className="intro-copy">
          <p>Xoài Go kết nối người tiêu dùng với các cửa hàng, quán ăn và dịch vụ thiết yếu tại Đà Nẵng. Một mạng lưới đối tác giúp người dùng dễ khám phá điểm bán, tích lũy quyền lợi khi chi tiêu và sử dụng linh hoạt theo chương trình.</p>
          <a className="under-link" href="#system">Xem cách Xoài Go hoạt động <span>↓</span></a>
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
