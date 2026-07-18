'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger, createScope, type Scope, utils } from 'animejs';
import { Navbar } from '@/components/sections/navbar';
import { Footer } from '@/components/sections/footer';

interface PublicPageProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function PublicPage({ title, description, children }: PublicPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const scopeRef = useRef<Scope | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        scopeRef.current = createScope({ root: el }).add(() => {
          utils.set('[data-preveal]', { opacity: 0, translateY: 24 });
          animate('[data-preveal]', {
            opacity: 1,
            translateY: 0,
            delay: stagger(80, { start: 80 }),
            duration: 700,
            ease: 'out(3)',
          });
        });
        observer.disconnect();
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      scopeRef.current?.revert();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section ref={rootRef} className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 grid-bg" aria-hidden />
        <div
          className="absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
          style={{ background: 'radial-gradient(circle, hsl(var(--primary) / 0.2), transparent 65%)' }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div data-preveal className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary">
              Controle de Investimentos
            </span>
            <h1 className="mt-5 font-sora text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-5 text-lg text-muted-foreground text-balance">{description}</p>
          </div>
          {children && <div className="mt-16">{children}</div>}
        </div>
      </section>
      <Footer />
    </div>
  );
}
