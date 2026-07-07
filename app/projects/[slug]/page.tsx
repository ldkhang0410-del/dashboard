import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import { getDoc } from '@/lib/content';
import { ProjectDetail } from '@/components/shared/ProjectDetail';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const doc = getDoc('projects', slug);
  return <ProjectDetail project={project} body={doc?.body ?? null} />;
}
