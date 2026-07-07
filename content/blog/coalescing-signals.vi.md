---
title:
  vi: Gộp tín hiệu — job tức thời không nhân đôi logic
---

Job đối soát chạy theo lịch. Rồi product hỏi: "khi webhook ngân hàng đến, việc khớp lệnh có thể xảy ra *ngay lập tức* thay vì đợi chu kỳ sau không?"

Câu trả lời dễ dãi là gọi thẳng logic khớp lệnh trong webhook handler. Câu trả lời đó sai hai lần: nó nhân đôi pipeline khớp lệnh thành hai đường code, và biến độ trễ ACK của webhook thành con tin của thời gian khớp lệnh — ngân hàng sẽ timeout và retry, và bạn vừa tự chế một máy khuếch đại retry.

## Pattern

Giữ job là chủ sở hữu duy nhất của việc khớp lệnh. Thêm một **tín hiệu** mà webhook có thể bắn:

```csharp
// SemaphoreSlim(initialCount: 0, maxCount: 1)
public void Kick()
{
    try { _signal.Release(); }
    catch (SemaphoreFullException) { /* đã có một lượt chạy trong hàng đợi — gộp */ }
}
```

Vòng lặp của job chờ semaphore *hoặc* lịch, cái nào đến trước. `maxCount: 1` là toàn bộ mánh khoé: một loạt năm mươi webhook trong hai giây chỉ release semaphore một lần — năm mươi tín hiệu gộp thành **tối đa một lượt chạy trong hàng đợi**, vì một lượt chạy đằng nào cũng nhìn thấy cả năm mươi dòng.

Runner dùng lại cùng scope và cùng distributed lock `sp_getapplock` của SQL Server với chu kỳ theo lịch, nên lượt chạy do tín hiệu kích không bao giờ đua với lượt chạy theo lịch.

## Vì sao tôi thích hình dạng này

- **Độ trễ** — khớp lệnh bắt đầu vài mili-giây sau khi webhook ACK, không phải vài phút sau.
- **Trách nhiệm đơn** — chỉ tồn tại đúng một hiện thực của việc khớp lệnh.
- **An toàn khi dồn dập** — việc gộp mang tính cấu trúc, không phải một debounce timer ai đó phải tinh chỉnh.
- **An toàn khi crash** — lock theo phiên; process chết sẽ nhả lock bằng chính việc ngắt kết nối.

Cú catch `SemaphoreFullException` trông đáng ngại khi review cho đến khi đọc comment: exception đó *chính là* cơ chế gộp hoạt động đúng thiết kế. Hãy ghi lại điều đó, nếu không kỹ sư tiếp theo sẽ "sửa" nó.
