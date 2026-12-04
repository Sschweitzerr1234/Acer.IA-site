import { Check, Download, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { LlmTestPanel } from '@/components/features/LlmTestPanel';
import { CopyButton } from '@/components/ui/CopyButton';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { playgroundPresets } from '@/data/playgroundPresets';
import { cn } from '@/lib/cn';
import { downloadTextFile } from '@/lib/download';
import { emptyPrompt, evaluatePrompt, formatPrompt, pillarFields, type FivePillarsPrompt, type PillarKey } from '@/lib/prompt';

function pickPrompt({ context, objective, code, error, directive }: FivePillarsPrompt): FivePillarsPrompt {
  return { context, objective, code, error, directive };
}

export function PromptPlayground() {
  const [prompt, setPrompt] = useState<FivePillarsPrompt>(() => pickPrompt(playgroundPresets[0]));
  const [activePresetId, setActivePresetId] = useState<string | null>(playgroundPresets[0].id);
  const [showRisk, setShowRisk] = useState(false);

  const evaluation = useMemo(() => evaluatePrompt(prompt), [prompt]);
  const fullPromptText = useMemo(() => formatPrompt(prompt), [prompt]);
  const isComplete = evaluation.score === 100;

  const updateField = (key: PillarKey, value: string) => {
    setPrompt((prev) => ({ ...prev, [key]: value }));
    setActivePresetId(null);
  };

  const loadPreset = (id: string) => {
    const preset = playgroundPresets.find((p) => p.id === id);
    if (!preset) return;
    setPrompt(pickPrompt(preset));
    setActivePresetId(id);
    setShowRisk(false);
  };

  const reset = () => {
    setPrompt(emptyPrompt);
    setActivePresetId(null);
    setShowRisk(false);
  };

  const scoreBarColor = isComplete
    ? 'from-cyan-400 to-emerald-400'
    : evaluation.score >= 60
      ? 'from-amber-400 to-cyan-400'
      : 'from-red-500 to-red-400';

  return (
    <Section id="playground">
      <SectionHeader
        eyebrow="Ambiente Prático Interativo"
        title="Playground do Framework Aceler.IA"
        description="Construa e valide prompts com o protocolo sintático dos 5 pilares. O analisador em tempo real mede a cobertura de guardrails de segurança antes do envio à LLM."
      />

      {/* Modelos prontos */}
      <div className="mb-8 flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Modelos de prompt">
          <span className="mr-1 text-xs font-semibold text-slate-400">Carregar Modelo:</span>
          {playgroundPresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              aria-pressed={activePresetId === preset.id}
              onClick={() => loadPreset(preset.id)}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
                activePresetId === preset.id
                  ? 'border-cyan-500/40 bg-cyan-500/15 text-cyan-300'
                  : 'border-slate-700/60 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white',
              )}
            >
              {preset.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={reset}
          className="flex shrink-0 items-center gap-1.5 self-start text-xs text-slate-400 transition-colors hover:text-slate-200 sm:self-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden />
          <span>Limpar Formulário</span>
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Campos dos 5 pilares */}
        <form className="space-y-4 lg:col-span-7" onSubmit={(e) => e.preventDefault()} aria-label="Construtor de prompt">
          {pillarFields.map((field) => {
            const filled = evaluation.checks[field.key];
            const inputId = `pillar-${field.key}`;
            return (
              <div
                key={field.key}
                className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 transition-colors focus-within:border-cyan-500/60"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor={inputId} className="flex flex-wrap items-center gap-1.5 font-mono text-xs font-bold">
                    <span className={field.accent}>[{field.label}]</span>
                    <span className="font-normal text-slate-400">{field.hint}</span>
                  </label>
                  <span
                    className={cn(
                      'rounded px-1.5 py-0.5 font-mono text-[10px]',
                      filled ? 'bg-emerald-950/60 text-emerald-400' : 'text-slate-500',
                    )}
                  >
                    {filled ? 'Preenchido' : 'Pendente'}
                  </span>
                </div>
                <textarea
                  id={inputId}
                  value={prompt[field.key]}
                  onChange={(e) => updateField(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  rows={field.rows}
                  spellCheck={field.key !== 'code'}
                  className="w-full resize-y rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 font-mono text-xs text-slate-200 placeholder:text-slate-600 focus:border-cyan-500/50 focus:outline-none"
                />
              </div>
            );
          })}
        </form>

        {/* Auditoria + ações */}
        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-xl backdrop-blur-sm sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                <ShieldCheck className="h-5 w-5 text-cyan-400" aria-hidden />
                Auditoria de Segurança do Prompt
              </h3>
              <span className="font-mono text-2xl font-bold tabular-nums text-cyan-400" aria-live="polite">
                {evaluation.score}%
              </span>
            </div>

            <div
              className="mb-5 h-2 w-full overflow-hidden rounded-full bg-slate-800"
              role="progressbar"
              aria-label="Cobertura dos 5 pilares"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={evaluation.score}
            >
              <div
                className={cn('h-full bg-gradient-to-r transition-all duration-500', scoreBarColor)}
                style={{ width: `${evaluation.score}%` }}
              />
            </div>

            <ul className="mb-6 space-y-2 text-xs">
              {pillarFields.map((field, i) => {
                const ok = evaluation.checks[field.key];
                return (
                  <li key={field.key} className="flex items-center justify-between gap-2 rounded-lg bg-slate-950/50 p-2">
                    <span className="text-slate-300">
                      {i + 1}. {field.checklistLabel}
                    </span>
                    <span className={cn('shrink-0', ok ? 'text-emerald-400' : 'text-slate-500')}>
                      {ok ? '✓ Conforme' : '○ Ausente'}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="space-y-2.5">
              <CopyButton
                text={fullPromptText}
                label="Copiar Prompt Formatado"
                copiedLabel="Prompt Estruturado Copiado!"
                variant="secondary"
                className="w-full border-transparent bg-gradient-to-r from-cyan-500 to-purple-600 shadow-cyan-500/20 hover:border-transparent hover:bg-transparent hover:opacity-95"
              />
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => downloadTextFile(fullPromptText, 'prompt-seguro-aceleria.md', 'text/markdown')}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-300 transition-all hover:bg-slate-700"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden />
                  <span>Baixar (.md)</span>
                </button>
                <button
                  type="button"
                  aria-expanded={showRisk}
                  aria-controls="risk-projection"
                  onClick={() => setShowRisk((v) => !v)}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-cyan-800/60 bg-cyan-950/40 px-3 py-2 text-xs font-medium text-cyan-300 transition-all hover:bg-cyan-950/70"
                >
                  <Sparkles className="h-3.5 w-3.5 text-cyan-400" aria-hidden />
                  <span>{showRisk ? 'Ocultar Risco' : 'Simular Risco'}</span>
                </button>
              </div>
            </div>
          </div>

          {showRisk && (
            <div
              id="risk-projection"
              className="animate-fade-in space-y-3 rounded-2xl border border-cyan-900/60 bg-[#0a0f1d] p-5 text-xs"
            >
              <p className="flex items-center gap-2 font-semibold text-cyan-400">
                <Sparkles className="h-4 w-4" aria-hidden />
                Projeção de Inferência Estocástica:
              </p>
              {isComplete ? (
                <div className="space-y-1 rounded-lg border border-emerald-900/40 bg-emerald-950/20 p-3 text-slate-300">
                  <span className="flex items-center gap-1.5 font-semibold text-emerald-400">
                    <Check className="h-3.5 w-3.5" aria-hidden /> Risco Residual: &lt; 1.2%
                  </span>
                  <p>
                    O prompt delimita completamente a janela de contexto. A LLM não tem graus de liberdade para
                    inventar bibliotecas fantasmas nem introduzir SQL Injection.
                  </p>
                </div>
              ) : (
                <div className="space-y-1 rounded-lg border border-amber-900/40 bg-amber-950/20 p-3 text-slate-300">
                  <span className="block font-semibold text-amber-400">
                    Alerta: Risco de Alucinação Moderado a Alto
                  </span>
                  <p>
                    {evaluation.missing.length} pilar(es) pendente(s) concedem espaço de busca solto ao modelo.
                    Preencha todos os 5 pilares para atingir a barreira de contenção sintática.
                  </p>
                </div>
              )}
            </div>
          )}

          <LlmTestPanel prompt={prompt} disabled={!isComplete} />
        </aside>
      </div>
    </Section>
  );
}
