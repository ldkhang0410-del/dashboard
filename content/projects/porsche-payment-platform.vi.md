---
title:
  vi: Nền tảng thanh toán Porsche Bank
---

## Bài toán

Vận hành đại lý Porsche Việt Nam cần một cổng duy nhất để thu tiền qua ba kênh rất khác nhau — chuyển khoản QR (SePay), thanh toán thẻ hosted checkout (Vietcombank/NganLuong), và thu hộ qua tài khoản ảo (VietinBank) — cùng quy trình tài chính để duyệt, khớp lệnh và kiểm toán từng đồng tiền vào.

## Kiến trúc

Monolith ASP.NET Core (.NET 10) theo Clean Architecture với SPA React 18/TypeScript, triển khai trên Windows Server/IIS. Một dịch vụ relay riêng trong vùng DMZ nhận callback VietinBank qua giao thức HMAC xác thực hai chiều tự thiết kế, nên lớp biên hướng internet **không giữ bất kỳ bí mật ngân hàng nào**.

Backend dùng CQRS qua MediatR (~100 handler vertical-slice), với domain model giàu ngữ nghĩa ở trung tâm: entity `Payment` là máy trạng thái 10 trạng thái với setter private và các chuyển đổi có guard, **idempotent** — ngân hàng retry webhook sẽ là no-op từ trong thiết kế, không phải nhờ một câu if ai đó nhớ viết.

## Engine đối soát

Giao dịch ngân hàng đến hai lần (webhook + poll sao kê) và lộn xộn (nội dung chuyển khoản tự do). Bộ khớp lệnh chấm điểm ứng viên bằng các tín hiệu trọng số — mã tham chiếu, khớp đoạn chính xác, khớp số tiền, cửa sổ thời gian, số tiền xấp xỉ — và mã hoá thẳng chính sách rủi ro của đội tài chính:

- khớp chỉ theo số tiền **không bao giờ** tự map; luôn chuyển cho người duyệt
- dòng ghi nợ bị loại từ cấu trúc — giao dịch hoàn tiền không bao giờ khớp thành tiền vào
- thanh toán quá hạn có làn late-matched riêng thay vì mất dữ liệu âm thầm

## Điều gì khó

Spec ngân hàng Việt Nam mơ hồ, đôi khi tự mâu thuẫn. Quy tắc checksum file đối soát mâu thuẫn giữa các phần của spec; tôi xử lý bằng config toggle mặc định theo cột cụ thể hơn và đánh dấu chờ ngân hàng xác nhận trong UAT. Tương thích chữ ký với VietinBank được khẳng định **trùng từng byte với mẫu Python tham chiếu của ngân hàng** bằng test tự động.

## Những con số

~15,5k LOC backend, 437 test backend, 108 test frontend, ~20 bộ Playwright E2E, 39 migration EF Core, 3 tích hợp ngân hàng, 6+ background job, sổ tay song ngữ 24 chương.
