import { AlertTriangle, CheckCircle2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { CopyButton } from '@/components/ui/CopyButton';
import { SegmentedControl, type SegmentedOption } from '@/components/ui/SegmentedControl';
import { comparisonCases } from '@/data/comparisonCases';
import { cn } from '@/lib/cn';
import { formatPrompt } from '@/lib/prompt';

type ViewMode = 'split' | 'raw' | 'aceleria';

const viewOptions: SegmentedOption<ViewMode>[] = [
  { value: 'split', label: 'Lado a Lado' },
  { value: 'raw', label: 'Raw Prompting', activeClassName: 'bg-red-500/20 text-red-300' },
  { value: 'aceleria', label: 'Aceler.IA Dev', activeClassName: 'bg-emerald-500/20 text-emerald-300' },
];

export function InteractiveTerminal() {
  const [selectedCaseId, setSelectedCaseId] = useState(comparisonCases[0].id);
  const [view, setView] = useState<ViewMode>('split');

  const current = comparisonCases.find((c) => c.id === selectedCaseId) ?? comparisonCases[0];
  const { rawPrompt: raw, aceleriaPrompt: safe } = current;
  const showRaw = view !== 'aceleria';
  const showSafe = view !== 'raw';

  return (
    <div className="w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950/80 shadow-2xl backdrop-blur-xl">
      {/* Barra superior: casos + modo de visualização */}
      <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-800/80 bg-slate-900/60 p-3 sm:p-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Casos de estudo">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Casos de Estudo:</span>
          {comparisonCases.map((c) => {
            const selected = c.id === selectedCaseId;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setSelectedCaseId(c.id)}
                className={cn(
                  'rounded-lg border px-3 py-1.5 text-xs font-medium transition-all',
                  selected
                    ? 'border-cyan-500/30 bg-cyan-500/15 text-cyan-300 shadow-sm'
                    : 'border-transparent text-slate-400 hover:bg-slate-800/50 hover:text-slate-200',
                )}
              >
                {c.title.split('&')[0].trim()}
              </button>
            );
          })}
        </div>

        <SegmentedControl
          ariaLabel="Modo de visualização"
          options={viewOptions}
          value={view}
          onChange={setView}
          className="shrink-0"
        />
      </div>

      {/* Resumo do caso */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/50 bg-slate-900/30 px-4 py-2.5 text-xs">
        <p className="text-slate-300">
          <span className="font-semibold text-white">{current.title}</span>
          <span className="mx-2 text-slate-500" aria-hidden>
            ·
          </span>
          <span className="text-slate-400">{current.description}</span>
        </p>
        <p className="font-mono text-[11px] text-slate-400">
          Categoria: <span className="text-cyan-400">{current.category}</span>
        </p>
      </div>

      <div
        className={cn(
          'grid',
          view === 'split' && 'grid-cols-1 divide-y divide-slate-800 lg:grid-cols-2 lg:divide-x lg:divide-y-0',
        )}
      >
        {showRaw && (
          <div key={`raw-${current.id}`} className="flex h-full min-w-0 animate-fade-in flex-col bg-[#0a0d16]/90 p-4 sm:p-5">
            <PanelHeader
              dotClassName="animate-pulse bg-red-500"
              title="Raw Prompting (Empírico / Sem Governança)"
              titleClassName="text-red-400"
              badge={raw.cwe}
              badgeClassName="border-red-800/50 bg-red-950/60 text-red-400/90"
            />

            <div className="mb-4">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-mono text-slate-400">Prompt Submetido (Vago):</span>
                <CopyButton text={raw.promptText} title="Copiar prompt empírico" />
              </div>
              <blockquote className="rounded-lg border border-red-900/40 bg-red-950/20 p-3 font-mono text-xs italic leading-relaxed text-red-200/90">
                “{raw.promptText}”
              </blockquote>
            </div>

            <div className="mb-4 flex flex-1 flex-col">
              <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                <span className="font-mono text-slate-400">Código Gerado Pela LLM:</span>
                <span className="text-[11px] font-medium text-red-400">Status: {raw.compilation}</span>
              </div>
              <CodeBlock code={raw.generatedCode} copyable copyTitle="Copiar código gerado" className="border-red-900/40 rounded-lg" />
            </div>

            <ResultList
              tone="danger"
              title="Falhas e Riscos Críticos Diagnosticados:"
              items={raw.issues}
            />
          </div>
        )}

        {showSafe && (
          <div key={`safe-${current.id}`} className="flex h-full min-w-0 animate-fade-in flex-col bg-[#0a0f1b]/95 p-4 sm:p-5">
            <PanelHeader
              dotClassName="bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"
              title="Aceler.IA Dev (Governança 5 Pilares)"
              titleClassName="text-cyan-400"
              badge={safe.securityScore}
              badgeClassName="border-emerald-800/50 bg-emerald-950/60 text-emerald-400"
            />

            <div className="mb-4">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-mono text-cyan-400">Sintaxe Estruturada (5 Pilares):</span>
                <CopyButton
                  text={formatPrompt(safe)}
                  label="Copiar Protocolo"
                  title="Copiar prompt completo formatado"
                  className="text-cyan-400 hover:text-cyan-300"
                />
              </div>
              <div className="scrollbar-thin max-h-36 space-y-1 overflow-y-auto rounded-lg border border-cyan-800/40 bg-cyan-950/20 p-3 font-mono text-xs leading-relaxed text-slate-200">
                <p><span className="font-semibold text-cyan-400">[CONTEXTO]</span> {safe.context}</p>
                <p><span className="font-semibold text-sky-400">[OBJETIVO]</span> {safe.objective}</p>
                <p><span className="font-semibold text-pink-400">[ERRO]</span> {safe.error}</p>
                <p><span className="font-semibold text-emerald-400">[DIRETIVA]</span> {safe.directive}</p>
              </div>
            </div>

            <div className="mb-4 flex flex-1 flex-col">
              <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                <span className="font-mono text-slate-400">Código Seguro Verificado:</span>
                <span className="text-[11px] font-medium text-emerald-400">Status: {safe.compilation}</span>
              </div>
              <CodeBlock
                code={safe.generatedCode}
                copyable
                copyTitle="Copiar código seguro"
                className="rounded-lg border-cyan-900/40 bg-[#060a14] text-slate-200"
              />
            </div>

            <ResultList
              tone="success"
              title="Garantias Sintáticas e de Segurança Asseguradas:"
              items={safe.benefits}
            />
          </div>
        )}
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 bg-slate-900/50 px-4 py-3 text-xs text-slate-400 sm:flex-row">
        <p className="flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-400" aria-hidden />
          <span>O Framework condiciona o espaço de busca da LLM eliminando graus de liberdade inseguros.</span>
        </p>
        <a href="#playground" className="shrink-0 font-medium text-cyan-400 hover:text-cyan-300 hover:underline">
          Experimentar no Playground →
        </a>
      </div>
    </div>
  );
}

