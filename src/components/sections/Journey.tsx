"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLocale } from "@/i18n/LocaleProvider";
import { Section } from "@/components/ui/Section";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Linha do tempo da comunicação até a tecnologia. A linha laranja "se desenha" conforme
// a pessoa desce, e cada etapa acende quando a linha chega nela.
export function Journey() {
  const { t } = useLocale();
  const last = t.journey.items.length - 1;
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".journey-line",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 } },
        );
        gsap.utils.toArray<HTMLElement>(".journey-item").forEach((item) => {
          gsap.from(item, {
            opacity: 0,
            x: 40,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: item, start: "top 75%", toggleActions: "play none none reverse" },
          });
          gsap.fromTo(
            item.querySelector(".journey-dot"),
            { scale: 0.4 },
            { scale: 1, duration: 0.5, ease: "back.out(3)", scrollTrigger: { trigger: item, start: "top 68%", toggleActions: "play none none reverse" } },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <Section id="trajetoria" index="04" kicker={t.journey.kicker} title={t.journey.title}>
      <div ref={root} className="relative">
        <div className="absolute bottom-2 left-[7px] top-2 w-0.5 bg-line-strong" aria-hidden="true" />
        <div className="journey-line absolute bottom-2 left-[7px] top-2 w-0.5 origin-top bg-gradient-to-b from-blue to-orange" aria-hidden="true" />
        <ol className="space-y-12">
          {t.journey.items.map((item, i) => (
            <li key={item.org} className="journey-item relative grid gap-2 pl-10 sm:grid-cols-[180px_1fr] sm:gap-8">
              <span
                className={`journey-dot absolute left-0 top-1.5 size-4 rounded-full border-[3px] ${
                  i === last ? "border-orange bg-orange" : "border-blue bg-bg"
                }`}
                aria-hidden="true"
              />
              <p className="font-mono text-sm text-orange-text">{item.when}</p>
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight">{item.org}</h3>
                <p className="mt-1 font-medium text-blue-soft">{item.role}</p>
                <p className="mt-2 max-w-2xl text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
