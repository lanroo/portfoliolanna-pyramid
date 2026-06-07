import * as React from 'react';
import { cn } from '@/lib/utils';

export function SectionShell({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mx-auto w-full max-w-[1440px] px-3 lg:px-6', className)}
      {...props}
    />
  );
}

