"use client";

import { useEffect, useState } from "react";

const perks = [
  { n: "01", title: "Ưu đãi tại điểm bán", text: "Tiếp cận quyền lợi được công bố rõ ràng từ mạng lưới cửa hàng đối tác Xoài Go." },
  { n: "02", title: "Quyền lợi linh hoạt", text: "Tích lũy và sử dụng quyền lợi tại các điểm bán trong mạng lưới theo điều kiện từng chương trình." },
  { n: "03", title: "Kết nối kinh doanh địa phương", text: "Khám phá địa chỉ uy tín quanh mình, giúp cửa hàng tiếp cận khách hàng và tăng lượt quay lại." },
];

const steps = [
  ["Khám phá", "Tìm cửa hàng, quán ăn, điểm mua sắm và dịch vụ quanh bạn."],
  ["Chọn quyền lợi", "Xem ưu đãi và điều kiện áp dụng tại từng cửa hàng đối tác."],
  ["Tích lũy quyền lợi", "Ghi nhận quyền lợi theo chương trình khi chi tiêu tại điểm bán."],
  ["Sử dụng linh hoạt", "Dùng quyền lợi tại mạng lưới đối tác theo điều kiện công bố."],
];

const faqs = [
  ["Xoài Go là gì?", "Xoài Go là nền tảng kết nối tiêu dùng địa phương, liên kết người tiêu dùng với cửa hàng, quán ăn và đơn vị cung cấp dịch vụ. Người dùng khám phá điểm bán, tích lũy và sử dụng quyền lợi trong mạng lưới đối tác theo điều kiện từng chương trình."],
  ["Xoài Go đang triển khai ở đâu?", "Giai đoạn mở màn tập trung tại Đà Nẵng, ưu tiên xây dựng mạng lưới cửa hàng chủ lực trước khi mở rộng cộng đồng người dùng. Các địa phương khác chỉ được công bố khi có chương trình và đối tác thực tế."],
  ["Đăng ký quan tâm có mất phí không?", "Việc để lại thông tin quan tâm trong giai đoạn này không phải là giao dịch mua hàng hay cam kết trả phí. Mọi khoản phí và quyền lợi thành viên (nếu áp dụng) sẽ được thông báo rõ ràng trước khi người dùng đăng ký hoặc sử dụng."],
  ["Xoài Go có trực tiếp bán hàng hoặc giữ tiền thanh toán không?", "Theo mô hình hiện tại, cửa hàng là bên trực tiếp bán hàng hoặc cung cấp dịch vụ và nhận thanh toán từ khách. Xoài Go không trực tiếp thu, giữ hoặc chi hộ tiền thanh toán cho giao dịch giữa khách hàng và cửa hàng."],
  ["Quyền lợi tại cửa hàng được áp dụng thế nào?", "Mỗi cửa hàng chủ động thiết lập mức ưu đãi, thời hạn và điều kiện áp dụng. Thông tin được công bố trước để khách hàng biết rõ quyền lợi khi giao dịch."],
  ["Ưu đãi và điểm thưởng được tính thế nào?", "Mức ưu đãi, điều kiện áp dụng, thời hạn và cách ghi nhận hoặc sử dụng điểm (nếu có) được công bố theo từng chương trình. Người dùng nên xem thông tin chi tiết trên ứng dụng trước khi xác nhận sử dụng; không có một tỷ lệ ưu đãi chung áp dụng cho mọi cửa hàng."],
  ["Cửa hàng tham gia Xoài Go được lợi gì?", "Cửa hàng có thêm kênh tiếp cận khách hàng địa phương, giới thiệu sản phẩm và dịch vụ, triển khai ưu đãi linh hoạt theo biên lợi nhuận và khuyến khích khách quay lại. Phí hợp tác và cách đối soát được thỏa thuận rõ trước khi triển khai."],
  ["Ai chịu trách nhiệm về hàng hóa và dịch vụ?", "Cửa hàng trực tiếp cung cấp hàng hóa hoặc dịch vụ chịu trách nhiệm về chất lượng, giá bán, hóa đơn, giao nhận, đổi trả và bảo hành theo quy định áp dụng. Xoài Go tiếp nhận phản ánh liên quan đến nền tảng và phối hợp với cửa hàng xử lý theo quy định và thỏa thuận của các bên."],
  ["Xoài Go đã hoạt động chính thức chưa?", "Xoài Go đang trong giai đoạn hoàn thiện và thử nghiệm, tập trung kết nối các cửa hàng đầu tiên tại Đà Nẵng. Quyền lợi hoặc giao dịch chỉ được xem là khả dụng khi chương trình cụ thể được công bố trên ứng dụng cùng đầy đủ điều kiện áp dụng."],
];

