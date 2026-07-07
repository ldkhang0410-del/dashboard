'use client';

import Link from 'next/link';
import { IconArrowLeft } from '@/components/icons';
import { useT } from '@/lib/i18n';
import type { LocalizedString } from '@/lib/types';

export function BackLink({
  href,
  label,
}: {
  href: string;
  label: LocalizedString;
}) {
  const t = useT();
  return (
    <Link
      href={href}
      className="mb-4 inline-flex items-center gap-1.5 text-xs text-accent-soft transition-opacity hover:opacity-75"
    >
      <IconArrowLeft width={14} height={14} />
      {t(label)}
    </Link>
  );
}
