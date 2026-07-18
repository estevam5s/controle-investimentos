'use client';

import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KpiCardProps {
  label: string;
  value: string;
  delta?: string;
  up?: boolean;
  sub?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export function KpiCard({ label, value, delta, up, sub, icon: Icon }: KpiCardProps) {
  return (
    <div
      data-page-enter
      className="group rounded-2xl border border-border bg-card/40 p-5 transition-all hover:border-primary/30 hover:shadow-[0_0_32px_-8px_hsl(var(--primary)/0.3)]"
    >
      <div className="flex items-center justify-between">
        {Icon && (
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
            <Icon className="h-5 w-5" />
          </span>
        )}
        {delta && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-medium',
              up ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
            )}
          >
            {up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {delta}
          </span>
        )}
      </div>
      <p className="mt-4 text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 font-sora text-2xl font-semibold">{value}</p>
      {sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}
    </div>
  );
}
