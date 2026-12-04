import { FileText, Code2, BookOpen, type LucideIcon } from 'lucide-react';
import { institutionalMeta } from './odsData';

/** Conteúdos distribuídos no modal "Baixar Protocolo". */

const protocolMarkdown = `# PROTOCOLO DE ENGENHARIA DE PROMPT SEGURA: ACELER.IA DEV (v1.0 - 2026)
Projeto de Pesquisa & Inovação IFPR • ID 4318/2026
Campus Assis Chateaubriand (CASSISDG)
Supervisor: ${institutionalMeta.supervisor}

## 1. INTRODUÇÃO E FINALIDADE
Este protocolo estabelece uma gramática formal e padronizada para interação com Modelos de Linguagem de Grande Porte (LLMs) em tarefas de engenharia de software, mitigando alucinações, dependências inexistentes (slopsquatting) e injeção de vulnerabilidades de código (OWASP Top 10).

## 2. OS 5 PILARES SINTÁTICOS OBRIGATÓRIOS

### Pilar 1: [CONTEXTO]
- Linguagem, versão mínima, dialeto (ex: TypeScript 5.4 strict).
- Runtime de execução (ex: Node.js 20 LTS, Edge Runtime, Browser).
- Frameworks e bibliotecas vigentes com versões.
- Restrição explícita de novos pacotes.

### Pilar 2: [OBJETIVO]
- Ação atômica unívoca com critérios de aceitação objetivos.
- Proibição de termos ambíguos ("arrume", "deixe bom").

### Pilar 3: [CÓDIGO]
- Recorte mínimo reproduzível (Smallest Reproducible Unit).
- Inclusão apenas das interfaces e tipos estritamente necessários.

### Pilar 4: [ERRO]
- Stack trace integral ou saída de erro literal do compilador.
- Sem paráfrases ou omissões manuais.

### Pilar 5: [DIRETIVA DE CORREÇÃO]
- Guardrails imperativos: "Não use 'any'", "Não instale novos pacotes", "Use Prepared Statements".
- Critérios de auditoria humana (Human-in-the-Loop).

## 3. TERMOS DE LICENÇA
Distribuído sob licença Creative Commons Atribuição-CompartilhaIgual 4.0 Internacional (CC BY-SA 4.0) e MIT License para trechos de código.`;

const vsCodeSnippetsJson = `{
  "Aceler.IA Dev Safe Prompt Context": {
    "prefix": "acel-ctx",
    "body": [
      "[CONTEXTO]",
      "Ambiente: \${1:Node.js 20 LTS}",
      "Stack: \${2:TypeScript 5.4, React 19, Tailwind CSS v4}",
      "ORM / DB: \${3:Prisma ORM 5.12, PostgreSQL 16}",
      "Restrições: \${4:Apenas dependências presentes no package.json. Zero pacotes externos adicionais.}"
    ],
    "description": "Insere bloco de contexto do Aceler.IA Dev"
  },
  "Aceler.IA Dev Full 5 Pillars Prompt": {
    "prefix": "acel-full",
    "body": [
      "[CONTEXTO]",
      "\${1:TypeScript 5.4, Node.js 20 LTS, Express 4.19, Prisma ORM}",
      "",
      "[OBJETIVO]",
      "\${2:Descrever a intenção unívoca sem ambiguidades}",
      "",
      "[CÓDIGO]",
      "\`\`\`\${3:typescript}",
      "\${4:// Recorte mínimo isolado}",
      "\`\`\`",
      "",
      "[ERRO]",
      "\`\`\`",
      "\${5:// Log literal do erro ou stack trace}",
      "\`\`\`",
      "",
      "[DIRETIVA DE CORREÇÃO]",
      "- \${6:Não instale novos pacotes no package.json.}",
      "- \${7:Mantenha tipagem TypeScript estrita sem 'any'.}",
      "- \${8:Garanta conformidade com OWASP Top 10 e consultas parametrizadas.}"
    ],
    "description": "Template completo dos 5 Pilares do Aceler.IA Dev"
  }
}`;

const pocketGuide = `GUIA DE BOLSO: DIRETRIZES MEC (2026) PARA IA NA EDUCAÇÃO PROFISSIONAL
======================================================================
1. NUNCA UTILIZE IA COMO "ORÁCULO CEGO"
   Toda linha gerada deve ser lida, explicada e justificada pelo estudante.

2. APLICAÇÃO DO PROTOCOLO DOS 5 PILARES
   Antes de colar qualquer pergunta na LLM, garanta o preenchimento de:
   [Contexto] -> [Objetivo] -> [Código] -> [Erro] -> [Diretiva].

3. CHECAGEM OBRIGATÓRIA DE DEPENDÊNCIAS
   Sempre execute \`npm view <pacote>\` antes de aceitar qualquer sugestão
   para prevenir ataques de Slopsquatting (pacotes alucinados).

4. VERIFICAÇÃO FORMAL DE SEGURANÇA
   Audite o código contra:
   - Concatenação de SQL (CWE-89)
   - Race Conditions em saldo/contadores (CWE-367)
   - Tipos 'any' ou supressões de linter (eslint-disable).`;

export type ProtocolResourceId = 'markdown' | 'snippets' | 'guide';

export interface ProtocolResource {
  id: ProtocolResourceId;
  label: string;
  icon: LucideIcon;
  filename: string;
  mimeType: string;
  content: string;
  activeClassName: string;
}

export const protocolResources: ProtocolResource[] = [
  {
    id: 'markdown',
    label: 'Protocolo Completo (.md)',
    icon: FileText,
    filename: 'protocolo-aceleria-dev-v1.0.md',
    mimeType: 'text/markdown',
    content: protocolMarkdown,
    activeClassName: 'border-cyan-500/30 bg-cyan-500/20 text-cyan-300',
  },
  {
    id: 'snippets',
    label: 'VS Code Snippets (.json)',
    icon: Code2,
    filename: 'aceleria.code-snippets',
    mimeType: 'application/json',
    content: vsCodeSnippetsJson,
    activeClassName: 'border-purple-500/30 bg-purple-500/20 text-purple-300',
  },
  {
    id: 'guide',
    label: 'Guia de Bolso MEC (2026)',
    icon: BookOpen,
    filename: 'guia-de-bolso-mec-2026.txt',
    mimeType: 'text/plain',
    content: pocketGuide,
    activeClassName: 'border-emerald-500/30 bg-emerald-500/20 text-emerald-300',
  },
];
