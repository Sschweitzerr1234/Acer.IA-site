import { Download } from 'lucide-react';
import { useState } from 'react';
import { CopyButton } from '@/components/ui/CopyButton';
import { Modal } from '@/components/ui/Modal';
import { protocolResources, type ProtocolResourceId } from '@/data/protocolResources';
import { cn } from '@/lib/cn';
import { downloadTextFile } from '@/lib/download';

interface ProtocolModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProtocolModal({ isOpen, onClose }: ProtocolModalProps) {
  const [activeId, setActiveId] = useState<ProtocolResourceId>('markdown');
  const active = protocolResources.find((r) => r.id === activeId) ?? protocolResources[0];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      subtitle="Protocolo Open Source · IFPR ID 4318/2026"
      title="Baixar Protocolo & Recursos Aceler.IA Dev"
      footer={
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-slate-400">
            Licenciado sob <span className="font-medium text-white">CC-BY-SA 4.0</span> e{' '}
            <span className="font-medium text-white">MIT</span>.
          </p>
          <div className="flex w-full items-center gap-2.5 sm:w-auto">
            <CopyButton
              text={active.content}
              label="Copiar Conteúdo"
              variant="secondary"
              className="flex-1 font-medium text-slate-200 sm:flex-none"
            />
            <button
              type="button"
              onClick={() => downloadTextFile(active.content, active.filename, active.mimeType)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 transition-all hover:opacity-95 sm:flex-none"
            >
              <Download className="h-4 w-4" aria-hidden />
              <span>Baixar Arquivo</span>
            </button>
          </div>
        </div>
      }
    >
      <div
        role="tablist"
        aria-label="Recursos disponíveis"
        className="scrollbar-thin flex items-center gap-2 overflow-x-auto border-b border-slate-800 bg-slate-900 px-4 pb-3 pt-4 sm:px-6"
      >
        {protocolResources.map((resource) => {
          const Icon = resource.icon;
          const selected = resource.id === activeId;
          return (
            <button
              key={resource.id}
              type="button"
              role="tab"
              id={`protocol-tab-${resource.id}`}
              aria-selected={selected}
              aria-controls="protocol-panel"
              onClick={() => setActiveId(resource.id)}
              className={cn(
                'flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
                selected ? resource.activeClassName : 'border-transparent text-slate-400 hover:text-slate-200',
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden />
              <span>{resource.label}</span>
            </button>
          );
        })}
      </div>

      <div
        id="protocol-panel"
        role="tabpanel"
        aria-labelledby={`protocol-tab-${active.id}`}
        tabIndex={0}
        className="scrollbar-thin flex-1 overflow-y-auto bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-300 sm:p-6"
      >
        <pre className="whitespace-pre-wrap break-words">{active.content}</pre>
      </div>
    </Modal>
  );
}
