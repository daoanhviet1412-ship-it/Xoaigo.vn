import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import "@/styles/globals.css";
import "@/styles/premium-sections.css";
import "@/styles/legal.css";
import "@/styles/calculator.css";
import "@/styles/app-preview.css";
import "@/styles/stat-cards.css";
import "@/styles/polish.css";

export const metadata: Metadata = {
  title: "Xoài Go – Nền tảng kết nối tiêu dùng địa phương & ưu đãi tại Đà Nẵng",
  description: "Một nền tảng kết nối người tiêu dùng với cửa hàng, quán ăn và dịch vụ địa phương. Tích lũy và sử dụng quyền lợi trong mạng lưới đối tác tại Đà Nẵng.",
  applicationName: "Xoài Go",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Xoài Go – Nền tảng kết nối tiêu dùng địa phương & ưu đãi tại Đà Nẵng",
    description: "Kết nối tiêu dùng địa phương với quyền lợi thiết thực tại mạng lưới cửa hàng đối tác.",
    siteName: "Xoài Go",
    locale: "vi_VN",
    type: "website",
  },
  icons: { icon: "/xoai-app-icon.svg", apple: "/xoai-app-icon.svg" },
  appleWebApp: { capable: true, title: "Xoài Go", statusBarStyle: "default" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}</body></html>;
}