interface PanelHeaderProps {
  dotClassName: string;
  title: string;
  titleClassName: string;
  badge: string;
  badgeClassName: string;
}

function PanelHeader({ dotClassName, title, titleClassName, badge, badgeClassName }: PanelHeaderProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
      <h3 className="flex items-center gap-2">
        <span className={cn('h-2.5 w-2.5 shrink-0 rounded-full', dotClassName)} aria-hidden />
        <span className={cn('text-sm font-semibold', titleClassName)}>{title}</span>
      </h3>
      <span className={cn('rounded border px-2 py-0.5 font-mono text-xs', badgeClassName)}>{badge}</span>
    </div>
  );
}

interface ResultListProps {
  tone: 'danger' | 'success';
  title: string;
  items: string[];
}

function ResultList({ tone, title, items }: ResultListProps) {
  const danger = tone === 'danger';
  const Icon = danger ? AlertTriangle : CheckCircle2;

  return (
    <div
      className={cn(
        'rounded-lg border p-3 text-xs',
        danger ? 'border-red-900/50 bg-red-950/30' : 'border-emerald-900/50 bg-emerald-950/30',
      )}
    >
      <p className={cn('mb-2 flex items-center gap-1.5 font-semibold', danger ? 'text-red-400' : 'text-emerald-400')}>
        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
        <span>{title}</span>
      </p>
      <ul className="space-y-1 text-[11px] text-slate-300">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-1.5">
            <span className={cn('shrink-0 font-bold', danger ? 'text-red-400' : 'text-emerald-400')} aria-hidden>
              {danger ? '×' : '✓'}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
