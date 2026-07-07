---
title:
  vi: Pipeline worker Kafka không race condition
---

Một pipeline nhiều giai đoạn — kiểm tra nguyên bản, ghim IPFS, đăng ký on-chain — có ba tính chất phải làm đúng cùng lúc: các giai đoạn scale độc lập, message sống sót qua crash, và các worker song song không bao giờ làm hỏng trạng thái chung. Đây là hình dạng đã hoạt động, viết bằng Go.

## Consumer group theo từng giai đoạn, không phải fan-out goroutine

Thiết kế lười là một consumer group và một worker pool trong process. Nó chạy được cho đến khi một giai đoạn (xác nhận blockchain, luôn luôn là nó) thành nút cổ chai và kéo throughput của mọi giai đoạn khác xuống theo.

Thay vào đó, mỗi giai đoạn có **consumer group riêng** (`groupID = base + "-" + stage`) và pool kích thước độc lập. Cơ chế rebalance partition của Kafka khi đó cân bằng tải từng giai đoạn giữa các process một cách riêng biệt — scale giai đoạn chậm nghĩa là tăng một con số, không phải tái kiến trúc.

## At-least-once nghĩa là commit muộn

Auto-commit xác nhận những message bạn chưa xử lý; crash giữa commit và hoàn tất sẽ mất việc âm thầm. Pipeline tắt auto-commit (`CommitInterval: 0`) và chỉ commit **sau khi handler trả về thành công**. Cái giá là có thể bị giao lại message — không sao, vì tầng trạng thái được xây cho việc đó.

## Chuyển trạng thái compare-and-swap

Message giao lại và worker song song cùng tấn công một bất biến: mỗi chuyển trạng thái phải xảy ra đúng một lần. Mọi chuyển đổi là một update có điều kiện:

```go
filter := bson.M{"ip_id": id, "status": expectedOldStatus}
res, _ := coll.UpdateOne(ctx, filter, update)
if res.MatchedCount == 0 {
    return ErrStateChanged // bên khác đã thắng — bỏ, đừng retry
}
```

Filter khớp trạng thái *cũ* kỳ vọng; `MatchedCount == 0` nghĩa là worker khác đã di chuyển tài liệu, và worker này vứt phần việc đã cũ của mình. Đó là optimistic concurrency không cần trường version — hợp lệ ở đây vì mỗi chuyển đổi chỉ có đúng một giai đoạn được phép ghi. Biết *vì sao* nó an toàn (và nó sẽ vỡ ở đâu khi có nhiều bên ghi) là khác biệt giữa một pattern và một cargo cult.

## Shutdown là một phần của pipeline

Signal → huỷ context → xả worker pool (`WaitGroup`) → teardown song song Kafka/DB/HTTP trong giới hạn timeout. Message đang bay hoặc hoàn tất và commit, hoặc được giao lại cho process kế tiếp — không bao giờ áp dụng nửa vời.
