import { apiConfig } from '@/config/api';

/** Erro padronizado retornado pela camada de API. */
export class ApiError extends Error {
  readonly status: number;
  readonly details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  timeoutMs?: number;
}

/**
 * Cliente HTTP mínimo baseado em fetch.
 * Todas as chamadas ao backend devem passar por aqui.
 */
export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, timeoutMs = 30_000, headers, signal, ...rest } = options;

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
  signal?.addEventListener('abort', () => controller.abort(), { once: true });

  try {
    const response = await fetch(`${apiConfig.baseUrl}${path}`, {
      ...rest,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const data: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      const unavailable = [502, 503, 504].includes(response.status);
      const message =
        (data as { error?: string } | null)?.error ??
        (unavailable
          ? 'A API está indisponível no momento. Verifique se o backend está rodando.'
          : `Erro ${response.status} ao comunicar com o servidor.`);
      throw new ApiError(message, response.status, data);
    }

    return data as T;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new ApiError('A requisição demorou demais ou foi cancelada.', 408);
    }
    throw new ApiError('Não foi possível conectar à API. Verifique se o backend está rodando.', 0, err);
  } finally {
    window.clearTimeout(timeout);
  }
}
