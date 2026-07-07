import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import type { LocalizedString } from '@/lib/types';

export type Section = 'blog' | 'architecture' | 'projects';

export type DocMeta = {
  title: LocalizedString;
  date: string;
  tags: string[];
};

export type Doc = {
  slug: string;
  meta: DocMeta;
  body: LocalizedString;
};

const CONTENT_ROOT = path.join(process.cwd(), 'content');

/**
 * Long-form content: `content/<section>/<slug>.en.md` is the source of truth
 * (frontmatter + body); `<slug>.vi.md` provides the Vietnamese body and
 * falls back to English when missing (build warns).
 */
export function getDoc(section: Section, slug: string): Doc | null {
  const enPath = path.join(CONTENT_ROOT, section, `${slug}.en.md`);
  if (!fs.existsSync(enPath)) return null;

  const en = matter(fs.readFileSync(enPath, 'utf8'));
  const viPath = path.join(CONTENT_ROOT, section, `${slug}.vi.md`);
  let viBody = en.content;
  if (fs.existsSync(viPath)) {
    viBody = matter(fs.readFileSync(viPath, 'utf8')).content;
  } else {
    console.warn(`[content] missing VI translation: ${section}/${slug} — falling back to EN`);
  }

  const fmTitle = en.data.title as { en?: string; vi?: string } | string | undefined;
  const title: LocalizedString =
    typeof fmTitle === 'object' && fmTitle?.en
      ? { en: fmTitle.en, vi: fmTitle.vi ?? fmTitle.en }
      : { en: String(fmTitle ?? slug), vi: String(fmTitle ?? slug) };

  // gray-matter parses YAML dates into Date objects — normalize to yyyy-mm-dd
  const rawDate = en.data.date as Date | string | undefined;
  const date =
    rawDate instanceof Date
      ? rawDate.toISOString().slice(0, 10)
      : String(rawDate ?? '');

  return {
    slug,
    meta: {
      title,
      date,
      tags: (en.data.tags as string[]) ?? [],
    },
    body: { en: en.content, vi: viBody },
  };
}

export function getDocs(section: Section): Doc[] {
  const dir = path.join(CONTENT_ROOT, section);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.en.md'))
    .map((f) => getDoc(section, f.replace(/\.en\.md$/, '')))
    .filter((d): d is Doc => d !== null)
    .sort((a, b) => b.meta.date.localeCompare(a.meta.date));
}

/** Dashboard stat: total published articles (blog + architecture notes). */
export function getArticleCount(): number {
  return getDocs('blog').length + getDocs('architecture').length;
}
