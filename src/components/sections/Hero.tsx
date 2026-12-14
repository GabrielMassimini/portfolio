"use client";

import Image from "next/image";
import { useLocale } from "@/i18n/LocaleProvider";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";

// Primeira dobra: nome grande, título, frase de posicionamento, botões e o avatar.
export function Hero() {
  const { t } = useLocale();
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_35%,transparent_80%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 -top-40 size-[560px] rounded-full bg-blue/30 blur-[110px]" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-svh max-w-6xl items-center gap-6 px-5 pb-20 pt-24 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div className="order-2 lg:order-1">
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-surface/60 px-3.5 py-1.5 font-mono text-xs text-muted">
            <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.15)]" aria-hidden="true" />
            {t.hero.kicker}
          </p>

          <h1 id="hero-title" className="font-display text-[clamp(3rem,9vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
            {t.hero.name}
            <span className="text-orange">.</span>
          </h1>

          <p className="mt-6 font-mono text-sm text-blue-soft sm:text-base">
            <span className="text-orange-text">&gt;</span> {t.hero.title}
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{t.hero.pitch}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="#projetos">{t.hero.ctaProjects}</Button>
            <Button href={site.cv} variant="ghost" download>
              {t.hero.ctaCv}
              <span aria-hidden="true">↓</span>
            </Button>
          </div>
        </div>

        <div className="relative order-1 h-[46svh] min-h-[320px] lg:order-2 lg:h-[72svh]">
          <Image
            src="/img/avatar.png"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-contain object-bottom"
          />
        </div>
      </div>

      <a href="#numeros" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted lg:flex">
        {t.hero.scroll}
        <span className="relative h-9 w-5 rounded-full border border-line-strong" aria-hidden="true">
          <span className="absolute left-1/2 top-1.5 h-2 w-1 -translate-x-1/2 animate-bounce rounded-full bg-orange" />
        </span>
      </a>
    </section>
  );
}
