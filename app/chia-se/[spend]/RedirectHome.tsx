"use client";

import { useEffect } from "react";

/** Chuyển khách về trang chủ (máy đọc của Zalo/Facebook không chạy JS nên vẫn thấy ảnh xem trước). */
export default function RedirectHome({ to }: { to: string }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return null;
}
