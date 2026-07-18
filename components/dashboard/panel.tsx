'use client';

import { Card } from '@/components/ui/card';

interface PanelProps {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}

export function Panel({ title, subtitle, action, className = '', bodyClassName = '', children }: PanelProps) {
  return (
    <div
      data-page-enter
      className={`rounded-2xl border border-border bg-card/40 ${className}`}
    >
      {(title || action) && (
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            {title && <p className="font-sora text-sm font-semibold">{title}</p>}
            {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      <div className={`p-5 ${bodyClassName}`}>{children}</div>
    </div>
  );
}
