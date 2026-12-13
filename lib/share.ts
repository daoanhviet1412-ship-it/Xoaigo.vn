import { SITE_URL } from "@/lib/site";
import { SAVINGS } from "@/lib/content";

/**
 * Chia sẻ kết quả tiết kiệm.
 * Link dạng /chia-se/<chi tiêu>: trang này có ảnh xem trước riêng ghi đúng con số
 * (Zalo/Facebook đọc ảnh này), rồi tự chuyển khách về trang chủ với thanh kéo đặt sẵn.
 */

const vnd = new Intl.NumberFormat("vi-VN");
const million = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 });

/** Ép giá trị về đúng khoảng và đúng nấc của thanh kéo; trả null nếu không hợp lệ. */
export function normalizeSpend(raw: string | number | null | undefined): number | null {
  const n = Math.round(Number(raw));
  if (!Number.isFinite(n) || n <= 0) return null;
  const clamped = Math.min(SAVINGS.max, Math.max(SAVINGS.min, n));
  return Math.round(clamped / SAVINGS.step) * SAVINGS.step;
}

export function savingsFor(spend: number) {
  const monthly = Math.round(spend * SAVINGS.rate);
  return {
    monthly,
    weekly: Math.round((monthly * 12) / 52 / 1000) * 1000,
    yearly: monthly * 12,
  };
}

export const formatVnd = (v: number) => `${vnd.format(v)}đ`;
export const formatMillion = (v: number) => `${million.format(v / 1_000_000)} triệu`;

export const sharePath = (spend: number) => `/chia-se/${spend}`;
export const shareUrl = (spend: number) => `${SITE_URL}${sharePath(spend)}`;

export function shareText(spend: number) {
  const { yearly } = savingsFor(spend);
  return `Nhà mình chi tiêu khoảng ${formatMillion(spend)}/tháng, dùng Xoài Go ước tính tiết kiệm ${formatVnd(yearly)} mỗi năm 🎉 Thử tính cho nhà bạn:`;
}
