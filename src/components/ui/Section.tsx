import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface SectionProps {
  id?: string;
  className?: string;
  /** Fundo levemente mais escuro para alternar entre seções. */
  muted?: boolean;
  children: ReactNode;
}

export function Section({ id, className, muted = false, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn('relative border-t border-slate-800/80 py-20 sm:py-24', muted && 'bg-slate-950/60', className)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