export default function Home() {
  const [city, setCity] = useState("Đà Nẵng");
  const [showAppPicker, setShowAppPicker] = useState(false);

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, []);

  return (
    <main>
      {showAppPicker && (
        <div role="presentation" onClick={() => setShowAppPicker(false)} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(20, 27, 22, .58)", display: "grid", placeItems: "center", padding: 20 }}>
          <section role="dialog" aria-modal="true" aria-labelledby="app-picker-title" onClick={(event) => event.stopPropagation()} style={{ width: "min(100%, 520px)", background: "#fffdf8", borderRadius: 22, padding: "30px 26px 26px", boxShadow: "0 24px 80px rgba(0,0,0,.22)", position: "relative" }}>
            <button type="button" aria-label="Đóng" onClick={() => setShowAppPicker(false)} style={{ position: "absolute", right: 16, top: 14, border: 0, background: "transparent", fontSize: 26, cursor: "pointer", color: "#5d665d" }}>×</button>
            <span className="eyebrow">CHỌN KHÔNG GIAN CỦA BẠN</span>
            <h2 id="app-picker-title" style={{ fontSize: "clamp(25px, 5vw, 34px)", lineHeight: 1.15, margin: "12px 0 8px" }}>Bạn tham gia Xoài Go với vai trò nào?</h2>
            <p style={{ color: "#697168", margin: "0 0 22px" }}>Chọn ứng dụng phù hợp để tiếp tục đăng nhập hoặc đăng ký.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <a href="https://datmon-user.vercel.app" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ minHeight: 100, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", gap: 8, padding: 18, textDecoration: "none" }}><strong>Ứng dụng khách</strong><span style={{ fontSize: 13, fontWeight: 400 }}>Khám phá cửa hàng, quyền lợi ↗</span></a>
              <a href="https://datmon-shop.vercel.app" target="_blank" rel="noreferrer" className="btn btn-soft" style={{ minHeight: 100, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", gap: 8, padding: 18, textDecoration: "none" }}><strong>Ứng dụng quán</strong><span style={{ fontSize: 13, fontWeight: 400 }}>Quản lý cửa hàng, hợp tác ↗</span></a>
            </div>
          </section>
        </div>
      )}
      <header className="nav wrap">
        <a className="brand" href="#" aria-label="Xoài Go trang chủ">
          <img className="brand-primary" src="/xoai-logo.svg" alt="Xoài Go — Kết nối tiêu dùng địa phương." />
        </a>
        <nav aria-label="Điều hướng chính">
          <a className="active" href="#">Trang chủ</a>
          <a href="https://datmon-user.vercel.app" target="_blank" rel="noreferrer">Đặt đồ ăn</a>
          <a href="#community">Hệ thống quyền lợi</a>
          <a href="#merchant">Khám phá quán</a>
          <a href="#merchant">Dành cho đối tác</a>
          <a href="#faq">Hỏi đáp</a>
        </nav>
        <div className="nav-actions">
          <label className="location-pill location-picker"><span>⌖</span><select aria-label="Chọn thành phố" value={city} onChange={(event) => setCity(event.target.value)}><option>Đà Nẵng</option><option disabled>Hà Nội · Sắp triển khai</option><option disabled>Hồ Chí Minh · Sắp triển khai</option></select><b>⌄</b></label>
          <button className="nav-cta" type="button" onClick={() => setShowAppPicker(true)}>Đăng ký đối tác cửa hàng</button>
        </div>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><i/> CỘNG ĐỒNG TIÊU DÙNG {city.toUpperCase()}</div>
          <h1>Kết nối tiêu dùng<br/><em>địa phương.</em></h1>
          <p className="hero-lead">Một nền tảng – nhiều điểm bán – một hệ thống quyền lợi.<br className="desktop-break"/> Tích lũy ưu đãi khi chi tiêu hằng ngày và<br className="desktop-break"/> sử dụng linh hoạt trên mạng lưới đối tác.</p>
          <div className="hero-actions">
            <button className="btn btn-primary" type="button" onClick={() => setShowAppPicker(true)}>Đăng ký đối tác cửa hàng <span>→</span></button>
            <a className="btn btn-soft" href="#community">Khám phá hệ thống</a>
          </div>
          <div className="hero-stats desktop-hero-stats">
            <div><strong>1.000.000+</strong><span>Mục tiêu dài hạn</span></div>
            <div><strong>50.000+</strong><span>Mục tiêu dài hạn</span></div>
            <div><strong>Cùng nhau</strong><span>Phát triển mỗi ngày</span></div>
          </div>
        </div>

      </section>
      <div className="mobile-hero-art" aria-label="Hình ảnh giới thiệu Xoài Go">
        <img src="https://i.ibb.co/JW6qRQSr/5c20bff2-6a73-41ab-a43f-f21bd99693e3.png" alt="Hình ảnh giới thiệu cộng đồng Xoài Go" />
        <div className="mobile-hero-overlay-actions">
          <button className="mobile-hero-cta mobile-hero-cta-primary" type="button" onClick={() => setShowAppPicker(true)}>Đăng ký đối tác cửa hàng <span>→</span></button>
          <a className="mobile-hero-cta mobile-hero-cta-secondary" href="#community">Khám phá hệ thống</a>
        </div>
      </div>
      <div className="hero-stats mobile-hero-stats">
        <div><strong>1.000.000+</strong><span>Mục tiêu thành viên</span></div>
        <div><strong>50.000+</strong><span>Mục tiêu quán đối tác</span></div>
        <div><strong>Cùng nhau</strong><span>Phát triển mỗi ngày</span></div>
      </div>
      <section className="feature-ribbon wrap">
        <article><span className="feature-icon">♜</span><div><b>Ưu đãi quán quen</b><small>Ưu đãi theo điều kiện<br/>của từng cửa hàng</small></div></article>
        <article><span className="feature-icon">🛒</span><div><b>Quyền lợi tại điểm bán</b><small>Ưu đãi theo điều kiện<br/>của từng cửa hàng</small></div></article>
        <article><span className="feature-icon">▤</span><div><b>Khám phá quanh bạn</b><small>Ưu tiên cửa hàng<br/>tại Đà Nẵng</small></div></article>
        <article><span className="feature-icon">♟</span><div><b>Mạng lưới đối tác</b><small>Nhiều điểm bán, nhiều<br/>quyền lợi thiết thực</small></div></article>
      </section>
      <section className="benefit-section-frame wrap">
      <section className="intro wrap" id="community">
        <div className="intro-heading"><span className="eyebrow">KHÔNG CHỈ LÀ MỘT ỨNG DỤNG ƯU ĐÃI</span><h2>Một nền tảng,<br/><em>nhiều điểm bán kết nối.</em></h2></div>
        <div className="intro-copy"><p>Xoài Go kết nối người tiêu dùng với các cửa hàng, quán ăn và dịch vụ thiết yếu tại Đà Nẵng. Một mạng lưới đối tác giúp người dùng dễ khám phá điểm bán, tích lũy quyền lợi khi chi tiêu và sử dụng linh hoạt theo chương trình.</p><a className="under-link" href="#community">Tìm hiểu hành trình của bạn <span>↗</span></a></div>
      </section>
      <section className="benefit-grid wrap" aria-label="Quyền lợi dành cho khách hàng">
        <article className="benefit-card benefit-feature">
          <div className="benefit-image"><img src="https://cdn.jsdelivr.net/gh/daoanhviet1412-ship-it/Xoaigo.vn@main/public/Khuye%CC%82%CC%81n%20ma%CC%83i%2010%25%20be%CC%82n%20ca%CC%82%CC%80u%20Ro%CC%82%CC%80ng.png" alt="Món ăn tại cửa hàng địa phương dành cho thành viên Xoài Go"/></div>
          <div className="benefit-content"><span className="card-index">01 / MEMBER PERKS</span><h3>Ưu đãi<br/><em>thành viên.</em></h3><p>Tích lũy quyền lợi khi chi tiêu tại các điểm bán đối tác.</p></div>
        </article>
        <article className="benefit-card benefit-warm">
          <div className="benefit-image"><img src="https://cdn.jsdelivr.net/gh/daoanhviet1412-ship-it/Xoaigo.vn@main/public/Mua%20sa%CC%86%CC%81m%20rau%20qua%CC%89%20be%CC%82n%20Ca%CC%82%CC%80u%20Ro%CC%82%CC%80ng.png" alt="Người tiêu dùng cùng tham gia mua sắm"/></div>
          <div className="benefit-content"><span className="card-index">02 / LOCAL DISCOVERY</span><h3>Khám phá<br/><em>điểm bán.</em></h3><p>Tìm quán ăn, cửa hàng và dịch vụ địa phương phù hợp với nhu cầu hằng ngày.</p></div>
        </article>
        <article className="benefit-card benefit-green">
          <div className="benefit-image"><img src="https://cdn.jsdelivr.net/gh/daoanhviet1412-ship-it/Xoaigo.vn@main/public/Giao%20di%CC%A3ch%20tha%CC%82n%20thie%CC%A3%CC%82n%20be%CC%82n%20ca%CC%82%CC%80u%20Ro%CC%82%CC%80ng.png" alt="Thực phẩm tươi tại cửa hàng"/></div>
          <div className="benefit-content"><span className="card-index">03 / CONSUMER RIGHTS</span><h3>Rõ giá,<br/><em>rõ điều kiện.</em></h3><p>Thông tin ưu đãi, thời hạn và điều kiện được công bố theo từng chương trình; người dùng có kênh gửi phản hồi khi cần hỗ trợ.</p></div>
        </article>
      </section>
      </section>

      <section className="merchant-section" id="merchant"><div className="wrap merchant-layout"><div className="merchant-photo"><img src="https://i.ibb.co/pvKYRDNQ/Bu-a-to-i-a-m-cu-ng-du-o-i-e-n-ma-y.png" alt="Nữ nhân viên Việt Nam đứng tại quầy cà phê, chào khách; phía sau là kệ cà phê và bảng menu"/></div><div className="merchant-copy"><span className="eyebrow">DÀNH CHO CỬA HÀNG ĐỊA PHƯƠNG</span><h2>Khách hàng mới.<br/><em>Cơ hội phát triển mới.</em></h2><p>Xoài Go giúp cửa hàng chủ động thiết lập mức giảm giá phù hợp với biên lợi nhuận, lựa chọn thời gian và chương trình triển khai. Nền tảng hỗ trợ tiếp cận khách hàng địa phương, khuyến khích lượt quay lại và quản lý hiệu quả chương trình.</p><div className="merchant-points"><div><b>01</b><span>Chủ động mức ưu đãi phù hợp với biên lợi nhuận</span></div><div><b>02</b><span>Linh hoạt lựa chọn chương trình và thời gian áp dụng</span></div><div><b>03</b><span>Tiếp cận khách hàng địa phương và tăng lượt quay lại</span></div></div><a className="btn btn-primary" href="https://datmon-shop.vercel.app" target="_blank" rel="noreferrer">Dành cho quán <span>↗</span></a></div></div></section>

      <section className="faq-section wrap" id="faq"><div className="faq-heading"><span className="eyebrow">BẠN CÓ THỂ ĐANG THẮC MẮC</span><h2>Hỏi nhanh,<br/><em>hiểu rõ về Xoài.</em></h2><p>Thông tin về phạm vi triển khai, giao dịch, ưu đãi và trách nhiệm của các bên.</p></div><div className="faq-list">{faqs.map(([q, a], i) => <details key={q} className="faq-item"><summary><span>{q}</span><b>+</b></summary><p>{a}</p></details>)}</div></section>

      <section className="join-section" id="join"><div className="wrap join-inner"><div><span className="eyebrow light">XOÀI GO · ĐÀ NẴNG</span><h2>Một nền tảng – nhiều điểm bán.<br/><em>Kết nối tiêu dùng địa phương.</em></h2><p>Xoài Go đang xây dựng mạng lưới cửa hàng đối tác đầu tiên tại Đà Nẵng. Cửa hàng có thể chủ động tham gia và thiết lập quyền lợi; người tiêu dùng khám phá và sử dụng theo điều kiện từng chương trình.</p></div><a className="btn btn-light" href="https://datmon-shop.vercel.app" target="_blank" rel="noreferrer">Dành cho quán <span>↗</span></a></div></section>

      <footer><div className="wrap footer-main"><a className="brand footer-brand" href="#"><img className="brand-primary" src="/xoai-logo.svg" alt="Xoài Go — Kết nối tiêu dùng địa phương." /></a><div className="footer-tagline">Kết nối tiêu dùng địa phương.</div><nav><a href="#community">Cách hoạt động</a><a href="#merchant">Đối tác</a><a href="#faq">Hỏi đáp</a></nav></div><div className="wrap footer-bottom"><span>© 2026 Xoài Go. Đang trong giai đoạn hoàn thiện nền tảng.</span><span>Made for local communities <b>✳</b></span></div></footer>
    </main>
  );
}
