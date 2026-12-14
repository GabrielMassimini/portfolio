"use client";

import Link from "next/link";
import { useLocale, type Locale } from "@/i18n/LocaleProvider";

const paths: Record<Locale, string> = { pt: "/", en: "/en" };

// Troca entre português ("/") e inglês ("/en"). Cada idioma é uma página própria, gerada no servidor.
export function LangToggle() {
  const { locale, t } = useLocale();
  const opts: Locale[] = ["pt", "en"];
  return (
    <div role="group" aria-label={t.a11y.language} className="flex rounded-full border border-line-strong p-1">
      {opts.map((l) => (
        <Link
          key={l}
          href={paths[l]}
          hrefLang={l === "pt" ? "pt-BR" : "en"}
          prefetch={false}
          aria-current={locale === l ? "true" : undefined}
          className={`rounded-full px-3 py-1 font-mono text-xs font-medium uppercase transition-colors ${
            locale === l ? "bg-[#2257e6] text-white" : "text-muted hover:text-text"
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
