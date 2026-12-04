/**
 * Configurações globais do site.
 * Centraliza navegação, metadados e variáveis de ambiente do front-end.
 */

export const navLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'O Framework', href: '#framework' },
  { label: 'Playground', href: '#playground' },
  { label: 'Benchmarking', href: '#benchmarking' },
  { label: 'Impacto & ODS', href: '#impacto' },
] as const;

export const env = {
  /** URL base da API. Vazio = mesma origem. */
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, ''),
  /** Enquanto o backend não existir, o front usa respostas simuladas. */
  useMockApi: (import.meta.env.VITE_USE_MOCK_API ?? 'true') !== 'false',
} as const;
