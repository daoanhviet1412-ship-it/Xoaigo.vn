import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ảnh chia sẻ đọc font và logo từ ổ đĩa lúc chạy → khai báo để Vercel đóng gói kèm.
  outputFileTracingIncludes: {
    "/chia-se/[spend]/opengraph-image": ["./assets/fonts/**", "./public/xoai-app-icon.svg"],
  },
  images: {
    // Ảnh đầu trang và ảnh quầy cà phê đang lưu ở i.ibb.co → cho Vercel nén/đổi cỡ (WebP/AVIF).
    remotePatterns: [{ protocol: "https", hostname: "i.ibb.co" }],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
