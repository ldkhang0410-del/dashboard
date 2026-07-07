'use client';

import { GlassCard } from '@/components/glass/GlassCard';
import { PageHeader } from '@/components/shared/PageHeader';
import { useT } from '@/lib/i18n';
import { achievements } from '@/data/achievements';
import { ui } from '@/data/ui';

export default function AchievementsPage() {
  const t = useT();
  return (
    <div>
      <PageHeader
        title={ui.pages.achievementsTitle}
        subtitle={{
          en: 'Milestones I can defend line-by-line — each one is backed by code, tests, or documents.',
          vi: 'Những cột mốc tôi có thể bảo vệ từng dòng — mỗi mục đều có mã nguồn, test hoặc tài liệu chứng minh.',
        }}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {achievements.map((a, i) => (
          <GlassCard key={i} className="flex flex-col gap-2 p-5">
            <div className="flex items-start justify-between">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-2xl text-lg"
                style={{
                  background: 'var(--pill-fill)',
                  boxShadow: 'inset 0 1px 1px var(--pill-rim)',
                }}
              >
                {a.icon}
              </span>
              <span className="font-mono text-[10px] text-faint">{a.year}</span>
            </div>
            <h2 className="text-[13.5px] font-semibold leading-snug text-heading">
              {t(a.title)}
            </h2>
            <p className="text-xs leading-relaxed text-muted">
              {t(a.description)}
            </p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
