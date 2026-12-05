import { getAllPosts, SITE } from "@/lib/posts";

export default function sitemap() {
  const posts = getAllPosts();
  const now = new Date();
  const urls = [
    { url: SITE.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...["game", "tool", "code", "doi-song"].map((slug) => ({
      url: `${SITE.url}/chuyen-muc/${slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    })),
    ...posts.map((p) => ({
      url: `${SITE.url}/bai-viet/${p.slug}`,
      lastModified: p.date ? new Date(p.date) : now,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
  ];
  return urls;
}
