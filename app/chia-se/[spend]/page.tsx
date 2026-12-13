import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatMillion, formatVnd, normalizeSpend, savingsFor, sharePath } from "@/lib/share";
import RedirectHome from "./RedirectHome";

type Props = { params: Promise<{ spend: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const spend = normalizeSpend((await params).spend);
  if (!spend) return {};
  const { yearly, monthly } = savingsFor(spend);
  const title = `Tiết kiệm ${formatVnd(yearly)}/năm cùng Xoài Go`;
  const description = `Chi tiêu ${formatMillion(spend)}/tháng → ước tính tiết kiệm ${formatVnd(monthly)} mỗi tháng tại cửa hàng đối tác Xoài Go ở Đà Nẵng. Thử tính cho nhà bạn!`;
  return {
    title,
    description,
    alternates: { canonical: "/" },
    robots: { index: false, follow: true },
    openGraph: { title, description, url: sharePath(spend), siteName: "Xoài Go", locale: "vi_VN", type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Trang trung gian cho link chia sẻ: chỉ để mạng xã hội đọc ảnh xem trước, khách được chuyển về trang chủ ngay. */
export default async function SharePage({ params }: Props) {
  const spend = normalizeSpend((await params).spend);
  if (!spend) notFound();
  const target = `/?tk=${spend}#tiet-kiem`;
  return (
    <main style={{ padding: "80px 24px", textAlign: "center", fontFamily: "system-ui, sans-serif" }}>
      <RedirectHome to={target} />
      <p>Đang mở Xoài Go…</p>
      <p><a href={target} style={{ color: "#087c3e", fontWeight: 700 }}>Bấm vào đây nếu trang không tự chuyển</a></p>
    </main>
  );
}
