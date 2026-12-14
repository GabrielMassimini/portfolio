import type { Dictionary } from "@/i18n/pt";
import { site } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { LetterTitle } from "@/components/ui/LetterTitle";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

// Fechamento: título grande animado, e-mail com botão de copiar, LinkedIn, GitHub e currículo.
export function Contact({ t }: { t: Dictionary }) {
  return (
    <section id="contato" aria-labelledby="contato-title" className="relative border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-28 text-center sm:px-8 lg:py-36">
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-orange-text">
          <span className="text-muted">06 /</span> {t.contact.kicker}
        </p>
        <LetterTitle
          id="contato-title"
          text={t.contact.title}
          className="font-display text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.95] tracking-[-0.04em]"
        />
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted">{t.contact.text}</p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <MagneticButton href={`mailto:${site.email}`}>{site.email}</MagneticButton>
          <CopyEmailButton email={site.email} label={t.contact.copy} done={t.contact.copied} />
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          <MagneticButton href={site.linkedin} target="_blank" rel="noopener noreferrer" variant="ghost" size="sm">
            LinkedIn ↗
          </MagneticButton>
          <MagneticButton href={site.github} target="_blank" rel="noopener noreferrer" variant="ghost" size="sm">
            GitHub ↗
          </MagneticButton>
          <MagneticButton href={site.cv} download variant="ghost" size="sm">
            {t.contact.cv} ↓
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
