---
title: "FindMusik — webapp nhận diện bài hát kiểu Shazam, chạy ngay trên trình duyệt"
date: 2026-12-04
description: "Nghe một giai điệu lạ mà không biết tên bài? FindMusik cho bạn ghi âm 10 giây hoặc tải file nhạc lên để tìm tên bài, kèm link nghe trên Apple Music, Spotify, Deezer và YouTube."
category: tool
image: "/images/posts/findmusik-thumbnail.png"
tags: ["findmusik", "webapp", "nhan-dien-nhac", "audd", "acoustid"]
---

Nghe nhạc hay mà không biết tên bài là chuyện ai cũng từng gặp. **FindMusik** là webapp mình vừa làm xong để giải quyết đúng việc đó — nhận diện bài hát kiểu Shazam, chạy ngay trên trình duyệt điện thoại, không cần cài ứng dụng.

Địa chỉ dùng thử: **https://findmusik.vercel.app**

![Màn hình chính FindMusik: nút micro lớn ở giữa để ghi âm 10 giây, sóng âm bên dưới và khung tải file nhạc MP3, WAV, M4A lên](/images/posts/findmusik-trang-chu.png)

*Màn hình chính của FindMusik: chạm nút micro để app nghe 10 giây rồi tìm tên bài, hoặc kéo thả file nhạc vào khung bên dưới — không cần micro vẫn nhận diện được bằng file.*

## FindMusik làm được gì

- **Ghi âm 10 giây** bằng micro của điện thoại, có sóng âm trực quan trong lúc ghi, rồi gửi đi nhận diện.
- **Tải file nhạc lên** — hỗ trợ mp3, wav và m4a — nếu bạn đã có sẵn đoạn nhạc trong máy.
- Kết quả trả về có ảnh bìa album và link nghe bài hát trên **Apple Music, Spotify, Deezer và YouTube**.
- Lưu **lịch sử 50 lần nhận diện gần nhất** ngay trên máy của bạn, tìm lại bằng ô tìm kiếm không dấu.
- Giao diện **tiếng Việt và tiếng Anh**, tự nhận diện ngôn ngữ trình duyệt, hiển thị tốt trên điện thoại, máy tính bảng và máy tính.

![Trang Lịch sử nhận diện của FindMusik khi chưa có bài nào: ô tìm kiếm không dấu và nút Xóa toàn bộ](/images/posts/findmusik-lich-su.png)

*Trang Lịch sử nhận diện: tối đa 50 kết quả gần nhất được lưu ngay trên máy của bạn, đóng trang mở lại vẫn còn, có ô tìm lại không cần gõ dấu và nút xóa toàn bộ. Ảnh này chụp lúc lịch sử còn trống.*

## Bên trong nó chạy như thế nào

FindMusik dùng hai dịch vụ nhận diện thật:

- **AudD** là engine chính cho cả ghi âm micro lẫn tải file. Bạn tự nhập token AudD của mình trong mục Cài đặt của webapp — token chỉ lưu trên trình duyệt của bạn.
- **AcoustID** là phương án dự phòng cho phần tải file: webapp tạo vân tay âm thanh Chromaprint ngay trong trình duyệt rồi tra cứu qua AcoustID. Ghi âm micro ngoài môi trường ồn thì AudD vẫn là lựa chọn chính, vì AcoustID yếu hơn với âm thanh thu trực tiếp nhiều tạp âm.

![Mục Cài đặt của FindMusik: ô nhập API token AudD, mục chọn engine ưu tiên và ô nhập API key AcoustID](/images/posts/findmusik-cai-dat.png)

*Mục Cài đặt: nhập API token AudD và API key AcoustID của riêng bạn, chọn engine ưu tiên (để Tự động là dễ nhất) — token và key chỉ lưu trong localStorage trên trình duyệt của bạn, không qua máy chủ trung gian nào.*

Khi chưa có token nào, FindMusik chạy ở **chế độ Demo và luôn ghi nhãn Demo rõ ràng** trên kết quả mẫu, để không ai nhầm đó là kết quả nhận diện thật. Có token thật thì kết quả là kết quả thật.

## Vì sao mình làm FindMusik

Mình muốn một công cụ tìm tên bài hát mà người Việt không rành tiếng Anh cũng dùng được: tên dễ nhớ, dễ gõ, giao diện tiếng Việt, mở link là dùng ngay. FindMusik là một trong những "món" đầu tiên được nhúng vào nồi Lẩu Blog này — các dự án tiếp theo mình làm cũng sẽ được giới thiệu ở đây.
