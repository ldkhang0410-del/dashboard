'use client';

import type { CSSProperties } from 'react';
import { GlassCard } from '@/components/glass/GlassCard';
import { usePlayerStore } from '@/store/usePlayerStore';
import { tracks } from '@/data/tracks';
import { formatTime } from '@/lib/format';
import { useT } from '@/lib/i18n';
import { ui } from '@/data/ui';
import {
  IconPlay,
  IconPause,
  IconPrev,
  IconNext,
  IconVolume,
} from '@/components/icons';

export function PlayerBar() {
  const t = useT();
  const trackIndex = usePlayerStore((s) => s.trackIndex);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const currentTime = usePlayerStore((s) => s.currentTime);
  const duration = usePlayerStore((s) => s.duration);
  const volume = usePlayerStore((s) => s.volume);
  const errored = usePlayerStore((s) => s.errored);
  const { toggle, next, prev, requestSeek, setVolume } = usePlayerStore.getState();

  const track = tracks[trackIndex];
  const allBroken = errored.every(Boolean);
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4 lg:pl-[292px] lg:pr-6">
      <div className="mx-auto max-w-[1140px]">
        <GlassCard className="flex items-center gap-3 px-4 py-2.5 sm:gap-4">
          <div
            className="h-9 w-9 shrink-0 rounded-xl"
            style={{
              background: track.gradient,
              boxShadow: 'inset 0 1px 1px rgba(255,255,255,.4)',
            }}
          />
          <div className="w-28 min-w-0 shrink-0 sm:w-36">
            <div
              className={`truncate text-xs font-semibold text-heading ${allBroken ? 'line-through opacity-60' : ''}`}
            >
              {track.title}
            </div>
            <div className="truncate text-[10px] text-muted">
              {allBroken ? t(ui.common.playerUnavailable) : track.artist}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous track"
              onClick={prev}
              disabled={allBroken}
              className="p-1.5 text-muted transition-colors hover:text-fg disabled:opacity-40"
            >
              <IconPrev width={15} height={15} />
            </button>
            <button
              type="button"
              aria-label={isPlaying ? 'Pause' : 'Play'}
              onClick={toggle}
              disabled={allBroken}
              className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-transform hover:scale-105 disabled:opacity-40"
              style={{
                background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
                boxShadow:
                  'inset 0 2px 2px rgba(255,255,255,.45), inset 0 -3px 6px rgba(0,0,0,.3), 0 6px 14px rgba(236,72,153,.4)',
              }}
            >
              {isPlaying ? <IconPause width={15} height={15} /> : <IconPlay width={15} height={15} />}
            </button>
            <button
              type="button"
              aria-label="Next track"
              onClick={next}
              disabled={allBroken}
              className="p-1.5 text-muted transition-colors hover:text-fg disabled:opacity-40"
            >
              <IconNext width={15} height={15} />
            </button>
          </div>

          <div className="hidden flex-1 items-center gap-2 sm:flex">
            <span className="w-9 text-right font-mono text-[10px] text-muted">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              aria-label="Seek"
              min={0}
              max={duration || 0}
              step={0.1}
              value={Math.min(currentTime, duration || 0)}
              onChange={(e) => requestSeek(Number(e.target.value))}
              disabled={allBroken || duration === 0}
              className="w-full"
              style={{ '--range-p': `${progress}%` } as CSSProperties}
            />
            <span className="w-9 font-mono text-[10px] text-muted">
              {formatTime(duration)}
            </span>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <IconVolume width={15} height={15} className="text-muted" />
            <input
              type="range"
              aria-label="Volume"
              min={0}
              max={1}
              step={0.02}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-20"
              style={{ '--range-p': `${volume * 100}%` } as CSSProperties}
            />
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
