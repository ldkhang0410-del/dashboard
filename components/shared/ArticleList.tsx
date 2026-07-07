'use client';

import Link from 'next/link';
import { GlassCard } from '@/components/glass/GlassCard';
import { useLocale, useT } from '@/lib/i18n';
import { formatDate } from '@/lib/format';
import type { Doc } from '@/lib/content';
import { ui } from '@/data/ui';

export function ArticleList({
  docs,
  basePath,
}: {
  docs: Doc[];
  basePath: string;
}) {
  const t = useT();
  const { locale } = useLocale();

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {docs.map((doc) => (
        <GlassCard
          key={doc.slug}
          as={Link}
          href={`${basePath}/${doc.slug}`}
          interactive
          className="flex flex-col gap-2 p-5"
        >
          <div className="font-mono text-[10px] text-faint">
            {doc.meta.date ? formatDate(doc.meta.date, locale) : ''}
          </div>
          <h2 className="text-[15px] font-semibold leading-snug text-heading">
            {t(doc.meta.title)}
          </h2>
          <p className="line-clamp-3 text-xs leading-relaxed text-muted">
            {doc.body[locale].replace(/[#*`>\[\]]/g, '').trim().slice(0, 180)}…
          </p>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
            {doc.meta.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full px-2 py-0.5 font-mono text-[9px] text-fg"
                style={{
                  background: 'var(--track-fill)',
                  boxShadow: 'inset 0 1px 1px rgba(255,255,255,.15)',
                }}
              >
                {tag}
              </span>
            ))}
            <span className="ml-auto text-[11px] text-accent-soft">
              {t(ui.common.readMore)} →
            </span>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}
