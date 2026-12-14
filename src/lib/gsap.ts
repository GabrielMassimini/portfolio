"use client";

import type { gsap as GSAP } from "gsap";
import type { ScrollTrigger as ST } from "gsap/ScrollTrigger";

// Carrega o GSAP e o ScrollTrigger só quando uma cena de scroll precisa deles.
// Assim eles saem do carregamento inicial da página (melhora a nota de performance).
type Loaded = { gsap: typeof GSAP; ScrollTrigger: typeof ST };
let promise: Promise<Loaded> | null = null;

export function loadGsap(): Promise<Loaded> {
  promise ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, s]) => {
    g.gsap.registerPlugin(s.ScrollTrigger);
    return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger };
  });
  return promise;
}

/** Roda cb uma vez quando o elemento estiver chegando perto da tela (para não carregar nada antes da hora). */
export function whenNear(el: Element, cb: () => void, margin = "0px 0px 120% 0px") {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        cb();
      }
    },
    { rootMargin: margin },
  );
  io.observe(el);
  return () => io.disconnect();
}
