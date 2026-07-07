import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { profile } from '@/data/profile';
import { projects, featuredProjects, technologyCount } from '@/data/projects';
import { experience } from '@/data/experience';
import { skillCategories, topSkills } from '@/data/skills';
import { activity } from '@/data/activity';
import { achievements } from '@/data/achievements';
import { quotes } from '@/data/quotes';
import { tracks } from '@/data/tracks';
import { ui } from '@/data/ui';
import { getDocs } from '@/lib/content';

/** Recursively find every {en, vi} pair and assert both sides are non-empty. */
function assertLocalizedComplete(value: unknown, trail: string) {
  if (value === null || typeof value !== 'object') return;
  const obj = value as Record<string, unknown>;
  if (typeof obj.en === 'string' || typeof obj.vi === 'string') {
    expect(typeof obj.en, `${trail}.en must be a string`).toBe('string');
    expect(typeof obj.vi, `${trail}.vi must be a string`).toBe('string');
    expect((obj.en as string).trim(), `${trail}.en must not be empty`).not.toBe('');
    expect((obj.vi as string).trim(), `${trail}.vi must not be empty`).not.toBe('');
    return;
  }
  for (const [key, child] of Object.entries(obj)) {
    assertLocalizedComplete(child, `${trail}.${key}`);
  }
}

describe('bilingual completeness', () => {
  const sources: Record<string, unknown> = {
    profile,
    projects,
    experience,
    skillCategories,
    activity,
    achievements,
    quotes,
    ui,
  };
  for (const [name, data] of Object.entries(sources)) {
    it(`${name} has non-empty en+vi for every localized string`, () => {
      assertLocalizedComplete(data, name);
    });
  }
});

describe('projects', () => {
  it('slugs are unique', () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('exactly 3 featured projects for the dashboard row', () => {
    expect(featuredProjects.length).toBe(3);
  });

  it('every project has an EN and VI markdown write-up', () => {
    for (const p of projects) {
      for (const locale of ['en', 'vi']) {
        const file = path.join(
          process.cwd(),
          'content',
          'projects',
          `${p.slug}.${locale}.md`
        );
        expect(fs.existsSync(file), `missing ${file}`).toBe(true);
      }
    }
  });

  it('technology count is a sane computed stat', () => {
    expect(technologyCount).toBeGreaterThan(5);
  });
});

describe('long-form content', () => {
  for (const section of ['blog', 'architecture'] as const) {
    it(`${section} docs load with titles, dates, and VI translations`, () => {
      const docs = getDocs(section);
      expect(docs.length).toBeGreaterThanOrEqual(3);
      for (const doc of docs) {
        expect(doc.meta.title.en.trim()).not.toBe('');
        expect(doc.meta.title.vi.trim()).not.toBe('');
        expect(Number.isNaN(Date.parse(doc.meta.date))).toBe(false);
        expect(doc.body.en.trim()).not.toBe('');
        // real translation, not the EN fallback
        const viFile = path.join(
          process.cwd(),
          'content',
          section,
          `${doc.slug}.vi.md`
        );
        expect(fs.existsSync(viFile), `missing ${viFile}`).toBe(true);
      }
    });
  }

  it('docs are sorted newest first', () => {
    const docs = getDocs('blog');
    const dates = docs.map((d) => d.meta.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });
});

describe('tracks & activity', () => {
  it('every track file exists in public/', () => {
    for (const track of tracks) {
      const file = path.join(process.cwd(), 'public', track.src);
      expect(fs.existsSync(file), `missing ${file}`).toBe(true);
    }
  });

  it('activity dates parse and are newest first', () => {
    for (const entry of activity) {
      expect(Number.isNaN(Date.parse(entry.date))).toBe(false);
    }
    const dates = activity.map((a) => a.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it('top skills exist and levels are percentages', () => {
    expect(topSkills.length).toBeGreaterThanOrEqual(3);
    for (const cat of skillCategories) {
      for (const s of cat.skills) {
        expect(s.level).toBeGreaterThan(0);
        expect(s.level).toBeLessThanOrEqual(100);
      }
    }
  });

  it('resume.pdf is present for the contact page download', () => {
    expect(fs.existsSync(path.join(process.cwd(), 'public', 'resume.pdf'))).toBe(true);
  });
});
