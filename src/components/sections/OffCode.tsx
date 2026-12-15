import type { Dictionary } from "@/i18n/pt";

// Faixa curta e leve de curiosidade, sem título grande.
export function OffCode({ t }: { t: Dictionary }) {
  return (
    <section id="fora-do-codigo" aria-labelledby="fora-do-codigo-title" className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="fora-do-codigo-title" className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-orange-text">
            {t.offcode.kicker}
          </h2>
          <p className="max-w-2xl text-pretty font-display text-xl font-medium leading-snug tracking-tight sm:text-2xl">{t.offcode.text}</p>
        </div>
        <ul className="flex flex-wrap gap-2 md:max-w-xs md:justify-end">
          {t.offcode.chips.map((c) => (
            <li key={c} className="rounded-full border border-line-strong px-4 py-2 font-mono text-sm text-muted">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
