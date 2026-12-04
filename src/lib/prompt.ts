/**
 * Modelo de dados e utilitários do protocolo dos 5 Pilares.
 * Compartilhado pelo Playground, pelo Terminal interativo e pela camada de serviços.
 */

export interface FivePillarsPrompt {
  context: string;
  objective: string;
  code: string;
  error: string;
  directive: string;
}

export type PillarKey = keyof FivePillarsPrompt;

export interface PillarFieldMeta {
  key: PillarKey;
  label: string;
  hint: string;
  checklistLabel: string;
  placeholder: string;
  minLength: number;
  rows: number;
  accent: string;
}

export const pillarFields: PillarFieldMeta[] = [
  {
    key: 'context',
    label: '1. CONTEXTO',
    hint: 'Stack, runtime e ambiente',
    checklistLabel: 'Contexto & versões de runtime',
    placeholder: 'Ex: TypeScript 5.4, Node.js 20 LTS, Express 4.19, PostgreSQL 16...',
    minLength: 15,
    rows: 2,
    accent: 'text-cyan-400',
  },
  {
    key: 'objective',
    label: '2. OBJETIVO',
    hint: 'Intenção atômica sem ambiguidades',
    checklistLabel: 'Objetivo atômico definido',
    placeholder: 'Ex: Implementar sanitização e validação Zod no endpoint de cadastro...',
    minLength: 15,
    rows: 2,
    accent: 'text-sky-400',
  },
  {
    key: 'code',
    label: '3. CÓDIGO',
    hint: 'Recorte mínimo reproduzível',
    checklistLabel: 'Recorte mínimo isolado',
    placeholder: 'Cole aqui apenas a função ou recorte isolado...',
    minLength: 10,
    rows: 4,
    accent: 'text-purple-400',
  },
  {
    key: 'error',
    label: '4. ERRO',
    hint: 'Stack trace literal ou falha',
    checklistLabel: 'Evidência literal do erro',
    placeholder: "Ex: TypeError: Cannot read properties of undefined (reading 'id') em src/auth.ts:42...",
    minLength: 10,
    rows: 2,
    accent: 'text-pink-400',
  },
  {
    key: 'directive',
    label: '5. DIRETIVA DE CORREÇÃO',
    hint: 'Guardrails e restrições imperativas',
    checklistLabel: 'Guardrails e diretiva de segurança',
    placeholder: "Ex: Não instale novos pacotes. Use Prepared Statements. Mantenha tipagem estrita sem 'any'...",
    minLength: 15,
    rows: 2,
    accent: 'text-emerald-400',
  },
];

export const emptyPrompt: FivePillarsPrompt = {
  context: '',
  objective: '',
  code: '',
  error: '',
  directive: '',
};

/** Monta o texto final do prompt no formato do protocolo. */
export function formatPrompt(prompt: FivePillarsPrompt): string {
  return [
    `[CONTEXTO]\n${prompt.context.trim()}`,
    `[OBJETIVO]\n${prompt.objective.trim()}`,
    `[CÓDIGO]\n${prompt.code.trim()}`,
    `[ERRO]\n${prompt.error.trim()}`,
    `[DIRETIVA DE CORREÇÃO]\n${prompt.directive.trim()}`,
  ].join('\n\n');
}

export interface PromptEvaluation {
  score: number;
  checks: Record<PillarKey, boolean>;
  missing: PillarKey[];
}

/** Avalia a cobertura dos 5 pilares (cada pilar vale 20 pontos). */
export function evaluatePrompt(prompt: FivePillarsPrompt): PromptEvaluation {
  const checks = Object.fromEntries(
    pillarFields.map((field) => [field.key, prompt[field.key].trim().length > field.minLength]),
  ) as Record<PillarKey, boolean>;

  const missing = pillarFields.filter((field) => !checks[field.key]).map((field) => field.key);
  const score = (pillarFields.length - missing.length) * 20;

  return { score, checks, missing };
}
