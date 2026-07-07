'use client';

import { GlassCard } from '@/components/glass/GlassCard';
import { MarkdownBody } from '@/components/shared/MarkdownBody';
import { BackLink } from '@/components/shared/BackLink';
import { useT } from '@/lib/i18n';
import type { Project } from '@/data/projects';
import type { LocalizedString } from '@/lib/types';
import { ui } from '@/data/ui';

export function ProjectDetail({
  project,
  body,
}: {
  project: Project;
  body: LocalizedString | null;
}) {
  const t = useT();
  return (
    <div className="mx-auto max-w-3xl">
      <BackLink href="/projects" label={ui.nav.projects} />
      <GlassCard className="overflow-hidden !p-0">
        <div className="relative h-36" style={{ background: project.gradient }}>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(100% 60% at 50% -10%, rgba(255,255,255,.3), transparent 55%)',
            }}
          />
          <span
            className="absolute left-4 top-4 rounded-full px-3 py-1 font-mono text-[10px] tracking-wider text-white"
            style={{
              background: 'rgba(10,6,20,.45)',
              boxShadow: 'inset 0 1px 1px rgba(255,255,255,.35)',
            }}
          >
            {project.tag}
          </span>
          <div className="absolute bottom-4 left-5 right-5">
            <h1 className="text-lg font-semibold text-white sm:text-xl">
              {t(project.name)}
            </h1>
            <p className="mt-0.5 text-xs text-white/80">{t(project.tagline)}</p>
          </div>
        </div>
        <div className="p-6">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full px-2.5 py-1 font-mono text-[10px] text-fg"
                style={{
                  background: 'var(--track-fill)',
                  boxShadow: 'inset 0 1px 1px rgba(255,255,255,.15)',
                }}
              >
                {tech}
              </span>
            ))}
            <span className="ml-auto flex items-center gap-1.5 text-[11px] text-ok">
              <span className="h-1.5 w-1.5 rounded-full bg-ok" />
              {project.status === 'production'
                ? t(ui.dashboard.production)
                : project.year}
            </span>
          </div>
          {body ? (
            <MarkdownBody body={body} />
          ) : (
            <p className="text-sm leading-relaxed text-fg">
              {t(project.description)}
            </p>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
