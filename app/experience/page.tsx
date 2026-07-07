'use client';

import { GlassCard } from '@/components/glass/GlassCard';
import { PageHeader } from '@/components/shared/PageHeader';
import { useT } from '@/lib/i18n';
import { experience } from '@/data/experience';
import { ui } from '@/data/ui';

export default function ExperiencePage() {
  const t = useT();
  return (
    <div>
      <PageHeader
        title={ui.pages.experienceTitle}
        subtitle={{
          en: 'Project engagements at InsightX — every claim below is backed by repository evidence.',
          vi: 'Các dự án tại InsightX — mọi mô tả bên dưới đều có bằng chứng từ mã nguồn.',
        }}
      />
      <div className="relative flex flex-col gap-5 pl-6">
        <div
          className="absolute bottom-4 left-1.5 top-2 w-px"
          style={{
            background:
              'linear-gradient(180deg, var(--accent), var(--accent-2), transparent)',
          }}
        />
        {experience.map((entry, i) => (
          <div key={i} className="relative">
            <span
              className="absolute -left-[21px] top-6 h-3 w-3 rounded-full"
              style={{
                background:
                  'radial-gradient(circle at 32% 30%, #fff, var(--accent))',
                boxShadow: '0 0 10px rgba(139,92,246,.8)',
              }}
            />
            <GlassCard className="p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-[15px] font-semibold text-heading">
                  {t(entry.role)}
                </h2>
                <span className="font-mono text-[11px] text-accent-soft">
                  {entry.period}
                </span>
              </div>
              <div className="mt-0.5 text-xs text-muted">{entry.org}</div>
              <p className="mt-3 text-[13px] leading-relaxed text-fg">
                {t(entry.summary)}
              </p>
              <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-xs leading-relaxed text-muted marker:text-accent">
                {entry.bullets.map((b, j) => (
                  <li key={j}>{t(b)}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {entry.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full px-2 py-0.5 font-mono text-[9.5px] text-fg"
                    style={{
                      background: 'var(--track-fill)',
                      boxShadow: 'inset 0 1px 1px rgba(255,255,255,.15)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>
        ))}
      </div>
    </div>
  );
}
