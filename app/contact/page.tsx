'use client';

import { GlassCard } from '@/components/glass/GlassCard';
import { PageHeader } from '@/components/shared/PageHeader';
import { useT } from '@/lib/i18n';
import { profile } from '@/data/profile';
import { musicCredit } from '@/data/tracks';
import { ui } from '@/data/ui';
import {
  IconMail,
  IconGithub,
  IconLinkedin,
  IconDownload,
  IconMusic,
} from '@/components/icons';

export default function ContactPage() {
  const t = useT();
  const cards = [
    {
      icon: IconMail,
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: IconGithub,
      label: 'GitHub',
      value: profile.github.replace('https://', ''),
      href: profile.github,
    },
    {
      icon: IconLinkedin,
      label: 'LinkedIn',
      value: t({ en: 'Connect with me', vi: 'Kết nối với tôi' }),
      href: profile.linkedin,
    },
    {
      icon: IconDownload,
      label: t(ui.common.downloadResume),
      value: 'resume.pdf',
      href: '/resume.pdf',
    },
  ];

  return (
    <div>
      <PageHeader
        title={ui.pages.contactTitle}
        subtitle={{
          en: 'The fastest way to reach me is email — I usually reply within a day.',
          vi: 'Cách nhanh nhất để liên hệ là email — tôi thường trả lời trong ngày.',
        }}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((c, i) => (
          <GlassCard
            key={i}
            as="a"
            href={c.href}
            target={c.href.startsWith('http') ? '_blank' : undefined}
            rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
            interactive
            className="flex items-center gap-4 p-5"
          >
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-accent-soft"
              style={{
                background: 'var(--pill-fill)',
                boxShadow: 'inset 0 1px 1px var(--pill-rim)',
              }}
            >
              <c.icon width={20} height={20} />
            </span>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-heading">{c.label}</div>
              <div className="truncate text-xs text-muted">{c.value}</div>
            </div>
          </GlassCard>
        ))}
      </div>
      <p className="mt-6 flex items-center gap-2 px-1 text-[11px] text-faint">
        <IconMusic width={13} height={13} />
        {t(musicCredit)}
      </p>
    </div>
  );
}
