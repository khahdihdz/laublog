"use client";

import { useEffect, useRef } from "react";

// Bình luận Giscus (GitHub Discussions) cho trang bài viết.
// - Script giscus chỉ được nạp phía client trong useEffect; phía server
//   component chỉ render một khung trống nên không ảnh hưởng SSR/SSG.
// - data-loading="lazy": giscus trì hoãn tải iframe cho tới khi mục bình
//   luận gần vào tầm nhìn, trang bài không bị chậm vì bình luận.
// - Đồng bộ theme với nút sáng/tối riêng của blog: theme khởi tạo lấy từ
//   document.documentElement.dataset.theme tại thời điểm nạp (do script
//   trong layout.js đặt từ localStorage "laublog-theme" hoặc chế độ hệ
//   thống), sau đó một MutationObserver theo dõi thay đổi của thuộc tính
//   data-theme và gửi postMessage setConfig sang iframe giscus để khung
//   bình luận đổi sáng/tối cùng toàn trang mà không cần tải lại trang.
// - Kiểm soát spam là sẵn có: người bình luận bắt buộc đăng nhập GitHub
//   và chủ blog duyệt/gỡ bình luận ngay trong GitHub Discussions.
export default function Comments() {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    // Chống nạp trùng script nếu effect chạy lại (Strict Mode/dev).
    if (container.querySelector('script[src="https://giscus.app/client.js"]')) {
      return;
    }

    const getTheme = () =>
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";

    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.async = true;
    script.crossOrigin = "anonymous";
    script.setAttribute("data-repo", "khahdihdz/laublog");
    script.setAttribute("data-repo-id", "R_kgDOWHDJMw");
    script.setAttribute("data-category", "Announcements");
    script.setAttribute("data-category-id", "DIC_kwDOWHDJMw84DMxEm");
    script.setAttribute("data-mapping", "pathname");
    script.setAttribute("data-strict", "0");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", "bottom");
    script.setAttribute("data-theme", getTheme());
    script.setAttribute("data-lang", "vi");
    script.setAttribute("data-loading", "lazy");
    container.appendChild(script);

    const notifyTheme = () => {
      const iframe = container.querySelector("iframe.giscus-frame");
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage(
          { giscus: { setConfig: { theme: getTheme() } } },
          "https://giscus.app"
        );
      }
    };
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.attributeName === "data-theme") notifyTheme();
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      observer.disconnect();
      script.remove();
      const iframe = container.querySelector("iframe.giscus-frame");
      if (iframe) iframe.remove();
    };
  }, []);

  return <div className="comments-box" ref={ref} />;
}
