import { ArrowUpRight, Network } from 'lucide-react';
import aplCollaborationImage from '@/assets/images/apl-collaboration.webp';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { odsData } from '@/data/odsData';

interface ImpactODSProps {
  onOpenProtocolModal: () => void;
}

const aplHighlights = [
  { title: 'Empresas Parceiras', text: 'Capacitação em governança sintática para equipes dev.' },
  { title: 'Licenciamento Aberto', text: '100% livre e utilizável sob licença MIT e CC-BY-SA 4.0.' },
];

export function ImpactODS({ onOpenProtocolModal }: ImpactODSProps) {
  return (
    <Section id="impacto">
      <SectionHeader
        eyebrow="Impacto Social, Educacional & Regional"
        title="Compromisso com os ODS da ONU & Diretrizes MEC (2026)"
        description="Mais que um framework técnico, o Aceler.IA Dev é uma intervenção estruturante na formação profissional e na maturidade tecnológica do ecossistema de software regional."
      />

      <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
        {odsData.map((ods) => (
          <article
            key={ods.number}
            className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 shadow-xl transition-all hover:border-slate-700 sm:p-7"
          >
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <span
                  className="flex h-14 w-14 flex-col items-center justify-center rounded-xl leading-none text-white shadow-lg"
                  style={{ backgroundColor: ods.color }}
                >
                  <span className="text-[10px] font-semibold uppercase tracking-wider opacity-90">ODS</span>
                  <span className="text-xl font-extrabold">{ods.number}</span>
                </span>
                <span className="font-mono text-[11px] text-slate-400">Nações Unidas 2030</span>
              </div>

              <h3 className="mb-1 text-lg font-bold text-white">{ods.title}</h3>
              <p className="mb-3 text-xs font-medium text-cyan-300">{ods.tagline}</p>
              <p className="mb-4 rounded-lg border border-slate-800/60 bg-slate-950/60 p-2 font-mono text-[11px] text-slate-400">
                {ods.targetMEC}
              </p>
              <p className="mb-6 text-xs leading-relaxed text-slate-300">{ods.description}</p>

              <ul className="mb-6 space-y-2">
                {ods.concreteActions.map((action) => (
                  <li key={action} className="flex items-start gap-2 text-xs text-slate-300">
                    <span className="shrink-0 font-bold text-cyan-400" aria-hidden>●</span>
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-slate-800 pt-4">
              <p className="font-mono text-2xl font-bold tabular-nums text-white">{ods.impactMetric}</p>
              <p className="text-[11px] text-slate-400">{ods.impactMetricLabel}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-cyan-800/40 bg-gradient-to-br from-slate-900 via-slate-900/90 to-[#0c1427] p-6 shadow-2xl sm:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-md border border-cyan-800/60 bg-cyan-950/60 px-3 py-1 font-mono text-xs font-semibold text-cyan-300">
              <Network className="h-3.5 w-3.5" aria-hidden />
              <span>Transferência de Tecnologia · Extensão IFPR</span>
            </p>
            <h3 className="text-2xl font-bold text-white sm:text-3xl">Fortalecendo o APL de TI do Oeste Paranaense</h3>
            <p className="text-sm leading-relaxed text-slate-300">
              O Campus Assis Chateaubriand atua como polo catalisador de inovação. Através de parcerias com o Arranjo
              Produtivo Local (APL) de TI, o protocolo do Aceler.IA Dev é transferido para startups, software houses e
              empresas incubadas da região, reduzindo custos de retrabalho e prevenindo incidentes cibernéticos.
            </p>

            <div className="grid grid-cols-1 gap-4 py-2 text-xs sm:grid-cols-2">
              {aplHighlights.map((item) => (
                <div key={item.title} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                  <p className="mb-0.5 font-bold text-white">{item.title}</p>
                  <p className="text-slate-400">{item.text}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenProtocolModal}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 hover:opacity-95"
            >
              <span>Aderir ao Protocolo no seu Time</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </button>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-800 shadow-xl lg:col-span-6">
            <img
              src={aplCollaborationImage}
              alt="Equipe de desenvolvimento e pesquisadores colaborando em tecnologia de prompt seguro"
              width={1376}
              height={768}
              loading="lazy"
              decoding="async"
              className="h-64 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-80"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
