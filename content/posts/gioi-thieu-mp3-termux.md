---
title: "mp3 Termux — script tải nhạc MP3 trên điện thoại bằng một lệnh duy nhất"
date: 2026-12-06
description: "Muốn tải nhạc MP3 về điện thoại mà không cần cài app lạ? Script mp3 chạy trong Termux: dán link YouTube / SoundCloud là tải, có tìm kiếm, playlist, hàng đợi tải về và chọn chất lượng 128K–320K."
category: tool
image: "/images/posts/mp3-termux-thumbnail.jpg"
tags: ["mp3-termux", "termux", "tai-nhac", "yt-dlp", "android"]
---

Nghe được bài hay trên YouTube mà muốn lưu thành file MP3 về điện thoại để nghe offline thì thường phải cài thêm app không rõ nguồn gốc. **mp3 Termux** là script menu mình làm để giải quyết việc đó ngay trong Termux — không root, cài bằng một dòng lệnh, từ đó về sau chỉ cần gõ `mp3` là mở menu tải nhạc.

Trang giới thiệu và hướng dẫn đầy đủ: **https://khahdihdz.github.io/music-termux**

![Menu chính của script mp3 v1.3.0 chạy trong Termux giả lập: logo MP3, thư mục lưu nhạc, chất lượng 320K và đủ 11 mục chức năng](/images/posts/mp3-termux-menu.png)

*Menu chính của mp3 v1.3.0. Ảnh này mình chụp từ script thật chạy trong môi trường Termux giả lập (đường dẫn đúng chuẩn `/data/data/com.termux/...` của Termux trên Android), không phải ảnh vẽ lại.*

## Cài đặt chỉ một dòng

Mở Termux trên điện thoại, chạy một lần lệnh này:

```bash
termux-setup-storage
curl -fsSL https://raw.githubusercontent.com/khahdihdz/music-termux/main/install.sh | bash
```

Sau đó, ở bất kỳ thư mục nào, chỉ cần gõ:

```bash
mp3
```

Lần đầu mở, script sẽ hỏi ngôn ngữ — **Tiếng Việt hoặc English** — rồi nhớ lựa chọn đó cho mọi lần sau. Nhạc tải về được lưu ở thư mục Music của máy (`~/storage/music`), mở app nghe nhạc nào cũng thấy.

## mp3 Termux làm được gì

Phiên bản hiện tại là **v1.3.0**, menu gồm 11 mục:

- **Mục 1 — Tải nhạc theo link:** dán link YouTube (video, Shorts, playlist) hoặc SoundCloud, script tự nhận diện loại link, chỉ tải phần âm thanh và chuyển thẳng sang MP3 — không lưu file video, không để lại file rác.
- **Mục 2 — Hàng đợi tải về** *(mới ở v1.3.0)*: dán nhiều link trước rồi tải lần lượt sau. Hàng đợi được lưu lại nên thoát script mở lại vẫn còn; link tải xong tự xóa, link lỗi được giữ lại để thử lại, link trùng tự bị bỏ qua.
- **Mục 3 — Tìm kiếm trên YouTube:** gõ tên bài + ca sĩ, script hiện 10 kết quả để chọn, khỏi cần mở trình duyệt copy link.
- **Mục 4 — Tải playlist / album** theo link, bài nào lỗi thì bỏ qua và tải tiếp bài sau, cuối playlist báo rõ số bài thành công / thất bại.
- **Mục 5 — Chọn chất lượng MP3:** 128K / 192K / 320K / tốt nhất, mặc định 320K và được lưu lại.
- **Mục 6, 7 — Xem và mở thư mục nhạc đã tải** ngay trong menu.
- **Mục 8 — Kiểm tra / cài / cập nhật yt-dlp và ffmpeg**, hai công cụ mà script dùng ở bên dưới.
- **Mục 9, 10, 11 — Đổi ngôn ngữ, kiểm tra cập nhật và gỡ cài đặt.** Script tự kiểm tra phiên bản mới tối đa một lần mỗi ngày khi mở menu, có bản mới thì hỏi trước chứ không tự cập nhật lén. Gỡ bằng lệnh `go-mp3` cũng rất sạch: mặc định giữ lại nhạc đã tải.

![Màn hình Hàng đợi tải về trong Termux giả lập: 2 link đang chờ — một link YouTube và một link SoundCloud — sẵn sàng để tải tất cả lần lượt](/images/posts/mp3-termux-hang-doi.png)

*Hàng đợi tải về ở mục 2 — tính năng mới của v1.3.0: thêm nhiều link trước, bấm "Tải tất cả" là script tải lần lượt từng bài, cũng là ảnh chụp từ script thật trong Termux giả lập.*

Mỗi file MP3 tải về đều được nhúng sẵn metadata và ảnh bìa của bài hát, tên file được cắt gọn và làm sạch ký tự cấm để không lỗi trên Android.

## Một điểm cần nói rõ: Zing MP3 và NhacCuaTui không còn được hỗ trợ

Bản đầu tiên của script từng cố hỗ trợ Zing MP3 và NhacCuaTui, nhưng từ **v1.2.12** mình đã bỏ hẳn hai nguồn này vì thực tế không tải được: yt-dlp không có extractor cho NhacCuaTui, còn bài trên Zing MP3 thì chỉ dành cho tài khoản VIP. Nếu bạn dán link Zing / NCT vào mục 1, script sẽ báo rõ "không còn được hỗ trợ" và gợi ý tìm bài đó trên YouTube ở mục 3, thay vì văng ra một lỗi khó hiểu.

## Dùng bằng lệnh cũng được, không cần mở menu

```bash
mp3 <link>             # Tải ngay 1 link
mp3 --queue            # Xem hàng đợi tải về
mp3 --queue-add <link> # Thêm 1 link vào hàng đợi
mp3 --queue-download   # Tải tất cả trong hàng đợi
mp3 --update           # Cập nhật lên bản mới nhất
mp3 --version          # Xem phiên bản
```

## Vì sao mình làm script này

Mình nghe nhạc trên điện thoại là chính, và muốn một cách tải MP3 mà mình kiểm soát được hoàn toàn: mã nguồn mở (giấy phép MIT), chạy bằng yt-dlp + ffmpeg quen thuộc, không quảng cáo, không app trung gian. mp3 Termux là món **Nhúng Tool** tiếp theo lên Lẩu Blog — cài thử từ trang giới thiệu **https://khahdihdz.github.io/music-termux** rồi cho mình biết bạn tải bài đầu tiên là bài gì nhé. Nhạc tải về thuộc quyền của nghệ sĩ và nền tảng phát hành, hãy chỉ tải để nghe cá nhân thôi.
