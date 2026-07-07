---
title:
  vi: Thiết kế ranh giới tin cậy DMZ
---

Khi ngân hàng phải gọi bạn qua internet công cộng còn core của bạn phải chỉ chạy trong LAN, câu hỏi kiến trúc không phải "làm sao nhận callback" — mà là **"tôi còn tin được gì sau khi máy ở biên bị xâm nhập?"**

## Topology

```
Ngân hàng (internet) ─▶ :443  gateway DMZ   (TLS, rate limit, inbox dedupe SQLite)
                          │  giao thức relay HMAC
                          ▼
                     :5001  core API        (chỉ bind LAN, firewall: chỉ IP gateway)
```

Gateway cố tình nhàm chán: kết thúc TLS, khử trùng lặp theo mã giao dịch của ngân hàng, và chuyển tiếp. Thiết kế thú vị nằm ở những gì nó **không** có.

## Quyết định: gateway không giữ bí mật nào

Phiên bản đầu giữ private key RSA của ngân hàng trên cả hai máy — gateway tự ký một số response. Đó là hai nơi khoá đối tác có thể rò rỉ, và nơi trong DMZ là nơi lộ nhiều hơn. Thiết kế cải tổ có đúng một câu mục tiêu: *backend là nơi duy nhất giữ khoá mật mã ngân hàng; gateway trở thành proxy trong suốt mỏng.*

Ràng buộc chuyển đổi: **không sót callback nào**. Nên rollout chạy theo giai đoạn với xác minh kép — trong lúc chuyển cả hai bên cùng verify, và chỉ sau khi các lô bằng chứng xác nhận tương đương thì crypto của gateway mới bị gỡ. Có thể đảo ngược ở mọi giai đoạn.

## Quyết định: xác thực bước nhảy, cả hai chiều

Bước gateway-về-core dùng giao thức HMAC-SHA256 tự thiết kế: `keyId.timestamp.nonce.body` cho request, `keyId.timestamp.body` cho response, từ điển xoay khoá với con trỏ khoá đang hoạt động, từ chối replay theo dung sai timestamp, và so sánh thời gian không đổi. Endpoint nội bộ của core bind chỉ trong LAN trên port riêng, firewall giới hạn theo IP gateway — tầng mạng và tầng giao thức thực thi ranh giới độc lập nhau.

## Quyết định: verify cả thứ spec cho phép bỏ

Spec ngân hàng cho phép bỏ qua verify chữ ký response. Chúng tôi vẫn làm; một lớp kiểm tra toàn vẹn bạn bỏ qua là một lỗ hổng toàn vẹn bạn tự chọn. Tài liệu thiết kế ghi đây là một trong sáu quyết định đã chốt kèm lý do — để kỹ sư kế tiếp thừa kế cái *vì sao*, không chỉ code.
