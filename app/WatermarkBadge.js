// Badge watermark chống đạo ảnh cho thumbnail thẻ bài: logo blog + tên
// miền trên nền tối mờ, nằm ở góc phải dưới của ảnh (CSS .wm-badge ở
// app/globals.css). Cấu trúc markup này khớp đúng badge mà lib/posts.js
// chèn vào ảnh trong thân bài viết, để hai nơi trông giống hệt nhau.
// Chỉ là lớp phủ hiển thị, không sửa file ảnh gốc.
export default function WatermarkBadge() {
  return (
    <span className="wm-badge">
      <img className="wm-badge-logo" src="/logo.png" alt="" />
      laublog.vercel.app
    </span>
  );
}
