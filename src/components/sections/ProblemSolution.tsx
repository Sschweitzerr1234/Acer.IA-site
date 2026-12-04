import { AlertOctagon, ShieldCheck, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import researchLabImage from '@/assets/images/research-lab.webp';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { cn } from '@/lib/cn';

interface ComparisonCard {
  tone: 'problem' | 'solution';
  icon: LucideIcon;
  title: string;
  subtitle: string;
  intro: ReactNode;
  points: { title: string; text: string }[];
  footerMetric: string;
  footerSource: string;
}

const cards: ComparisonCard[] = [
  {
    tone: 'problem',
    icon: AlertOctagon,
    title: 'O Problema: Uso Empírico & Caixa-Preta',
    subtitle: 'Sem protocolo · Alta incerteza',
    intro: (
      <>
        Desenvolvedores em início de carreira recorrem a prompts intuitivos e vagos como <em>“corrige meu código”</em>{' '}
        ou <em>“faz essa função pra mim”</em>, delegando inteiramente o raciocínio computacional para modelos
        generativos estocásticos.
      </>
    ),
    points: [
      {
        title: 'Amnésia e Perda de Controle Cognitivo',
        text: 'O desenvolvedor perde a capacidade de explicar a mecânica do software, violando o princípio pedagógico fundamental da aprendizagem autêntica.',
      },
      {
        title: 'Alucinação de Pacotes Fantasma (Slopsquatting)',
        text: 'O modelo inventa bibliotecas de terceiros que não existem nos repositórios oficiais, abrindo portas para ataques graves à cadeia de suprimentos de software.',
      },
      {
        title: 'Débitos Técnicos e Vulnerabilidades Ocultas',
        text: 'Códigos gerados sem restrições explícitas contêm falhas clássicas como SQL Injection, Race Conditions e exposição de credenciais em logs abertos.',
      },
    ],
    footerMetric: 'Falha em 61.7% das tentativas empíricas',
    footerSource: 'Fonte: Estudo IFPR 4318/2026',
  },
  {
    tone: 'solution',
    icon: ShieldCheck,
    title: 'A Solução: Protocolo Aceler.IA Dev',
    subtitle: 'Governança Sintática · Human-in-the-Loop',
    intro:
      'Um framework de inovação de processos baseado em um protocolo sintático de 5 pilares, ancorado na supervisão humana ativa e alinhado com as diretrizes do MEC (2026) sobre IA na educação profissional e tecnológica.',
    points: [
      {
        title: 'Human-in-the-Loop Obrigatório',
        text: 'O desenvolvedor atua como arquiteto de requisitos e auditor formal de cada bloco gerado, garantindo rastreabilidade e governança de código.',
      },
      {
        title: 'Protocolo Sintático dos 5 Pilares',
        text: 'Contexto, Objetivo, Código, Erro e Diretiva de Correção delimitam os graus de liberdade da LLM, impedindo alucinações e pacotes fantasmas.',
      },
      {
        title: 'Conformidade com Diretrizes MEC (2026)',
        text: 'Garante o desenvolvimento do pensamento crítico e letramento em IA, transformando a máquina em acelerador cognitivo em vez de muleta técnica.',
      },
    ],
    footerMetric: '89.2% de compilação limpa na 1ª tentativa',
    footerSource: 'Supervisão: Prof. Eduardo Takao',
  },
];

const toneStyles = {
  problem: {
    card: 'border-red-900/40 from-red-950/20',
    iconBox: 'border-red-500/20 bg-red-500/10 text-red-400',
    subtitle: 'text-red-400/90',
    point: 'border-red-900/30 bg-red-950/20',
    pointTitle: 'text-red-300',
    footer: 'border-red-900/40 text-red-400',
  },
  solution: {
    card: 'border-cyan-800/40 from-cyan-950/20 shadow-lg shadow-cyan-950/20',
    iconBox: 'border-cyan-500/20 bg-cyan-500/10 text-cyan-400',
    subtitle: 'text-cyan-400/90',
    point: 'border-cyan-800/30 bg-cyan-950/20',
    pointTitle: 'text-cyan-300',
    footer: 'border-cyan-800/40 text-cyan-400',
  },
} as const;

const researchTags = [
  { label: 'Pesquisa Aplicada', color: 'text-cyan-400' },
  { label: 'Benchmarking Empírico', color: 'text-purple-400' },
  { label: 'Transferência para o APL', color: 'text-emerald-400' },
];

export function ProblemSolution() {
  return (
    <Section id="sobre">
      <SectionHeader
        eyebrow="Diagnóstico Acadêmico & Industrial"
        title="O Paradoxo da IA na Engenharia de Software"
        description="A geração de código por Large Language Models (LLMs) promete velocidade extrema, mas quando praticada de forma empírica e desestruturada, introduz riscos silenciosos que comprometem a segurança e a formação técnica."
      />

      <div className="mb-16 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
        {cards.map((card) => {
          const styles = toneStyles[card.tone];
          const Icon = card.icon;
          return (
            <article
              key={card.tone}
              className={cn(
                'flex flex-col justify-between rounded-2xl border bg-gradient-to-b to-slate-900/60 p-6 sm:p-8',
                styles.card,
              )}
            >
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border', styles.iconBox)}>
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white sm:text-xl">{card.title}</h3>
                    <p className={cn('font-mono text-xs', styles.subtitle)}>{card.subtitle}</p>
                  </div>
                </div>

                <p className="mb-6 text-sm leading-relaxed text-slate-300">{card.intro}</p>

                <ul className="space-y-4">
                  {card.points.map((point) => (
                    <li key={point.title} className={cn('rounded-lg border p-3.5', styles.point)}>
                      <h4 className={cn('mb-1 text-sm font-semibold', styles.pointTitle)}>{point.title}</h4>
                      <p className="text-xs leading-relaxed text-slate-300">{point.text}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={cn(
                  'mt-8 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs',
                  styles.footer,
                )}
              >
                <span className="font-mono">{card.footerMetric}</span>
                <span className="text-slate-400">{card.footerSource}</span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-8 rounded-2xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8 md:flex-row">
        <div className="w-full overflow-hidden rounded-xl border border-slate-800 shadow-md md:w-1/2">
          <img
            src={researchLabImage}
            alt="Bancada de pesquisa do IFPR com benchmarking de prompt seguro"
            width={1376}
            height={768}
            loading="lazy"
            decoding="async"
            className="h-64 w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
        <div className="w-full md:w-1/2">
          <p className="mb-1 font-mono text-xs uppercase tracking-wider text-cyan-400">Ambiente de Pesquisa IFPR</p>
          <h3 className="mb-3 text-xl font-bold text-white">Desenvolvido no Laboratório de Computação Aplicada</h3>
          <p className="mb-4 text-sm leading-relaxed text-slate-300">
            O projeto <span className="font-medium text-white">Aceler.IA Dev (ID 4318/2026)</span> foi concebido e
            testado no Instituto Federal do Paraná, Campus Assis Chateaubriand. O objetivo central é superar o fosso
            entre o empirismo ingênuo dos estudantes e as exigências de segurança cibernética e robustez de software da
            indústria contemporânea.
          </p>
          <ul className="flex flex-wrap items-center gap-4 font-mono text-xs text-slate-400">
            {researchTags.map((tag) => (
              <li key={tag.label} className="flex items-center gap-1.5">
                <span className={tag.color} aria-hidden>●</span>
                <span>{tag.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
