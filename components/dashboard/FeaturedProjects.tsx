'use client';

import Link from 'next/link';
import { GlassCard } from '@/components/glass/GlassCard';
import { useT } from '@/lib/i18n';
import { featuredProjects } from '@/data/projects';
import { ui } from '@/data/ui';

export function FeaturedProjects() {
  const t = useT();
  return (
    <section>
      <div className="mb-3 flex items-center justify-between px-1">
        <h2 className="text-sm font-semibold text-heading">
          {t(ui.dashboard.featuredProjects)}
        </h2>
        <Link
          href="/projects"
          className="text-xs text-accent-soft transition-opacity hover:opacity-75"
        >
          {t(ui.dashboard.viewAll)} →
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {featuredProjects.map((p) => (
          <GlassCard
            key={p.slug}
            as={Link}
            href={`/projects/${p.slug}`}
            interactive
            className="flex flex-col overflow-hidden !p-0"
          >
            <div
              className="relative h-20 shrink-0"
              style={{ background: p.gradient }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(100% 60% at 50% -10%, rgba(255,255,255,.3), transparent 55%)',
                }}
              />
              <span
                className="absolute left-2.5 top-2.5 rounded-full px-2.5 py-0.5 font-mono text-[9px] tracking-wider text-white"
                style={{
                  background: 'rgba(10,6,20,.45)',
                  boxShadow: 'inset 0 1px 1px rgba(255,255,255,.35)',
                }}
              >
                {p.tag}
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-2 px-4 py-3">
              <h3 className="text-[13px] font-semibold leading-snug text-heading">
                {t(p.name)}
              </h3>
              <p className="text-[11px] leading-relaxed text-muted">
                {t(p.tagline)}
              </p>
              <div className="flex flex-wrap gap-1">
                {p.tech.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full px-2 py-0.5 font-mono text-[9px] text-fg"
                    style={{
                      background: 'var(--track-fill)',
                      boxShadow: 'inset 0 1px 1px rgba(255,255,255,.15)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-auto pt-1">
                <div className="flex items-center gap-1.5 text-[10px] text-ok">
                  <span className="h-1.5 w-1.5 rounded-full bg-ok" />
                  {p.status === 'production'
                    ? t(ui.dashboard.production)
                    : p.year}
                </div>
                <div className="bar-track mt-1.5 h-1">
                  <div className="bar-fill" style={{ width: '100%' }} />
                </div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
