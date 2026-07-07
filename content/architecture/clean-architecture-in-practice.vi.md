---
title:
  vi: Clean Architecture xứng đáng với chi phí của nó
---

Clean Architecture thường được rao bán như một sơ đồ. Thứ nó thực sự mang lại — khi được thực thi nghiêm túc — là khả năng đặt phần logic nguy hiểm nhất của bạn vào nơi không gì chạm tới được.

## Phân lớp, cụ thể

Bốn project với phụ thuộc chỉ hướng vào trong:

| Lớp | Chứa | Phụ thuộc |
|---|---|---|
| Domain | entity, enum, máy trạng thái | không gì cả |
| Application | ~100 handler CQRS, 50+ interface, validation, **logic giao thức thuần** | Domain |
| Infrastructure | EF Core, client ngân hàng, crypto, job, lock | Application |
| API | controller (chỉ dispatch), pipeline middleware | tất cả |

Hai quyết định quan trọng hơn cả sơ đồ:

**Domain giàu ngữ nghĩa, không anemic.** Entity `Payment` là máy trạng thái 10 trạng thái với setter private và factory tĩnh. Chuyển đổi bất hợp lệ là không thể biểu diễn; chuyển đổi idempotent là bảo đảm của chính entity. Handler chỉ điều phối — không bao giờ sửa trạng thái trực tiếp.

**Logic giao thức thuần và nằm ở Application.** Parser file đối soát ngân hàng — đoạn code dễ sai theo những cách đắt đỏ nhất — không làm I/O nào. Nó nhận chuỗi, trả kết quả có kiểu, và được test với fixture bao gồm cả mẫu tham chiếu của chính ngân hàng. Infrastructure đưa file cho nó; parser không bao giờ biết.

## Nơi các lớp trả tiền thuê

- Test đối chiếu crypto liên ngôn ngữ (C# với mẫu Python của ngân hàng) tồn tại được *vì* logic ký là một module thuần không dính HTTP client.
- Chứng thư ngân hàng thay nóng hoạt động vì việc verify phụ thuộc vào một interface mà hiện thực của nó nạp lại từ live settings.
- 437 test backend chạy nhanh vì phần việc nặng test được mà không cần database.

## Nơi tôi cố ý đi chệch

Không nghi thức repository-per-entity, không behavior MediatR ngoài validation, cache trong bộ nhớ sau interface kèm ghi chú "đổi sang Redis khi chạy đa instance". Chọn hạ tầng khớp với triển khai thực tế (một instance, IIS) thay vì chạy theo mốt cũng là một quyết định kiến trúc — có lẽ là quyết định quan trọng nhất.
