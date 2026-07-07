---
title:
  vi: CTI — Công chứng sở hữu trí tuệ trên blockchain
---

## Bài toán

Người dùng nộp tài sản sở hữu trí tuệ (tác phẩm, nhãn hiệu, tài liệu dạng bằng sáng chế). Hệ thống phải kiểm định tính nguyên bản qua một dịch vụ AI bên ngoài, tuỳ trường hợp chuyển qua duyệt admin, ghim nội dung lên IPFS, và đăng ký hoặc cấp phép IP trên Ethereum — mà không bao giờ giữ private key của người dùng.

## Pipeline

Một vòng đời 11 trạng thái vận hành tất cả: `nộp → kiểm tra nguyên bản → (tự duyệt | tự từ chối | admin duyệt) → ghim IPFS → đăng ký on-chain`. Ba giai đoạn chạy bằng Kafka dưới dạng **worker pool kích thước độc lập, mỗi giai đoạn một consumer group riêng** — song song cân bằng tải thực sự giữa các process, không chỉ fan-out goroutine trong process. Offset được commit thủ công chỉ sau khi logic nghiệp vụ thành công, cho ngữ nghĩa at-least-once.

Các worker chạy đua trên cùng một tài sản sẽ làm hỏng vòng đời, nên mọi chuyển trạng thái là một **update MongoDB có guard kiểu compare-and-swap**: filter khớp cả ID tài liệu lẫn trạng thái cũ kỳ vọng, và `MatchedCount` bằng 0 nghĩa là bên khác đã thắng — cơ chế optimistic-concurrency tự chế áp dụng trên sáu phương thức chuyển đổi.

## Luồng blockchain non-custodial

Mua license chạy theo chuẩn bị → ký → gửi: backend dựng payload giao dịch EIP-1559 (kèm ước lượng gas), người dùng ký phía client bằng ví của họ, backend gửi và poll đến khi hoàn tất. Đăng nhập bằng ví dùng khôi phục khoá công khai ECDSA của go-ethereum với cửa sổ chống replay theo timestamp.

## Lớp xác thực

Chín biến thể ký JWT (HS/RS/ES × 256/384/512) sau một factory theo cấu hình, với validator type-assert phương thức ký cụ thể trước khi tin header `alg` — phòng thủ tường minh trước tấn công algorithm-confusion. Phiên chỉ lưu JWT ID với TTL index MongoDB: kiểm tra thu hồi tức thì với dung lượng ít hơn ~70-80% so với lưu toàn bộ token.

## Ghi chú trung thực

Repo được bàn giao không có test tự động — khoảng cách lớn nhất giữa công việc này và mức sở hữu độ tin cậy staff-level, và là điều đầu tiên tôi sẽ sửa nếu có thêm thời gian. Tôi biết chính xác nợ kỹ thuật nằm ở đâu — đó đã là một nửa trận đánh.
