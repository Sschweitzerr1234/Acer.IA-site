import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Copia texto para a área de transferência e expõe qual item foi copiado
 * (útil quando há vários botões de copiar no mesmo componente).
 */
export function useCopyToClipboard(resetAfterMs = 2000) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  const copy = useCallback(
    async (text: string, key = 'default'): Promise<boolean> => {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          fallbackCopy(text);
        }
      } catch {
        try {
          fallbackCopy(text);
        } catch {
          return false;
        }
      }

      setCopiedKey(key);
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopiedKey(null), resetAfterMs);
      return true;
    },
    [resetAfterMs],
  );

  const isCopied = useCallback((key = 'default') => copiedKey === key, [copiedKey]);

  return { copy, isCopied, copiedKey };
}

/** Alternativa para navegadores/contextos sem a Clipboard API (ex.: http). */
function fallbackCopy(text: string): void {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  textarea.remove();
  if (!ok) throw new Error('Falha ao copiar.');
}
