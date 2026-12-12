/**
 * Cấu hình dùng chung cho toàn bộ landing Xoài Go.
 * Đổi link app, thông tin pháp nhân hoặc menu ở ĐÂY — không sửa rải rác trong component.
 */

export const SITE_URL = "https://xoaigo.vercel.app";

/** Hai ứng dụng đang chạy riêng (repo/Vercel project khác). Landing chỉ dẫn link sang. */
export const APPS = {
  user: "https://datmon-user.vercel.app",
  userMap: "https://datmon-user.vercel.app/map",
  shop: "https://datmon-shop.vercel.app",
} as const;

export const CITY = "Đà Nẵng";

/** Thông tin đơn vị chủ quản — bắt buộc hiển thị ở chân trang theo quy định TMĐT. */
export const COMPANY = {
  name: "Công ty TNHH Vgarden Ops",
  taxCode: "0402353527",
  address: "48 Phạm Văn Nghị, Phường Thanh Khê, Thành phố Đà Nẵng, Việt Nam",
  representative: "Đào Anh Việt – Giám đốc",
  email: "Xoaigovn@gmail.com",
  hotline: "0762 595 662",
} as const;

/**
 * Kênh liên hệ tư vấn. Hiện chỉ dùng email.
 * Khi có Zalo OA: điền link (vd. "https://zalo.me/<id>") vào `zalo` — nút tư vấn sẽ tự chuyển sang Zalo.
 */
export const CONTACT = {
  email: COMPANY.email,
  phone: COMPANY.hotline,
  zalo: null as string | null,
  consultSubject: "Tư vấn triển khai Xoài Go cho quán",
} as const;

export function consultLink() {
  if (CONTACT.zalo) return { href: CONTACT.zalo, label: "Nhắn Zalo tư vấn", external: true };
  return {
    href: `mailto:${CONTACT.email}?subject=${encodeURIComponent(CONTACT.consultSubject)}`,
    label: "Nhận tư vấn qua email",
    external: false,
  };
}

/** Nhãn nút thống nhất cho 2 app — dùng ở mọi nơi để khách không bị rối. */
export const CTA = {
  shop: "Đăng ký cửa hàng",
  user: "Dùng app khách hàng",
} as const;

export type NavLink = { label: string; href: string; external?: boolean };

/** Bật lại menu trên cùng bằng cách đổi thành true. */
export const SHOW_MAIN_NAV = false;

export const MAIN_NAV: NavLink[] = [
  { label: "Quyền lợi khách hàng", href: "/#community" },
  { label: "Dành cho cửa hàng", href: "/#merchant" },
  { label: "Cách hoạt động", href: "/#system" },
  { label: "Hỏi đáp", href: "/#faq" },
  { label: "Chính sách", href: "/chinh-sach" },
];

export const FOOTER_NAV: NavLink[] = [
  { label: "Quyền lợi khách hàng", href: "/#community" },
  { label: "Dành cho cửa hàng", href: "/#merchant" },
  { label: "Cách hoạt động", href: "/#system" },
  { label: "Hỏi đáp", href: "/#faq" },
  { label: "Chính sách", href: "/chinh-sach" },
];

/** Thuộc tính cho link mở sang app ngoài. */
export const externalLinkProps = { target: "_blank", rel: "noreferrer" } as const;
