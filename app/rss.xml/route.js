import { getAllPosts, categoryBySlug, SITE } from "@/lib/posts";

function esc(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET() {
  const posts = getAllPosts();
  const items = posts
    .map((p) => {
      const cat = categoryBySlug(p.category);
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${SITE.url}/bai-viet/${p.slug}</link>
      <guid>${SITE.url}/bai-viet/${p.slug}</guid>
      <description>${esc(p.description)}</description>
      ${cat ? `<category>${esc(cat.name)}</category>` : ""}
      ${p.date ? `<pubDate>${new Date(p.date).toUTCString()}</pubDate>` : ""}
    </item>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(SITE.name)}</title>
    <link>${SITE.url}</link>
    <description>${esc(SITE.description)}</description>
    <language>vi-VN</language>
    <atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
