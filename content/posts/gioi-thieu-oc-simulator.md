---
title: "OC Simulator — game giả lập ép xung máy tính bằng công thức thật, chơi ngay trên trình duyệt"
date: 2026-12-05
description: "Đẩy CPU lên 5 GHz có khó không? OC Simulator cho bạn ép xung CPU, GPU, RAM theo đúng nguyên lý thật — Vdroop, LLC, Silicon Lottery, throttle nhiệt — với stress test, benchmark, cửa hàng 31 linh kiện và cả nghề build máy thuê."
category: game
image: "/images/posts/oc-simulator-thumbnail.jpg"
tags: ["oc-simulator", "ep-xung", "game", "gia-lap", "pc"]
---

Bạn có dám đẩy CPU lên 5.8 GHz không? **OC Simulator** là game giả lập ép xung máy tính mình làm, chạy ngay trên trình duyệt — không cần cài đặt, mở link là vào xưởng ép xung của riêng bạn.

Địa chỉ chơi thử: **https://oc-sim.vercel.app**

![Bảng điều khiển HWMonitor trong OC Simulator: xưởng ép xung với i3-10100F, GT 1030, nhiệt CPU 33°C, xung 3600 MHz và Vcore thực 1.020V](/images/posts/oc-sim-dashboard.jpg)

*Bảng điều khiển HWMonitor ngay khi vào game: xưởng ép xung của bạn với dàn máy khởi đầu i3-10100F / GT 1030 / DDR4 8GB, nhiệt độ, xung và Vcore đều xem trực tiếp.*

## OC Simulator chơi như thế nào

Bạn bắt đầu với dàn máy cơ bản **Intel Core i3-10100F / GT 1030 / DDR4 8GB** và **2.000.000 ₫** trong tay. Từ đó, vòng lặp của game rất quen với dân ép xung thật:

1. Tăng **Multiplier** từng nấc nhỏ để nâng xung CPU.
2. Chạy **Stress Test** 10 giây, rồi 30–60 giây để kiểm tra ổn định.
3. Nếu crash thì tăng **Vcore** thêm +0.01V, hoặc tăng **LLC** để bù Vdroop trước.
4. Chạy **Benchmark** để ghi điểm, kiếm tiền và XP.
5. Dùng tiền đó mua linh kiện tốt hơn ở cửa hàng rồi ép tiếp.

Cứ thế leo rank từ **Nghiệp Dư** lên **Huyền Thoại Ép Xung**.

![Tab Stress Test trong OC Simulator với các mức thời lượng 10, 30, 60 giây, biểu đồ trực tiếp và mục kiểm tra trước khi test](/images/posts/oc-sim-stress-test.jpg)

*Tab Stress Test: chọn thời lượng 10/30/60 giây, biểu đồ nhiệt — xung — Vcore vẽ trực tiếp khi test chạy, và ngay bên dưới là mục "Kiểm tra trước khi test" dự đoán kết quả trước khi bạn bấm Bắt đầu.*

## Vì sao game này dùng công thức thật

Đây là phần mình chăm chút nhất. OC Simulator không cộng điểm kiểu ngẫu nhiên, nó mô phỏng đúng các nguyên lý ép xung ngoài đời:

- **Công suất** tính theo `P = TDP × (f/f0) × (V/V0)²` — tăng volt thì điện ăn và nhiệt tăng theo cấp số nhân, không phải cộng tuyến tính.
- **Vdroop và LLC (Load-Line Calibration):** Vcore bạn đặt trong BIOS sẽ tụt khi vào tải. LLC mức thấp tụt nhiều, mức cao ổn định hơn nhưng nóng hơn và dễ vọt volt khi xả tải.

![Tab Ép Xung — BIOS Setup trong OC Simulator: CPU Multiplier ×36, BCLK 100 MHz, Vcore 1.080V và Power Limit PL2 117W, PL1 91W](/images/posts/oc-sim-bios.jpg)

