'use client';

import Link from 'next/link';
import { GlassCard } from '@/components/glass/GlassCard';
import { useT } from '@/lib/i18n';
import { ui } from '@/data/ui';

export default function NotFound() {
  const t = useT();
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <GlassCard className="max-w-sm p-8 text-center">
        <div className="text-5xl">💧</div>
        <h1 className="mt-4 text-lg font-semibold text-heading">
          {t(ui.common.notFoundTitle)}
        </h1>
        <p className="mt-1.5 text-sm text-muted">{t(ui.common.notFoundBody)}</p>
        <Link
          href="/"
          className="pill mt-5 inline-block px-5 py-2 text-sm text-fg transition-opacity hover:opacity-80"
        >
          ← {t(ui.common.backToDashboard)}
        </Link>
      </GlassCard>
    </div>
  );
}
