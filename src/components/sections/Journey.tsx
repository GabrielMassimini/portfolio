"use client";

import { useLocale } from "@/i18n/LocaleProvider";
import { Section } from "@/components/ui/Section";

// Linha do tempo da comunicação até a tecnologia.
export function Journey() {
  const { t } = useLocale();
  const last = t.journey.items.length - 1;
  return (
    <Section id="trajetoria" index="04" kicker={t.journey.kicker} title={t.journey.title}>
      <div className="relative">
        <div className="absolute bottom-2 left-[7px] top-2 w-0.5 bg-line-strong" aria-hidden="true" />
        <ol className="space-y-12">
          {t.journey.items.map((item, i) => (
            <li key={item.org} className="relative grid gap-2 pl-10 sm:grid-cols-[180px_1fr] sm:gap-8">
              <span
                className={`absolute left-0 top-1.5 size-4 rounded-full border-[3px] ${
                  i === last ? "border-orange bg-orange" : "border-blue bg-bg"
                }`}
                aria-hidden="true"
              />
              <p className="font-mono text-sm text-orange-text">{item.when}</p>
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight">{item.org}</h3>
                <p className="mt-1 font-medium text-blue-soft">{item.role}</p>
                <p className="mt-2 max-w-2xl text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
