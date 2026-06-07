import * as React from 'react';
import { cn } from '@/lib/utils';

interface SurfaceCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'soft' | 'editorial' | 'panel';
}

export function SurfaceCard({
  className,
  variant = 'soft',
  ...props
}: SurfaceCardProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden border border-white/10 transition-colors',
        variant === 'editorial' &&
          'rounded-[2rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(255,255,255,0.015))]',
        variant === 'panel' &&
          'rounded-[1.8rem] bg-white/[0.03] hover:bg-white/[0.05]',
        variant === 'soft' && 'rounded-[1.6rem] bg-zinc-900/65',
        className
      )}
      {...props}
    />
  );
}

