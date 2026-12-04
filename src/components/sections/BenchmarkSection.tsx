import { CheckCircle2, Search, TrendingDown, TrendingUp, XCircle } from 'lucide-react';
import { useDeferredValue, useMemo, useState } from 'react';
import pipelineDiagram from '@/assets/images/pipeline-diagram.webp';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { benchmarkOverview, sampleTestCases, type BenchmarkMetric, type TestCaseSample } from '@/data/benchmarkData';

type DomainFilter = 'all' | TestCaseSample['domain'];

const domainOptions: { value: DomainFilter; label: string }[] = [
  { value: 'all', label: 'Todos' },
  ...Array.from(new Set(sampleTestCases.map((tc) => tc.domain))).map((d) => ({ value: d, label: d })),
];

const pipelineChecks = [
  'Delimitação de espaço vetorial de busca',
  'Supressão de pacotes inexistentes no npm / PyPI',
  'Auditoria e controle cognitivo Human-in-the-Loop',
];

/** Normaliza texto para busca sem acentos e sem diferenciar maiúsculas. */
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

export function BenchmarkSection() {
  const [domain, setDomain] = useState<DomainFilter>('all');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const filteredCases = useMemo(() => {
    const q = normalize(deferredQuery.trim());
    return sampleTestCases.filter((tc) => {
      if (domain !== 'all' && tc.domain !== domain) return false;
      if (!q) return true;
      return normalize(
        [tc.id, tc.problemStatement, tc.rawOutcome, tc.aceleriaOutcome, tc.cwePrevented ?? '', tc.testedModel].join(' '),
      ).includes(q);
    });
  }, [domain, deferredQuery]);

  return (
    <Section id="benchmarking" muted>
      <SectionHeader
        eyebrow="Evidência Empírica & Quantitativa"
        title={`Benchmarking de ${benchmarkOverview.totalCases} Casos Sintéticos`}
        description="Resultados consolidados do estudo empírico com 120 problemas sintéticos de programação avaliados em modelos de ponta (Gemini 2.5, Claude 3.5 e GPT-4o), comparando Raw Prompting vs Protocolo Aceler.IA Dev."
      />

      <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {benchmarkOverview.metrics.map((metric) => (
          <MetricCard key={metric.title} metric={metric} />
        ))}
      </div>

      {/* Pipeline */}
      <div className="mb-16 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-cyan-400">Pipeline de Validação</p>
            <h3 className="mb-4 text-2xl font-bold text-white">Fluxo Contínuo de Governança de Prompt</h3>
            <p className="mb-4 text-sm leading-relaxed text-slate-300">
              O framework atua como um compilador semântico pré-inferência: ele analisa a entrada do desenvolvedor,
              valida a conformidade dos 5 pilares, impede injeção de premissas estocásticas e audita a resposta da LLM
              contra as vulnerabilidades mapeadas no catálogo CWE/OWASP.
            </p>
            <ul className="space-y-2 text-xs text-slate-300">
              {pipelineChecks.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-800 shadow-xl lg:col-span-7">
            <img
              src={pipelineDiagram}
              alt="Diagrama arquitetural do fluxo de verificação segura de prompts"
              width={1376}
              height={768}
              loading="lazy"
              decoding="async"
              className="h-auto w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>

      {/* Explorador de casos */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 shadow-xl">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-800 p-4 sm:p-6 2xl:flex-row 2xl:items-center">
          <div>
            <h3 className="text-lg font-bold text-white">
              Amostragem de Casos de Teste ({benchmarkOverview.totalCases} Casos)
            </h3>
            <p className="text-xs text-slate-400">
              Filtre por domínio ou pesquise por termo técnico (ex: SQL, Date, Concorrência, React).
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center 2xl:w-auto">
            <div className="relative sm:w-64">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" aria-hidden />
              <label htmlFor="benchmark-search" className="sr-only">
                Pesquisar caso ou CWE
              </label>
              <input
                id="benchmark-search"
                type="search"
                placeholder="Pesquisar caso ou CWE..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 py-2 pl-9 pr-3 text-xs text-slate-200 placeholder:text-slate-600 focus:border-cyan-500/50 focus:outline-none"
              />
            </div>
            <SegmentedControl
              ariaLabel="Filtrar por domínio"
              options={domainOptions.map((o) => ({ ...o, activeClassName: 'bg-cyan-500/20 text-cyan-300' }))}
              value={domain}
              onChange={setDomain}
            />
          </div>
        </div>

        {filteredCases.length === 0 ? (
          <p className="py-12 text-center text-sm text-slate-500">Nenhum caso encontrado para o filtro selecionado.</p>
        ) : (
          <>
            {/* Mobile: cartões */}
            <ul className="divide-y divide-slate-800/60 md:hidden">
              {filteredCases.map((tc) => (
                <li key={tc.id} className="space-y-3 p-4 text-xs">
                  <div className="flex items-center justify-between gap-2 font-mono">
                    <span className="font-medium text-slate-400">{tc.id}</span>
                    <span className="text-[11px] text-cyan-400">{tc.domain}</span>
                  </div>
                  <p className="text-sm text-slate-200">{tc.problemStatement}</p>
                  <Outcome tone="raw" status={tc.rawStatus} text={tc.rawOutcome} />
                  <Outcome tone="safe" status={tc.aceleriaStatus} text={tc.aceleriaOutcome} />
                  {tc.cwePrevented && <CweBadge cwe={tc.cwePrevented} />}
                </li>
              ))}
            </ul>

            {/* Desktop: tabela */}
            <div className="scrollbar-thin hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-xs">
                <caption className="sr-only">Casos de teste do benchmark e seus desfechos</caption>
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/80 font-mono text-slate-400">
                    <th scope="col" className="w-20 px-4 py-3 font-medium">ID</th>
                    <th scope="col" className="w-32 px-4 py-3 font-medium">Domínio</th>
                    <th scope="col" className="min-w-[200px] px-4 py-3 font-medium">Enunciado / Problema</th>
                    <th scope="col" className="min-w-[220px] px-4 py-3 font-medium">Desfecho Raw Prompting</th>
                    <th scope="col" className="min-w-[220px] px-4 py-3 font-medium">Desfecho Aceler.IA Dev</th>
                    <th scope="col" className="w-40 px-4 py-3 font-medium">Mitigação CWE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredCases.map((tc) => (
                    <tr key={tc.id} className="align-top transition-colors hover:bg-slate-800/30">
                      <th scope="row" className="whitespace-nowrap px-4 py-3.5 font-mono font-medium text-slate-400">
                        {tc.id}
                      </th>
                      <td className="whitespace-nowrap px-4 py-3.5 font-mono text-[11px] text-cyan-400">{tc.domain}</td>
                      <td className="px-4 py-3.5 text-slate-200">{tc.problemStatement}</td>
                      <td className="bg-red-950/10 px-4 py-3.5">
                        <Outcome tone="raw" status={tc.rawStatus} text={tc.rawOutcome} bare />
                      </td>
                      <td className="bg-emerald-950/10 px-4 py-3.5">
                        <Outcome tone="safe" status={tc.aceleriaStatus} text={tc.aceleriaOutcome} bare />
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        {tc.cwePrevented ? <CweBadge cwe={tc.cwePrevented} /> : <span className="text-slate-500">—</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        <div className="flex flex-col items-center justify-between gap-2 border-t border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-400 sm:flex-row" aria-live="polite">
          <span>
            Exibindo {filteredCases.length} de {sampleTestCases.length} casos sintéticos em destaque.
          </span>
          <span className="font-mono text-[11px]">
            Corpus Completo: {benchmarkOverview.totalCases} Casos · Protocolo IFPR ID 4318/2026
          </span>
        </div>
      </div>
    </Section>
  );
}

function MetricCard({ metric }: { metric: BenchmarkMetric }) {
  const isPercent = metric.unit.includes('%');
  const max = isPercent ? 100 : Math.max(metric.rawRate, metric.aceleriaRate);
  const width = (value: number) => `${Math.min((value / max) * 100, 100)}%`;
  const TrendIcon = metric.trend === 'lower-is-better' ? TrendingDown : TrendingUp;

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg transition-colors hover:border-slate-700">
      <div>
        <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-cyan-400">{metric.category}</p>
        <h3 className="mb-4 text-base font-bold text-white">{metric.title}</h3>

        <div className="mb-5 space-y-3">
          <Bar label="Raw Prompting" value={`${metric.rawRate} ${metric.unit}`} width={width(metric.rawRate)} tone="raw" />
          <Bar label="Aceler.IA Dev" value={`${metric.aceleriaRate} ${metric.unit}`} width={width(metric.aceleriaRate)} tone="safe" />
        </div>
      </div>

      <div className="border-t border-slate-800/80 pt-4">
        <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
          <TrendIcon className="h-3.5 w-3.5" aria-hidden />
          <span>{metric.differential}</span>
        </p>
        <p className="text-[11px] leading-snug text-slate-400">{metric.description}</p>
      </div>
    </article>
  );
}

function Bar({ label, value, width, tone }: { label: string; value: string; width: string; tone: 'raw' | 'safe' }) {
  const safe = tone === 'safe';
  return (
    <div>
      <div className="mb-1 flex justify-between gap-2 text-xs">
        <span className={safe ? 'font-medium text-cyan-300' : 'text-slate-400'}>{label}</span>
        <span className={`font-mono font-bold tabular-nums ${safe ? 'text-emerald-400' : 'text-red-400'}`}>{value}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800" aria-hidden>
        <div
          className={`h-full rounded-full ${safe ? 'bg-gradient-to-r from-cyan-400 to-emerald-400' : 'bg-red-500'}`}
          style={{ width }}
        />
      </div>
    </div>
  );
}

function Outcome({ tone, status, text, bare = false }: { tone: 'raw' | 'safe'; status: string; text: string; bare?: boolean }) {
  const safe = tone === 'safe';
  const Icon = safe ? CheckCircle2 : XCircle;
  return (
    <div className={bare ? '' : `rounded-lg border p-2.5 ${safe ? 'border-emerald-900/40 bg-emerald-950/10' : 'border-red-900/40 bg-red-950/10'}`}>
      <p className={`mb-0.5 flex items-center gap-1.5 text-[11px] font-semibold ${safe ? 'text-emerald-400' : 'text-red-400'}`}>
        <Icon className="h-3 w-3 shrink-0" aria-hidden />
        <span>{status}</span>
      </p>
      <p className="text-[11px] text-slate-300">{text}</p>
    </div>
  );
}

function CweBadge({ cwe }: { cwe: string }) {
  return (
    <span className="inline-block rounded border border-slate-800 bg-slate-950 px-2 py-0.5 font-mono text-[11px] text-cyan-300">
      {cwe}
    </span>
  );
}
