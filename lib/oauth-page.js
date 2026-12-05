import { NextResponse } from "next/server";

// Trang HTML thân thiện cho các endpoint OAuth của Decap (/api/auth, /auth, /api/callback).
// Dùng khi OAuth app chưa cấu hình hoặc GitHub trả lỗi — thay vì 404/500 trống,
// Người quản trị nhìn vào là biết ngay đang thiếu bước nào.
export function oauthHtmlPage({ status = 200, title, heading, message }) {
  const html = `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>${title} — Lẩu Blog</title>
    <style>
      body { font-family: system-ui, -apple-system, "Segoe UI", sans-serif; margin: 0; min-height: 100vh; display: grid; place-items: center; background: #faf6f0; color: #2b2118; padding: 24px; box-sizing: border-box; }
      main { max-width: 520px; background: #fff; border: 1px solid #eadfce; border-radius: 16px; padding: 28px; box-shadow: 0 8px 30px rgba(80, 50, 10, .08); }
      h1 { font-size: 1.35rem; margin: 0 0 12px; }
      p { line-height: 1.6; margin: 0 0 10px; }
      code { background: #f3ead9; padding: 1px 6px; border-radius: 6px; font-size: .92em; }
      a { color: #b3540e; }
    </style>
  </head>
  <body>
    <main>
      <h1>${heading}</h1>
      ${message}
      <p><a href="/admin/">Quay lại trang quản trị</a> · <a href="/">Về trang chủ Lẩu Blog</a></p>
    </main>
  </body>
</html>`;
  return new NextResponse(html, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

export function oauthNotConfiguredPage() {
  return oauthHtmlPage({
    status: 503,
    title: "Chưa cấu hình đăng nhập GitHub",
    heading: "Chưa cấu hình đăng nhập GitHub",
    message: `<p>Trang quản trị đã có sẵn OAuth provider, nhưng GitHub OAuth App <strong>chưa được nối</strong>: trên Vercel (project <strong>laublog</strong> → Settings → Environment Variables, môi trường Production) chưa có đủ hai biến <code>OAUTH_GITHUB_CLIENT_ID</code> và <code>OAUTH_GITHUB_CLIENT_SECRET</code>.</p>
      <p>Đây <strong>không phải lỗi 404</strong> và blog vẫn chạy bình thường — chỉ là bước thiết lập đăng nhập chưa làm. Cách làm từng bước nằm trong README của repo, mục “Thiết lập đăng nhập GitHub cho trang admin”. Sau khi thêm hai biến, nhớ Redeploy trên Vercel rồi mới đăng nhập lại.</p>`,
  });
}
