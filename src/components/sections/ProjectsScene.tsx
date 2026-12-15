"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";
import { loadGsap, whenNear } from "@/lib/gsap";

// Parte interativa da seção de projetos. No computador, a área fica "presa" na tela e os cards
// passam na horizontal conforme a pessoa rola para baixo (com uma barra mostrando o avanço).
// No celular ou com "reduzir movimento", os cards ficam numa lista vertical simples.
// Os cards em si chegam prontos do servidor (children).
export function ProjectsScene({ hint, children }: { hint: string; children: ReactNode }) {
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let revert: (() => void) | undefined;
    let cancelled = false;
    const start = () =>
      loadGsap().then(({ gsap }) => {
        const el = track.current;
        if (cancelled || !el) return;
        const mm = gsap.matchMedia();
        revert = () => mm.revert();
        mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
          // Quanto a trilha precisa andar para o último card terminar alinhado à margem direita do conteúdo
          // (a mesma distância que a trilha começa da esquerda). Vale para qualquer largura de tela.
          const distance = () => {
            const left = pin.current?.getBoundingClientRect().left ?? 0;
            return Math.max(0, el.scrollWidth - (window.innerWidth - 2 * left));
          };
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
      });
    // só baixa o GSAP quando a seção estiver chegando perto da tela
    const stop = pin.current ? whenNear(pin.current, start) : undefined;
    return () => {
      cancelled = true;
      stop?.();
      revert?.();
    };
  }, []);

  return (
    <div ref={pin} className="lg:flex lg:h-svh lg:flex-col lg:justify-center">
      <div className="mb-6 hidden items-center gap-4 lg:flex">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">{hint}</p>
        <div className="h-px flex-1 bg-line">
          <div ref={bar} className="h-px origin-left scale-x-0 bg-orange" />
        </div>
      </div>
      <ol ref={track} className="flex flex-col gap-8 lg:w-max lg:flex-row lg:gap-8">
        {Children.map(children, (child) => (
          <li className="lg:h-[min(72svh,620px)] lg:w-[min(1000px,78vw)]">{child}</li>
        ))}
      </ol>
    </div>
  );
}
