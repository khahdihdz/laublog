# Lẩu Blog

**Lẩu Blog** — *Mỗi bài một món, nhúng chung một nồi.*

Blog tổng hợp về game, tool, lập trình và những thứ mình làm. Đây không phải blog ẩm thực — "lẩu" là ẩn dụ cho một blog nhiều chủ đề nhúng chung một nồi.

- Tên miền dự kiến: https://laublog.vercel.app
- Repo: https://github.com/khahdihdz/laublog (nhánh `main`)

## Công nghệ

- **Next.js 15** (App Router) + React 19, giao diện tiếng Việt, sáng/tối, responsive điện thoại/máy tính bảng/máy tính.
- Bài viết là file **Markdown** trong thư mục `content/posts/` — không dùng database. Nội dung nằm hết trong GitHub.
- **Decap CMS 3.6.2** ở đường dẫn `/admin` để viết bài trên điện thoại (cấu hình ở `public/admin/config.yml`, trỏ về repo `khahdihdz/laublog`, nhánh `main`). File `decap-cms.js` được đóng gói sẵn trong `public/admin/` nên trang admin không phụ thuộc CDN bên ngoài.
- Có sẵn: tìm kiếm không dấu (gõ `nhan dien nhac` vẫn ra bài "nhận diện nhạc"), lọc theo chuyên mục, sitemap, RSS (`/rss.xml`), thẻ OG cho từng bài.

## Chuyên mục (thực đơn)

| Slug trong file bài | Tên hiển thị |
|---|---|
| `game` | Nhúng Game |
| `tool` | Nhúng Tool |
| `code` | Nhúng Code |
| `doi-song` | Rau Sống Đời Thường |

## Cách viết bài

### Cách 1 — Qua trang admin trên điện thoại (Decap CMS)

Mở `https://laublog.vercel.app/admin/`, đăng nhập GitHub, chọn "Bài viết" → "Bài mới", điền tiêu đề, ngày, mô tả, chuyên mục, thẻ rồi viết nội dung Markdown và bấm Publish. Decap sẽ tự commit file bài vào thư mục `content/posts/` trong repo, Vercel tự deploy lại sau khoảng 1 phút.

> **Lưu ý thật về OAuth:** Decap dùng backend GitHub cần đăng nhập OAuth. GitHub không cho đăng nhập trực tiếp từ trang tĩnh, nên khi chạy trên Vercel cần thêm **một OAuth provider bên ngoài** (ví dụ một OAuth app nhỏ kiểu `netlify-cms-github-oauth-provider` tự host, hoặc dùng dịch vụ OAuth cho Decap). Chưa cấu hình OAuth provider thì trang `/admin` mở và tải cấu hình bình thường nhưng **chưa đăng nhập được**. Đây là giới hạn của Decap + GitHub, không phải lỗi của blog. Trong lúc chưa có OAuth provider, dùng Cách 2 bên dưới.

### Cách 2 — Viết file Markdown (nhờ Muse hoặc tự commit)

Tạo một file `.md` mới trong `content/posts/`, tên file là slug của bài (chỉ chữ thường, số và dấu gạch ngang, không dấu), theo mẫu:

```markdown
---
title: "Tiêu đề bài viết"
date: 2026-12-05
description: "Mô tả ngắn 1–2 câu, hiện ở trang chủ và khi chia sẻ link."
category: tool
tags: ["tag-1", "tag-2"]
---

Nội dung bài viết viết bằng Markdown ở đây.
```

Trong đó `category` chỉ dùng một trong bốn slug: `game`, `tool`, `code`, `doi-song`. Ảnh trong bài: bỏ file ảnh vào `public/images/` rồi chèn `![chú thích](/images/ten-anh.png)`.

Đẩy file lên GitHub (hoặc nói Muse "đăng bài này lên Lẩu Blog" và đưa nội dung) — Vercel sẽ tự build và cập nhật.

## Chạy ở máy local

```bash
npm install
npm run dev     # mở http://localhost:3000
npm run build   # build bản production
npm run start   # chạy bản production sau khi build
```

## Chi phí

0 đồng với nhu cầu blog cá nhân: Vercel gói Hobby, GitHub và Decap CMS đều miễn phí. Chỉ tốn tiền nếu sau này mua tên miền riêng.

## Trạng thái

Bản local đã build và kiểm chứng. Muốn lên mạng cần hai bước: (1) tạo repo trống public `khahdihdz/laublog` trên GitHub (không tick README/.gitignore/license), (2) đẩy code lên và tạo project Vercel nối với repo, gắn tên miền `laublog.vercel.app`.
