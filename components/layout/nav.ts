import type { LocalizedString } from '@/lib/types';
import { ui } from '@/data/ui';
import {
  IconGrid,
  IconUser,
  IconBriefcase,
  IconFolder,
  IconLayers,
  IconPen,
  IconTrophy,
  IconWrench,
  IconMail,
} from '@/components/icons';

export type NavItem = {
  href: string;
  label: LocalizedString;
  icon: typeof IconGrid;
};

export const navItems: NavItem[] = [
  { href: '/', label: ui.nav.dashboard, icon: IconGrid },
  { href: '/about', label: ui.nav.about, icon: IconUser },
  { href: '/experience', label: ui.nav.experience, icon: IconBriefcase },
  { href: '/projects', label: ui.nav.projects, icon: IconFolder },
  { href: '/architecture', label: ui.nav.architecture, icon: IconLayers },
  { href: '/blog', label: ui.nav.blog, icon: IconPen },
  { href: '/achievements', label: ui.nav.achievements, icon: IconTrophy },
  { href: '/toolkit', label: ui.nav.toolkit, icon: IconWrench },
  { href: '/contact', label: ui.nav.contact, icon: IconMail },
];

export function isActive(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}
