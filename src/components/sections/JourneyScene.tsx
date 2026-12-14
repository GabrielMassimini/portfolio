"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { loadGsap, whenNear } from "@/lib/gsap";

// Animação da linha do tempo: a linha "se desenha" conforme a pessoa desce,
// e cada etapa entra e acende quando a linha chega nela. O conteúdo vem pronto do servidor.
export function JourneyScene({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let revert: (() => void) | undefined;
    let cancelled = false;
    const start = () =>
      loadGsap().then(({ gsap }) => {
        const scope = root.current;
        if (cancelled || !scope) return;
        const mm = gsap.matchMedia();
        revert = () => mm.revert();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          gsap.fromTo(
            scope.querySelector(".journey-line"),
            { scaleY: 0 },
            { scaleY: 1, ease: "none", scrollTrigger: { trigger: scope, start: "top 70%", end: "bottom 60%", scrub: 0.6 } },
          );
          scope.querySelectorAll<HTMLElement>(".journey-item").forEach((item) => {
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
              {
                scale: 1,
                duration: 0.5,
                ease: "back.out(3)",
                scrollTrigger: { trigger: item, start: "top 68%", toggleActions: "play none none reverse" },
              },
            );
          });
        });
      });
    // só baixa o GSAP quando a seção estiver chegando perto da tela
    const stop = root.current ? whenNear(root.current, start) : undefined;
    return () => {
      cancelled = true;
      stop?.();
      revert?.();
    };
  }, []);

  return (
    <div ref={root} className="relative">
      {children}
    </div>
  );
}
