import type { LocalizedString } from '@/lib/types';

export type ExperienceEntry = {
  role: LocalizedString;
  org: string;
  period: string; // TODO: user should verify exact dates
  summary: LocalizedString;
  bullets: LocalizedString[];
  tech: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: {
      en: 'Lead Backend Engineer — Porsche Bank payment platform',
      vi: 'Kỹ sư Backend chính — Nền tảng thanh toán Porsche Bank',
    },
    org: 'InsightX Co., Ltd',
    period: '04/2026 – 07/2026',
    summary: {
      en: 'Primary engineer (~88% of commits) on a production-shaped banking portal for Porsche Vietnam dealer operations — payment collection, finance review workflows, and multi-engine bank reconciliation.',
      vi: 'Kỹ sư chính (~88% commit) của cổng ngân hàng nội bộ phục vụ vận hành đại lý Porsche Việt Nam — thu hộ thanh toán, quy trình duyệt tài chính và đối soát đa ngân hàng.',
    },
    bullets: [
      {
        en: 'Integrated three Vietnamese banking gateways (VietinBank, Vietcombank/NganLuong, SePay) covering QR transfer, hosted card checkout, virtual-account bill collection, statement polling, and daily settlement-file exchange.',
        vi: 'Tích hợp ba cổng ngân hàng Việt Nam (VietinBank, Vietcombank/NganLuong, SePay): chuyển khoản QR, thanh toán thẻ, thu hộ tài khoản ảo, poll sao kê và trao đổi file đối soát hằng ngày.',
      },
      {
        en: 'Implemented VietinBank’s RSA-signed protocol end-to-end (six message types) with hot-swappable certificates, verified byte-identical to the bank’s reference Python sample in automated tests.',
        vi: 'Hiện thực trọn vẹn giao thức ký RSA của VietinBank (6 loại thông điệp) với chứng thư thay nóng, được kiểm chứng trùng khớp từng byte với mẫu Python tham chiếu của ngân hàng bằng test tự động.',
      },
      {
        en: 'Built a weighted-score reconciliation engine with finance-risk controls: amount-only matches never auto-map, debits never match as income, low-confidence candidates route to human review.',
        vi: 'Xây dựng engine đối soát chấm điểm trọng số với kiểm soát rủi ro tài chính: khớp chỉ theo số tiền không bao giờ tự map, giao dịch ghi nợ không bao giờ khớp thành tiền vào, các ứng viên độ tin cậy thấp được chuyển cho người duyệt.',
      },
      {
        en: 'Made idempotency a pervasive design principle: idempotent domain state transitions, natural-key upserts unifying webhook and polling ingestion, coalesced job signals, idempotent SQL migration scripts.',
        vi: 'Đưa idempotency thành nguyên tắc thiết kế xuyên suốt: chuyển trạng thái domain idempotent, upsert theo khoá tự nhiên hợp nhất webhook và polling, gộp tín hiệu job, script SQL migration idempotent.',
      },
      {
        en: 'Led application security: JWT rotation/revocation with a documented boundary-condition fix, 3-layer RBAC (29 permissions), rate limiting, constant-time HMAC comparison, replay protection, and log redaction of banking data.',
        vi: 'Phụ trách bảo mật ứng dụng: xoay/thu hồi JWT với bản vá điều kiện biên được tài liệu hoá, RBAC 3 lớp (29 quyền), rate limiting, so sánh HMAC thời gian không đổi, chống replay và che dữ liệu ngân hàng trong log.',
      },
      {
        en: 'Shipped with 545+ automated tests (437 backend xUnit + 108 frontend Vitest + ~20 Playwright suites), PowerShell/IIS deployment automation, and a 24-chapter bilingual engineering handbook.',
        vi: 'Bàn giao với hơn 545 test tự động (437 xUnit backend + 108 Vitest frontend + ~20 bộ Playwright), tự động hoá triển khai PowerShell/IIS và bộ tài liệu kỹ thuật song ngữ 24 chương.',
      },
    ],
    tech: ['.NET 10', 'EF Core 9', 'SQL Server', 'MediatR', 'React 18', 'TypeScript', 'Playwright', 'IIS'],
  },
  {
    role: {
      en: 'Backend Engineer — CTI blockchain IP platform',
      vi: 'Kỹ sư Backend — Nền tảng sở hữu trí tuệ blockchain CTI',
    },
    org: 'InsightX Co., Ltd',
    period: '2025 – 2026', // TODO: verify exact dates
    summary: {
      en: 'Go backend for IP registration, AI originality verification, and blockchain-notarized licensing on Ethereum (Sepolia), integrating MongoDB, Kafka, S3, IPFS, and an external smart-contract microservice.',
      vi: 'Backend Go cho đăng ký sở hữu trí tuệ, kiểm định tính nguyên bản bằng AI và cấp phép công chứng blockchain trên Ethereum (Sepolia), tích hợp MongoDB, Kafka, S3, IPFS và microservice smart-contract bên ngoài.',
    },
    bullets: [
      {
        en: 'Built a configurable Kafka worker pool — three independently-sized stage pools with dedicated per-stage consumer groups — processing an 11-state IP-registration pipeline with at-least-once semantics via manual offset commits.',
        vi: 'Xây dựng worker pool Kafka cấu hình được — ba pool theo giai đoạn với consumer group riêng — xử lý pipeline đăng ký IP 11 trạng thái với ngữ nghĩa at-least-once qua commit offset thủ công.',
      },
      {
        en: 'Prevented concurrent-worker races with compare-and-swap guarded MongoDB status transitions across six transition methods.',
        vi: 'Ngăn race condition giữa các worker bằng chuyển trạng thái MongoDB có guard kiểu compare-and-swap trên sáu phương thức chuyển đổi.',
      },
      {
        en: 'Engineered a non-custodial blockchain transaction pipeline (prepare → client-side sign → submit) with EIP-1559 transaction construction and wallet-signature login via ECDSA public-key recovery.',
        vi: 'Thiết kế pipeline giao dịch blockchain non-custodial (chuẩn bị → ký phía client → gửi) với dựng giao dịch EIP-1559 và đăng nhập bằng chữ ký ví qua khôi phục khoá công khai ECDSA.',
      },
      {
        en: 'Designed a hybrid stateless/stateful auth layer: 9 JWT algorithm variants behind a config-driven factory with explicit algorithm-confusion defense, and JTI-only session storage with MongoDB TTL expiry (~70-80% storage reduction).',
        vi: 'Thiết kế lớp xác thực lai stateless/stateful: 9 biến thể thuật toán JWT sau một factory theo cấu hình với phòng thủ algorithm-confusion rõ ràng, và lưu phiên chỉ bằng JTI với TTL MongoDB (giảm ~70-80% dung lượng).',
      },
      {
        en: 'Automated a full PKI: root CA, per-service TLS certificates with SANs, Kafka keystores/truststores, and multi-algorithm JWT key sets with least-privilege permissions.',
        vi: 'Tự động hoá trọn bộ PKI: root CA, chứng thư TLS từng dịch vụ với SAN, keystore/truststore Kafka và bộ khoá JWT đa thuật toán với phân quyền tối thiểu.',
      },
    ],
    tech: ['Go', 'Gin', 'MongoDB', 'Kafka', 'AWS S3', 'IPFS', 'go-ethereum', 'Docker'],
  },
  {
    role: {
      en: 'AI Tooling — local code-knowledge MCP server',
      vi: 'Công cụ AI — MCP server tri thức mã nguồn local',
    },
    org: 'InsightX Co., Ltd',
    period: '2026',
    summary: {
      en: 'Side-infrastructure supporting development of a banking microservice suite: a privacy-preserving, local-first retrieval layer for AI coding agents.',
      vi: 'Hạ tầng hỗ trợ phát triển bộ microservice ngân hàng: lớp truy hồi local-first bảo toàn quyền riêng tư cho AI coding agent.',
    },
    bullets: [
      {
        en: 'Indexed a 7-service banking monorepo into SQLite (call graph + FTS5) and Chroma vectors with local Ollama embeddings; five MCP tools serve hybrid keyword/semantic/graph retrieval with exact path:line citations.',
        vi: 'Đánh chỉ mục monorepo ngân hàng 7 dịch vụ vào SQLite (call graph + FTS5) và vector Chroma với embedding Ollama local; năm tool MCP phục vụ truy hồi lai keyword/ngữ nghĩa/đồ thị với trích dẫn path:line chính xác.',
      },
      {
        en: 'Designed for a strict no-egress posture: embeddings and reasoning run locally so proprietary banking code never leaves the workstation.',
        vi: 'Thiết kế theo nguyên tắc không rò rỉ dữ liệu: embedding và suy luận chạy local nên mã nguồn ngân hàng độc quyền không bao giờ rời máy trạm.',
      },
      {
        en: 'Incremental content-hash indexing keeps daily re-index cheap; a Java parser extracts symbols and an approximate call graph (1,866 symbols, 3,261 edges).',
        vi: 'Đánh chỉ mục tăng dần theo hash nội dung giúp re-index hằng ngày rẻ; parser Java trích xuất symbol và call graph xấp xỉ (1.866 symbol, 3.261 cạnh).',
      },
    ],
    tech: ['Python', 'MCP', 'SQLite FTS5', 'ChromaDB', 'Ollama', 'Streamlit'],
  },
];
