import { Terminal } from 'lucide-react';
import { cn } from '@/lib/cn';

interface LogoProps {
  size?: 'sm' | 'md';
  showTag?: boolean;
  className?: string;
}

export function Logo({ size = 'md', showTag = false, className }: LogoProps) {
  return (
    <span className={cn('group flex items-center gap-2.5 whitespace-nowrap', className)}>
      <span
        className={cn(
          'flex items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 p-px shadow-lg shadow-cyan-500/10',
          size === 'md' ? 'h-9 w-9' : 'h-8 w-8',
        )}
      >
        <span className="flex h-full w-full items-center justify-center rounded-[7px] bg-canvas">
          <Terminal className="h-4 w-4 text-cyan-400 transition-transform group-hover:scale-110" aria-hidden />
        </span>
      </span>
      <span className="flex items-baseline gap-1.5">
        <span className="text-lg font-bold tracking-tight text-white">
          Aceler.
          <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">IA</span> Dev
        </span>
        {showTag && <span className="font-mono text-[11px] tracking-wider text-cyan-400/80">IFPR</span>}
      </span>
    </span>
  );
}
