import { cn } from '@/lib/cn';
import { CopyButton } from './CopyButton';

interface CodeBlockProps {
  code: string;
  className?: string;
  copyable?: boolean;
  copyTitle?: string;
}

export function CodeBlock({ code, className, copyable = false, copyTitle = 'Copiar código' }: CodeBlockProps) {
  return (
    <div
      className={cn(
        'scrollbar-thin relative overflow-x-auto rounded-xl border border-slate-800 bg-[#07090e] p-4 font-mono text-[11px] leading-relaxed text-slate-300 sm:text-xs',
        className,
      )}
    >
      <pre className={cn(copyable && 'pr-8')}>
        <code>{code}</code>
      </pre>
      {copyable && <CopyButton text={code} variant="icon" title={copyTitle} />}
    </div>
  );
}
