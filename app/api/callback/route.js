import { NextResponse } from "next/server";
import { oauthHtmlPage, oauthNotConfiguredPage } from "../../../lib/oauth-page";

// Đích quay lại của GitHub OAuth (Authorization callback URL của OAuth App
// phải là https://laublog.vercel.app/api/callback).
// Đổi code lấy access token, rồi trả trang HTML postMessage token về cửa sổ
// Decap theo đúng đặc tả external OAuth provider của Decap CMS:
//   popup -> opener: "authorizing:github"
//   opener -> popup: (message bất kỳ)
//   popup -> opener: 'authorization:github:success:{"token":"...","provider":"github"}'
export const dynamic = "force-dynamic";

const STATE_COOKIE = "laublog_oauth_state";

function errorPage(status, heading, message) {
  return oauthHtmlPage({ status, title: heading, heading, message });
}

export async function GET(request) {
  const clientId = process.env.OAUTH_GITHUB_CLIENT_ID;
  const clientSecret = process.env.OAUTH_GITHUB_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return oauthNotConfiguredPage();
  }

  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const savedState = request.cookies.get(STATE_COOKIE)?.value;

  if (!code) {
    return errorPage(
      400,
      "GitHub không trả mã đăng nhập",
      "<p>GitHub không gửi kèm mã xác thực (<code>code</code>) trong lần quay lại này. Hãy đóng cửa sổ này và bấm đăng nhập lại từ trang quản trị.</p>"
    );
  }
  if (!state || !savedState || state !== savedState) {
    return errorPage(
      400,
      "Phiên đăng nhập không khớp",
      "<p>Mã chống giả mạo (<code>state</code>) không khớp — có thể phiên đăng nhập đã quá hạn (10 phút) hoặc cookie bị xóa. Hãy đóng cửa sổ này và bấm đăng nhập lại từ trang quản trị.</p>"
    );
  }

  let tokenData;
  try {
    const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: `${url.origin}/api/callback`,
      }),
    });
    tokenData = await tokenResponse.json();
  } catch {
    return errorPage(
      502,
      "Không kết nối được tới GitHub",
      "<p>Máy chủ không gọi được GitHub để đổi mã đăng nhập. Hãy đóng cửa sổ này và thử đăng nhập lại sau ít phút.</p>"
    );
  }

  const token = tokenData?.access_token;
  if (!token) {
    const detail = tokenData?.error_description || tokenData?.error || "không rõ lý do";
    return errorPage(
      502,
      "GitHub từ chối đổi mã đăng nhập",
      `<p>GitHub trả về lỗi: <code>${String(detail).replace(/</g, "&lt;")}</code>. Thường là do mã đăng nhập đã hết hạn hoặc Client Secret trên Vercel chưa đúng. Hãy thử đăng nhập lại; nếu vẫn lỗi, kiểm tra lại hai biến môi trường của OAuth App.</p>`
    );
  }

  // Token chỉ được nhúng vào script của chính popup này để postMessage về
  // cửa sổ Decap (opener) — không ghi log, không lưu ở đâu khác.
  const safeToken = JSON.stringify(token).replace(/</g, "\\u003c");
  const html = `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="utf-8" />
    <meta name="robots" content="noindex" />
    <title>Đăng nhập GitHub thành công — Lẩu Blog</title>
  </head>
  <body>
    <p>Đăng nhập GitHub thành công, đang quay lại trang quản trị…</p>
    <script>
      (function () {
        var token = ${safeToken};
        function receiveMessage(e) {
          window.opener.postMessage(
            "authorization:github:success:" + JSON.stringify({ token: token, provider: "github" }),
            e.origin
          );
          window.removeEventListener("message", receiveMessage, false);
        }
        if (window.opener) {
          window.addEventListener("message", receiveMessage, false);
          window.opener.postMessage("authorizing:github", "*");
        } else {
          document.body.innerHTML = "<p>Không tìm thấy cửa sổ trang quản trị. Hãy đóng cửa sổ này và bấm đăng nhập lại.</p>";
        }
      })();
    </script>
  </body>
</html>`;

  const response = new NextResponse(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
  response.cookies.set(STATE_COOKIE, "", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/api",
    maxAge: 0,
  });
  return response;
}
