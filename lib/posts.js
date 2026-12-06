import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

export const SITE = {
  name: "Lẩu Blog",
  url: "https://laublog.vercel.app",
  tagline: "Mỗi bài một món, nhúng chung một nồi",
  description:
    "Blog tổng hợp về game, tool, lập trình và những thứ mình làm — không phải blog ẩm thực, chỉ là mọi chủ đề đều được nhúng chung một nồi.",
  author: "khahdihdz",
};

// Chuyên mục kiểu thực đơn lẩu. slug dùng trong URL và frontmatter (category).
export const CATEGORIES = [
  {
    slug: "game",
    name: "Nhúng Game",
    description: "Game mình làm, game mình chơi và những thứ quanh game.",
  },
  {
    slug: "tool",
    name: "Nhúng Tool",
    description: "Công cụ, script và tiện ích mình làm để dùng hằng ngày.",
  },
  {
    slug: "code",
    name: "Nhúng Code",
    description: "Lập trình, webapp và ghi chép kỹ thuật khi làm dự án.",
  },
  {
    slug: "doi-song",
    name: "Rau Sống Đời Thường",
    description: "Chuyện ngoài code: đời sống, linh tinh và đủ thứ khác.",
  },
];

export function categoryBySlug(slug) {
  return CATEGORIES.find((c) => c.slug === slug) || null;
}

const postsDir = path.join(process.cwd(), "content", "posts");

export function getAllPosts() {
  if (!fs.existsSync(postsDir)) return [];
  const files = fs.readdirSync(postsDir).filter((f) => f.endsWith(".md"));
  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(postsDir, file), "utf8");
    const { data, content } = matter(raw);
    return {
      slug,
      title: data.title || slug,
      date: data.date ? new Date(data.date).toISOString() : null,
      description: data.description || "",
      category: data.category || "doi-song",
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      image: data.image || "/images/posts/default-thumbnail.jpg",
      // Nguồn bài viết: frontmatter "source" (tên hiển thị) và "sourceUrl"
      // (link gốc, không bắt buộc). Bài không ghi nguồn mặc định là bài gốc
      // của blog nên hiển thị "Lẩu Blog".
      source: data.source || "Lẩu Blog",
      sourceUrl: data.sourceUrl || "",
      content,
    };
  });
  posts.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
  return posts;
}

export function getPost(slug) {
  const file = path.join(postsDir, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: data.title || slug,
    date: data.date ? new Date(data.date).toISOString() : null,
    description: data.description || "",
    category: data.category || "doi-song",
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    image: data.image || "/images/posts/default-thumbnail.jpg",
    source: data.source || "Lẩu Blog",
    sourceUrl: data.sourceUrl || "",
    html: marked.parse(content),
  };
}

export { normalizeVi, formatDate } from "./text.js";
