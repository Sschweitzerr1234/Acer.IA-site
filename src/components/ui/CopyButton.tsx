import { Check, Copy } from 'lucide-react';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { cn } from '@/lib/cn';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  /** "icon" = botão compacto sobre blocos de código. */
  variant?: 'icon' | 'link' | 'secondary';
  className?: string;
  title?: string;
}

export function CopyButton({
  text,
  label = 'Copiar',
  copiedLabel = 'Copiado!',
  variant = 'link',
  className,
  title,
}: CopyButtonProps) {
  const { copy, isCopied } = useCopyToClipboard();
  const copied = isCopied();
  const Icon = copied ? Check : Copy;

  const styles = {
    icon: 'absolute right-2 top-2 rounded-md bg-slate-800/90 p-1.5 text-slate-300 hover:bg-slate-700 hover:text-white',
    link: 'inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white',
    secondary:
      'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-semibold text-white shadow-md hover:border-cyan-500/50 hover:bg-slate-700',
  } as const;

  return (
    <button
      type="button"
      onClick={() => void copy(text)}
      className={cn('transition-colors', styles[variant], className)}
      title={title ?? label}
      aria-label={variant === 'icon' ? (title ?? label) : undefined}
    >
      <Icon className={cn(variant === 'secondary' ? 'h-4 w-4' : 'h-3.5 w-3.5', copied && 'text-emerald-400')} aria-hidden />
      {variant !== 'icon' && <span className={cn(copied && 'text-emerald-400')}>{copied ? copiedLabel : label}</span>}
      <span className="sr-only" aria-live="polite">
        {copied ? copiedLabel : ''}
      </span>
    </button>
  );
}
