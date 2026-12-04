import { useCallback, useState } from 'react';
import { ProtocolModal } from '@/components/features/ProtocolModal';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { BenchmarkSection } from '@/components/sections/BenchmarkSection';
import { FrameworkPillars } from '@/components/sections/FrameworkPillars';
import { Hero } from '@/components/sections/Hero';
import { ImpactODS } from '@/components/sections/ImpactODS';
import { ProblemSolution } from '@/components/sections/ProblemSolution';
import { PromptPlayground } from '@/components/sections/PromptPlayground';

export default function App() {
  const [protocolModalOpen, setProtocolModalOpen] = useState(false);
  const openProtocolModal = useCallback(() => setProtocolModalOpen(true), []);
  const closeProtocolModal = useCallback(() => setProtocolModalOpen(false), []);

  return (
    <div className="flex min-h-dvh flex-col bg-canvas font-sans text-slate-100 antialiased">
      <a
        href="#conteudo"
        className="sr-only z-[200] rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Pular para o conteúdo
      </a>

      <Header onOpenProtocolModal={openProtocolModal} />

      <main id="conteudo" className="flex-1">
        <Hero onOpenProtocolModal={openProtocolModal} />
        <ProblemSolution />
        <FrameworkPillars />
        <PromptPlayground />
        <BenchmarkSection />
        <ImpactODS onOpenProtocolModal={openProtocolModal} />
      </main>

      <Footer onOpenProtocolModal={openProtocolModal} />

      <ProtocolModal isOpen={protocolModalOpen} onClose={closeProtocolModal} />
    </div>
  );
}
