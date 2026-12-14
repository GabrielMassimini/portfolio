import type { Dictionary } from "@/i18n/pt";
import { Section } from "@/components/ui/Section";
import { Chip } from "@/components/ui/Chip";
import { TiltCard } from "@/components/ui/TiltCard";

const icons: Record<string, React.ReactNode> = {
  ai: (
    <path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v1a3 3 0 0 1-1.2 2.4A3 3 0 0 1 20 16v1a3 3 0 0 1-3 3h-1a4 4 0 0 1-8 0H7a3 3 0 0 1-3-3v-1a3 3 0 0 1 1.2-2.6A3 3 0 0 1 4 11v-1a3 3 0 0 1 3-3h1V6a4 4 0 0 1 4-4Z" />
  ),
  auto: (
    <path d="M6 3a3 3 0 0 1 2.8 2H15a4 4 0 0 1 0 8H9a2 2 0 0 0 0 4h6.2a3 3 0 1 1 0 2H9a4 4 0 0 1 0-8h6a2 2 0 0 0 0-4H8.8A3 3 0 1 1 6 3Z" />
  ),
  dev: (
    <path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5Zm6.3 5.3L6.6 13l2.7 2.7 1.4-1.4L9.4 13l1.3-1.3-1.4-1.4Zm5.4 0-1.4 1.4 1.3 1.3-1.3 1.3 1.4 1.4 2.7-2.7-2.7-2.7Z" />
  ),
  comms: <path d="M4 4h12a2 2 0 0 1 2 2v1l3-1.5v11L18 15v1a2 2 0 0 1-2 2h-3.6l-3.7 3v-3H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />,
  sec: <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Zm0 6a2.5 2.5 0 0 1 1 4.8V16h-2v-3.2A2.5 2.5 0 0 1 12 8Z" />,
};

// Cards das áreas em que atuo: IA aplicada e cibersegurança (com o selo "em estudo") em destaque na primeira linha.
export function Services({ t }: { t: Dictionary }) {
  return (
    <Section id="o-que-eu-faco" index="02" kicker={t.services.kicker} title={t.services.title}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {t.services.items.map((s, i) => (
          <li key={s.id} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
            <TiltCard className="h-full p-7">
              <div className="mb-6 flex items-center justify-between">
                <span
                  className={`grid size-11 place-items-center rounded-xl ${i % 2 ? "bg-orange/15 text-orange-text" : "bg-blue/15 text-blue-soft"}`}
                >
                  <svg viewBox="0 0 24 24" className="size-[22px]" fill="currentColor" aria-hidden="true">
                    {icons[s.id]}
                  </svg>
                </span>
                {s.studying && (
                  <span className="rounded-full border border-orange/50 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-orange-text">
                    {t.services.studying}
                  </span>
                )}
              </div>
              <h3 className="mb-2 font-display text-2xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mb-6 text-muted">{s.text}</p>
              <ul className="flex flex-wrap gap-1.5">
                {s.tags.map((tag) => (
                  <Chip key={tag}>{tag}</Chip>
                ))}
              </ul>
            </TiltCard>
          </li>
        ))}
      </ul>
    </Section>
  );
}
