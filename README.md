# Aceler.IA Dev — Front-end

Site do projeto **Aceler.IA Dev**: *Desenvolvimento e Benchmarking de um Framework de Inovação de Processos para Engenharia de Prompt Segura*. É um projeto de Pesquisa & Inovação do IFPR, Campus Assis Chateaubriand, ID 4318/2026.

> Este repositório contém **apenas o front-end**. A API fica em **[Dkzp/Aceler](https://github.com/Dkzp/Aceler)** (`backend/server.cjs`).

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
│   ├── config/              # site.ts (navegação) e api.ts (URL da API)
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

A API está no repositório **[Dkzp/Aceler](https://github.com/Dkzp/Aceler)**. Toda comunicação com ela passa por `src/services/`:

| Endpoint             | Uso no front                                        |
| -------------------- | --------------------------------------------------- |
| `GET /api/health`    | Indicador *API online / offline* no Playground      |
| `POST /api/prompts`  | Botão **Enviar Prompt** do painel “Testar com uma LLM” |

```http
POST /api/prompts
Content-Type: application/json

{ "context": "...", "objective": "...", "code": "...", "error": "...", "directive": "...", "provider": "gemini" | "openai" }
```

```jsonc
// 200
{ "provider": "gemini", "content": "...", "simulated": true }
// 400
{ "error": "Preencha os cinco campos do prompt.", "fields": ["code"] }
```

### Rodando front + API localmente

```bash
# terminal 1 — API (repositório Dkzp/Aceler)
cd Aceler/backend && npm install && node server.cjs   # http://127.0.0.1:3001

# terminal 2 — este front-end
npm run dev                                           # http://localhost:3000
```

Em desenvolvimento, o Vite encaminha `/api/*` para `http://127.0.0.1:3001` automaticamente. Para usar outra porta, defina `VITE_DEV_API_PROXY`.

### Apontando para a API publicada

Basta trocar a URL em **um único lugar**:

- `src/config/api.ts` → constante `API_URL`, **ou**
- variável de ambiente `VITE_API_BASE_URL` (no `.env.local` ou no painel do host, ex.: Vercel/Netlify).

> Se a API ficar em outro domínio, o backend precisa liberar **CORS** para o domínio do site. Hoje o `server.cjs` também só escuta em `127.0.0.1`; para publicar, ele deve escutar em `0.0.0.0` (ou na porta definida pelo host).

Para testar o front sem a API, use `VITE_USE_MOCK_API="true"` (respostas simuladas).

> ⚠️ **Nunca** coloque chaves de API (Gemini, OpenAI...) em variáveis `VITE_*`. Elas ficam visíveis no navegador; as chaves devem ficar só no backend.

## Deploy

`npm run build` gera arquivos estáticos em `dist/`, que podem ser publicados em qualquer host estático (Vercel, Netlify, GitHub Pages, Cloudflare Pages, Nginx...).

## Licença

Protocolo e conteúdo: CC BY-SA 4.0 · Trechos de código: MIT.
