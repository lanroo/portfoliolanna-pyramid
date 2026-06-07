import * as React from 'react';
import { cn } from '@/lib/utils';

interface PillTagProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'default' | 'muted';
}

export function PillTag({
  className,
  tone = 'default',
  ...props
}: PillTagProps) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full border px-3 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors',
        tone === 'default'
          ? 'border-white/10 bg-white/[0.03] text-zinc-300'
          : 'border-white/10 bg-transparent text-zinc-500',
        className
      )}
      {...props}
    />
  );
}

