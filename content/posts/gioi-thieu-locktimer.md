---
title: "LockTimer — app hẹn giờ tự khóa màn hình Android, không quảng cáo, không tài khoản"
date: 2026-12-07
description: "Muốn điện thoại tự khóa sau 15 phút để đi ngủ, cho con xem có chừng mực hay đơn giản là bớt lướt khuya? LockTimer đếm ngược 5 phút đến 2 giờ (hoặc tùy chỉnh), hết giờ là khóa màn hình — chạy foreground service + báo thức chính xác nên đúng giờ kể cả khi tắt màn hình, tự khôi phục sau khi khởi động lại máy."
category: tool
image: "/images/posts/locktimer-thumbnail.jpg"
tags: ["locktimer", "android", "khoa-man-hinh", "hen-gio", "kotlin", "compose"]
source: "LockTimer"
sourceUrl: "https://khahdihdz.github.io/LockTimer"
---

Nghe nhạc, xem video hay đọc truyện trước khi ngủ rồi ngủ quên, điện thoại cứ sáng màn hình tới sáng — hoặc muốn cho mình một giới hạn rõ ràng kiểu "15 phút nữa là khóa máy" — thì **LockTimer** là app mình làm để giải quyết đúng việc đó: hẹn một khoảng thời gian, hết giờ là máy **tự động khóa màn hình**.

Trang giới thiệu chính thức: **https://khahdihdz.github.io/LockTimer**

Tải bản mới nhất: **https://github.com/khahdihdz/LockTimer/releases/latest** — bản hiện tại trên GitHub Releases là **v1.3.6**.

## LockTimer làm được gì

App Android native viết bằng **Kotlin + Jetpack Compose**, giao diện **tiếng Việt và tiếng Anh**, làm một việc duy nhất và làm cho chắc:

- **Chọn nhanh 5 / 15 / 30 phút, 1 giờ, 2 giờ** hoặc **nhập số phút tùy chỉnh** theo ý bạn.
- **Đồng hồ đếm ngược dạng vòng tròn tiến trình**, hiển thị dạng `mm:ss` / `h:mm:ss`, kèm thông báo cho thấy thời gian còn lại.
- **Hết giờ là khóa màn hình ngay** bằng `DevicePolicyManager.lockNow()` qua quyền Device Admin mà bạn tự cấp.
- **Hủy bất cứ lúc nào:** bấm dừng là app xóa luôn đếm ngược, báo thức dự phòng và thông báo đang chạy.
- **Không quảng cáo, không tài khoản, không đăng ký, không thuê bao.** Không có SDK quảng cáo, không banner, không AdMob — trang giới thiệu của app ghi rõ điều này và mã nguồn mở công khai để ai cũng kiểm tra được.

## Vì sao hẹn giờ của LockTimer không bị "trôi" giờ

Đây là phần kỹ thuật mình chăm nhất, vì hẹn giờ khóa máy mà lệch vài phút, hoặc máy ngủ quên không khóa, thì coi như hỏng việc. LockTimer không đếm kiểu trừ dần từng giây rồi cầu may, nó dùng **thời điểm kết thúc tuyệt đối** đã lưu lại:

- **Foreground service** chạy đếm ngược và tự khóa đúng thời điểm kết thúc trong chính tiến trình của nó — đây là đường khóa chính từ v1.1.0.
- **Báo thức chính xác dự phòng:** `setExactAndAllowWhileIdle()` đặt tại đúng thời điểm kết thúc, đếm dựa trên absolute time nên **không trôi giờ khi máy rơi vào Doze**.
- **Sống sót qua reboot:** nếu máy khởi động lại giữa lúc đang đếm, app tự khôi phục lại đếm ngược từ thời điểm kết thúc đã lưu, tái lập lại service và báo thức.

Nhờ vậy app vẫn khóa đúng giờ kể cả khi bạn đã tắt màn hình, để app ở background, hay máy vừa restart xong.

## Chỉ 3 bước là dùng được

