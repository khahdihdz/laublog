"use client";

import { useEffect, useRef, useState } from "react";

// Nút Chia sẻ cho trang bài viết.
// - Trên điện thoại (có Web Share API): mở khay chia sẻ gốc của hệ điều hành.
// - Trên máy tính / trình duyệt không có navigator.share: chép link vào
//   clipboard và đổi nhãn nút thành "Đã chép link ✓" trong ~2 giây.
// Luôn chia sẻ URL canonical /bai-viet/ được truyền qua prop, không dùng
// window.location nên link không bao giờ dính địa chỉ cũ hay tham số lạ.
export default function ShareButton({ url, title }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function copyToClipboard() {
    // Đường chính: Clipboard API (cần secure context).
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(url);
        return true;
      } catch {
        // Bị từ chối quyền clipboard -> rơi xuống đường dự phòng bên dưới.
      }
    }
    // Đường dự phòng: textarea tạm + execCommand("copy") cho trình duyệt cũ.
    try {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (ok) return true;
    } catch {
      // Cả hai đường đều thất bại -> rơi xuống prompt bên dưới.
    }
    // Đường cuối: hiện prompt để người đọc tự chép tay.
    window.prompt("Chép link bài viết:", url);
    return false;
  }

  async function handleShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text: title, url });
        return;
      } catch (err) {
        // Người dùng tự hủy khay chia sẻ: bỏ qua lặng lẽ, không báo lỗi.
        if (err && err.name === "AbortError") return;
        // Lỗi khác (ví dụ NotAllowedError): rơi xuống chép clipboard.
      }
    }
    const ok = await copyToClipboard();
    if (ok) {
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <button
      type="button"
      className={copied ? "share-btn copied" : "share-btn"}
      onClick={handleShare}
      aria-live="polite"
      aria-label={copied ? "Đã chép link bài viết" : `Chia sẻ bài viết: ${title}`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
      <span>{copied ? "Đã chép link ✓" : "Chia sẻ"}</span>
    </button>
  );
}
