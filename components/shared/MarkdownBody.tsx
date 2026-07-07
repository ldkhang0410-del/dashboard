'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useLocale } from '@/lib/i18n';
import type { LocalizedString } from '@/lib/types';

export function MarkdownBody({ body }: { body: LocalizedString }) {
  const { locale } = useLocale();
  return (
    <div className="md">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{body[locale]}</ReactMarkdown>
    </div>
  );
}
