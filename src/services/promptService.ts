/**
 * Serviço de envio de prompts para LLMs.
 *
 * Contrato esperado do backend (a implementar):
 *
 *   POST /api/prompts
 *   Body:     { context, objective, code, error, directive, provider: "gemini" | "openai" }
 *   200:      { provider, content, simulated? }
 *   400:      { error: string, fields?: string[] }
 *
 * Enquanto VITE_USE_MOCK_API !== "false", o front-end responde com dados simulados,
 * permitindo desenvolver e demonstrar a interface sem servidor.
 */
import { env } from '@/config/site';
import { evaluatePrompt, pillarFields, type FivePillarsPrompt } from '@/lib/prompt';
import { ApiError, apiRequest } from './apiClient';

export type LlmProvider = 'gemini' | 'openai';

export const llmProviders: { id: LlmProvider; label: string }[] = [
  { id: 'gemini', label: 'Google Gemini' },
  { id: 'openai', label: 'OpenAI' },
];

export interface SubmitPromptRequest extends FivePillarsPrompt {
  provider: LlmProvider;
}

export interface SubmitPromptResponse {
  provider: LlmProvider;
  content: string;
  simulated?: boolean;
}

export async function submitPrompt(
  payload: SubmitPromptRequest,
  signal?: AbortSignal,
): Promise<SubmitPromptResponse> {
  validatePayload(payload);

  if (env.useMockApi) {
    return mockSubmitPrompt(payload, signal);
  }

  return apiRequest<SubmitPromptResponse>('/api/prompts', {
    method: 'POST',
    body: payload,
    signal,
  });
}

/** Mesma validação que o backend fará — falha rápido no cliente. */
function validatePayload(payload: SubmitPromptRequest): void {
  const missing = pillarFields.filter((field) => payload[field.key].trim() === '').map((f) => f.key);
  if (missing.length > 0) {
    throw new ApiError('Preencha os cinco campos do prompt.', 400, { fields: missing });
  }
}

function mockSubmitPrompt(payload: SubmitPromptRequest, signal?: AbortSignal): Promise<SubmitPromptResponse> {
  const { score } = evaluatePrompt(payload);
  const providerLabel = llmProviders.find((p) => p.id === payload.provider)?.label ?? payload.provider;

  const content = [
    `// Resposta simulada · ${providerLabel}`,
    `// Cobertura dos 5 pilares: ${score}%`,
    '',
    '/*',
    ' * O backend ainda não está conectado.',
    ' * Quando estiver, esta área exibirá o código retornado pela LLM.',
    ' *',
    ` * Objetivo recebido: ${truncate(payload.objective.trim(), 90)}`,
    ' */',
  ].join('\n');

  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => {
      resolve({ provider: payload.provider, content, simulated: true });
    }, 900);

    signal?.addEventListener(
      'abort',
      () => {
        window.clearTimeout(timer);
        reject(new ApiError('Requisição cancelada.', 499));
      },
      { once: true },
    );
  });
}

function truncate(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}
