'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';
import createGlobe from 'cobe';

/**
 * WebGL globe (cobe) with a marker on Ho Chi Minh City.
 * Falls back to a CSS glass sphere when WebGL is unavailable.
 */
export function Globe({ size = 150 }: { size?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (!canvasRef.current || failed) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const light = resolvedTheme === 'light';
    let phi = 3.6; // start facing Vietnam
    try {
      const globe = createGlobe(canvasRef.current, {
        devicePixelRatio: 2,
        width: size * 2,
        height: size * 2,
        phi,
        theta: 0.18,
        dark: light ? 0 : 1,
        diffuse: 1.2,
        mapSamples: 14000,
        mapBrightness: light ? 3.2 : 5.2,
        baseColor: light ? [0.75, 0.68, 0.95] : [0.42, 0.32, 0.7],
        markerColor: [0.93, 0.28, 0.6],
        glowColor: light ? [0.8, 0.7, 1] : [0.45, 0.3, 0.85],
        markers: [{ location: [10.78, 106.7], size: 0.08 }],
        onRender: (state) => {
          if (!reduced) {
            state.phi = phi;
            phi += 0.0035;
          }
        },
      });
      return () => globe.destroy();
    } catch {
      setFailed(true);
    }
  }, [size, failed, resolvedTheme]);

  if (failed) {
    // static glass sphere fallback
    return (
      <div
        aria-hidden="true"
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          background:
            'radial-gradient(circle at 35% 28%, rgba(255,255,255,.28) 0%, rgba(167,139,250,.18) 22%, rgba(30,18,60,.55) 60%, rgba(10,6,20,.7) 100%)',
          boxShadow:
            'inset -14px -10px 28px rgba(0,0,0,.5), inset 6px 6px 14px rgba(255,255,255,.18), 0 14px 30px -8px rgba(124,58,237,.5)',
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ width: size, height: size }}
    />
  );
}
