'use client';

import { GlassCard } from '@/components/glass/GlassCard';
import { useLocale, useT } from '@/lib/i18n';
import { activity, type ActivityType } from '@/data/activity';
import { formatDate } from '@/lib/format';
import { ui } from '@/data/ui';

const typeColor: Record<ActivityType, string> = {
  deploy: 'rgba(16,185,129,.28)',
  fix: 'rgba(245,158,11,.28)',
  design: 'rgba(139,92,246,.32)',
  ai: 'rgba(59,130,246,.3)',
  docs: 'rgba(236,72,153,.3)',
  test: 'rgba(45,212,191,.28)',
};

export function ActivityFeed({ limit = 5 }: { limit?: number }) {
  const t = useT();
  const { locale } = useLocale();
  const items = activity.slice(0, limit);

  return (
    <GlassCard className="flex-1 p-4">
      <h2 className="text-sm font-semibold text-heading">
        {t(ui.dashboard.activityFeed)}
      </h2>
      <ul className="mt-3 flex flex-col gap-3">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <span
              className="mt-0.5 h-5 w-5 shrink-0 rounded-lg"
              style={{
                background: typeColor[item.type],
                boxShadow: 'inset 0 1px 1px rgba(255,255,255,.35)',
              }}
            />
            <div className="min-w-0">
              <div className="text-[11.5px] leading-snug text-fg">
                {t(item.text)}
              </div>
              <div className="mt-0.5 font-mono text-[9.5px] text-faint">
                {formatDate(item.date, locale)}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}
