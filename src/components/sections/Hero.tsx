import type { Dictionary } from "@/i18n/pt";
import { site } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealText } from "@/components/ui/RevealText";
import { HeroVisual } from "@/components/hero/HeroVisual";
import { AvatarPicture } from "@/components/hero/AvatarPicture";

// Primeira dobra: nome grande, título, frase de posicionamento, botões e o avatar.
export function Hero({ t }: { t: Dictionary }) {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_35%,transparent_80%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 -top-40 size-[560px] rounded-full bg-blue/30 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid min-h-svh max-w-6xl items-center gap-6 px-5 pb-20 pt-24 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-surface/60 px-3.5 py-1.5 font-mono text-xs text-muted">
            <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.15)]" aria-hidden="true" />
            {t.hero.kicker}
          </p>

          <h1 id="hero-title" className="font-display text-[clamp(3rem,9vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
            <RevealText text={t.hero.name} delay={0.15} />
            <span className="text-orange">.</span>
          </h1>

          <p className="mt-6 font-mono text-sm text-blue-soft sm:text-base">
            <span className="text-orange-text">&gt;</span> {t.hero.title}
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{t.hero.pitch}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <MagneticButton href="#projetos">{t.hero.ctaProjects}</MagneticButton>
            <MagneticButton href={site.cv} variant="ghost" download>
              {t.hero.ctaCv}
              <span aria-hidden="true">↓</span>
            </MagneticButton>
          </div>
        </div>

        <div className="relative h-[52svh] min-h-[340px] lg:h-[72svh]">
          <HeroVisual fallback={<AvatarPicture />} />
        </div>
      </div>

      <a
        href="#numeros"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted lg:flex"
      >
        {t.hero.scroll}
        <span className="relative h-9 w-5 rounded-full border border-line-strong" aria-hidden="true">
          <span className="absolute left-1/2 top-1.5 h-2 w-1 -translate-x-1/2 animate-bounce rounded-full bg-orange" />
        </span>
      </a>
    </section>
  );
}
