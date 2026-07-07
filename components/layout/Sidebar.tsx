'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clsx } from 'clsx';
import { GlassCard } from '@/components/glass/GlassCard';
import { navItems, isActive } from '@/components/layout/nav';
import { ThemeToggle, LocaleToggle } from '@/components/layout/ThemeLocaleControls';
import { useT } from '@/lib/i18n';
import { profile } from '@/data/profile';
import { ui } from '@/data/ui';

export function Avatar({ size = 64 }: { size?: number }) {
  return (
    <div
      className="mx-auto flex items-center justify-center rounded-full font-semibold text-white"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.4,
        background: 'radial-gradient(circle at 30% 30%, #b78cff, #4c1d95)',
        boxShadow:
          'inset 0 2px 3px rgba(255,255,255,.5), inset 0 -4px 8px rgba(0,0,0,.35), 0 6px 16px rgba(124,58,237,.45)',
      }}
    >
      {profile.name.charAt(0)}
    </div>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const t = useT();

  return (
    <aside className="sticky top-0 hidden h-screen w-[264px] shrink-0 flex-col gap-4 py-5 lg:flex">
      <GlassCard className="px-4 py-5 text-center">
        <Avatar />
        <div className="mt-3 text-base font-semibold text-heading">
          {profile.name}
        </div>
        <div className="mt-0.5 text-xs text-accent-soft">{t(profile.title)}</div>
        {profile.availableForWork && (
          <span
            className="mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] text-ok"
            style={{
              background: 'rgba(16,185,129,.1)',
              boxShadow:
                'inset 0 1px 1px rgba(255,255,255,.25), 0 0 12px rgba(16,185,129,.25)',
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-ok" />
            {t(ui.common.availableForWork)}
          </span>
        )}
      </GlassCard>

      <GlassCard as="nav" className="flex-1 overflow-y-auto p-2.5">
        <ul className="flex flex-col gap-0.5">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = isActive(pathname, href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={clsx(
                    'flex items-center gap-3 rounded-2xl px-3.5 py-2 text-[13px] transition-colors',
                    active ? 'text-heading' : 'text-muted hover:text-fg'
                  )}
                  style={
                    active
                      ? {
                          background:
                            'linear-gradient(150deg, rgba(255,255,255,.16), rgba(255,255,255,.04))',
                          boxShadow:
                            'inset 0 1px 1px rgba(255,255,255,.4), inset 0 -1px 2px rgba(255,255,255,.08), 0 4px 12px rgba(0,0,0,.25)',
                        }
                      : undefined
                  }
                >
                  <Icon
                    width={16}
                    height={16}
                    className={active ? 'text-accent-soft' : undefined}
                  />
                  {t(label)}
                </Link>
              </li>
            );
          })}
        </ul>
      </GlassCard>

      <GlassCard className="flex items-center justify-between px-3 py-2.5 !rounded-[22px]">
        <ThemeToggle />
        <LocaleToggle />
      </GlassCard>
    </aside>
  );
}
