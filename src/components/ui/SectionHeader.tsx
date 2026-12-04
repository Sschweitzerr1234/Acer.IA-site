import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
}

export function SectionHeader({ eyebrow, title, description, id }: SectionHeaderProps) {
  return (
    <header className="mx-auto mb-12 max-w-3xl text-center sm:mb-14">
      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-cyan-400">{eyebrow}</p>
      <h2 id={id} className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-slate-300">{description}</p>}
    </header>
  );
}
