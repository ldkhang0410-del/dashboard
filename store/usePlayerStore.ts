import { create } from 'zustand';
import { tracks } from '@/data/tracks';

type PlayerState = {
  trackIndex: number;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  /** tracks whose audio failed to load; next/prev skip them */
  errored: boolean[];
  /** monotonically increasing id so the audio engine applies each seek once */
  seekRequest: { time: number; id: number } | null;

  play: () => void;
  pause: () => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  selectTrack: (index: number) => void;
  setVolume: (v: number) => void;
  requestSeek: (time: number) => void;
  syncTime: (currentTime: number, duration: number) => void;
  trackError: (index: number) => void;
};

function nextPlayable(from: number, errored: boolean[], step: 1 | -1): number | null {
  const n = tracks.length;
  for (let i = 1; i <= n; i++) {
    const candidate = (((from + step * i) % n) + n) % n;
    if (!errored[candidate]) return candidate;
  }
  return null;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  trackIndex: 0,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.7,
  errored: tracks.map(() => false),
  seekRequest: null,

  play: () => set({ isPlaying: true }),
  pause: () => set({ isPlaying: false }),
  toggle: () => set((s) => ({ isPlaying: !s.isPlaying })),

  next: () => {
    const { trackIndex, errored } = get();
    const candidate = nextPlayable(trackIndex, errored, 1);
    if (candidate === null) set({ isPlaying: false });
    else set({ trackIndex: candidate, currentTime: 0, duration: 0 });
  },

  prev: () => {
    const { trackIndex, currentTime, errored } = get();
    // restart current track unless we're right at its start
    if (currentTime > 3) {
      get().requestSeek(0);
      return;
    }
    const candidate = nextPlayable(trackIndex, errored, -1);
    if (candidate !== null) set({ trackIndex: candidate, currentTime: 0, duration: 0 });
  },

  selectTrack: (index) => {
    if (index < 0 || index >= tracks.length) return;
    set({ trackIndex: index, currentTime: 0, duration: 0, isPlaying: true });
  },

  setVolume: (v) => set({ volume: Math.min(1, Math.max(0, v)) }),

  requestSeek: (time) =>
    set((s) => ({
      seekRequest: { time, id: (s.seekRequest?.id ?? 0) + 1 },
      currentTime: time,
    })),

  syncTime: (currentTime, duration) => set({ currentTime, duration }),

  trackError: (index) => {
    const errored = [...get().errored];
    errored[index] = true;
    set({ errored });
    // move on if the broken track is the active one
    if (get().trackIndex === index) {
      const candidate = nextPlayable(index, errored, 1);
      if (candidate === null) set({ isPlaying: false });
      else set({ trackIndex: candidate, currentTime: 0, duration: 0 });
    }
  },
}));
