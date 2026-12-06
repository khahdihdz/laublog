import { notFound } from "next/navigation";
import { getAllPosts, CATEGORIES, categoryBySlug, SITE } from "@/lib/posts";
import PaginatedPosts from "@/app/PaginatedPosts";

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
        <PaginatedPosts
          posts={posts.map(({ content, ...rest }) => rest)}
          categories={CATEGORIES}
          resetKey={slug}
          badgeAsLink={false}
          listStyle={{ marginTop: 20 }}
        />
      )}
    </>
  );
}