*Tab Ép Xung — BIOS Setup: Multiplier ×36, BCLK 100 MHz, Vcore 1.080V, Power Limit PL2 117W / PL1 91W. Mainboard H510M giới hạn BCLK tối đa 103 MHz và Vcore tối đa 1.30V — muốn đi xa hơn phải nâng cấp mainboard, đúng như ngoài đời.*
- **Silicon Lottery:** mỗi con CPU có chất lượng silicon ngẫu nhiên từ 70–100. Cùng một mẫu CPU, silicon 90+ cần ít volt hơn hẳn silicon 70 cho cùng một mức xung. Chạy Benchmark một lần là lộ chỉ số silicon thật.
- **Nhiệt độ và throttle:** TjMax là 100°C, nhưng qua 85°C là CPU đã bắt đầu throttle — xung thực thấp hơn xung đặt, điểm benchmark tụt dù con số trên giấy nhìn rất đẹp. Giữ Vcore dưới 1.35V là vùng an toàn để chạy lâu dài; trên 1.45V độ bền CPU tụt rất nhanh vì electromigration.
- **Nguồn PSU:** hệ thống ăn trên 95% công suất PSU là có nguy cơ sập nguồn giữa lúc test, nên dân ép xung thật luôn chừa PSU dư khoảng 20%.

Crash trong game không đáng sợ: màn hình xanh luôn kèm phân tích nguyên nhân và nút sửa một chạm, để bạn hiểu mình sai ở volt, nhiệt, Power Limit hay RAM.

## Trong game có gì

- **Bảng điều khiển kiểu HWMonitor:** nhiệt CPU/GPU, xung hiệu dụng, Vcore đặt/thực, Vdroop, công suất toàn hệ và FPS ước tính ở 1080p, cập nhật trực tiếp.
- **Stress Test** với biểu đồ thời gian thực theo dõi nhiệt, xung, Vcore thực và công suất.
- **Benchmark** chấm điểm từ xung CPU hiệu dụng, xung GPU, tốc độ RAM và mức throttle nhiệt — vượt kỷ lục cá nhân là có thưởng tiền.
- **Cửa hàng 31 linh kiện** và **Kho linh kiện:** mua, lắp, bán lại hoặc trao đổi bù tiền theo giá trị thật dựa trên độ bền. Hình case trong game vẽ đúng linh kiện bạn đang lắp — đổi tản tháp khí, AIO/custom loop hay LN2 là hình máy đổi theo, quạt quay nhanh hơn khi test, ánh sáng case chuyển xanh → vàng → đỏ khi CPU nóng dần.
- **Hệ thống gợi ý ép xung:** panel Gợi Ý chỉ ra bước tiếp theo nên làm, kiểm tra trước khi test và dự đoán PASS / RISK / CERTAIN CRASH, kèm nút áp dụng một chạm. Người mới chưa từng ép xung cũng chơi được.
- **Nhiệm vụ, giải đấu và thành tích** để có mục tiêu leo lâu dài, ngoài việc tự phá kỷ lục benchmark của chính mình.
- **Tab Dịch Vụ — build máy và ép xung thuê:** nhận việc cho khách tìm tới xưởng. Khách mới ít vốn có thể nhận việc **Khởi nghiệp**: khách mang máy của họ tới, chỉ thuê ép xung/tối ưu hoặc tra keo tản nhiệt và vệ sinh — không cần mua linh kiện, không tốn tiền ứng trước, thù lao 200.000–800.000 ₫ mỗi việc. Uy tín càng cao, khách build máy lớn càng nhiều; giao trễ hạn thì mất uy tín và phải bồi thường.

![Tab Dịch Vụ trong OC Simulator: danh sách khách đang chờ với ngân sách linh kiện, thù lao, yêu cầu Benchmark và xung CPU mục tiêu](/images/posts/oc-sim-dich-vu.jpg)

*Tab Dịch Vụ: khách đang chờ với ngân sách linh kiện, thù lao, yêu cầu điểm Benchmark và xung CPU mục tiêu ghi rõ từng người — nhận việc nào, ứng tiền bao nhiêu là tính được ngay.*

Game còn cài được như một app (**PWA**) vào điện thoại hoặc máy tính, chơi offline được sau lần mở đầu tiên, giao diện tiếng Việt hoàn toàn.

## Vì sao mình làm OC Simulator

Ép xung thật thì tốn kém và rủi ro — vẩy tay quá volt là đi luôn con CPU. Mình làm OC Simulator để ai tò mò về ép xung cũng thử được cảm giác dò volt từng 0.001V, hồi hộp chờ stress test qua 60 giây, rồi vỡ òa khi benchmark phá kỷ lục — mà không tốn một đồng linh kiện nào. Đồng thời, ai sắp ép máy thật cũng có chỗ tập và hiểu trước Vdroop, LLC và Silicon Lottery là gì.

Đây là món **Nhúng Game** đầu tiên lên Lẩu Blog. Chơi thử tại **https://oc-sim.vercel.app** rồi cho mình biết bạn đẩy được lên bao nhiêu GHz nhé.
