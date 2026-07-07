'use client';

import { GlassCard } from '@/components/glass/GlassCard';
import { useT } from '@/lib/i18n';
import { ui } from '@/data/ui';
import type { LocalizedString } from '@/lib/types';

export type DashboardStats = {
  years: string;
  systems: number;
  articles: number;
  technologies: number;
};

export function StatsRow({ stats }: { stats: DashboardStats }) {
  const t = useT();
  const cards: { label: LocalizedString; value: string; sub: LocalizedString }[] = [
    { label: ui.dashboard.yearsExperience, value: stats.years, sub: ui.dashboard.sinceYear },
    { label: ui.dashboard.projectsCompleted, value: String(stats.systems), sub: ui.dashboard.productionReady },
    { label: ui.dashboard.blogPosts, value: String(stats.articles), sub: ui.dashboard.andCounting },
    { label: ui.dashboard.technologies, value: String(stats.technologies), sub: ui.dashboard.acrossProjects },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {cards.map((c, i) => (
        <GlassCard key={i} className="px-4 py-3.5">
          <div className="text-[10px] uppercase tracking-wide text-faint">
            {t(c.label)}
          </div>
          <div
            className="my-1 font-mono text-xl font-semibold text-heading"
            style={{ textShadow: '0 1px 8px rgba(255,255,255,.2)' }}
          >
            {c.value}
          </div>
          <div className="text-[10px] text-muted">{t(c.sub)}</div>
        </GlassCard>
      ))}
    </div>
  );
}
