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

// Watermark chống đạo ảnh: một lớp họa tiết lặp chéo phủ kín toàn bộ
// ảnh nội dung — các ô nhỏ (logo blog + tên miền) xếp lưới rồi xoay
// -30deg, nền trong suốt hoàn toàn, không có nền pill. Đây chỉ là lớp
// phủ lúc render (CSS ở app/globals.css lo phần trình bày), không sửa
// file ảnh gốc.
const WM_ITEM_HTML =
  '<span class="wm-item"><img class="wm-item-logo" src="/logo.png" alt="">laublog.vercel.app</span>';

// Lớp họa tiết phải đủ ô để lấp kín cả phần "bleed" (CSS cho lớp này
// phình ra -50% mỗi phía để khi xoay vẫn phủ kín các góc ảnh): ô
// 132x92px trên lớp tối đa 2x kích thước ảnh cần tối đa khoảng 110 ô,
// chèn 120 ô cho chắc. Markup này khớp đúng lớp họa tiết mà component
// app/WatermarkBadge.js render cho thumbnail thẻ bài.
export const WM_PATTERN_HTML = `<span class="wm-pattern">${WM_ITEM_HTML.repeat(
  120
)}</span>`;

// Bọc mỗi thẻ <img> trong HTML thân bài bằng một wrapper định vị
// (.wm-wrap) kèm lớp họa tiết. Làm ở server ngay khi chuyển Markdown
// thành HTML nên mọi ảnh trong bài — kể cả ảnh nạp sau này qua Decap —
// đều tự có watermark. Regex chỉ quét HTML gốc một lượt; các thẻ <img>
// của logo trong họa tiết được chèn sau khi quét nên không bị bọc chồng.
export function addWatermark(html) {
  return html.replace(
    /<img\b[^>]*>/gi,
    (tag) => `<span class="wm-wrap">${tag}${WM_PATTERN_HTML}</span>`
  );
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
    html: addWatermark(marked.parse(content)),
  };
}

export { normalizeVi, formatDate } from "./text.js";
