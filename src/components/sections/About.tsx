"use client";

import { useLocale } from "@/i18n/LocaleProvider";
import { Section } from "@/components/ui/Section";

// Quem eu sou: texto à esquerda e uma ficha rápida à direita.
export function About() {
  const { t } = useLocale();
  return (
    <Section id="sobre" index="01" kicker={t.about.kicker} title={t.about.title}>
      <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6 text-lg leading-relaxed text-muted">
          {t.about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <dl className="h-fit divide-y divide-line rounded-2xl border border-line bg-surface/70 px-6">
          {t.about.facts.map((f) => (
            <div key={f.k} className="flex flex-col gap-1 py-4">
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{f.k}</dt>
              <dd className="font-medium">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
