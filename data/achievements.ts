import type { LocalizedString } from '@/lib/types';

export type Achievement = {
  icon: string;
  title: LocalizedString;
  description: LocalizedString;
  year: string;
};

export const achievements: Achievement[] = [
  {
    icon: '🏦',
    title: {
      en: 'Three real banking integrations',
      vi: 'Ba tích hợp ngân hàng thực tế',
    },
    description: {
      en: 'VietinBank, Vietcombank/NganLuong, and SePay — RSA message signing, settlement-file integrity checking, and reverse-engineering ambiguous bank specifications.',
      vi: 'VietinBank, Vietcombank/NganLuong và SePay — ký thông điệp RSA, kiểm tra toàn vẹn file đối soát, và giải mã những bản spec ngân hàng mơ hồ.',
    },
    year: '2026',
  },
  {
    icon: '🔬',
    title: {
      en: 'Byte-identical crypto parity',
      vi: 'Trùng khớp crypto từng byte',
    },
    description: {
      en: 'C# VietinBank QR signing asserted byte-identical to the bank’s reference Python sample in automated tests — signature compatibility guaranteed by CI, not hope.',
      vi: 'Chữ ký QR VietinBank bằng C# được khẳng định trùng từng byte với mẫu Python tham chiếu của ngân hàng qua test tự động — tương thích chữ ký được bảo đảm bằng CI, không phải may mắn.',
    },
    year: '2026',
  },
  {
    icon: '🛡️',
    title: {
      en: 'Zero-secret DMZ remediation',
      vi: 'Cải tổ DMZ không giữ bí mật',
    },
    description: {
      en: 'Authored and executed a phased security remediation consolidating all bank key material into the LAN-side backend, with double-verification during migration for zero missed callbacks.',
      vi: 'Thiết kế và thực thi cải tổ bảo mật theo giai đoạn, hợp nhất toàn bộ khoá ngân hàng về backend phía LAN, với xác minh kép trong lúc chuyển đổi để không sót callback nào.',
    },
    year: '2026',
  },
  {
    icon: '✅',
    title: { en: '545+ automated tests', vi: 'Hơn 545 test tự động' },
    description: {
      en: '437 backend xUnit cases, 108 frontend Vitest tests, and ~20 Playwright E2E suites with persona fixtures and post-deploy smoke gates on the Porsche Bank platform.',
      vi: '437 test xUnit backend, 108 test Vitest frontend và ~20 bộ Playwright E2E với persona fixture cùng cổng smoke sau triển khai trên nền tảng Porsche Bank.',
    },
    year: '2026',
  },
  {
    icon: '📚',
    title: {
      en: '24-chapter bilingual handbook',
      vi: 'Sổ tay song ngữ 24 chương',
    },
    description: {
      en: 'Authored a bilingual (VI/EN) engineering handbook covering architecture, RBAC, integrations, database invariants, feature playbooks, and symptom→cause→fix runbooks.',
      vi: 'Viết bộ tài liệu kỹ thuật song ngữ (VI/EN): kiến trúc, RBAC, tích hợp, bất biến cơ sở dữ liệu, playbook tính năng và runbook triệu chứng→nguyên nhân→cách xử lý.',
    },
    year: '2026',
  },
  {
    icon: '🔑',
    title: {
      en: '9-variant JWT layer with alg-confusion defense',
      vi: 'Lớp JWT 9 biến thể chống algorithm-confusion',
    },
    description: {
      en: 'Config-driven signing factory across HMAC/RSA/ECDSA families, plus a JTI-only session store with MongoDB TTL expiry cutting session storage ~70-80%.',
      vi: 'Factory ký theo cấu hình cho các họ HMAC/RSA/ECDSA, cùng kho phiên chỉ lưu JTI với TTL MongoDB giúp giảm ~70-80% dung lượng phiên.',
    },
    year: '2025',
  },
  {
    icon: '🧠',
    title: {
      en: 'Local-first RAG over a banking monorepo',
      vi: 'RAG local-first trên monorepo ngân hàng',
    },
    description: {
      en: 'Built an MCP retrieval layer (FTS5 + vectors + call graph) so AI agents navigate 676 files with exact citations — with zero code egress from the workstation.',
      vi: 'Xây lớp truy hồi MCP (FTS5 + vector + call graph) giúp AI agent điều hướng 676 file với trích dẫn chính xác — không một dòng code nào rời máy trạm.',
    },
    year: '2026',
  },
  {
    icon: '⚖️',
    title: {
      en: 'Risk-weighted reconciliation automation',
      vi: 'Tự động đối soát theo trọng số rủi ro',
    },
    description: {
      en: 'Encoded finance-team risk policy into software: automate the safe 90%, route ambiguity to humans — amount-only matches never auto-map, debits never count as income.',
      vi: 'Mã hoá chính sách rủi ro của đội tài chính vào phần mềm: tự động hoá 90% an toàn, chuyển phần mơ hồ cho con người — khớp chỉ theo số tiền không tự map, ghi nợ không tính là tiền vào.',
    },
    year: '2026',
  },
];
