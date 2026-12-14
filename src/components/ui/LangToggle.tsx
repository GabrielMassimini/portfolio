"use client";

import { useLocale, type Locale } from "@/i18n/LocaleProvider";

// Troca entre português e inglês. O botão ativo fica azul e é anunciado por leitores de tela.
export function LangToggle() {
  const { locale, setLocale, t } = useLocale();
  const opts: Locale[] = ["pt", "en"];
  return (
    <div role="group" aria-label={t.a11y.language} className="flex rounded-full border border-line-strong p-1">
      {opts.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
          className={`rounded-full px-3 py-1 font-mono text-xs font-medium uppercase transition-colors ${
            locale === l ? "bg-blue text-white" : "text-muted hover:text-text"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
