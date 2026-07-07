'use client';

import { GlassCard } from '@/components/glass/GlassCard';
import { MarkdownBody } from '@/components/shared/MarkdownBody';
import { BackLink } from '@/components/shared/BackLink';
import { useLocale, useT } from '@/lib/i18n';
import { formatDate } from '@/lib/format';
import type { Doc } from '@/lib/content';
import { ui } from '@/data/ui';

export function ArticleReader({
  doc,
  backHref,
}: {
  doc: Doc;
  backHref: string;
}) {
  const t = useT();
  const { locale } = useLocale();
  return (
    <div className="mx-auto max-w-3xl">
      <BackLink href={backHref} label={ui.common.back} />
      <GlassCard className="p-6 sm:p-8">
        <div className="mb-1 font-mono text-[11px] text-faint">
          {doc.meta.date ? formatDate(doc.meta.date, locale) : ''}
        </div>
        <h1 className="text-xl font-semibold leading-snug text-heading sm:text-2xl">
          {t(doc.meta.title)}
        </h1>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {doc.meta.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full px-2 py-0.5 font-mono text-[9.5px] text-fg"
              style={{
                background: 'var(--track-fill)',
                boxShadow: 'inset 0 1px 1px rgba(255,255,255,.15)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-5">
          <MarkdownBody body={doc.body} />
        </div>
      </GlassCard>
    </div>
  );
}
