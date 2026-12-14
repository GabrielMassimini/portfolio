"use client";

import { useEffect, type ReactNode } from "react";
import { useMedia } from "@/lib/device";
import { loadGsap } from "@/lib/gsap";

// Scroll suave com Lenis, sincronizado com o relógio do GSAP para as cenas de scroll não "tremerem".
// Com "reduzir movimento" ligado, fica o scroll normal do navegador.
// As bibliotecas só são baixadas quando a pessoa começa a interagir (rolar, tocar, teclar),
// para não pesar no carregamento da primeira tela.
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useMedia("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (reduced) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    const start = () => {
      events.forEach((ev) => window.removeEventListener(ev, start));
      Promise.all([import("lenis"), loadGsap()]).then(([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
        if (cancelled) return;
        const lenis = new Lenis({ duration: 1.1, anchors: { offset: -64 }, autoRaf: false });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        cleanup = () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      });
    };
    events.forEach((ev) => window.addEventListener(ev, start, { once: true, passive: true }));
    return () => {
      cancelled = true;
      events.forEach((ev) => window.removeEventListener(ev, start));
      cleanup?.();
    };
  }, [reduced]);

  return <>{children}</>;
}
