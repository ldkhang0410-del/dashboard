---
title:
  vi: Gateway DMZ nhận callback VietinBank
---

## Bài toán

VietinBank đẩy thông báo thanh toán qua internet công cộng, nhưng cổng ngân hàng lõi phải chỉ chạy trong LAN. Phải có thứ gì đó đứng trong DMZ — và mọi thứ trong DMZ nên được giả định là có thể bị xâm nhập.

## Thiết kế

Một dịch vụ relay mỏng ở biên hướng internet: kết thúc TLS, rate limiting, và hộp thư dedupe `transId` bằng SQLite. Mọi thứ nó chuyển tiếp về core đi qua giao thức **HMAC-SHA256 xác thực hai chiều** tự thiết kế:

- chữ ký request trên `keyId.timestamp.nonce.body`, response trên `keyId.timestamp.body`
- từ điển xoay khoá theo key-ID với `ActiveKeyId`, xoay khoá không cần downtime
- guard chống replay theo dung sai timestamp và `CryptographicOperations.FixedTimeEquals` để so sánh thời gian không đổi
- backend bind endpoint nội bộ vào port chỉ trong LAN, firewall giới hạn theo IP của gateway

## Cải tổ bảo mật

Ban đầu gateway cũng giữ khoá RSA của ngân hàng — hai bản sao của một private key đối tác nghĩa là gấp đôi bề mặt rò rỉ. Tôi viết và thực thi thiết kế hợp nhất: backend trở thành nơi **duy nhất** giữ khoá ngân hàng, gateway trở thành proxy trong suốt không giữ bí mật. Việc chuyển đổi chạy theo giai đoạn với **xác minh kép** (cả hai bên cùng verify trong lúc chuyển) để không sót callback nào, và tài liệu thiết kế ghi lại sáu quyết định đã chốt kèm lý do — bao gồm việc chủ động verify chữ ký response dù spec ngân hàng cho phép bỏ qua.

## Idempotency ba lớp

Thông báo trùng lặp được xử lý ở biên (hộp thư dedupe SQLite), ở tầng lưu trữ (khoá tự nhiên duy nhất `BankRef = VTB-<transId>`), và trong domain (`MarkPaid` là no-op khi đã ở trạng thái cuối). Một lớp kiểm tra mong manh là một bug chờ ngày xảy ra; ba lớp mới là thiết kế.
