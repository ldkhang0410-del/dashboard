'use client';

import { useEffect, useRef } from 'react';
import { usePlayerStore } from '@/store/usePlayerStore';
import { tracks } from '@/data/tracks';

/**
 * The single <audio> element for the whole app. Lives in the persistent
 * shell so playback survives page navigation.
 */
export function AudioEngine() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const trackIndex = usePlayerStore((s) => s.trackIndex);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const volume = usePlayerStore((s) => s.volume);
  const seekRequest = usePlayerStore((s) => s.seekRequest);

  // switch track
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = tracks[trackIndex].src;
    audio.load();
    if (usePlayerStore.getState().isPlaying) {
      audio.play().catch(() => usePlayerStore.getState().pause());
    }
  }, [trackIndex]);

  // play / pause
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) audio.play().catch(() => usePlayerStore.getState().pause());
    else audio.pause();
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    if (seekRequest && audioRef.current) {
      audioRef.current.currentTime = seekRequest.time;
    }
  }, [seekRequest]);

  return (
    <audio
      ref={audioRef}
      preload="metadata"
      onTimeUpdate={(e) => {
        const a = e.currentTarget;
        usePlayerStore.getState().syncTime(a.currentTime, a.duration || 0);
      }}
      onEnded={() => usePlayerStore.getState().next()}
      onError={() => usePlayerStore.getState().trackError(usePlayerStore.getState().trackIndex)}
    />
  );
}
