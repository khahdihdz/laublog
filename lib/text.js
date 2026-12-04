// Hàm thuần văn bản — an toàn cho cả client và server (không dùng fs).

// Bỏ dấu tiếng Việt để tìm kiếm không dấu (gõ "lau blog" vẫn ra "Lẩu Blog").
export function normalizeVi(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d");
}

export function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  });
}
