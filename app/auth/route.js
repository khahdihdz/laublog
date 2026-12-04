import { handleOAuthStart } from "../../lib/oauth-auth";

// Endpoint đăng nhập mặc định của Decap CMS: khi config.yml không khai
// auth_endpoint, Decap 3.6.2 mở popup tới {base_url}/auth?provider=github
// &site_id=<host>&scope=repo (xác nhận từ mã nguồn decap-cms.js đóng gói
// trong public/admin — trường auth_path không hề tồn tại trong bản Decap này).
// Route này chạy cùng logic với /api/auth (lib/oauth-auth.js) để URL mặc
// định đó không còn 404, kể cả khi trình duyệt còn cache config.yml cũ.
export const dynamic = "force-dynamic";

export const GET = handleOAuthStart;
