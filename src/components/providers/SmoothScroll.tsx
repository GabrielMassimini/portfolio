"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMedia } from "@/lib/device";

gsap.registerPlugin(ScrollTrigger);

// Scroll suave com Lenis, sincronizado com o relógio do GSAP para as cenas de scroll não "tremerem".
// Com "reduzir movimento" ligado, fica o scroll normal do navegador.
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useMedia("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ duration: 1.1, anchors: { offset: -64 }, autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reduced]);

  return <>{children}</>;
}
