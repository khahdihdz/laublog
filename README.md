# Lẩu Blog

![Ảnh thumbnail Lẩu Blog](public/og-image.png)

**Lẩu Blog** — *Mỗi bài một món, nhúng chung một nồi.*

Blog tổng hợp về game, tool, lập trình và những thứ mình làm. Đây không phải blog ẩm thực — "lẩu" là ẩn dụ cho một blog nhiều chủ đề nhúng chung một nồi.

- Trang web: https://laublog.vercel.app
- Repo: https://github.com/khahdihdz/laublog (nhánh `main`)

## Logo và ảnh chia sẻ

<img src="public/logo.png" alt="Logo Lẩu Blog" width="120" />

- **Logo ứng dụng:** `public/logo.png` (512×512) — nồi lẩu nước dùng đỏ đen, đũa gắp tay cầm chơi game, trong nồi có cặp ngoặc `{}` của code và chiếc cờ lê của tool. Logo này là icon của trang web (favicon + apple-touch-icon), hiện ở header trang chủ và trong trang admin.
- **Ảnh thumbnail chia sẻ:** `public/og-image.png` (1200×630) — ảnh ở đầu README này, tự hiện khi dán link blog lên Facebook/Zalo/mạng xã hội (thẻ `og:image`).
- File nguồn của logo và thumbnail được giữ trong thư mục `assets-src/` để sau này sửa lại khi cần.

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

> **Trang admin đã tối ưu cho điện thoại:** tắt pane xem trước (`editor.preview: false` — bản cũ chia đôi editor/preview mỗi pane ~400px làm trang tràn ngang gấp đôi trên màn hình 390px), `publish_mode: simple`, toolbar Markdown rút gọn còn 9 nút hay dùng, và file `public/admin/mobile.css` lo phần còn lại: không tràn ngang, ô nhập chữ 16px (trình duyệt không tự zoom khi chạm), nút bấm tối thiểu 40px, sidebar trang danh sách xếp dọc một cột, nút Công bố luôn hiện trọn trong màn hình.

> **Điều kiện để đăng nhập được:** trang admin đã có sẵn OAuth provider tích hợp ngay trong app Next.js (`/api/auth` + `/api/callback`, cộng thêm `/auth` — endpoint mặc định của Decap), không cần dịch vụ OAuth bên ngoài. `config.yml` dùng `auth_endpoint: api/auth` (đây mới là trường Decap 3.6.2 thật sự đọc; bản cũ ghi `auth_path` bị Decap bỏ qua nên nó mở `/auth` và gặp 404 — lỗi đó đã được sửa cả ở config lẫn route `/auth`). **Authorization callback URL của OAuth App không đổi:** vẫn là `https://laublog.vercel.app/api/callback` như Bước 1 bên dưới, ai đã tạo OAuth App rồi thì không phải sửa gì. Nhưng GitHub yêu cầu mỗi trang web tự đăng ký một **OAuth App** riêng, nên khahdihdz phải làm một lần thủ tục ở mục **"Thiết lập đăng nhập GitHub cho trang admin (làm 1 lần)"** ngay dưới đây. Chưa làm bước đó thì bấm đăng nhập sẽ hiện trang báo "Chưa cấu hình đăng nhập GitHub" (không còn lỗi `not found` như trước). Trong lúc chưa thiết lập, dùng Cách 2 bên dưới.

### Thiết lập đăng nhập GitHub cho trang admin (làm 1 lần)

**Bước 1 — Tạo GitHub OAuth App**

1. Vào GitHub → ảnh đại diện → **Settings** → **Developer settings** → **OAuth Apps** → **New OAuth App**.
2. Điền:
   - **Application name:** `Lẩu Blog Admin` (tên gì cũng được)
   - **Homepage URL:** `https://laublog.vercel.app`
   - **Authorization callback URL:** `https://laublog.vercel.app/api/callback` — phải đúng từng ký tự, sai là GitHub báo lỗi redirect.
3. Bấm **Register application**. Ở trang vừa tạo, ghi lại **Client ID** (hiện sẵn). Bấm **Generate a new client secret** để lấy **Client Secret**.

**Bước 2 — Đưa Client ID và Client Secret vào Vercel**

1. Vào Vercel → project **laublog** → **Settings** → **Environment Variables**.
2. Thêm biến thứ nhất: Name = `OAUTH_GITHUB_CLIENT_ID`, Value = Client ID vừa lấy, chọn môi trường **Production**.
3. Thêm biến thứ hai: Name = `OAUTH_GITHUB_CLIENT_SECRET`, Value = Client Secret vừa lấy, chọn môi trường **Production**.

> Client Secret chỉ dán vào ô Value trên Vercel và ô của GitHub — **không dán vào chat, không ghi vào code hay file nào trong repo**.

**Bước 3 — Redeploy**

Vào Vercel → project **laublog** → **Deployments** → bấm `⋯` ở deployment mới nhất → **Redeploy**, chờ trạng thái READY. Biến môi trường chỉ có hiệu lực sau lần deploy này.

**Bước 4 — Đăng nhập thử**

Mở `https://laublog.vercel.app/admin/`, bấm **Đăng nhập bằng GitHub**, GitHub sẽ hỏi cấp quyền cho OAuth App vừa tạo (quyền `repo` + `user` để Decap commit bài viết vào repo) → bấm **Authorize**. Đăng nhập xong là viết và Publish bài được ngay trên điện thoại; mỗi bài Publish là một commit vào `content/posts/` trong repo này.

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

Đã live tại https://laublog.vercel.app (project Vercel `laublog` nối repo này, nhánh `main` — push lên `main` là Vercel tự deploy lại). Logo ứng dụng mới (`public/logo.png`) và ảnh thumbnail chia sẻ mới (`public/og-image.png`, có mẫu nữ và chữ Lẩu Blog) đã được bổ sung và nối vào header, icon của trang web, trang admin và thẻ chia sẻ. OAuth provider cho trang admin đã tích hợp sẵn trong code (`/api/auth`, `/auth`, `/api/callback` — config Decap đã sửa sang `auth_endpoint`, hết lỗi 404 ở `/auth`); còn chờ khahdihdz làm thủ tục một lần ở mục "Thiết lập đăng nhập GitHub cho trang admin" phía trên để đăng nhập admin dùng được. Giao diện web: header đã thu gọn toàn bộ mục vào một nút Menu (bấm để mở panel gồm Trang chủ, 4 chuyên mục và nút đổi giao diện sáng/tối — component `app/HeaderMenu.js`), footer thiết kế lại 3 cột (thương hiệu, cột Thực đơn chuyên mục, cột Liên kết gồm RSS/Sitemap/Admin) với thanh dưới cùng ghi bản quyền, trang bài viết tự động căn lề 2 bên (cột chữ tối đa 720px căn giữa, chữ cách mép màn hình 20px ở điện thoại) qua CSS chung trong `app/globals.css`, và thẻ bài ở trang chủ/chuyên mục có ảnh thumbnail theo trường `image` trong frontmatter (crop 16/9; bài không có ảnh thì tự dùng `/og-image.png`; trong trang admin là ô "Ảnh thumbnail" không bắt buộc, ảnh tải lên nằm ở `public/images/uploads`).
