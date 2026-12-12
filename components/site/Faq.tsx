import { faqs } from "@/lib/content";

export default function Faq() {
  return (
    <section className="faq-section wrap" id="faq">
      <div className="faq-heading">
        <span className="eyebrow">BẠN CÓ THỂ ĐANG THẮC MẮC</span>
        <h2>Hỏi nhanh,<br /><em>hiểu rõ về Xoài.</em></h2>
        <p>Thông tin về phạm vi triển khai, giao dịch, ưu đãi và trách nhiệm của các bên.</p>
      </div>
      <div className="faq-list">
        {faqs.map(([q, a]) => (
          <details key={q} className="faq-item">
            <summary><span>{q}</span><b>+</b></summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
