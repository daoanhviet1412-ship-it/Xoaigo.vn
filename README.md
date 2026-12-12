# Xoaigo.vn — Landing page Xoài Go

Website giới thiệu Xoài Go (Next.js 15, App Router). Trang chạy tại https://xoaigo.vercel.app.

Landing **không** chứa ứng dụng. Mọi nút "Tham gia / Đăng ký" dẫn sang 2 app chạy riêng:

| App | Link | Dùng cho |
|---|---|---|
| Ứng dụng khách | https://datmon-user.vercel.app | Người tiêu dùng |
| Ứng dụng quán | https://datmon-shop.vercel.app | Cửa hàng đối tác |

## Cấu trúc thư mục

```
app/
  layout.tsx                 Khung HTML, metadata SEO, nạp CSS
  page.tsx                   Trang chủ = ghép các section theo thứ tự
  chinh-sach/page.tsx        Danh mục văn bản pháp lý
  chinh-sach/[slug]/page.tsx Trang chi tiết từng văn bản (tạo tĩnh lúc build)
components/site/             Mỗi section của trang là 1 file
  SiteHeader · Hero · Benefits (+FeatureRibbon) · Merchant · HowItWorks · Faq · JoinCta · SiteFooter
lib/
  site.ts                    Link 2 app, thông tin pháp nhân, menu  ← sửa link/công ty ở đây
  content.ts                 Câu chữ landing (thống kê, quyền lợi, các bước, FAQ)
  legal.ts                   Danh mục văn bản pháp lý (mã, phiên bản, ngày hiệu lực)
content/legal/*.html         Nội dung văn bản pháp lý (chuyển từ bản Word đã duyệt)
styles/                      globals.css · premium-sections.css · legal.css
public/                      Logo, icon, images/
```

## Việc thường làm

- **Đổi link app / hotline / địa chỉ công ty:** `lib/site.ts`
- **Sửa câu chữ, thêm câu hỏi FAQ:** `lib/content.ts`
- **Thêm/bớt/đổi thứ tự section:** `app/page.tsx`
- **Cập nhật văn bản pháp lý:** chuyển file Word sang HTML (`pandoc file.docx -t html -o ...`), thay file trong `content/legal/`, rồi sửa `version` / `effectiveDate` trong `lib/legal.ts`.
  Nội dung landing phải khớp với Điều khoản sử dụng (XG-CUS-001).

## Quy trình làm việc

1. Tạo nhánh mới từ `main` (vd. `content/sua-faq`), không sửa thẳng `main`.
2. Mở Pull Request → Vercel tạo bản Preview để kiểm tra.
3. Duyệt xong mới merge vào `main` (Vercel tự cập nhật production).

Chạy thử trên máy: `npm install && npm run dev` → http://localhost:3000

## Lưu trữ

Các nhánh thử nghiệm cũ (admin, ví điểm, Supabase, các bản demo) **không nằm trong bản này**; xem lịch sử ở các nhánh/tag lưu trữ trên GitHub.
