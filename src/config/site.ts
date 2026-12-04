/**
 * Configurações globais do site.
 * Centraliza a navegação. A configuração da API fica em ./api.ts.
 */

export const navLinks = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'O Framework', href: '#framework' },
  { label: 'Playground', href: '#playground' },
  { label: 'Benchmarking', href: '#benchmarking' },
  { label: 'Impacto & ODS', href: '#impacto' },
] as const;
