"use client";

import { useEffect } from "react";

/** Mở trang luôn ở đầu, trừ khi URL có #anchor (vd. /#faq). */
export default function ScrollToTopOnLoad() {
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);
  return null;
}
