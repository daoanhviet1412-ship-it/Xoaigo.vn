"use client";

import { useState } from "react";

const perks = [
  { n: "01", title: "Ưu đãi theo hóa đơn", text: "Cửa hàng chủ động thiết lập mức ưu đãi theo tỷ lệ phần trăm trên hóa đơn phù hợp với mô hình kinh doanh." },
  { n: "02", title: "Tích lũy quyền lợi", text: "Người dùng tích lũy và sử dụng quyền lợi trên mạng lưới đối tác theo điều khoản từng chương trình." },
  { n: "03", title: "Kết nối cửa hàng địa phương", text: "Khám phá điểm bán, sản phẩm và dịch vụ quanh mình, đồng thời hỗ trợ cửa hàng tiếp cận khách hàng phù hợp." },
];

const steps = [
  ["Khám phá hệ thống", "Tìm cửa hàng, quán ăn, đồ uống và dịch vụ đời sống tại khu vực của bạn."],
  ["Chọn chương trình", "Xem mức ưu đãi theo hóa đơn, thời hạn và điều kiện áp dụng của từng cửa hàng."],
  ["Tiêu dùng và tích lũy", "Giao dịch trực tiếp với cửa hàng và tích lũy quyền lợi theo chính sách chương trình."],
  ["Sử dụng quyền lợi", "Sử dụng quyền lợi trên mạng lưới đối tác theo điều khoản áp dụng."],
];

const faqs = [
  ["Xoài Go hoạt động theo mô hình nào?", "Xoài Go là nền tảng kết nối tiêu dùng địa phương và quản lý chương trình ưu đãi, quyền lợi giữa cửa hàng và khách hàng tại Đà Nẵng."],
  ["Cửa hàng tham gia có bị ép mức giảm giá cố định không?", "Không. Cửa hàng chủ động mức ưu đãi theo tỷ lệ phần trăm trên hóa đơn, phù hợp với hoạt động kinh doanh và linh hoạt theo từng chương trình của công ty ở từng thời kỳ."],
  ["Quyền lợi ưu đãi của khách hàng được áp dụng ra sao?", "Quyền lợi ưu đãi được áp dụng trên mạng lưới điểm bán tham gia chương trình theo điều khoản riêng giữa khách hàng và nền tảng. Điều kiện cụ thể được công bố trước khi khách hàng sử dụng."],
];

