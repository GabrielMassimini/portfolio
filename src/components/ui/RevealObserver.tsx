"use client";

import { useEffect } from "react";

// Um único observador para a página inteira: quando um bloco marcado com data-reveal chega na tela,
// ganha a classe "in" e a animação de entrada (CSS em globals.css) acontece. Barato e sem biblioteca.
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
