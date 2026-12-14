import type { Dictionary } from "@/i18n/pt";

// Link invisível que aparece ao apertar Tab: leva direto ao conteúdo (acessibilidade por teclado).
export function SkipLink({ t }: { t: Dictionary }) {
  return (
    <a
      href="#conteudo"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-orange focus:px-4 focus:py-2 focus:text-on-orange"
    >
      {t.a11y.skip}
    </a>
  );
}
