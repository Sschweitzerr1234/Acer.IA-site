# Aceler.IA Dev — Front-end

Site do projeto **Aceler.IA Dev**: *Desenvolvimento e Benchmarking de um Framework de Inovação de Processos para Engenharia de Prompt Segura*. É um projeto de Pesquisa & Inovação do IFPR, Campus Assis Chateaubriand, ID 4318/2026.

> Este repositório contém **apenas o front-end**. O backend ainda não foi implementado. Por enquanto, o front funciona sozinho com respostas simuladas (veja [Integração com o backend](#integração-com-o-backend)).

## Stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) (dev server e build)
- [Tailwind CSS v4](https://tailwindcss.com)
- [lucide-react](https://lucide.dev) (ícones)

## Como rodar

Requer **Node.js 20.19+** (veja `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script              | O que faz                                    |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento com hot reload   |
| `npm run build`     | Checagem de tipos + build de produção em `dist/` |
| `npm run preview`   | Serve o build de produção localmente         |
| `npm run typecheck` | Apenas checagem de tipos TypeScript          |

## Estrutura

```
.
├── index.html               # HTML base (metadados, fontes, favicon)
├── public/                  # Arquivos servidos como estão (favicon)
├── src/
│   ├── main.tsx             # Ponto de entrada
│   ├── App.tsx              # Composição da página
│   ├── index.css            # Tailwind + tema + estilos globais
│   ├── assets/images/       # Imagens (WebP otimizado)
│   ├── components/
│   │   ├── layout/          # Header, Footer
│   │   ├── sections/        # Seções da landing page (Hero, Framework, Playground...)
│   │   ├── features/        # Blocos interativos (Terminal, Modal do Protocolo, Teste com LLM)
│   │   └── ui/              # Componentes reutilizáveis (Section, Modal, CopyButton, CodeBlock...)
│   ├── config/site.ts       # Navegação e variáveis de ambiente
│   ├── data/                # Conteúdo estático (pilares, casos, benchmark, ODS, protocolo)
│   ├── hooks/               # Hooks (clipboard, seção ativa, scroll)
│   ├── lib/                 # Utilitários puros (formatação do prompt, download, cn)
│   └── services/            # Camada de acesso à API (ponto de integração com o backend)
├── .env.example
├── vite.config.ts
└── tsconfig.json
```

**Onde editar o quê:**

- **Textos e dados** (pilares, casos de teste, métricas, ODS, presets do playground, conteúdo do protocolo): `src/data/`
- **Links do menu**: `src/config/site.ts`
- **Cores, fontes e animações**: bloco `@theme` em `src/index.css`
- **Imports**: use o alias `@/` → `src/` (ex.: `import { cn } from '@/lib/cn'`)

## Integração com o backend

Toda comunicação com o servidor passa por `src/services/`:

- `apiClient.ts`: wrapper de `fetch` com timeout, cancelamento e erros padronizados (`ApiError`).
- `promptService.ts`: envio de prompts para a LLM, já com o contrato definido:

```http
POST /api/prompts
Content-Type: application/json

{
  "context": "...", "objective": "...", "code": "...",
  "error": "...", "directive": "...",
  "provider": "gemini" | "openai"
}
```

```jsonc
// 200
{ "provider": "gemini", "content": "...", "simulated": false }
// 400
{ "error": "Preencha os cinco campos do prompt.", "fields": ["code"] }
```

O painel **“Testar com uma LLM”** do Playground já consome esse serviço. Para ligar o backend real:

1. Copie `.env.example` para `.env.local`.
2. Defina `VITE_USE_MOCK_API="false"`.
3. Em desenvolvimento, defina `VITE_DEV_API_PROXY="http://127.0.0.1:3001"` (ou a porta do seu servidor). O Vite encaminha `/api/*` para ele.
4. Em produção, sirva o front e a API na mesma origem ou defina `VITE_API_BASE_URL`.

> ⚠️ **Nunca** coloque chaves de API (Gemini, OpenAI...) em variáveis `VITE_*`. Elas ficam visíveis no navegador. As chaves devem ficar só no backend.

## Deploy

`npm run build` gera arquivos estáticos em `dist/`, que podem ser publicados em qualquer host estático (Vercel, Netlify, GitHub Pages, Cloudflare Pages, Nginx...).

## Licença

Protocolo e conteúdo: CC BY-SA 4.0 · Trechos de código: MIT.
