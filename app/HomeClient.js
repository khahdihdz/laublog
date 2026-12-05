"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { normalizeVi, formatDate } from "@/lib/text";
import WatermarkBadge from "@/app/WatermarkBadge";

export default function HomeClient({ posts, categories }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");

  const catName = (slug) => (categories.find((c) => c.slug === slug) || {}).name || slug;

  const filtered = useMemo(() => {
    const q = normalizeVi(query.trim());
    return posts.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (!q) return true;
      const hay = normalizeVi(
        [p.title, p.description, catName(p.category), ...(p.tags || [])].join(" ")
      );
      return q.split(/\s+/).every((w) => hay.includes(w));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [posts, query, cat]);

  return (
    <>
      <div className="toolbar">
        <div className="search-box">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm bài viết… (gõ không dấu cũng được, ví dụ: nhan dien nhac)"
            aria-label="Tìm bài viết"
          />
        </div>
        <div className="chip-row" role="group" aria-label="Lọc theo chuyên mục">
          <button type="button" className={`chip${cat === "all" ? " active" : ""}`} onClick={() => setCat("all")}>
            Tất cả món
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              className={`chip${cat === c.slug ? " active" : ""}`}
              onClick={() => setCat(c.slug)}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <h2 style={{ margin: "8px 0 16px" }}>Món mới nhúng ({filtered.length})</h2>
      {filtered.length === 0 ? (
        <p className="empty">Chưa có bài nào khớp. Thử từ khóa khác hoặc chọn “Tất cả món” nhé.</p>
      ) : (
        <div className="post-list">
          {filtered.map((p) => (
            <article key={p.slug} className="post-card">
              <Link href={`/bai-viet/${p.slug}`} className="post-thumb" aria-label={p.title}>
                <img src={p.image || "/images/posts/default-thumbnail.jpg"} alt={p.title} loading="lazy" />
                <WatermarkBadge />
              </Link>
              <div className="post-meta">
                <Link className="cat-badge" href={`/chuyen-muc/${p.category}`}>
                  {catName(p.category)}
                </Link>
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
      )}
    </>
  );
}
