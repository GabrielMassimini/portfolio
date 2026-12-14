import type { ReactNode } from "react";

// Moldura padrão de cada seção: âncora, número em monoespaçada, título e conteúdo.
// Centraliza espaçamento e largura para todas as seções ficarem alinhadas no mesmo grid.
type Props = {
  id: string;
  index: string;
  kicker: string;
  title?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Section({ id, index, kicker, title, children, className = "" }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative scroll-mt-20 border-t border-line ${className}`}>
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <div data-reveal>
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-orange-text">
            <span className="text-muted">{index} /</span> {kicker}
          </p>
          {title ? (
            <h2
              id={`${id}-title`}
              className="mb-12 max-w-3xl text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              {title}
            </h2>
          ) : (
            <span id={`${id}-title`} className="sr-only">
              {kicker}
            </span>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
