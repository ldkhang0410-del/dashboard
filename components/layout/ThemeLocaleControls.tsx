'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { clsx } from 'clsx';
import { useLocale } from '@/lib/i18n';
import { IconMoon, IconSun } from '@/components/icons';
import type { Locale } from '@/lib/types';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = !mounted || resolvedTheme === 'dark';
  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="pill flex items-center gap-2 px-3 py-1.5 text-xs text-fg transition-opacity hover:opacity-80"
    >
      {isDark ? <IconMoon width={14} height={14} /> : <IconSun width={14} height={14} />}
      <span className="font-mono">{isDark ? 'Dark' : 'Light'}</span>
    </button>
  );
}

export function LocaleToggle() {
  const { locale, setLocale } = useLocale();
  const options: Locale[] = ['en', 'vi'];
  return (
    <div className="pill flex items-center px-1 py-1 text-xs">
      {options.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          className={clsx(
            'rounded-full px-2.5 py-0.5 font-mono uppercase transition-colors',
            locale === l
              ? 'bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] text-white shadow'
              : 'text-muted hover:text-fg'
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
