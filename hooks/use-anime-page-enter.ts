'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, stagger, createScope, type Scope, utils } from 'animejs';

/**
 * useAnimePageEnter — animates `[data-page-enter]` children on mount.
 * Use on dashboard pages for a consistent enter animation.
 */
export function useAnimePageEnter<T extends HTMLElement = HTMLDivElement>(opts: {
  selector?: string;
  y?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
} = {}) {
  const { selector = '[data-page-enter]', y = 24, duration = 600, stagger: st = 70, delay = 80 } = opts;
  const ref = useRef<T | null>(null);
  const scopeRef = useRef<Scope | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const raf = requestAnimationFrame(() => {
      scopeRef.current = createScope({ root: el }).add(() => {
        utils.set(selector, { opacity: 0, translateY: y });
        animate(selector, {
          opacity: 1,
          translateY: 0,
          delay: stagger(st, { start: delay }),
          duration,
          ease: 'out(3)',
        });
      });
      // mark done after animation
      const t = setTimeout(() => setDone(true), delay + duration + st * 10);
      return () => clearTimeout(t);
    });
    return () => {
      cancelAnimationFrame(raf);
      scopeRef.current?.revert();
    };
  }, [selector, y, duration, st, delay]);

  return { ref, done };
}
