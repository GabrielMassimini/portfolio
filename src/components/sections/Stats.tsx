"use client";

import { useLocale } from "@/i18n/LocaleProvider";
import { CountUp } from "@/components/ui/CountUp";

// Faixa de números logo abaixo do hero. Cada número conta do zero quando entra na tela.
export function Stats() {
  const { t } = useLocale();
  return (
    <section id="numeros" aria-label={t.stats.label} className="relative border-t border-line">
      <ul className="mx-auto grid max-w-6xl sm:grid-cols-3">
        {t.stats.items.map((s, i) => (
          <li key={i} className="border-b border-line px-5 py-10 sm:border-b-0 sm:border-l sm:px-8 sm:first:border-l-0">
            <p className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
              {s.prefix}
              <CountUp to={s.value} />
              <span className="text-orange">{s.suffix}</span>
            </p>
            <p className="mt-3 max-w-[28ch] text-sm leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
