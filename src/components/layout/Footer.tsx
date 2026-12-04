import { ArrowUp, Download } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { navLinks } from '@/config/site';
import { institutionalMeta } from '@/data/odsData';

interface FooterProps {
  onOpenProtocolModal: () => void;
}

const footerLinkLabels: Record<string, string> = {
  '#sobre': 'Sobre o Projeto',
  '#framework': 'Os 5 Pilares Sintáticos',
  '#playground': 'Playground de Prompts',
  '#benchmarking': 'Benchmarking (120 Casos)',
  '#impacto': 'ODS ONU & APL de TI',
};

export function Footer({ onOpenProtocolModal }: FooterProps) {
  return (
    <footer className="border-t border-slate-800 bg-canvas-deep py-14 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Marca & missão */}
          <div className="space-y-4 md:col-span-5">
            <Logo size="sm" />
            <p className="max-w-sm text-xs leading-relaxed">
              {institutionalMeta.fullTitle}. Pesquisa aplicada e transferência tecnológica desenvolvida no IFPR.
            </p>
            <dl className="space-y-1 text-xs">
              <FooterMeta term="Supervisor" value={institutionalMeta.supervisor} />
              <FooterMeta term="Instituição" value={institutionalMeta.institution} />
              <FooterMeta term="Campus" value={institutionalMeta.campus} />
              <FooterMeta term="Registro" value={`Processo ${institutionalMeta.projectId}`} />
            </dl>
          </div>

          {/* Navegação */}
          <nav aria-label="Rodapé" className="space-y-3 md:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">Navegação</h2>
            <ul className="space-y-2 text-xs">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-cyan-400">
                    {footerLinkLabels[link.href] ?? link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Governança & licença */}
          <div className="space-y-3 md:col-span-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">Governança & Licença</h2>
            <p className="text-xs leading-relaxed">
              O framework opera em estrita conformidade com as{' '}
              <strong className="text-slate-300">Diretrizes do MEC (2026)</strong> para o uso pedagógico e ético de
              Inteligência Artificial na Educação Profissional e Tecnológica.
            </p>
            <div className="flex flex-col gap-2 pt-2 text-xs">
              <button
                type="button"
                onClick={onOpenProtocolModal}
                className="flex items-center gap-1.5 text-left font-medium text-cyan-400 hover:text-cyan-300 hover:underline"
              >
                <Download className="h-3.5 w-3.5" aria-hidden />
                <span>Baixar Protocolo v1.0 (Open Source)</span>
              </button>
              <span className="text-[11px]">Licença: CC-BY-SA 4.0 Internacional & MIT</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs sm:flex-row">
          <p className="text-center sm:text-left">
            © {institutionalMeta.period.replace(' - ', '–')} Aceler.IA Dev · IFPR Campus Assis Chateaubriand ·{' '}
            {institutionalMeta.projectId}
          </p>
          <a href="#inicio" className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-400">
            <ArrowUp className="h-3.5 w-3.5" aria-hidden />
            Voltar ao topo
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterMeta({ term, value }: { term: string; value: string }) {
  return (
    <div>
      <dt className="inline font-semibold text-slate-300">{term}: </dt>
      <dd className="inline">{value}</dd>
    </div>
  );
}
