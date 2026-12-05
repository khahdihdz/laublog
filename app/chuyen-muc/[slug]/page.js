import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, CATEGORIES, categoryBySlug, formatDate, SITE } from "@/lib/posts";
import WatermarkBadge from "@/app/WatermarkBadge";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cat = categoryBySlug(slug);
  if (!cat) return {};
  return {
    title: cat.name,
    description: `${cat.description} — chuyên mục ${cat.name} trên ${SITE.name}.`,
    openGraph: {
      title: `${cat.name} | ${SITE.name}`,
      description: cat.description,
      url: `${SITE.url}/chuyen-muc/${slug}`,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: cat.name }],
    },
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const cat = categoryBySlug(slug);
  if (!cat) notFound();
  const posts = getAllPosts().filter((p) => p.category === slug);
  return (
    <>
      <section className="hero">
        <h1>{cat.name}</h1>
        <p>{cat.description}</p>
      </section>
      {posts.length === 0 ? (
        <p className="empty">Chuyên mục này chưa có bài nào. Món này sắp lên nồi, quay lại sau nhé.</p>
      ) : (
        <div className="post-list" style={{ marginTop: 20 }}>
          {posts.map((p) => (
            <article key={p.slug} className="post-card">
              <Link href={`/bai-viet/${p.slug}`} className="post-thumb" aria-label={p.title}>
                <img src={p.image || "/images/posts/default-thumbnail.jpg"} alt={p.title} loading="lazy" />
                <WatermarkBadge />
              </Link>
              <div className="post-meta">
                <span className="cat-badge">{cat.name}</span>
                <time dateTime={p.date || ""}>{formatDate(p.date)}</time>
              </div>
              <h3>
                <Link href={`/bai-viet/${p.slug}`}>{p.title}</Link>
              </h3>
              <p>{p.description}</p>
              {p.tags.length > 0 && (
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
