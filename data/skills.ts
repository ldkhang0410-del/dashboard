import type { LocalizedString } from '@/lib/types';

export type Skill = {
  name: string;
  level: number; // self-assessed 0-100
  top?: boolean; // shown on the dashboard Top Skills card
};

export type SkillCategory = {
  title: LocalizedString;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: { en: 'Languages & Frameworks', vi: 'Ngôn ngữ & Framework' },
    skills: [
      { name: '.NET / C#', level: 95, top: true },
      { name: 'Go', level: 85 },
      { name: 'TypeScript / React', level: 80 },
      { name: 'Python', level: 75 },
      { name: 'SQL', level: 88 },
    ],
  },
  {
    title: { en: 'Architecture & Design', vi: 'Kiến trúc & Thiết kế' },
    skills: [
      { name: 'System Design', level: 90, top: true },
      { name: 'Clean Architecture / CQRS', level: 92 },
      { name: 'Idempotency & Retry Safety', level: 92, top: true },
      { name: 'Domain Modeling (DDD)', level: 86 },
    ],
  },
  {
    title: { en: 'Payments & Integrations', vi: 'Thanh toán & Tích hợp' },
    skills: [
      { name: 'Banking Integrations', level: 92, top: true },
      { name: 'Reconciliation Engines', level: 90 },
      { name: 'RSA / HMAC Protocols', level: 88 },
      { name: 'Payment State Machines', level: 90 },
    ],
  },
  {
    title: { en: 'Data & Messaging', vi: 'Dữ liệu & Messaging' },
    skills: [
      { name: 'SQL Server', level: 88 },
      { name: 'Oracle', level: 78 },
      { name: 'MongoDB', level: 82 },
      { name: 'Apache Kafka', level: 82 },
      { name: 'EF Core', level: 90 },
    ],
  },
  {
    title: { en: 'Security', vi: 'Bảo mật' },
    skills: [
      { name: 'JWT / OAuth2', level: 90 },
      { name: 'RBAC Design', level: 90 },
      { name: 'Applied Crypto (signing, replay defense)', level: 85 },
    ],
  },
  {
    title: { en: 'DevOps & AI Tooling', vi: 'DevOps & Công cụ AI' },
    skills: [
      { name: 'Docker', level: 80 },
      { name: 'Windows Server / IIS', level: 85 },
      { name: 'PowerShell Automation', level: 82 },
      { name: 'MCP Servers / RAG', level: 85 },
    ],
  },
];

export const topSkills = skillCategories
  .flatMap((c) => c.skills)
  .filter((s) => s.top);
