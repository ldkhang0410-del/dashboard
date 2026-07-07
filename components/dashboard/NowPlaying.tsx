'use client';

import { clsx } from 'clsx';
import { GlassCard } from '@/components/glass/GlassCard';
import { usePlayerStore } from '@/store/usePlayerStore';
import { tracks } from '@/data/tracks';
import { useT } from '@/lib/i18n';
import { ui } from '@/data/ui';
import { IconPlay, IconPause } from '@/components/icons';

export function NowPlaying() {
  const t = useT();
  const trackIndex = usePlayerStore((s) => s.trackIndex);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const errored = usePlayerStore((s) => s.errored);
  const { toggle, selectTrack } = usePlayerStore.getState();

  const track = tracks[trackIndex];

  return (
    <GlassCard className="p-4">
      <div className="flex items-start justify-between">
        <h2 className="text-sm font-semibold text-heading">
          ♪ {t(ui.dashboard.nowPlaying)}
        </h2>
        <span className={clsx('eq', !isPlaying && 'paused')} aria-hidden="true">
          <span style={{ height: '60%' }} />
          <span style={{ height: '100%' }} />
          <span style={{ height: '45%' }} />
          <span style={{ height: '80%' }} />
        </span>
      </div>

      <button
        type="button"
        aria-label={isPlaying ? 'Pause' : 'Play'}
        onClick={toggle}
        className="group relative mt-3 block h-24 w-full overflow-hidden rounded-[22px]"
        style={{
          background: track.gradient,
          boxShadow:
            'inset 0 2px 2px rgba(255,255,255,.4), 0 8px 18px -6px rgba(236,72,153,.5)',
        }}
      >
        <span
          className="absolute left-[8%] top-[6%] h-[26%] w-[44%] -rotate-12 rounded-full"
          style={{
            background:
              'radial-gradient(closest-side, rgba(255,255,255,.5), transparent)',
          }}
        />
        <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 transition-opacity group-hover:opacity-100">
          {isPlaying ? <IconPause width={26} height={26} /> : <IconPlay width={26} height={26} />}
        </span>
      </button>

      <div className="mt-2.5 text-[13px] font-semibold text-heading">
        {track.title}
      </div>
      <div className="text-[11px] text-muted">{track.artist}</div>

      <ul className="mt-3 flex flex-col gap-0.5">
        {tracks.map((tr, i) => (
          <li key={tr.src}>
            <button
              type="button"
              onClick={() => selectTrack(i)}
              disabled={errored[i]}
              className={clsx(
                'flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-[11px] transition-colors',
                i === trackIndex ? 'text-heading' : 'text-muted hover:text-fg',
                errored[i] && 'line-through opacity-40'
              )}
              style={
                i === trackIndex
                  ? {
                      background:
                        'linear-gradient(150deg, rgba(255,255,255,.12), rgba(255,255,255,.03))',
                      boxShadow: 'inset 0 1px 1px rgba(255,255,255,.3)',
                    }
                  : undefined
              }
            >
              <span
                className="h-4 w-4 shrink-0 rounded-md"
                style={{ background: tr.gradient }}
              />
              {tr.title}
            </button>
          </li>
        ))}
      </ul>
    </GlassCard>
  );
}
