import { projects } from "@/data/projects";
import type { Dictionary } from "@/i18n/pt";
import type { Locale } from "@/i18n/LocaleProvider";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "./ProjectCard";
import { ProjectsScene } from "./ProjectsScene";

// Seção principal: os cards são montados no servidor e a cena de scroll (ProjectsScene) cuida do movimento.
export function Projects({ t, locale }: { t: Dictionary; locale: Locale }) {
  return (
    <Section id="projetos" index="03" kicker={t.projects.kicker} title={t.projects.title} className="overflow-x-clip">
      <ProjectsScene hint={t.projects.hint}>
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} total={projects.length} t={t} locale={locale} />
        ))}
      </ProjectsScene>
    </Section>
  );
}
