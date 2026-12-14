"use client";

import { useLocale } from "@/i18n/LocaleProvider";

// Link invisível que aparece ao apertar Tab: leva direto ao conteúdo (acessibilidade por teclado).
export function SkipLink() {
  const { t } = useLocale();
  return (
    <a
      href="#conteudo"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-orange focus:px-4 focus:py-2 focus:text-on-orange"
    >
      {t.a11y.skip}
    </a>
  );
}
