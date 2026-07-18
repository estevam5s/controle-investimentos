'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface TiltProps {
  children: React.ReactNode;
  className?: string;
  max?: number;
  scale?: number;
  glare?: boolean;
}

/**
 * 3D tilt wrapper — applies perspective + rotateX/rotateY based on pointer.
 * Smoothed with springs for an elegant, premium feel.
 */
export function Tilt({
  children,
  className = '',
  max = 10,
  scale = 1.02,
  glare = true,
}: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [max, -max]), {
    stiffness: 150,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-max, max]), {
    stiffness: 150,
    damping: 18,
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handle = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      mx.set((e.clientX - rect.left) / rect.width - 0.5);
      my.set((e.clientY - rect.top) / rect.height - 0.5);
    };
    const reset = () => {
      mx.set(0);
      my.set(0);
    };
    el.addEventListener('pointermove', handle);
    el.addEventListener('pointerleave', reset);
    return () => {
      el.removeEventListener('pointermove', handle);
      el.removeEventListener('pointerleave', reset);
    };
  }, [mx, my]);

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      whileHover={{ scale }}
      className={`perspective-2000 ${className}`}
    >
      {glare && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(400px circle at 50% 0%, hsl(var(--primary) / 0.12), transparent 60%)',
          }}
        />
      )}
      {children}
    </motion.div>
  );
}
