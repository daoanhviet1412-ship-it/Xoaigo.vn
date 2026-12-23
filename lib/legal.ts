import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * Danh mục văn bản pháp lý công khai trên website.
 * Nội dung nằm ở content/legal/<slug>.html (chuyển từ bản Word đã duyệt).
 * Khi có phiên bản mới: thay file HTML + cập nhật version/effectiveDate ở đây.
 */
export type LegalDoc = {
  slug: string;
  code: string;
  title: string;
  summary: string;
  version: string;
  effectiveDate: string;
  /** false = không hiện ở chân trang (vẫn xem được tại /chinh-sach). */
  showInFooter?: boolean;
};

export const LEGAL_DOCS: LegalDoc[] = [
  {
    slug: "dieu-khoan-su-dung",
    code: "XG-CUS-001",
    title: "Điều khoản sử dụng & Chính sách Điểm thưởng",
    summary: "Quyền, nghĩa vụ của người dùng; cách tích lũy, sử dụng điểm thưởng.",
    version: "1.9",
    effectiveDate: "từ ngày nền tảng được Bộ Công Thương xác nhận đăng ký",
  },
  {
    slug: "bao-ve-thong-tin-ca-nhan",
    code: "XG-PRI-001",
    title: "Chính sách bảo vệ thông tin cá nhân",
    summary: "Dữ liệu được thu thập, mục đích xử lý, chia sẻ, lưu trữ và quyền của chủ thể dữ liệu.",
    version: "1.9",
    effectiveDate: "từ ngày nền tảng được Bộ Công Thương xác nhận đăng ký",
  },
  {
    slug: "hop-dong-hop-tac-cua-hang",
    code: "XG-MER-001",
    title: "Hợp đồng hợp tác cửa hàng (mẫu)",
    summary: "Phạm vi hợp tác, phí dịch vụ, xác nhận giao dịch, đối soát và công nợ với cửa hàng đối tác.",
    version: "2.0",
    effectiveDate: "từ ngày nền tảng được Bộ Công Thương xác nhận đăng ký",
    showInFooter: false,
  },
];

export function getLegalDoc(slug: string) {
  return LEGAL_DOCS.find((doc) => doc.slug === slug);
}

/** Đọc lúc build (trang được tạo tĩnh), không chạy ở trình duyệt. */
export function getLegalHtml(slug: string) {
  return readFileSync(path.join(process.cwd(), "content", "legal", `${slug}.html`), "utf8");
}
