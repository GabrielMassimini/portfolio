"use client";

import { useState } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import { site } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { LetterTitle } from "@/components/ui/LetterTitle";

// Fechamento: título grande, e-mail com botão de copiar, LinkedIn, GitHub e currículo.
export function Contact() {
  const { t } = useLocale();
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <section id="contato" aria-labelledby="contato-title" className="relative border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-28 text-center sm:px-8 lg:py-36">
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-orange-text">
          <span className="text-muted">06 /</span> {t.contact.kicker}
        </p>
        <LetterTitle id="contato-title" text={t.contact.title} className="font-display text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.95] tracking-[-0.04em]" />
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted">{t.contact.text}</p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <MagneticButton href={`mailto:${site.email}`}>{site.email}</MagneticButton>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center rounded-full border border-line-strong px-6 py-3.5 text-[15px] font-semibold transition-colors hover:border-orange"
          >
            {copied ? t.contact.copied : t.contact.copy}
          </button>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          <MagneticButton href={site.linkedin} target="_blank" rel="noopener noreferrer" variant="ghost" size="sm">LinkedIn ↗</MagneticButton>
          <MagneticButton href={site.github} target="_blank" rel="noopener noreferrer" variant="ghost" size="sm">GitHub ↗</MagneticButton>
          <MagneticButton href={site.cv} download variant="ghost" size="sm">{t.contact.cv} ↓</MagneticButton>
        </div>
        <p className="sr-only" aria-live="polite">{copied ? t.contact.copied : ""}</p>
      </div>
    </section>
  );
}