1. **Chọn thời lượng** — chạm một mức có sẵn hoặc nhập số phút tùy chỉnh.
2. **Cấp quyền cần thiết** — lần đầu bấm "Bắt đầu", app sẽ mở sẵn màn hình cấp quyền tương ứng cho bạn.
3. **Bắt đầu đếm ngược** — LockTimer chạy ở background và khóa màn hình đúng giờ đã hẹn. Muốn đổi ý thì bấm hủy lúc nào cũng được.

## LockTimer cần những quyền gì — và vì sao

App xin đúng những quyền phục vụ việc khóa máy đúng giờ, không hơn:

- **Device Admin** — *bắt buộc và là quyền quan trọng nhất.* Android quy định chỉ app có quyền này mới khóa được màn hình; LockTimer chỉ dùng nó cho đúng hành động `lockNow()`, không dùng vào việc khác.
- **Thông báo (Notifications)** — để hiện đếm ngược còn lại, Android 13+ mới cần cấp riêng.
- **Báo thức chính xác (Exact alarms)** — để đặt báo thức dự phòng đúng giờ, Android 12+.
- **Miễn trừ tối ưu pin** — để hệ thống không trì hoãn service chạy nền. App sẽ gợi ý mở đúng màn hình Cài đặt tương ứng khi cần.

Quyền Internet duy nhất được dùng để **kiểm tra bản cập nhật từ GitHub Releases** và hiện thông báo cập nhật ngay trong app khi có APK mới — không dùng để quảng cáo hay theo dõi.

## Nếu máy không khóa khi hết giờ thì sao

Đây là lỗi thực tế hay gặp nhất, và nguyên nhân thường không nằm ở app mà ở ROM của hãng:

- **Xiaomi / MIUI / HyperOS, OPPO / ColorOS, vivo / OriginOS:** vào *Cài đặt → Ứng dụng → LockTimer*, bật **Khởi chạy tự động (Autostart)** và đặt hoạt động nền / pin là **Không hạn chế**. Các ROM này rất hay tắt cả alarm lẫn service của app không nằm trong danh sách trắng.
- Kiểm tra mục **"Alarms & reminders" (Báo thức & lời nhắc)** đã được cấp cho LockTimer ở *Cài đặt → Ứng dụng → Quyền đặc biệt* (Android 12+).
- Nếu đã bỏ qua lúc đầu, cấp lại **miễn trừ tối ưu pin** ở *Cài đặt → Ứng dụng → LockTimer → Pin → Không hạn chế*.

Hướng dẫn xử lý chi tiết kèm cả cách lấy log `LockTimer` bằng `adb logcat` để xem đường kích hoạt nào đã bắn, mình để đầy đủ trong README của repo.

## Tải và mã nguồn

- **Trang giới thiệu:** https://khahdihdz.github.io/LockTimer
- **Tải APK:** vào mục Releases trên GitHub và tải file `LockTimer-<version>.apk` của bản mới nhất (hiện là v1.3.6).
- **Mã nguồn:** https://github.com/khahdihdz/LockTimer — phát hành theo **giấy phép MIT**, bản quyền © 2026 khahdihdz. Bạn được tự do dùng, sửa và phân phối lại theo điều kiện của MIT, chỉ cần giữ nguyên dòng bản quyền.
- Tự build từ mã nguồn cũng được: `./gradlew :app:assembleDebug` cho bản debug, `./gradlew :app:assembleRelease` cho bản release — cả hai đều không quảng cáo.

## Vì sao mình làm LockTimer

Mình muốn một cái hẹn giờ khóa máy thật đơn giản: không tài khoản, không quảng cáo, không cài đặt rườm rà, chọn thời lượng là xong, và quan trọng nhất là **khóa đúng giờ** kể cả khi màn hình đã tắt hay máy vừa khởi động lại. LockTimer là món **Nhúng Tool** mới nhất lên Lẩu Blog — cài thử từ trang giới thiệu **https://khahdihdz.github.io/LockTimer** rồi cho mình biết bạn hay hẹn bao nhiêu phút trước khi đi ngủ nhé.
