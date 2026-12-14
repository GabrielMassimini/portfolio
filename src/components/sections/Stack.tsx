"use client";

import { useLocale } from "@/i18n/LocaleProvider";
import { Section } from "@/components/ui/Section";
import { Chip } from "@/components/ui/Chip";
import { TiltCard } from "@/components/ui/TiltCard";

// Ferramentas agrupadas por área.
export function Stack() {
  const { t } = useLocale();
  return (
    <Section id="stack" index="05" kicker={t.stack.kicker} title={t.stack.title}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.stack.groups.map((g) => (
          <li key={g.title}>
            <TiltCard className="h-full p-6">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-orange-text">{g.title}</h3>
              <ul className="flex flex-wrap gap-1.5">
                {g.items.map((it) => (
                  <Chip key={it}>{it}</Chip>
                ))}
              </ul>
            </TiltCard>
          </li>
        ))}
      </ul>
    </Section>
  );
}
