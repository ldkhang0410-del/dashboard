import { getDocs } from '@/lib/content';
import { ArticleList } from '@/components/shared/ArticleList';
import { PageHeader } from '@/components/shared/PageHeader';
import { ui } from '@/data/ui';

export default function BlogPage() {
  const docs = getDocs('blog');
  return (
    <div>
      <PageHeader
        title={ui.pages.blogTitle}
        subtitle={{
          en: 'Engineering notes from building payment systems — patterns I keep reaching for.',
          vi: 'Ghi chú kỹ thuật từ việc xây dựng hệ thống thanh toán — những pattern tôi dùng đi dùng lại.',
        }}
      />
      <ArticleList docs={docs} basePath="/blog" />
    </div>
  );
}
