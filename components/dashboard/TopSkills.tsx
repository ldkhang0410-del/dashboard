'use client';

import Link from 'next/link';
import { GlassCard } from '@/components/glass/GlassCard';
import { useT } from '@/lib/i18n';
import { topSkills } from '@/data/skills';
import { ui } from '@/data/ui';

export function TopSkills() {
  const t = useT();
  return (
    <GlassCard className="p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-heading">
          {t(ui.dashboard.topSkills)}
        </h2>
        <Link
          href="/toolkit"
          className="text-[11px] text-accent-soft transition-opacity hover:opacity-75"
        >
          {t(ui.dashboard.viewAll)}
        </Link>
      </div>
      <div className="mt-3 flex flex-col gap-2.5">
        {topSkills.map((s) => (
          <div key={s.name}>
            <div className="mb-1 flex items-center justify-between text-[11px]">
              <span className="text-fg">{s.name}</span>
              <span className="font-mono text-muted">{s.level}%</span>
            </div>
            <div className="bar-track h-1.5">
              <div className="bar-fill" style={{ width: `${s.level}%` }} />
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
