"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { formatDate } from "@/lib/text";

// Số thẻ bài trên mỗi trang. Dùng chung cho trang chủ và trang chuyên mục.
export const PAGE_SIZE = 6;

// Danh sách thẻ bài có phân trang phía client. Nhận mảng bài đã sắp mới
// nhất trước (đúng shape lib/posts.js trả về) và tự cắt trang; chỉ hiện
// thanh phân trang khi có hơn 1 trang. resetKey đổi (ví dụ gõ tìm kiếm
// mới ở trang chủ) thì tự quay về trang 1. badgeAsLink=false khi badge
// chuyên mục chỉ là nhãn tĩnh (trang chuyên mục), mặc định là link như
// ở trang chủ.
export default function PaginatedPosts({
  posts,
  categories,
  resetKey,
  badgeAsLink = true,
  listStyle,
}) {
  const [page, setPage] = useState(1);
  const topRef = useRef(null);
  const firstRender = useRef(true);

  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  // resetKey đổi -> về trang 1 (cũng chạy lúc mount nhưng không đổi gì).
  useEffect(() => {
    setPage(1);
  }, [resetKey]);

  // Đổi trang -> cuộn đầu danh sách vào tầm nhìn (bỏ qua lần render đầu).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (topRef.current) {
      topRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [safePage]);

  const catName = (slug) =>
    (categories.find((c) => c.slug === slug) || {}).name || slug;

  const pagePosts = posts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const goTo = (n) => setPage(Math.min(Math.max(1, n), totalPages));

  return (
    <div ref={topRef} className="paginated-posts">
      <div className="post-list" style={listStyle}>
        {pagePosts.map((p) => (
          <article key={p.slug} className="post-card">
            <Link
              href={`/bai-viet/${p.slug}`}
              className="post-thumb"
              aria-label={p.title}
            >
              <img
                src={p.image || "/images/posts/default-thumbnail.jpg"}
                alt={p.title}
                loading="lazy"
              />
            </Link>
            <div className="post-meta">
              {badgeAsLink ? (
                <Link className="cat-badge" href={`/chuyen-muc/${p.category}`}>
                  {catName(p.category)}
                </Link>
              ) : (
                <span className="cat-badge">{catName(p.category)}</span>
              )}
              <time dateTime={p.date || ""}>{formatDate(p.date)}</time>
            </div>
            <h3>
              <Link href={`/bai-viet/${p.slug}`}>{p.title}</Link>
            </h3>
            <p>{p.description}</p>
            {p.tags && p.tags.length > 0 && (
              <div>
                {p.tags.map((t) => (
                  <span key={t} className="tag">
                    #{t}{" "}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
      {totalPages > 1 && (
        <nav className="pager" aria-label="Phân trang bài viết">
          <button
            type="button"
            className="pager-btn"
            disabled={safePage <= 1}
            onClick={() => goTo(safePage - 1)}
          >
            ‹ Trước
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              className={`pager-btn${n === safePage ? " active" : ""}`}
              aria-current={n === safePage ? "page" : undefined}
              onClick={() => goTo(n)}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            className="pager-btn"
            disabled={safePage >= totalPages}
            onClick={() => goTo(safePage + 1)}
          >
            Sau ›
          </button>
        </nav>
      )}
    </div>
  );
}
