'use client';

import { useEffect, useState } from 'react';
import { GlassCard } from '@/components/glass/GlassCard';
import { Globe } from '@/components/dashboard/Globe';
import { IconMapPin, IconClock } from '@/components/icons';
import { useT } from '@/lib/i18n';
import { profile } from '@/data/profile';
import { quotes } from '@/data/quotes';
import { ui } from '@/data/ui';

function useNow(intervalMs: number) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

export function Hero() {
  const t = useT();
  const now = useNow(1000);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setQuoteIndex((i) => (i + 1) % quotes.length),
      9000
    );
    return () => clearInterval(id);
  }, []);

  const hour = now?.getHours() ?? 20;
  const greeting =
    hour >= 5 && hour < 12
      ? ui.greeting.morning
      : hour >= 12 && hour < 18
        ? ui.greeting.afternoon
        : ui.greeting.evening;

  const hcmcTime = now
    ? new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: profile.timezone,
      }).format(now)
    : '--:--';

  const quote = quotes[quoteIndex];

  return (
    <GlassCard className="relative overflow-hidden px-6 py-6 sm:px-7">
      <div className="pointer-events-none absolute -right-3 -top-4 opacity-90 max-sm:hidden">
        <Globe size={150} />
      </div>
      <h1 className="text-xl font-semibold text-heading sm:text-2xl sm:max-w-[calc(100%-150px)]">
        {t(greeting)}, {t(ui.greeting.im)} {profile.name}{' '}
        <span className="inline-block origin-[70%_70%] animate-[wave_2.5s_ease-in-out_1]">
          👋
        </span>
      </h1>
      <p
        key={quoteIndex}
        className="mt-2 max-w-xl text-sm italic text-muted transition-opacity duration-500"
      >
        {t(quote.text)} <span className="not-italic text-faint">— {quote.author}</span>
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
        <span className="pill flex items-center gap-1.5 px-3 py-1.5 text-fg">
          <IconMapPin width={13} height={13} className="text-accent-soft" />
          {t(profile.location)}
        </span>
        <span className="pill flex items-center gap-1.5 px-3 py-1.5 font-mono text-fg">
          <IconClock width={13} height={13} className="text-accent-soft" />
          {profile.utcLabel} · {hcmcTime}
        </span>
        <span className="pill flex items-center gap-1.5 px-3 py-1.5 text-ok">
          <span className="h-1.5 w-1.5 rounded-full bg-ok" />
          {t(ui.common.openTo)}
        </span>
      </div>
    </GlassCard>
  );
}
