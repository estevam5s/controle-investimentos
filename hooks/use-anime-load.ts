'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger, createScope, type Scope } from 'animejs';

/**
 * useAnimeLoad — runs an anime.js timeline once on mount (page-load animation).
 * Targets `[data-load]` children with a staggered fade-up.
 */
export function useAnimeLoad<T extends HTMLElement = HTMLDivElement>(opts: {
  selector?: string;
  y?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
} = {}) {
  const { selector = '[data-load]', y = 28, duration = 800, delay = 100, stagger: st = 90 } = opts;
  const ref = useRef<T | null>(null);
  const scopeRef = useRef<Scope | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // ensure visible before measuring
    const raf = requestAnimationFrame(() => {
      scopeRef.current = createScope({ root: el }).add(() => {
        animate(selector, {
          opacity: [0, 1],
          translateY: [y, 0],
          delay: stagger(st, { start: delay }),
          duration,
          ease: 'out(3)',
        });
      });
    });
    return () => {
      cancelAnimationFrame(raf);
      scopeRef.current?.revert();
    };
  }, [selector, y, duration, delay, st]);

  return ref;
}
