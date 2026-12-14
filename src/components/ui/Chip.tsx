import type { ReactNode } from "react";

// Etiqueta pequena em monoespaçada, usada para tecnologias e tags.
export function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-lg border border-line bg-surface-2/60 px-2.5 py-1 font-mono text-xs text-text/85 transition-colors hover:border-orange hover:text-text">
      {children}
    </li>
  );
}
