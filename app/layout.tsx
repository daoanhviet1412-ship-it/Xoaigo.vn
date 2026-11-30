import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Xoài Go – Nền tảng kết nối tiêu dùng địa phương & ưu đãi tại Đà Nẵng",
  description: "Xoài Go kết nối người tiêu dùng với cửa hàng, quán ăn, đồ uống và dịch vụ đời sống tại Đà Nẵng; tích lũy và sử dụng quyền lợi ưu đãi trên mạng lưới đối tác.",
  applicationName: "Xoài Go",
  metadataBase: new URL("https://xoaigo.vn"),
  openGraph: {
    title: "Xoài Go – Nền tảng kết nối tiêu dùng địa phương & ưu đãi tại Đà Nẵng",
    description: "Kết nối tiêu dùng địa phương và quyền lợi ưu đãi tại Đà Nẵng.",
    siteName: "Xoài Go",
    locale: "vi_VN",
    type: "website",
  },
  icons: { icon: "/xoai-mark.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}</body></html>;
}
