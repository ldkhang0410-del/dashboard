---
title:
  vi: Idempotency theo từng lớp
---

Ngân hàng sẽ retry. Mạng sẽ nhân đôi gói tin. Poller sẽ chồng lấn với webhook. Nếu hệ thống thanh toán của bạn coi "cùng một giao dịch đến hai lần" là trường hợp hiếm, nó sẽ làm hỏng trạng thái tiền — câu hỏi chỉ là khi nào.

Cách sửa thực sự đứng vững trong production không phải là một lớp kiểm tra idempotency. Mà là **cùng một bảo đảm được hiện thực ở ba lớp độc lập**, để bất kỳ lớp nào hỏng vẫn còn hai lớp đứng vững.

## Lớp 1 — biên

Gateway DMZ giữ một inbox SQLite theo `transId` của ngân hàng. Callback trùng được trả lời từ inbox và không bao giờ chuyển tiếp lại. Rẻ, và nó hấp thụ các cơn bão retry của chính ngân hàng trước khi chạm vào core.

## Lớp 2 — lưu trữ

Mọi giao dịch được upsert theo **khoá tự nhiên** (`BankRef = VTB-<transId>`, ràng buộc unique trong database). Đường webhook và đường poll sao kê đi qua một mapper chung, nên cả hai kênh tạo ra các dòng giống hệt nhau — retry hay chồng lấn kênh sẽ va vào khoá thay vì insert hai lần.

## Lớp 3 — domain

Máy trạng thái `Payment` biến các chuyển đổi cuối thành no-op: gọi `MarkPaid` trên một thanh toán đã thanh toán sẽ không làm gì cả, một cách có chủ đích, kèm comment trong code giải thích rằng chính điều này khiến notify retry an toàn. Bảo đảm nằm trong kiểu dữ liệu, không nằm ở kỷ luật của người gọi.

## Vì sao ba lớp mà không phải một

Mỗi lớp có một kiểu hỏng riêng: inbox ở biên có thể bị vượt qua khi operator replay thủ công, unique index không bảo vệ chuyển trạng thái trong bộ nhớ, no-op trong domain không chặn side effect trùng lặp ở đầu pipeline. Riêng lẻ, mỗi lớp là phòng thủ một phần; xếp chồng, các kiểu hỏng không giao nhau.

Quy tắc tôi mang đi khắp nơi: **idempotency là thuộc tính của cả đường đi, nên phải được thực thi tại mọi ranh giới tin cậy trên đường đi đó.** Một lớp kiểm tra là chi tiết cài đặt. Ba lớp mới là thiết kế.
