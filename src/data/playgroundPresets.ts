import type { FivePillarsPrompt } from '@/lib/prompt';

export interface PlaygroundPreset extends FivePillarsPrompt {
  id: string;
  name: string;
}

export const playgroundPresets: PlaygroundPreset[] = [
  {
    id: 'auth-sql',
    name: 'Autenticação & SQL Seguro',
    context: 'TypeScript 5.4, Express 4.19, Prisma ORM 5.12, PostgreSQL 16, Argon2.',
    objective: 'Implementar autenticação por email e senha com validação de schema Zod e consulta parametrizada.',
    code: `export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  // TODO: validar schema e autenticar com segurança
}`,
    error: 'Entradas maliciosas causavam SQL Injection e falha de tipagem TS2322.',
    directive:
      'Utilize Prisma com prepared statements. Não utilize SQL puro concatenado. Valide payload com Zod e compare senhas via Argon2. Nunca exponha o passwordHash.',
  },
  {
    id: 'phantom-packages',
    name: 'Prevenção de Pacotes Fantasma',
    context: 'React 19, TypeScript 5.4, Vite 5, Tailwind CSS v4. Sem bibliotecas externas adicionais.',
    objective:
      'Criar utilitário de cálculo de dias úteis e formatação de moeda brasileira BRL usando apenas APIs nativas da plataforma.',
    code: `export function formatSummary(startDate: Date, endDate: Date, dailyRate: number) {
  // Retornar dias úteis e valor formatado
}`,
    error:
      'Modelos de IA sugeriam pacotes inexistentes no npm (ex: brazilian-banking-calendar) quebrando o build.',
    directive:
      'Não instale dependências externas no package.json. Utilize estritamente objetos Date nativos e Intl.NumberFormat(pt-BR, currency: BRL). Forneça tipos estritos.',
  },
  {
    id: 'atomic-balance',
    name: 'Saldo Atômico (Anti-Race Condition)',
    context: 'Node.js 20 LTS, PostgreSQL 16 com isolamento Serializable, Prisma ORM 5.12.',
    objective:
      'Executar transferência financeira atômica entre duas carteiras sem vulnerabilidade a double-spending sob alta concorrência.',
    code: `export async function transferBalance(fromId: string, toId: string, amount: number) {
  // Atualizar saldos com segurança ACID
}`,
    error: 'Requisições simultâneas em lote permitiam débito duplo e saldo negativo (CWE-367 TOCTOU).',
    directive:
      'Utilize prisma.$transaction interativo. Utilize decremento atômico com where: { balance: { gte: amount } }. Registre log de auditoria imutável na mesma transação.',
  },
];
