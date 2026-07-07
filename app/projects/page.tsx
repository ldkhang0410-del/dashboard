'use client';

import Link from 'next/link';
import { useState } from 'react';
import { clsx } from 'clsx';
import { GlassCard } from '@/components/glass/GlassCard';
import { PageHeader } from '@/components/shared/PageHeader';
import { useT } from '@/lib/i18n';
import { projects } from '@/data/projects';
import { ui } from '@/data/ui';

export default function ProjectsPage() {
  const t = useT();
  const [filter, setFilter] = useState<string | null>(null);
  const tags = [...new Set(projects.map((p) => p.tag))];
  const visible = filter ? projects.filter((p) => p.tag === filter) : projects;

  return (
    <div>
      <PageHeader
        title={ui.pages.projectsTitle}
        subtitle={{
          en: 'Production systems and internal platforms I built or led.',
          vi: 'Các hệ thống vận hành và nền tảng nội bộ tôi xây dựng hoặc dẫn dắt.',
        }}
      />
      <div className="mb-4 flex flex-wrap gap-2">
        {[null, ...tags].map((tag) => (
          <button
            key={tag ?? 'all'}
            type="button"
            onClick={() => setFilter(tag)}
            className={clsx(
              'pill px-3.5 py-1.5 font-mono text-[11px] transition-colors',
              filter === tag ? 'text-heading' : 'text-muted hover:text-fg'
            )}
            style={
              filter === tag
                ? {
                    background:
                      'linear-gradient(135deg, var(--accent), var(--accent-2))',
                    color: '#fff',
                  }
                : undefined
            }
          >
            {tag ?? t(ui.common.all)}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((p) => (
          <GlassCard
            key={p.slug}
            as={Link}
            href={`/projects/${p.slug}`}
            interactive
            className="flex flex-col overflow-hidden !p-0"
          >
            <div className="relative h-24 shrink-0" style={{ background: p.gradient }}>
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(100% 60% at 50% -10%, rgba(255,255,255,.3), transparent 55%)',
                }}
              />
              <span
                className="absolute left-3 top-3 rounded-full px-2.5 py-0.5 font-mono text-[9px] tracking-wider text-white"
                style={{
                  background: 'rgba(10,6,20,.45)',
                  boxShadow: 'inset 0 1px 1px rgba(255,255,255,.35)',
                }}
              >
                {p.tag}
              </span>
              <span className="absolute right-3 top-3 font-mono text-[10px] text-white/80">
                {p.year}
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h2 className="text-[15px] font-semibold text-heading">
                {t(p.name)}
              </h2>
              <p className="text-xs leading-relaxed text-muted">
                {t(p.description)}
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                {p.tech.map((tech) => (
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
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
