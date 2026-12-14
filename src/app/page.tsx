import { ThemeToggle } from "@/components/ui/ThemeToggle";

// Fase 0: página provisória só para conferir o setup (cores, fontes e troca de tema).
// Na Fase 1 ela é substituída pelas seções reais do portfólio.

const swatches = [
  { name: "bg", className: "bg-bg" },
  { name: "surface", className: "bg-surface" },
  { name: "blue", className: "bg-blue" },
  { name: "orange", className: "bg-orange" },
  { name: "muted", className: "bg-muted" },
];

export default function Home() {
  return (
    <main className="bg-grid relative min-h-screen">
      <div className="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-16">
        <header className="flex items-center justify-between">
          <span className="font-display text-2xl font-bold tracking-tight">
            gabriel<span className="text-orange">.</span>
          </span>
          <ThemeToggle labels={{ toLight: "Mudar para o tema claro", toDark: "Mudar para o tema escuro" }} />
        </header>

        <section className="flex flex-col gap-5">
          <p className="font-mono text-sm text-orange-text">$ fase-0 --setup ok</p>
          <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
            Gabriel Massimini
          </h1>
          <p className="font-display text-xl text-blue-soft sm:text-2xl">
            Tecnologia | IA Aplicada, Automação e Desenvolvimento
          </p>
          <p className="max-w-xl text-muted">
            Texto em Inter para o corpo, Space Grotesk nos títulos e JetBrains Mono nos detalhes de terminal.
          </p>
        </section>

        <section aria-label="Paleta" className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {swatches.map((s) => (
            <div key={s.name} className="overflow-hidden rounded-2xl border border-line bg-surface">
              <div className={`h-20 ${s.className}`} />
              <p className="px-3 py-2 font-mono text-xs text-muted">--{s.name}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
