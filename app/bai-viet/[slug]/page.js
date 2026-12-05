import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getAllPosts, categoryBySlug, formatDate, SITE } from "@/lib/posts";
import ShareButton from "@/app/ShareButton";
import Comments from "@/app/Comments";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `${SITE.url}/bai-viet/${slug}`;
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      locale: "vi_VN",
      siteName: SITE.name,
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date || undefined,
      tags: post.tags,
      images: [{ url: post.image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.image],
    },
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const cat = categoryBySlug(post.category);
  const shareUrl = `${SITE.url}/bai-viet/${slug}`;
  return (
    <article className="post">
      <Link href="/" className="back-link">
        ← Về trang chủ
      </Link>
      <div className="post-meta">
        {cat && (
          <Link className="cat-badge" href={`/chuyen-muc/${cat.slug}`}>
            {cat.name}
          </Link>
        )}
        <time dateTime={post.date || ""}>{formatDate(post.date)}</time>
        {post.tags.map((t) => (
          <span key={t} className="tag">
            #{t}
          </span>
        ))}
      </div>
      <div className="share-row">
        <ShareButton url={shareUrl} title={post.title} />
      </div>
      <h1>{post.title}</h1>
      {post.description && <p className="post-desc">{post.description}</p>}
      <div className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
      <div className="share-row share-row-end">
        <ShareButton url={shareUrl} title={post.title} />
      </div>
      <p className="post-source">
        Nguồn:{" "}
        {post.sourceUrl ? (
          // Nguồn ngoài: link thẳng tới đúng bài viết gốc, mở tab mới.
          <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer">
            {post.source}
          </a>
        ) : (
          // Bài gốc của Lẩu Blog: tên nguồn link về chính URL canonical
          // của bài viết này (link nội bộ, không mở tab mới).
          <a href={shareUrl}>{post.source}</a>
        )}
      </p>
      <section className="comments-section">
        <h2>Bình luận</h2>
        <p className="comments-hint">Đăng nhập GitHub để tham gia bình luận.</p>
        <Comments />
      </section>
    </article>
  );
}
