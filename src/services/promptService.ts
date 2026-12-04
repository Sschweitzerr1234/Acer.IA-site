/**
 * Serviço de envio de prompts para LLMs.
 * Backend: https://github.com/Dkzp/Aceler (backend/server.cjs)
 *
 *   GET  /api/health   → { status: "ok" }
 *   POST /api/prompts
 *        Body: { context, objective, code, error, directive, provider: "gemini" | "openai" }
 *        200:  { provider, content, simulated? }
 *        400:  { error: string, fields?: string[] }
 *
 * Com VITE_USE_MOCK_API="true" o front responde localmente, sem servidor.
 */
import { apiConfig } from '@/config/api';
import { pillarFields, type FivePillarsPrompt } from '@/lib/prompt';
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

export type ApiHealth = 'online' | 'offline' | 'mock';

/** Verifica se o backend está no ar. */
export async function checkApiHealth(signal?: AbortSignal): Promise<ApiHealth> {
  if (apiConfig.useMock) return 'mock';
  try {
    const res = await apiRequest<{ status?: string }>('/api/health', { signal, timeoutMs: 5000 });
    return res?.status === 'ok' ? 'online' : 'offline';
  } catch {
    return 'offline';
  }
}

export async function submitPrompt(
  payload: SubmitPromptRequest,
  signal?: AbortSignal,
): Promise<SubmitPromptResponse> {
  validatePayload(payload);

  if (apiConfig.useMock) {
    return mockSubmitPrompt(payload, signal);
  }

  return apiRequest<SubmitPromptResponse>('/api/prompts', {
    method: 'POST',
    body: payload,
    signal,
  });
}

/** Mesma validação do backend — falha rápido no cliente. */
function validatePayload(payload: SubmitPromptRequest): void {
  const missing = pillarFields.filter((field) => payload[field.key].trim() === '').map((f) => f.key);
  if (missing.length > 0) {
    throw new ApiError('Preencha os cinco campos do prompt.', 400, { fields: missing });
  }
  if (!llmProviders.some((p) => p.id === payload.provider)) {
    throw new ApiError('Selecione Gemini ou OpenAI.', 400);
  }
}

function mockSubmitPrompt(payload: SubmitPromptRequest, signal?: AbortSignal): Promise<SubmitPromptResponse> {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => {
      resolve({
        provider: payload.provider,
        content: 'Resposta de teste (modo simulado no front-end). Os cinco campos foram validados.',
        simulated: true,
      });
    }, 700);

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
