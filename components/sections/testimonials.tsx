'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { animate, createScope, type Scope, utils } from 'animejs';

interface Testimonial {
  text: string;
  image: string;
  name: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    text: 'Esta plataforma revolucionou minha forma de investir. Centralizei todas as carteiras e acompanho o patrimônio em tempo real, mesmo de viagem.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Briana Patton',
    role: 'Operations Manager',
  },
  {
    text: 'A implementação foi rápida e simples. A interface personalizável e intuitiva tornou o treinamento da equipe desnecessário.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Bilal Ahmed',
    role: 'IT Manager',
  },
  {
    text: 'O suporte é excepcional, guiando desde a configuração até assistência contínua, garantindo nossa satisfação.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Saman Malik',
    role: 'Customer Support Lead',
  },
  {
    text: 'A integração perfeita melhorou nossas operações e eficiência. Recomendo pela interface intuitiva e dados em tempo real.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Omar Raza',
    role: 'CEO',
  },
  {
    text: 'Os recursos robustos e o suporte rápido transformaram nosso fluxo de trabalho, tornando-nos significativamente mais eficientes.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Zainab Hussain',
    role: 'Project Manager',
  },
  {
    text: 'A implementação superou expectativas. Simplificou processos e melhorou o desempenho geral dos investimentos.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Aliza Khan',
    role: 'Business Analyst',
  },
  {
    text: 'Nossas decisões de investimento melhoraram com o design amigável e feedback positivo dos relatórios automáticos.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Farhan Siddiqui',
    role: 'Marketing Director',
  },
  {
    text: 'Entregaram uma solução que superou expectativas, entendendo nossas necessidades e aprimorando nossas operações.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Sana Sheikh',
    role: 'Sales Manager',
  },
  {
    text: 'Com a IA, nossa rentabilidade e diversificação melhoraram significativamente, impulsionando resultados.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150',
    name: 'Hassan Ali',
    role: 'E-commerce Manager',
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

const TestimonialsColumn = (props: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.ul
        animate={{ translateY: '-50%' }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        className="m-0 flex list-none flex-col gap-6 bg-transparent p-0 pb-6 transition-colors duration-300"
      >
        {[0, 1].map((index) => (
          <React.Fragment key={index}>
            {props.testimonials.map(({ text, image, name, role }, i) => (
              <motion.li
                key={`${index}-${i}`}
                aria-hidden={index === 1 ? 'true' : 'false'}
                tabIndex={index === 1 ? -1 : 0}
                whileHover={{
                  scale: 1.03,
                  y: -8,
                  boxShadow:
                    '0 25px 50px -12px rgba(0,0,0,0.4), 0 10px 10px -5px rgba(0,0,0,0.2), 0 0 0 1px hsl(var(--primary)/0.2)',
                  transition: { type: 'spring', stiffness: 400, damping: 17 },
                }}
                className="group w-full max-w-xs cursor-default select-none rounded-3xl border border-border bg-card/60 p-10 shadow-lg shadow-black/5 backdrop-blur-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                <blockquote className="m-0 p-0">
                  <p className="m-0 font-normal leading-relaxed text-muted-foreground transition-colors duration-300">
                    {text}
                  </p>
                  <footer className="mt-6 flex items-center gap-3">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={`Avatar de ${name}`}
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-border transition-all duration-300 ease-in-out group-hover:ring-primary/30"
                    />
                    <div className="flex flex-col">
                      <cite className="not-italic font-semibold leading-5 tracking-tight text-foreground transition-colors duration-300">
                        {name}
                      </cite>
                      <span className="mt-0.5 text-sm leading-5 tracking-tight text-muted-foreground transition-colors duration-300">
                        {role}
                      </span>
                    </div>
                  </footer>
                </blockquote>
              </motion.li>
            ))}
          </React.Fragment>
        ))}
      </motion.ul>
    </div>
  );
};

export function Testimonials() {
  const rootRef = useRef<HTMLDivElement>(null);
  const scopeRef = useRef<Scope | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        scopeRef.current = createScope({ root: el }).add(() => {
          utils.set('[data-treveal]', { opacity: 0, y: 40, rotate: -2 });
          animate('[data-treveal]', {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: 1200,
            ease: 'out(3)',
          });
        });
        observer.disconnect();
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      scopeRef.current?.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-transparent py-24"
    >
      <div data-treveal className="container relative z-10 mx-auto px-4">
        <div className="mx-auto mb-16 flex max-w-[540px] flex-col items-center justify-center">
          <div className="flex justify-center">
            <div className="rounded-full border border-border bg-card/40 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground transition-colors">
              Depoimentos
            </div>
          </div>
          <h2
            id="testimonials-heading"
            className="mt-6 text-center font-sora text-4xl font-extrabold tracking-tight text-balance md:text-5xl"
          >
            O que nossos usuários dizem
          </h2>
          <p className="mt-5 max-w-sm text-center text-lg leading-relaxed text-muted-foreground">
            Descubra como milhares de investidores simplificam sua vida financeira com nossa plataforma.
          </p>
        </div>

        <div
          className="mt-10 flex max-h-[740px] justify-center gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]"
          role="region"
          aria-label="Depoimentos em rolagem"
        >
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </div>
    </section>
  );
}
