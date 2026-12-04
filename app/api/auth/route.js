import { handleOAuthStart } from "../../../lib/oauth-auth";

// Bắt đầu flow đăng nhập GitHub cho Decap CMS.
// Decap mở popup tới {base_url}/{auth_endpoint} =
// https://laublog.vercel.app/api/auth?provider=github&site_id=laublog.vercel.app&scope=repo
// Logic dùng chung với /auth nằm ở lib/oauth-auth.js.
export const dynamic = "force-dynamic";

export const GET = handleOAuthStart;
