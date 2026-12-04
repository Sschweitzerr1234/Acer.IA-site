import { Download, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Logo } from '@/components/ui/Logo';
import { navLinks } from '@/config/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrolled } from '@/hooks/useScrolled';
import { cn } from '@/lib/cn';

interface HeaderProps {
  onOpenProtocolModal: () => void;
}

const sectionIds = navLinks.map((link) => link.href.slice(1));

export function Header({ onOpenProtocolModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrolled = useScrolled();
  const activeSection = useActiveSection(sectionIds);

  // Fecha o menu mobile com Esc ou ao voltar para telas maiores.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && setMobileMenuOpen(false);
    const media = window.matchMedia('(min-width: 768px)');
    const onResize = () => media.matches && setMobileMenuOpen(false);
    document.addEventListener('keydown', onKeyDown);
    media.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      media.removeEventListener('change', onResize);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b backdrop-blur-md transition-colors',
        scrolled || mobileMenuOpen ? 'border-slate-800/80 bg-canvas/90' : 'border-transparent bg-canvas/60',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a href="#inicio" aria-label="Aceler.IA Dev — voltar ao início" className="shrink-0">
          <Logo showTag />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 text-sm font-medium md:flex">
          {navLinks.map((link) => {
            const active = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? 'location' : undefined}
                className={cn(
                  'relative whitespace-nowrap py-1 transition-colors hover:text-cyan-400',
                  active ? 'text-cyan-400' : 'text-slate-300',
                )}
              >
                {link.label}
                <span
                  className={cn(
                    'absolute inset-x-0 -bottom-0.5 h-px bg-gradient-to-r from-cyan-400 to-purple-400 transition-opacity',
                    active ? 'opacity-100' : 'opacity-0',
                  )}
                  aria-hidden
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenProtocolModal}
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 transition-all hover:opacity-95 hover:shadow-cyan-500/30 sm:flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden />
            <span>Baixar Protocolo</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="rounded-lg p-2 text-slate-400 hover:text-white md:hidden"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Navegação principal (mobile)"
          className="animate-fade-in space-y-1 border-b border-slate-800 bg-canvas px-4 pb-5 pt-3 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'block rounded-md px-3 py-2.5 text-sm font-medium hover:bg-slate-900 hover:text-cyan-400',
                activeSection === link.href.slice(1) ? 'text-cyan-400' : 'text-slate-300',
              )}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProtocolModal();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 px-4 py-2.5 text-xs font-semibold text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden />
              <span>Baixar Protocolo Open Source</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
