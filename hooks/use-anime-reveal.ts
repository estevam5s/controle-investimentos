'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger, utils, createScope, type Scope } from 'animejs';

type RevealOptions = {
  y?: number;
  x?: number;
  opacity?: number;
  delay?: number;
  duration?: number;
  easing?: string;
  stagger?: number;
  selector?: string;
  once?: boolean;
  rootMargin?: string;
};

/**
 * useAnimeReveal — anime.js v4 powered scroll-triggered reveal.
 * Animates children matching `selector` (default `[data-reveal]`) with stagger.
 */
export function useAnimeReveal<T extends HTMLElement = HTMLDivElement>(opts: RevealOptions = {}) {
  const {
    y = 24,
    x = 0,
    opacity = 0,
    delay = 0,
    duration = 700,
    easing = 'out(3)',
    stagger: staggerStep = 80,
    selector = '[data-reveal]',
    once = true,
    rootMargin = '0px 0px -12% 0px',
  } = opts;

  const ref = useRef<T | null>(null);
  const scopeRef = useRef<Scope | null>(null);
  const playedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (once && playedRef.current) return;
        playedRef.current = true;

        scopeRef.current = createScope({ root: el }).add(() => {
          utils.set(selector, { opacity, x, y });
          animate(selector, {
            opacity: 1,
            x: 0,
            y: 0,
            delay: stagger(staggerStep, { start: delay }),
            duration,
            ease: easing,
          });
        });

        if (once) observer.disconnect();
      },
      { threshold: 0.12, rootMargin }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      scopeRef.current?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}
