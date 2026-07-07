import type { LocalizedString } from '@/lib/types';

export type Track = {
  title: string;
  artist: string;
  src: string;
  /** cover art gradient */
  gradient: string;
};

/**
 * Placeholder ambient loops generated with ffmpeg (public/audio/).
 * TODO: replace with licensed royalty-free tracks (e.g. Pixabay Music, CC0)
 * and update the credit line below.
 */
export const tracks: Track[] = [
  {
    title: 'Violet Drift',
    artist: 'Generated Ambience',
    src: '/audio/violet-drift.mp3',
    gradient: 'linear-gradient(135deg, #4c1d95, #ec4899)',
  },
  {
    title: 'Glass Rain',
    artist: 'Generated Ambience',
    src: '/audio/glass-rain.mp3',
    gradient: 'linear-gradient(135deg, #1e3a5f, #8b5cf6)',
  },
  {
    title: 'Night Circuit',
    artist: 'Generated Ambience',
    src: '/audio/night-circuit.mp3',
    gradient: 'linear-gradient(135deg, #701a4d, #38bdf8)',
  },
];

export const musicCredit: LocalizedString = {
  en: 'Background music: ambient loops generated for this site (placeholder — to be replaced with credited royalty-free tracks).',
  vi: 'Nhạc nền: các đoạn ambient được tạo riêng cho trang này (tạm thời — sẽ thay bằng nhạc royalty-free có ghi công).',
};
