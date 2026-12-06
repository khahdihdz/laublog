// Lớp họa tiết watermark chống đạo ảnh cho thumbnail thẻ bài: các ô
// nhỏ (logo blog + tên miền) lặp chéo phủ kín toàn bộ ảnh, nền trong
// suốt (CSS .wm-pattern ở app/globals.css). Cấu trúc markup này khớp
// đúng lớp họa tiết mà lib/posts.js chèn vào ảnh trong thân bài viết,
// để hai nơi trông giống hệt nhau; class --thumb thu nhỏ ô cho vừa
// thumbnail. Chỉ là lớp phủ hiển thị, không sửa file ảnh gốc.
const ITEM_COUNT = 64;

export default function WatermarkBadge() {
  return (
    <span className="wm-pattern wm-pattern--thumb" aria-hidden="true">
      {Array.from({ length: ITEM_COUNT }, (_, i) => (
        <span className="wm-item" key={i}>
          <img className="wm-item-logo" src="/logo.png" alt="" />
          laublog.vercel.app
        </span>
      ))}
    </span>
  );
}
