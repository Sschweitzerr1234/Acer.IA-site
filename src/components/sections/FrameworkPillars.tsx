import { AlertTriangle, ShieldCheck, Terminal } from 'lucide-react';
import { useRef, useState, type KeyboardEvent } from 'react';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { CopyButton } from '@/components/ui/CopyButton';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { frameworkPillars } from '@/data/frameworkPillars';
import { cn } from '@/lib/cn';

export function FrameworkPillars() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pillar = frameworkPillars[activeIndex];

  // Navegação por setas entre as abas (padrão WAI-ARIA).
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = frameworkPillars.length - 1;
    const next =
      event.key === 'ArrowRight' ? (activeIndex === last ? 0 : activeIndex + 1)
      : event.key === 'ArrowLeft' ? (activeIndex === 0 ? last : activeIndex - 1)
      : event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <Section id="framework" muted>
      <SectionHeader
        eyebrow="Arquitetura do Protocolo Sintático"
        title="Os 5 Pilares da Engenharia de Prompt Segura"
        description="Uma gramática formal de comunicação homem-máquina projetada para converter intenções vagas em diretivas determinísticas de engenharia de software."
      />

      <div
        role="tablist"
        aria-label="Pilares do framework"
        className="mx-auto mb-10 grid max-w-4xl grid-cols-2 gap-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-1.5 shadow-lg sm:grid-cols-3 md:grid-cols-5"
      >
        {frameworkPillars.map((p, index) => {
          const active = index === activeIndex;
          return (
            <button
              key={p.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`pillar-tab-${p.id}`}
              aria-selected={active}
              aria-controls="pillar-panel"
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={handleKeyDown}
              className={cn(
                'min-w-0 rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition-all sm:text-sm',
                index === frameworkPillars.length - 1 && 'col-span-2 sm:col-span-1',
                active
                  ? 'border-cyan-500/40 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 text-white shadow-sm shadow-cyan-500/10'
                  : 'border-transparent text-slate-400 hover:bg-slate-800/50 hover:text-slate-200',
              )}
            >
              <span className="block font-mono text-[11px] text-cyan-400">{p.tag}</span>
              <span className="block truncate">{p.name.split('&')[0].trim()}</span>
            </button>
          );
        })}
      </div>

      <div
        id="pillar-panel"
        role="tabpanel"
        aria-labelledby={`pillar-tab-${pillar.id}`}
        className="overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/60 shadow-2xl backdrop-blur-sm"
      >
        <div
          key={pillar.id}
          className="flex animate-fade-in flex-col justify-between gap-6 border-b border-slate-800/80 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 md:flex-row md:items-center"
        >
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-md border border-cyan-800/60 bg-cyan-950/60 px-3 py-1 font-mono text-xs font-semibold text-cyan-300">
              <Terminal className="h-3.5 w-3.5" aria-hidden />
              <span>
                Pilar {activeIndex + 1} de {frameworkPillars.length}: {pillar.tag}
              </span>
            </p>
            <h3 className="mb-2 text-2xl font-bold text-white sm:text-3xl">{pillar.name}</h3>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-300">{pillar.summary}</p>
          </div>
          <CopyButton
            text={pillar.ideSnippetExample}
            label="Copiar Snippet VS Code"
            copiedLabel="Snippet Copiado!"
            variant="secondary"
            className="shrink-0 self-start md:self-center"
          />
        </div>

        <div key={`${pillar.id}-body`} className="grid animate-fade-in grid-cols-1 divide-y divide-slate-800 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <div className="space-y-6 p-6 sm:p-8">
            <div>
              <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-cyan-400">
                Fundamentação Teórica & Redução Estocástica
              </h4>
              <p className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-4 text-sm leading-relaxed text-slate-300">
                {pillar.whyItMatters}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <PracticeList tone="good" title="Boas Práticas" items={pillar.bestPractices} />
              <PracticeList tone="bad" title="Anti-Padrões a Evitar" items={pillar.antiPatterns} />
            </div>
          </div>

          <div className="min-w-0 space-y-6 bg-slate-950/50 p-6 sm:p-8">
            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-400">
                <span className="text-cyan-400">Estrutura de Snippet para IDE:</span>
                <span>Formato VS Code Tabstops</span>
              </div>
              <CodeBlock code={pillar.ideSnippetExample} />
            </div>
            <div>
              <p className="mb-2 font-mono text-xs text-purple-400">Exemplo Real de Aplicação no IFPR:</p>
              <CodeBlock code={pillar.realWorldSample} className="border-purple-900/30 bg-purple-950/10 text-purple-200/90" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-800 bg-slate-900/80 p-4 text-center text-xs sm:flex-row sm:text-left">
          <span className="text-slate-400">
            Combine os 5 pilares para obter código compilável e seguro na primeira iteração.
          </span>
          <a href="#playground" className="shrink-0 font-semibold text-cyan-400 hover:text-cyan-300 hover:underline">
            Construir Prompt no Playground →
          </a>
        </div>
      </div>
    </Section>
  );
}

function PracticeList({ tone, title, items }: { tone: 'good' | 'bad'; title: string; items: string[] }) {
  const good = tone === 'good';
  const Icon = good ? ShieldCheck : AlertTriangle;
  return (
    <div className={cn('rounded-xl border p-4', good ? 'border-emerald-900/30 bg-emerald-950/10' : 'border-red-900/30 bg-red-950/10')}>
      <h4 className={cn('mb-3 flex items-center gap-2 text-xs font-semibold', good ? 'text-emerald-400' : 'text-red-400')}>
        <Icon className="h-4 w-4 shrink-0" aria-hidden />
        <span>{title}</span>
      </h4>
      <ul className="space-y-2 text-xs text-slate-300">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-1.5">
            <span className={cn('shrink-0 font-bold', good ? 'text-emerald-400' : 'text-red-400')} aria-hidden>
              {good ? '✓' : '×'}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
