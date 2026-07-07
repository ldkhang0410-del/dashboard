'use client';

import { useEffect, type ReactNode } from 'react';
import { AuroraBackground } from '@/components/layout/AuroraBackground';
import { Sidebar } from '@/components/layout/Sidebar';
import { PlayerBar } from '@/components/layout/PlayerBar';
import { MobileNav } from '@/components/layout/MobileNav';
import { AudioEngine } from '@/components/player/AudioEngine';

/** Cursor-tracked specular highlight: shifts every droplet's gloss slightly. */
function useSpecularTracker() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 26;
        document.documentElement.style.setProperty('--spec-x', `${x}%`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
}

export function Shell({ children }: { children: ReactNode }) {
  useSpecularTracker();

  return (
    <>
      <AuroraBackground />
      <AudioEngine />
      <MobileNav />
      <div className="mx-auto flex w-full max-w-[1440px] gap-5 px-4 lg:px-6">
        <Sidebar />
        <main className="min-w-0 flex-1 pt-5 pb-36 lg:pt-7">{children}</main>
      </div>
      <PlayerBar />
    </>
  );
}