export default function Home() {
  const [city, setCity] = useState("Đà Nẵng");

  return (
    <main>
      <header className="nav wrap">
        <a className="brand" href="#" aria-label="Xoài Go trang chủ">
          <img className="brand-primary" src="/xoai-logo.svg" alt="Xoài Go — Kết nối tiêu dùng địa phương." />
        </a>
        <nav aria-label="Điều hướng chính">
          <a className="active" href="#">Trang chủ</a>
          <a href="#community">Khám phá hệ thống</a>
          <a href="#how">Cách hoạt động</a>
          <a href="#merchant">Khám phá quán</a>
          <a href="#merchant">Dành cho đối tác</a>
          <a href="#faq">Hỏi đáp</a>
        </nav>
        <div className="nav-actions">
          <label className="location-pill location-picker"><span>⌖</span><select aria-label="Chọn thành phố" value={city} onChange={(event) => setCity(event.target.value)}><option>Đà Nẵng</option><option>Hà Nội</option><option>Hồ Chí Minh</option></select><b>⌄</b></label>
          <a className="nav-cta" href="#join">Tải ứng dụng</a>
        </div>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><i/> CỘNG ĐỒNG TIÊU DÙNG {city.toUpperCase()}</div>
          <h1 style={{ fontSize: "clamp(34px, 4.4vw, 58px)", lineHeight: 1.12, letterSpacing: "-2.5px" }}>XOÀI GO –<br/><em>Kết nối tiêu dùng địa phương tại Đà Nẵng</em></h1>
          <p className="hero-lead">Một nền tảng – nhiều điểm bán – một hệ thống quyền lợi. Tích lũy ưu đãi khi chi tiêu hằng ngày và sử dụng linh hoạt trên mạng lưới đối tác.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="https://datmon-shop.vercel.app" target="_blank" rel="noreferrer">Đăng ký đối tác cửa hàng <span>→</span></a>
            <a className="btn btn-soft" href="#community">Khám phá hệ thống</a>
          </div>
          <div className="hero-stats desktop-hero-stats">
            <div><strong>1.000.000+</strong><span>Thành viên mục tiêu</span></div>
            <div><strong>50.000+</strong><span>Quán đối tác mục tiêu</span></div>
            <div><strong>Nhiều hơn</strong><span>Mỗi ngày</span></div>
          </div>
        </div>

      </section>
      <div className="mobile-hero-art" aria-label="Hình ảnh giới thiệu Xoài Go">
        <img src="https://i.ibb.co/JW6qRQSr/5c20bff2-6a73-41ab-a43f-f21bd99693e3.png" alt="Hình ảnh giới thiệu cộng đồng Xoài Go" />
      </div>
      <div className="hero-stats mobile-hero-stats">
        <div><strong>1.000.000+</strong><span>Thành viên mục tiêu</span></div>
        <div><strong>50.000+</strong><span>Quán đối tác mục tiêu</span></div>
        <div><strong>Nhiều hơn</strong><span>Mỗi ngày</span></div>
      </div>
      <section className="feature-ribbon wrap">
        <article><span className="feature-icon">♜</span><div><b>Ưu đãi tại điểm bán</b><small>Điều kiện rõ ràng<br/>theo từng chương trình</small></div></article>
        <article><span className="feature-icon">🛒</span><div><b>Tích lũy quyền lợi</b><small>Ưu đãi theo hóa đơn<br/>trên mạng lưới đối tác</small></div></article>
        <article><span className="feature-icon">▤</span><div><b>Khám phá quanh bạn</b><small>Nhiều quán ngon<br/>ngay trong khu vực</small></div></article>
        <article><span className="feature-icon">♟</span><div><b>Tiêu dùng địa phương</b><small>Kết nối cửa hàng<br/>và người tiêu dùng</small></div></article>
      </section>
      <section className="intro wrap" id="community">
        <div className="intro-heading"><span className="eyebrow">KHÔNG CHỈ LÀ MỘT ỨNG DỤNG ƯU ĐÃI</span><h2>Một nền tảng – nhiều điểm bán,<br/><em>một hệ thống quyền lợi.</em></h2></div>
        <div className="intro-copy"><p>Kết nối người tiêu dùng với các cửa hàng, quán ăn, đồ uống và dịch vụ đời sống tại Đà Nẵng. Thay vì tạo ra nhu cầu mới, Xoài Go giúp các điểm bán hiện hữu tiếp cận đúng tệp khách hàng có sẵn nhu cầu chi tiêu thường xuyên và tăng tần suất quay lại.</p><a className="under-link" href="#how">Khám phá cách Xoài Go hoạt động <span>↗</span></a></div>
      </section>
      <section className="benefit-grid wrap" aria-label="Quyền lợi thành viên">
        <article className="benefit-card benefit-feature">
          <div className="benefit-image"><img src="https://i.ibb.co/Z9Zym05/Mi-Qua-ng-ga-giu-a-sa-c-xanh-mo-c-ma-c.png" alt="Một tô mì Quảng gà với rau sống, đậu phộng và bánh tráng"/></div>
          <div className="benefit-content"><span className="card-index">01 / MEMBER PERKS</span><h3>Tiêu dùng thông minh<br/><em>mỗi ngày.</em></h3><p>Dễ dàng tìm thấy địa điểm ăn uống, mua sắm và dịch vụ uy tín quanh khu vực.</p></div>
        </article>
        <article className="benefit-card benefit-warm">
          <div className="benefit-image"><img src="https://images.pexels.com/photos/19966191/pexels-photo-19966191.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Cặp đôi nam nữ Việt Nam trẻ trung, tươi cười bên nhau"/></div>
          <div className="benefit-content"><span className="card-index">02 / XOÀI COMMUNITY</span><h3>Quyền lợi<br/><em>minh bạch.</em></h3><p>Tích lũy và sử dụng quyền lợi ưu đãi trên hệ thống đối tác theo điều khoản và chính sách áp dụng cho từng chương trình của nền tảng.</p></div>
        </article>
        <article className="benefit-card benefit-green">
          <div className="benefit-image"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85" alt="Giỏ hàng thực phẩm xanh tươi bắt mắt"/></div>
          <div className="benefit-content"><span className="card-index">03 / LOCAL PARTNERS</span><h3>Điểm bán gần bạn.<br/><em>Thêm lựa chọn tốt.</em></h3><p>Khám phá cửa hàng, sản phẩm và dịch vụ trong mạng lưới đối tác địa phương.</p></div>
        </article>
      </section>

      <section className="how-section" id="how">
        <div className="wrap how-layout">
          <div className="how-intro"><span className="eyebrow light">CÁCH XOÀI GO HOẠT ĐỘNG</span><h2>Ưu đãi rõ ràng.<br/><em>Quyền lợi linh hoạt.</em></h2><p>Xoài Go kết nối người tiêu dùng với điểm bán địa phương và quản lý chương trình quyền lợi trên một hệ thống thống nhất.</p><div className="how-visual how-food-visual"><img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1100&q=85" alt="Món ăn tươi ngon cùng ưu đãi thành viên"/><div className="food-coupon"><span>ƯU ĐÃI THÀNH VIÊN</span><strong>GIẢM 10%</strong><b>MÃ: XOAI10</b></div></div></div>
          <div><div className="step-list">{steps.map((step, i) => <div className="step" key={step[0]}><span className="step-no">0{i + 1}</span><div><h3>{step[0]}</h3><p>{step[1]}</p></div><span className="step-arrow">↗</span></div>)}</div><p className="how-trust-note">Khách hàng thanh toán trực tiếp với cửa hàng cung cấp sản phẩm hoặc dịch vụ. Quyền lợi ưu đãi được ghi nhận và sử dụng theo điều khoản của từng chương trình.</p></div>
        </div>
      </section>

      <section className="merchant-section" id="merchant"><div className="wrap merchant-layout"><div className="merchant-photo"><img src="https://i.ibb.co/pvKYRDNQ/Bu-a-to-i-a-m-cu-ng-du-o-i-e-n-ma-y.png" alt="Nữ nhân viên Việt Nam đứng tại quầy cà phê, chào khách; phía sau là kệ cà phê và bảng menu"/></div><div className="merchant-copy"><span className="eyebrow">DÀNH CHO CỬA HÀNG ĐỊA PHƯƠNG</span><h2>Khách hàng mới.<br/><em>Cơ hội phát triển mới.</em></h2><p>Kết nối thêm khách hàng địa phương, tăng tần suất quay lại và quản lý chương trình ưu đãi rõ ràng trên hệ thống Xoài Go.</p><div className="merchant-points"><div><b>01</b><span><strong>Chủ động ưu đãi theo hóa đơn:</strong> Cửa hàng tự thiết lập mức ưu đãi / giảm giá theo % trên bill phù hợp với biên lợi nhuận của từng mô hình kinh doanh.</span></div><div><b>02</b><span><strong>Linh hoạt theo chương trình:</strong> Chính sách ưu đãi và chiết khấu vận hành linh hoạt theo từng chương trình của công ty ở từng thời kỳ, không áp đặt rườm rà.</span></div><div><b>03</b><span><strong>Tăng khách quay lại &amp; giữ dữ liệu:</strong> Kết nối thêm khách hàng địa phương, xây dựng thói quen ghé thăm lặp lại và quản lý giao dịch rõ ràng.</span></div></div><a className="btn btn-primary" href="#join">Tìm hiểu cơ hội hợp tác <span>↗</span></a></div></div></section>

      <section className="faq-section wrap" id="faq"><div className="faq-heading"><span className="eyebrow">BẠN CÓ THỂ ĐANG THẮC MẮC</span><h2>Hỏi nhanh,<br/><em>hiểu rõ về Xoài.</em></h2><p>Những nguyên tắc cốt lõi trong mô hình Xoài Go.</p></div><div className="faq-list">{faqs.map(([q, a], i) => <details key={q} className="faq-item"><summary><span>{q}</span><b>+</b></summary><p>{a}</p></details>)}</div></section>

      <section className="join-section" id="join"><div className="wrap join-inner"><div><span className="eyebrow light">XOÀI GO · ĐÀ NẴNG</span><h2>Kết nối tiêu dùng địa phương.<br/><em>Gia tăng giá trị mỗi ngày.</em></h2><p>Xoài Go kết nối cửa hàng, quán ăn, đồ uống và dịch vụ đời sống với người tiêu dùng tại Đà Nẵng thông qua các chương trình ưu đãi và quyền lợi minh bạch.</p></div><a className="btn btn-light" href="#merchant">Tôi muốn đồng hành <span>↗</span></a></div></section>

      <footer><div className="wrap footer-main"><a className="brand footer-brand" href="#"><img className="brand-primary" src="/xoai-logo.svg" alt="Xoài Go — Kết nối tiêu dùng địa phương." /></a><div className="footer-tagline">Kết nối tiêu dùng địa phương.</div><nav><a href="#how">Cách hoạt động</a><a href="#merchant">Đối tác</a><a href="#faq">Hỏi đáp</a></nav></div><div className="wrap footer-bottom"><span>© 2026 Xoài Go. Đang trong giai đoạn hoàn thiện nền tảng.</span><span>Made for local communities <b>✳</b></span></div></footer>
    </main>
  );
}
