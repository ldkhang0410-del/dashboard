import type { LocalizedString } from '@/lib/types';

export type Quote = { text: LocalizedString; author: string };

export const quotes: Quote[] = [
  {
    text: {
      en: '“Code is like humor. When you have to explain it, it’s bad.”',
      vi: '“Code cũng như chuyện đùa. Phải giải thích thì tức là dở.”',
    },
    author: 'Cory House',
  },
  {
    text: {
      en: '“Make it work, make it right, make it fast.”',
      vi: '“Làm cho chạy, làm cho đúng, làm cho nhanh.”',
    },
    author: 'Kent Beck',
  },
  {
    text: {
      en: '“Simplicity is prerequisite for reliability.”',
      vi: '“Đơn giản là điều kiện tiên quyết của độ tin cậy.”',
    },
    author: 'Edsger W. Dijkstra',
  },
  {
    text: {
      en: '“The second call must be a no-op — retries should be safe by construction.”',
      vi: '“Lần gọi thứ hai phải là no-op — retry phải an toàn từ trong thiết kế.”',
    },
    author: 'a code comment I stand by',
  },
];
