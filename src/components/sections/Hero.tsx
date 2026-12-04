import { ArrowRight, BarChart3, BookOpen } from 'lucide-react';
import { InteractiveTerminal } from '@/components/features/InteractiveTerminal';

interface HeroProps {
  onOpenProtocolModal: () => void;
}

const heroStats = [
  { value: '-92.8%', label: 'Alucinações Mitigadas', color: 'text-cyan-400' },
  { value: '89.2%', label: 'Compilação 1ª Tentativa', color: 'text-purple-400' },
  { value: '120', label: 'Casos de Teste Sintéticos', color: 'text-emerald-400' },
  { value: "MEC '26", label: 'Conformidade Pedagógica', color: 'text-white' },
];

export function Hero({ onOpenProtocolModal }: HeroProps) {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden pb-20 pt-12 sm:pt-16">
      {/* Brilhos de fundo */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[500px] w-[700px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-cyan-500/10 via-purple-600/10 to-transparent blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-10 top-10 -z-10 h-96 w-96 rounded-full bg-cyan-500/5 blur-3xl"
        aria-hidden
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex justify-center">
          <p className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-slate-700/60 bg-slate-900/90 px-3.5 py-1.5 text-center shadow-inner">
            <span className="h-2 w-2 rounded-full bg-cyan-400" aria-hidden />
            <span className="text-xs font-medium text-slate-300">Projeto de Pesquisa & Inovação IFPR</span>
            <span className="text-slate-600" aria-hidden>·</span>
            <span className="font-mono text-xs text-cyan-300">ID 4318/2026</span>
            <span className="hidden text-slate-600 sm:inline" aria-hidden>·</span>
            <span className="hidden text-xs text-slate-400 sm:inline">Campus Assis Chateaubriand</span>
          </p>
        </div>

        <div className="mx-auto mb-10 max-w-4xl text-center">
          <h1
            id="hero-title"
            className="mb-6 text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Engenharia de Prompt Segura para o Futuro do{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400 bg-clip-text text-transparent">
              Desenvolvimento de Software
            </span>
          </h1>
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Mitigando alucinações algorítmicas, dependências fantasmas e vulnerabilidades de código através de um
            protocolo sintático de governança e supervisão humana (
            <span className="font-medium text-cyan-300">Human-in-the-loop</span>).
          </p>
        </div>

        <div className="mb-14 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <a
            href="#framework"
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:scale-[1.02] hover:opacity-95"
          >
            <span>Acessar o Framework (5 Pilares)</span>
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
          <a
            href="#benchmarking"
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/90 px-6 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-cyan-500/50 hover:bg-slate-800"
          >
            <BarChart3 className="h-4 w-4 text-cyan-400" aria-hidden />
            <span>Ver Dados de Benchmarking</span>
          </a>
          <button
            type="button"
            onClick={onOpenProtocolModal}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-800 px-6 py-3 text-sm font-medium text-slate-300 transition-all hover:border-slate-700 hover:text-white"
          >
            <BookOpen className="h-4 w-4 text-purple-400" aria-hidden />
            <span>Baixar Protocolo Open Source</span>
          </button>
        </div>

        <dl className="mx-auto mb-14 grid max-w-4xl grid-cols-2 gap-y-4 rounded-xl border border-slate-800/80 bg-slate-900/40 p-4 backdrop-blur-sm sm:p-5 md:grid-cols-4">
          {heroStats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse p-2 text-center ${i % 2 === 1 ? 'border-l border-slate-800' : ''} ${i > 0 ? 'md:border-l md:border-slate-800' : ''}`}
            >
              <dt className="mt-1 text-xs text-slate-400">{stat.label}</dt>
              <dd className={`font-mono text-2xl font-bold tabular-nums sm:text-3xl ${stat.color}`}>{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className="w-full">
          <p className="mb-3 text-center font-mono text-xs uppercase tracking-widest text-cyan-400/90">
            Demonstração Interativa em Tempo Real
          </p>
          <InteractiveTerminal />
        </div>
      </div>
    </section>
  );
}
