/**
 * Ảnh ngoài (i.ibb.co) đi qua bộ tối ưu ảnh của Vercel: tự đổi cỡ theo màn hình và nén WebP/AVIF.
 * Dùng với thẻ <img> thường nên không đổi bố cục/CSS hiện có.
 */
const WIDTHS = [640, 828, 1080, 1200];

export function optimized(url: string, width = 1080, quality = 75) {
  return `/_next/image?url=${encodeURIComponent(url)}&w=${width}&q=${quality}`;
}

export function optimizedSrcSet(url: string, quality = 75) {
  return WIDTHS.map((w) => `${optimized(url, w, quality)} ${w}w`).join(", ");
}
