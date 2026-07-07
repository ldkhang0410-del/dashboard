'use client';

import { GlassCard } from '@/components/glass/GlassCard';
import { PageHeader } from '@/components/shared/PageHeader';
import { useT } from '@/lib/i18n';
import { skillCategories } from '@/data/skills';
import { ui } from '@/data/ui';

export default function ToolkitPage() {
  const t = useT();
  return (
    <div>
      <PageHeader
        title={ui.pages.toolkitTitle}
        subtitle={{
          en: 'Self-assessed levels — calibrated against what I have actually shipped to production.',
          vi: 'Mức tự đánh giá — hiệu chuẩn theo những gì tôi thực sự đã đưa vào vận hành.',
        }}
      />
      <div className="grid gap-4 md:grid-cols-2">
        {skillCategories.map((cat, i) => (
          <GlassCard key={i} className="p-5">
            <h2 className="text-sm font-semibold text-heading">
              {t(cat.title)}
            </h2>
            <div className="mt-3.5 flex flex-col gap-3">
              {cat.skills.map((s) => (
                <div key={s.name}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-fg">{s.name}</span>
                    <span className="font-mono text-[10px] text-muted">
                      {s.level}%
                    </span>
                  </div>
                  <div className="bar-track h-1.5">
                    <div className="bar-fill" style={{ width: `${s.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
