import type { LocalizedString } from '@/lib/types';

export type Project = {
  slug: string;
  name: LocalizedString;
  tag: string;
  tagline: LocalizedString;
  description: LocalizedString;
  tech: string[];
  gradient: string;
  featured: boolean;
  status: 'production' | 'internal';
  year: string;
};

export const projects: Project[] = [
  {
    slug: 'porsche-payment-platform',
    name: {
      en: 'Porsche Bank Payment Platform',
      vi: 'Nền tảng thanh toán Porsche Bank',
    },
    tag: 'BANKING',
    tagline: {
      en: 'Payment collection, multi-bank reconciliation, idempotent-by-design',
      vi: 'Thu hộ thanh toán, đối soát đa ngân hàng, idempotent từ thiết kế',
    },
    description: {
      en: 'Internal banking portal for Porsche Vietnam dealer operations: QR bank transfer, hosted card checkout, virtual-account bill collection, finance review workflows, and a weighted-score reconciliation engine across three Vietnamese banking integrations.',
      vi: 'Cổng ngân hàng nội bộ phục vụ vận hành đại lý Porsche Việt Nam: chuyển khoản QR, thanh toán thẻ hosted checkout, thu hộ qua tài khoản ảo, quy trình duyệt tài chính, và engine đối soát chấm điểm trọng số trên ba tích hợp ngân hàng Việt Nam.',
    },
    tech: ['.NET 10', 'EF Core', 'SQL Server', 'MediatR', 'React 18', 'IIS'],
    gradient: 'linear-gradient(135deg, #312e81cc, #8b5cf6cc)',
    featured: true,
    status: 'production',
    year: '2026',
  },
  {
    slug: 'vtb-notify-gateway',
    name: {
      en: 'VietinBank DMZ Notify Gateway',
      vi: 'Gateway DMZ nhận callback VietinBank',
    },
    tag: 'GATEWAY',
    tagline: {
      en: 'Zero-secret DMZ relay with a custom mutually-authenticated HMAC protocol',
      vi: 'Relay DMZ không giữ bí mật, giao thức HMAC xác thực hai chiều tự thiết kế',
    },
    description: {
      en: 'Internet-facing relay receiving VietinBank callbacks in the DMZ and forwarding them to the LAN-only core over a custom HMAC-SHA256 protocol with key rotation, replay protection, and an at-the-edge SQLite dedupe inbox. A phased security remediation moved all bank key material out of the DMZ entirely.',
      vi: 'Relay hướng internet nhận callback VietinBank trong vùng DMZ và chuyển tiếp về core chỉ chạy trong LAN qua giao thức HMAC-SHA256 tự thiết kế với xoay khoá, chống replay, và hộp thư dedupe SQLite tại biên. Một đợt cải tổ bảo mật theo giai đoạn đã đưa toàn bộ khoá ngân hàng ra khỏi DMZ.',
    },
    tech: ['.NET', 'HMAC-SHA256', 'SQLite', 'IIS', 'PowerShell'],
    gradient: 'linear-gradient(135deg, #701a4dcc, #ec4899cc)',
    featured: true,
    status: 'production',
    year: '2026',
  },
  {
    slug: 'cti-ip-blockchain',
    name: {
      en: 'CTI — Blockchain IP Notarization',
      vi: 'CTI — Công chứng sở hữu trí tuệ trên blockchain',
    },
    tag: 'BLOCKCHAIN',
    tagline: {
      en: 'Go pipeline: AI originality gating → IPFS → on-chain registration',
      vi: 'Pipeline Go: kiểm tra tính nguyên bản bằng AI → IPFS → đăng ký on-chain',
    },
    description: {
      en: 'Go service for IP registration and blockchain-notarized licensing: an 11-state lifecycle driven by Kafka worker pools with per-stage consumer groups, compare-and-swap guarded MongoDB transitions, non-custodial Ethereum transaction flows, and a 9-variant JWT layer with algorithm-confusion defense.',
      vi: 'Dịch vụ Go cho đăng ký sở hữu trí tuệ và cấp phép công chứng blockchain: vòng đời 11 trạng thái vận hành bởi worker pool Kafka với consumer group riêng từng giai đoạn, chuyển trạng thái MongoDB có guard compare-and-swap, luồng giao dịch Ethereum non-custodial, và lớp JWT 9 biến thể chống tấn công algorithm-confusion.',
    },
    tech: ['Go', 'Gin', 'MongoDB', 'Kafka', 'IPFS', 'go-ethereum'],
    gradient: 'linear-gradient(135deg, #1e3a5fcc, #38bdf8cc)',
    featured: true,
    status: 'internal',
    year: '2025 – 2026',
  },
  {
    slug: 'mcp-code-knowledge',
    name: {
      en: 'Local Code-Knowledge MCP Server',
      vi: 'MCP Server tri thức mã nguồn local',
    },
    tag: 'AI / MCP',
    tagline: {
      en: 'Local-first RAG over a banking monorepo with exact path:line citations',
      vi: 'RAG local-first trên monorepo ngân hàng với trích dẫn path:line chính xác',
    },
    description: {
      en: 'A local MCP server that indexes an entire repository (676 files → 1,866 symbols, 3,261 call-graph edges) into SQLite FTS5 + Chroma vectors with Ollama embeddings, serving hybrid keyword/semantic/graph retrieval to AI coding agents — no repository context leaves the workstation.',
      vi: 'MCP server chạy local, đánh chỉ mục toàn bộ repository (676 file → 1.866 symbol, 3.261 cạnh call-graph) vào SQLite FTS5 + vector Chroma với embedding Ollama, phục vụ truy hồi lai keyword/ngữ nghĩa/đồ thị cho AI coding agent — không một dòng code nào rời khỏi máy trạm.',
    },
    tech: ['Python', 'MCP', 'SQLite FTS5', 'ChromaDB', 'Ollama'],
    gradient: 'linear-gradient(135deg, #3b1d6bcc, #a855f7cc)',
    featured: false,
    status: 'internal',
    year: '2026',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

/** Unique technology count across all projects (dashboard stat). */
export const technologyCount = new Set(projects.flatMap((p) => p.tech)).size;
