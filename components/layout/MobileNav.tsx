'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { clsx } from 'clsx';
import { GlassCard } from '@/components/glass/GlassCard';
import { navItems, isActive } from '@/components/layout/nav';
import { ThemeToggle, LocaleToggle } from '@/components/layout/ThemeLocaleControls';
import { Avatar } from '@/components/layout/Sidebar';
import { IconMenu, IconX } from '@/components/icons';
import { useT } from '@/lib/i18n';
import { profile } from '@/data/profile';

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const t = useT();

  // close the sheet on navigation
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="sticky top-0 z-50 px-4 pt-4 lg:hidden">
      <GlassCard className="flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-3">
          <Avatar size={34} />
          <div>
            <div className="text-sm font-semibold text-heading">
              {profile.name}
            </div>
            <div className="text-[11px] text-accent-soft">{t(profile.title)}</div>
          </div>
        </div>
        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
          className="pill p-2 text-fg"
        >
          {open ? <IconX /> : <IconMenu />}
        </button>
      </GlassCard>

      {open && (
        <div className="fixed inset-0 top-[76px] z-40 overflow-y-auto px-4 pb-8">
          <GlassCard className="p-3">
            <ul className="flex flex-col gap-0.5">
              {navItems.map(({ href, label, icon: Icon }) => {
                const active = isActive(pathname, href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={clsx(
                        'flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm',
                        active ? 'text-heading' : 'text-muted'
                      )}
                      style={
                        active
                          ? {
                              background:
                                'linear-gradient(150deg, rgba(255,255,255,.16), rgba(255,255,255,.04))',
                              boxShadow:
                                'inset 0 1px 1px rgba(255,255,255,.4)',
                            }
                          : undefined
                      }
                    >
                      <Icon width={16} height={16} />
                      {t(label)}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 px-2 pt-3">
              <ThemeToggle />
              <LocaleToggle />
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
