import { beforeEach, describe, expect, it } from 'vitest';
import { usePlayerStore } from '@/store/usePlayerStore';
import { tracks } from '@/data/tracks';

const initial = {
  trackIndex: 0,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.7,
  errored: tracks.map(() => false),
  seekRequest: null,
};

beforeEach(() => {
  usePlayerStore.setState(initial);
});

describe('player store', () => {
  it('toggle flips playback', () => {
    usePlayerStore.getState().toggle();
    expect(usePlayerStore.getState().isPlaying).toBe(true);
    usePlayerStore.getState().toggle();
    expect(usePlayerStore.getState().isPlaying).toBe(false);
  });

  it('next wraps around the playlist', () => {
    for (let i = 0; i < tracks.length; i++) usePlayerStore.getState().next();
    expect(usePlayerStore.getState().trackIndex).toBe(0);
  });

  it('prev restarts the current track after 3 seconds of playback', () => {
    usePlayerStore.setState({ trackIndex: 1, currentTime: 10 });
    usePlayerStore.getState().prev();
    expect(usePlayerStore.getState().trackIndex).toBe(1);
    expect(usePlayerStore.getState().seekRequest?.time).toBe(0);
  });

  it('prev goes to the previous track near the start', () => {
    usePlayerStore.setState({ trackIndex: 1, currentTime: 1 });
    usePlayerStore.getState().prev();
    expect(usePlayerStore.getState().trackIndex).toBe(0);
  });

  it('next skips errored tracks', () => {
    const errored = tracks.map(() => false);
    errored[1] = true;
    usePlayerStore.setState({ errored });
    usePlayerStore.getState().next();
    expect(usePlayerStore.getState().trackIndex).toBe(2 % tracks.length);
  });

  it('erroring the active track advances to a playable one', () => {
    usePlayerStore.setState({ isPlaying: true });
    usePlayerStore.getState().trackError(0);
    expect(usePlayerStore.getState().trackIndex).not.toBe(0);
    expect(usePlayerStore.getState().isPlaying).toBe(true);
  });

  it('stops when every track is broken', () => {
    for (let i = 0; i < tracks.length; i++) usePlayerStore.getState().trackError(i);
    expect(usePlayerStore.getState().isPlaying).toBe(false);
  });

  it('volume is clamped to [0, 1]', () => {
    usePlayerStore.getState().setVolume(4);
    expect(usePlayerStore.getState().volume).toBe(1);
    usePlayerStore.getState().setVolume(-1);
    expect(usePlayerStore.getState().volume).toBe(0);
  });

  it('selectTrack ignores out-of-range indexes', () => {
    usePlayerStore.getState().selectTrack(99);
    expect(usePlayerStore.getState().trackIndex).toBe(0);
    usePlayerStore.getState().selectTrack(1);
    expect(usePlayerStore.getState().trackIndex).toBe(1);
    expect(usePlayerStore.getState().isPlaying).toBe(true);
  });
});
