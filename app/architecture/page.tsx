import { getDocs } from '@/lib/content';
import { ArticleList } from '@/components/shared/ArticleList';
import { PageHeader } from '@/components/shared/PageHeader';
import { ui } from '@/data/ui';

export default function ArchitecturePage() {
  const docs = getDocs('architecture');
  return (
    <div>
      <PageHeader
        title={ui.pages.architectureTitle}
        subtitle={{
          en: 'Deeper write-ups on the architectural decisions behind my systems.',
          vi: 'Các bài viết sâu hơn về những quyết định kiến trúc phía sau các hệ thống của tôi.',
        }}
      />
      <ArticleList docs={docs} basePath="/architecture" />
    </div>
  );
}
