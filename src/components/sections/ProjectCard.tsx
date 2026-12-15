import Image from "next/image";
import type { Project } from "@/data/projects";
import type { Dictionary } from "@/i18n/pt";
import type { Locale } from "@/i18n/LocaleProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Chip } from "@/components/ui/Chip";

// Card de um projeto: print, tipo, nome, resumo, destaques, tecnologias e links.
type Props = { project: Project; index: number; total: number; t: Dictionary; locale: Locale };

export function ProjectCard({ project, index, total, t, locale }: Props) {
  const p = project.text[locale];
  const num = (n: number) => String(n).padStart(2, "0");

  return (
    <article className="project-card flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface lg:grid lg:grid-cols-[1.3fr_1fr]">
      {/* No computador a coluna é mais alta que a imagem: o mockup fica inteiro, centralizado como um quadro. */}
      <div
        data-cursor={t.projects.open}
        className="group/shot border-b border-line bg-surface-2 lg:flex lg:items-center lg:border-b-0 lg:border-r lg:p-5"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden lg:rounded-2xl lg:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] lg:ring-1 lg:ring-white/10">
          <Image
            src={project.image.src}
            alt={p.imageAlt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover/shot:scale-105"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="mb-4 flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em]">
          <span className="text-blue-soft">{p.type}</span>
          <span className="text-muted">
            {num(index + 1)} / {num(total)}
          </span>
        </div>
        <h3 className="mb-3 text-balance font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{p.name}</h3>
        <p className="mb-5 text-muted">{p.summary}</p>

        <p className="sr-only">{t.projects.highlights}</p>
        <ul className="mb-6 space-y-2">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm text-text/85">
              <span className="mt-[7px] size-2 shrink-0 rotate-45 rounded-[2px] bg-orange" aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>

        <ul className="mb-7 flex flex-wrap gap-1.5" aria-label={t.a11y.tech}>
          {project.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2.5">
          {project.links.demo && (
            <MagneticButton href={project.links.demo} target="_blank" rel="noopener noreferrer" size="sm">
              {t.projects.demo} <span aria-hidden="true">↗</span>
            </MagneticButton>
          )}
          <MagneticButton href={project.links.code} target="_blank" rel="noopener noreferrer" variant="ghost" size="sm">
            {t.projects.code} <span aria-hidden="true">↗</span>
          </MagneticButton>
        </div>
      </div>
    </article>
  );
}
