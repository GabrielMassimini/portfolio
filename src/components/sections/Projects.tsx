"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "@/data/projects";
import { useLocale } from "@/i18n/LocaleProvider";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "./ProjectCard";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Cena principal de scroll. No computador, a seção fica "presa" na tela e os projetos
// passam na horizontal conforme a pessoa rola para baixo. No celular (ou com "reduzir
// movimento"), vira uma lista vertical simples.
export function Projects() {
  const { t } = useLocale();
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth + 64;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (st) => {
              if (bar.current) bar.current.style.transform = `scaleX(${st.progress})`;
            },
          },
        });
        // cada card cresce de leve quando chega ao centro
        gsap.utils.toArray<HTMLElement>(".project-card", el).forEach((card) => {
          gsap.fromTo(
            card,
            { scale: 0.92, opacity: 0.55 },
            {
              scale: 1,
              opacity: 1,
              ease: "none",
              scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 85%", end: "left 35%", scrub: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: pin },
  );

  return (
    <Section id="projetos" index="03" kicker={t.projects.kicker} title={t.projects.title} className="overflow-x-clip">
      <div ref={pin} className="lg:flex lg:h-svh lg:flex-col lg:justify-center">
        <div className="mb-6 hidden items-center gap-4 lg:flex">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">{t.projects.hint}</p>
          <div className="h-px flex-1 bg-line">
            <div ref={bar} className="h-px origin-left scale-x-0 bg-orange" />
          </div>
        </div>
        <ol ref={track} className="flex flex-col gap-8 lg:w-max lg:flex-row lg:gap-8">
          {projects.map((p, i) => (
            <li key={p.id} className="lg:h-[min(72svh,620px)] lg:w-[min(1000px,78vw)]">
              <ProjectCard project={p} index={i} total={projects.length} />
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
