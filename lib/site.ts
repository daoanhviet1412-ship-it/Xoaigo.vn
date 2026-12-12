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

export type NavLink = { label: string; href: string; external?: boolean };

export const MAIN_NAV: NavLink[] = [
  { label: "Trang chủ", href: "/" },
  { label: "Ứng dụng khách hàng", href: APPS.user, external: true },
  { label: "Hệ thống quyền lợi", href: "/#community" },
  { label: "Khám phá quán", href: APPS.userMap, external: true },
  { label: "Dành cho đối tác", href: "/#merchant" },
  { label: "Hỏi đáp", href: "/#faq" },
];

export const FOOTER_NAV: NavLink[] = [
  { label: "Cách hoạt động", href: "/#community" },
  { label: "Đối tác", href: "/#merchant" },
  { label: "Hỏi đáp", href: "/#faq" },
  { label: "Chính sách", href: "/chinh-sach" },
];

/** Thuộc tính cho link mở sang app ngoài. */
export const externalLinkProps = { target: "_blank", rel: "noreferrer" } as const;
