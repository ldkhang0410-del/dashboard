---
title:
  vi: Lỗi một giây trong thu hồi JWT
---

JWT ngắn hạn vẫn cần một công tắc ngắt: logout, khoá tài khoản, đổi mật khẩu phải vô hiệu hoá những token còn hợp lệ về mặt mật mã thêm mười bốn phút nữa. Câu trả lời chuẩn là denylist — nhưng con bug thú vị nằm ở một toán tử so sánh duy nhất.

## Cơ chế

Thay vì lưu các token bị thu hồi, hãy lưu **mốc thu hồi theo từng user**: khi user logout, ghi `userId → now`. Ở mỗi request, so `iat` (issued-at) của token với mốc đó. Phát hành trước mốc → từ chối. Không lưu token, kiểm tra O(1), và một bản ghi thu hồi *mọi* token phát hành trước thời điểm đó trên mọi thiết bị.

## Bug điều kiện biên

`iat` của JWT có độ chính xác **giây**. Timestamp thu hồi có độ chính xác **mili-giây**. Giờ xét chuỗi sự kiện trong cùng một giây đồng hồ:

1. `12:00:00.200` — user logout → mốc = `12:00:00` (cắt về giây để so sánh)
2. `12:00:00.700` — chính user đó đăng nhập lại → token mới với `iat = 12:00:00`

Với `iat <= mốc`, token hợp lệ mới tinh bị từ chối — user vừa đăng nhập đã lập tức bị đăng xuất. Khó hiểu, không tái hiện được trong các test không vắt qua ranh giới giây, và chắc chắn sẽ xảy ra trong production.

Bản sửa là một ký tự: chỉ từ chối khi `iat < mốc`, chấp nhận token phát hành trong *cùng giây* với lần thu hồi. Đánh đổi được nêu tường minh: token phát hành cùng giây với logout sẽ sống sót — cửa sổ tấn công dưới một giây, so với một bug khoá nhầm người dùng hợp lệ lặp đi lặp lại. Đáng đổi, và đáng **viết ngay cạnh toán tử đó** để không ai "gia cố" ngược lại.

## Bài học tổng quát

Bất cứ khi nào hai timestamp khác độ chính xác gặp nhau ở một phép so sánh, sẽ có một trường hợp biên, và nó sẽ tìm đến bạn. Hãy gọi tên độ chính xác của từng timestamp trong phép so sánh, rồi quyết định từng trường hợp mất độ chính xác rơi về phía nào của ranh giới — một cách có chủ đích, trong comment.
