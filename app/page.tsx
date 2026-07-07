import { Hero } from '@/components/dashboard/Hero';
import { StatsRow } from '@/components/dashboard/StatsRow';
import { FeaturedProjects } from '@/components/dashboard/FeaturedProjects';
import { NowPlaying } from '@/components/dashboard/NowPlaying';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { TopSkills } from '@/components/dashboard/TopSkills';
import { getArticleCount } from '@/lib/content';
import { projects, technologyCount } from '@/data/projects';
import { profile } from '@/data/profile';

export default function DashboardPage() {
  // computed at build time so the numbers never lie
  const stats = {
    years: profile.yearsExperience,
    systems: projects.length,
    articles: getArticleCount(),
    technologies: technologyCount,
  };

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_280px]">
      <div className="flex min-w-0 flex-col gap-4">
        <Hero />
        <StatsRow stats={stats} />
        <FeaturedProjects />
      </div>
      <div className="flex flex-col gap-4">
        <NowPlaying />
        <ActivityFeed />
        <TopSkills />
      </div>
    </div>
  );
}
