---
title:
  vi: MCP Server tri thức mã nguồn local
---

## Bài toán

AI coding agent hay đoán vị trí code. Trên một monorepo ngân hàng 7 dịch vụ, việc đoán làm lãng phí context và tạo trích dẫn sai — và gửi mã nguồn ngân hàng độc quyền lên dịch vụ truy hồi cloud là điều không thể chấp nhận.

## Thiết kế

Một MCP server Python nhỏ gọn (~1,1k LOC trong 13 file) đánh chỉ mục toàn bộ repository vào hai kho local:

- **SQLite** — bảng symbol, chỉ mục toàn văn FTS5, và call graph (1.866 symbol, 3.261 cạnh từ parser Java)
- **Chroma** — vector embedding tính local qua Ollama (`nomic-embed-text`)

Năm tool MCP phục vụ truy hồi: `search_code`, `trace_flow`, `get_symbol`, `index_status`, `update_knowledge`. Tìm kiếm là **lai**: FTS5 bm25 ∪ vector top-k ∪ một bước cạnh call-graph, đã khử trùng lặp — keyword + ngữ nghĩa + cấu trúc là công thức hiệu quả. Mỗi kết quả mang `path:line` và đường dẫn tuyệt đối, nên agent không bao giờ phải đoán vị trí; quy tắc vận hành được ghi thẳng vào tài liệu: *LLM phía client chịu trách nhiệm giải thích, không được tự đoán vị trí code*.

## Local-first là một tính năng

Embedding và suy luận chạy trên máy trạm; không context repository nào rời khỏi máy trong vận hành bình thường. Với mã nguồn ngân hàng, đây không phải sở thích — đây là điều kiện khiến công cụ dùng được. Lợi ích phụ: eval chất lượng truy hồi có thể chạy liên tục trên chính codebase độc quyền mà không cần duyệt xử lý dữ liệu.

## Tăng dần theo hash nội dung

Indexer duyệt cây, hash nội dung file, và chỉ re-embed những gì thay đổi — re-index định kỳ hằng ngày ~700 file rất rẻ. Đường đọc là read-only tuyệt đối: không shell, không git, không ghi file; vùng ảnh hưởng lên codebase bằng không từ trong thiết kế.

## Điều tôi sẽ sửa tiếp

Một đợt tự audit hệ thống đã tìm ra các lỗ hổng thật: file `.env` từng bị đánh chỉ mục (một kho credential plaintext local — đã đặc tả loại trừ + purge), endpoint HTTP thiếu xác thực, và suy giảm âm thầm về FTS-only khi Ollama tắt. Tự tìm và ghi lại khiếm khuyết của chính mình là một tính năng, không phải điều xấu hổ.
