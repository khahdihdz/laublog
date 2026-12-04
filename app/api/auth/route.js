import { NextResponse } from "next/server";
import { oauthNotConfiguredPage } from "../../../lib/oauth-page";

// Bắt đầu flow đăng nhập GitHub cho Decap CMS (external OAuth provider).
// Decap mở popup tới {base_url}/{auth_path} = https://laublog.vercel.app/api/auth?provider=github
// Route này chuyển popup sang GitHub authorize; GitHub quay lại /api/callback.
export const dynamic = "force-dynamic";

const STATE_COOKIE = "laublog_oauth_state";

export async function GET(request) {
  const clientId = process.env.OAUTH_GITHUB_CLIENT_ID;
  if (!clientId) {
    // Chưa cấu hình OAuth app trên Vercel: hiện trang giải thích tiếng Việt
    // thay vì 404/500 để Blake biết ngay đang thiếu bước nào.
    return oauthNotConfiguredPage();
  }

  const { origin } = new URL(request.url);
  const state = crypto.randomUUID();

  const authorizeUrl = new URL("https://github.com/login/oauth/authorize");
  authorizeUrl.searchParams.set("client_id", clientId);
  authorizeUrl.searchParams.set("redirect_uri", `${origin}/api/callback`);
  authorizeUrl.searchParams.set("scope", "repo,user");
  authorizeUrl.searchParams.set("state", state);

  const response = NextResponse.redirect(authorizeUrl);
  response.cookies.set(STATE_COOKIE, state, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/api",
    maxAge: 600,
  });
  return response;
}
