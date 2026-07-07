import type { LocalizedString } from '@/lib/types';

export type ActivityType = 'deploy' | 'fix' | 'design' | 'ai' | 'docs' | 'test';

export type ActivityEntry = {
  type: ActivityType;
  text: LocalizedString;
  date: string; // ISO date
};

/** Hand-curated feed — newest first. */
export const activity: ActivityEntry[] = [
  {
    type: 'test',
    text: {
      en: 'Re-ran adversarial VTB E2E captures — tamper / duplicate / malformed batches',
      vi: 'Chạy lại bộ E2E đối kháng VTB — các lô tamper / duplicate / malformed',
    },
    date: '2026-07-05',
  },
  {
    type: 'ai',
    text: {
      en: 'Code-knowledge MCP indexed 676 files → 1,866 symbols, 3,261 call edges',
      vi: 'MCP code-knowledge đánh chỉ mục 676 file → 1.866 symbol, 3.261 cạnh gọi',
    },
    date: '2026-07-02',
  },
  {
    type: 'fix',
    text: {
      en: 'Self-audit found a high-severity idempotency defect in the VCB callback flow',
      vi: 'Tự audit phát hiện lỗi idempotency mức cao trong luồng callback VCB',
    },
    date: '2026-06-30',
  },
  {
    type: 'design',
    text: {
      en: 'Authored VTB crypto-consolidation design — DMZ gateway becomes zero-secret',
      vi: 'Viết thiết kế hợp nhất crypto VTB — gateway DMZ không còn giữ bí mật',
    },
    date: '2026-06-28',
  },
  {
    type: 'docs',
    text: {
      en: 'Published note: Idempotency in Layers',
      vi: 'Đăng bài: Idempotency theo từng lớp',
    },
    date: '2026-06-20',
  },
  {
    type: 'deploy',
    text: {
      en: 'Deployed Porsche Bank UAT — migrations → binaries → recycle, smoke green',
      vi: 'Triển khai Porsche Bank UAT — migration → binary → recycle, smoke xanh',
    },
    date: '2026-06-15',
  },
];
