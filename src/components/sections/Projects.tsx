"use client";

import { projects } from "@/data/projects";
import { useLocale } from "@/i18n/LocaleProvider";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "./ProjectCard";

// Seção principal. Por enquanto os projetos ficam em lista vertical;
// na fase das cenas de scroll ela ganha o scroll horizontal fixado no computador.
export function Projects() {
  const { t } = useLocale();
  return (
    <Section id="projetos" index="03" kicker={t.projects.kicker} title={t.projects.title}>
      <ol className="flex flex-col gap-8">
        {projects.map((p, i) => (
          <li key={p.id}>
            <ProjectCard project={p} index={i} total={projects.length} />
          </li>
        ))}
      </ol>
    </Section>
  );
}
