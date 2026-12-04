import Link from "next/link";
import { getAllPosts, CATEGORIES, SITE } from "@/lib/posts";
import HomeClient from "./HomeClient";

export default function HomePage() {
  const posts = getAllPosts().map(({ content, ...rest }) => rest);
  return (
    <>
      <section className="hero">
        <h1>
          Chào mừng tới <span className="accent">Lẩu Blog</span> 🍲
        </h1>
        <p>
          {SITE.tagline}. {SITE.description}
        </p>
      </section>

      <section className="menu-board" aria-label="Thực đơn chuyên mục">
        <h2>Thực đơn hôm nay — chọn món để xem bài</h2>
        <div className="menu-grid">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/chuyen-muc/${c.slug}`} className="menu-item">
              <strong>{c.name}</strong>
              <span>{c.description}</span>
            </Link>
          ))}
        </div>
      </section>

      <HomeClient posts={posts} categories={CATEGORIES} />
    </>
  );
}
