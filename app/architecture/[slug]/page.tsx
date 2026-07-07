import { notFound } from 'next/navigation';
import { getDoc, getDocs } from '@/lib/content';
import { ArticleReader } from '@/components/shared/ArticleReader';

export function generateStaticParams() {
  return getDocs('architecture').map((d) => ({ slug: d.slug }));
}

export default async function ArchitectureArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getDoc('architecture', slug);
  if (!doc) notFound();
  return <ArticleReader doc={doc} backHref="/architecture" />;
}
