'use client';

import { GlassCard } from '@/components/glass/GlassCard';
import { PageHeader } from '@/components/shared/PageHeader';
import { Avatar } from '@/components/layout/Sidebar';
import { useT } from '@/lib/i18n';
import { profile } from '@/data/profile';
import { ui } from '@/data/ui';

export default function AboutPage() {
  const t = useT();
  return (
    <div>
      <PageHeader title={ui.pages.aboutTitle} subtitle={profile.tagline} />
      <div className="grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <GlassCard className="h-fit px-5 py-7 text-center">
          <Avatar size={88} />
          <div className="mt-4 text-lg font-semibold text-heading">
            {profile.name}
          </div>
          <div className="mt-1 text-xs text-accent-soft">{t(profile.title)}</div>
          <div className="mt-1 text-[11px] text-muted">{profile.company}</div>
          <div className="mt-4 flex flex-col gap-2 text-left">
            {profile.facts.map((f, i) => (
              <div key={i} className="pill px-3 py-2">
                <div className="text-[9px] uppercase tracking-wide text-faint">
                  {t(f.label)}
                </div>
                <div className="mt-0.5 text-[11px] leading-snug text-fg">
                  {t(f.value)}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="flex flex-col gap-4">
          <GlassCard className="p-6">
            <div className="flex flex-col gap-4 text-sm leading-relaxed text-fg">
              {profile.bio.map((p, i) => (
                <p key={i}>{t(p)}</p>
              ))}
            </div>
          </GlassCard>
          <GlassCard className="p-6">
            <div className="text-[10px] uppercase tracking-wide text-faint">
              {t({ en: 'What I’m looking for', vi: 'Tôi đang tìm kiếm gì' })}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-fg">
              {t(profile.lookingFor)}
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
