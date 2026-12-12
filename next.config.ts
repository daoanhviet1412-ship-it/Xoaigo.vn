import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Ảnh đầu trang và ảnh quầy cà phê đang lưu ở i.ibb.co → cho Vercel nén/đổi cỡ (WebP/AVIF).
    remotePatterns: [{ protocol: "https", hostname: "i.ibb.co" }],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
