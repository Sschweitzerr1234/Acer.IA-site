/**
 * Configuração da API (backend: https://github.com/Dkzp/Aceler).
 *
 * 👉 Quando a API estiver publicada, basta trocar a URL abaixo
 *    (ou definir VITE_API_BASE_URL no .env.local / no painel do host).
 *
 * Vazio = mesma origem. Em desenvolvimento, o Vite encaminha /api para
 * http://127.0.0.1:3001 (porta padrão do backend).
 */
const API_URL = '';

export const apiConfig = {
  baseUrl: (import.meta.env.VITE_API_BASE_URL || API_URL).replace(/\/+$/, ''),
  /** "true" força respostas simuladas no front, sem chamar o backend. */
  useMock: import.meta.env.VITE_USE_MOCK_API === 'true',
} as const;
