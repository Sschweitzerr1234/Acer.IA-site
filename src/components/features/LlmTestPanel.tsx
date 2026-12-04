import { AlertTriangle, Loader2, Send, Square } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { env } from '@/config/site';
import type { FivePillarsPrompt } from '@/lib/prompt';
import { ApiError } from '@/services/apiClient';
import { llmProviders, submitPrompt, type LlmProvider, type SubmitPromptResponse } from '@/services/promptService';

interface LlmTestPanelProps {
  prompt: FivePillarsPrompt;
  disabled: boolean;
}

type Status = 'idle' | 'loading' | 'success' | 'error';

/**
 * Envia o prompt para o backend (/api/prompts).
 * Enquanto o backend não existir, o serviço responde em modo simulado.
 */
export function LlmTestPanel({ prompt, disabled }: LlmTestPanelProps) {
  const [provider, setProvider] = useState<LlmProvider>('gemini');
  const [status, setStatus] = useState<Status>('idle');
  const [response, setResponse] = useState<SubmitPromptResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  const handleSubmit = async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus('loading');
    setErrorMessage('');
    try {
      const result = await submitPrompt({ ...prompt, provider }, controller.signal);
      setResponse(result);
      setStatus('success');
    } catch (err) {
      if (controller.signal.aborted) {
        setStatus('idle');
        return;
      }
      setErrorMessage(err instanceof ApiError ? err.message : 'Erro inesperado ao enviar o prompt.');
      setStatus('error');
    }
  };

  const handleCancel = () => abortRef.current?.abort();

  return (
    <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-bold text-white">Testar com uma LLM</h3>
        {env.useMockApi && (
          <span className="rounded border border-amber-800/60 bg-amber-950/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-300">
            Modo demonstração
          </span>
        )}
      </div>

      <SegmentedControl
        ariaLabel="Provedor de LLM"
        options={llmProviders.map((p) => ({ value: p.id, label: p.label }))}
        value={provider}
        onChange={setProvider}
        className="w-full [&>button]:flex-1"
      />

      {status === 'loading' ? (
        <button
          type="button"
          onClick={handleCancel}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
        >
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          <span>Enviando… (clique para cancelar)</span>
          <Square className="h-3 w-3" aria-hidden />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => void handleSubmit()}
          disabled={disabled}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-800/60 bg-cyan-950/40 px-4 py-2.5 text-xs font-semibold text-cyan-300 transition-all hover:bg-cyan-950/70 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send className="h-4 w-4" aria-hidden />
          <span>Enviar Prompt</span>
        </button>
      )}

      {disabled && status !== 'loading' && (
        <p className="text-[11px] text-slate-500">Preencha os 5 pilares para habilitar o envio.</p>
      )}

      <div aria-live="polite">
        {status === 'error' && (
          <p className="flex items-start gap-2 rounded-lg border border-red-900/50 bg-red-950/30 p-3 text-xs text-red-300">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
            <span>{errorMessage}</span>
          </p>
        )}
        {status === 'success' && response && (
          <div className="animate-fade-in">
            <p className="mb-1.5 font-mono text-[11px] text-slate-400">
              Resposta {response.simulated ? '(simulada)' : ''}:
            </p>
            <CodeBlock code={response.content} copyable copyTitle="Copiar resposta" className="max-h-64" />
          </div>
        )}
      </div>
    </div>
  );
}
