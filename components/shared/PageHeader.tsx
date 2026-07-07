'use client';

import { useT } from '@/lib/i18n';
import type { LocalizedString } from '@/lib/types';

export function PageHeader({
  title,
  subtitle,
}: {
  title: LocalizedString;
  subtitle?: LocalizedString;
}) {
  const t = useT();
  return (
    <header className="mb-5 px-1">
      <h1 className="text-xl font-semibold text-heading sm:text-2xl">
        {t(title)}
      </h1>
      {subtitle && (
        <p className="mt-1.5 max-w-2xl text-sm text-muted">{t(subtitle)}</p>
      )}
    </header>
  );
}
