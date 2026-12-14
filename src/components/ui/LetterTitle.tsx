"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { useMedia } from "@/lib/device";

// Título grande do contato. As letras entram uma a uma quando a seção aparece e,
// com o mouse, as letras perto do cursor sobem e ficam laranja (efeito de "ímã").
export function LetterTitle({ text, id, className = "" }: { text: string; id: string; className?: string }) {
  const reduced = useReducedMotion();
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const box = useRef<HTMLHeadingElement>(null);
  const chars = [...text];

  function onMove(e: React.PointerEvent) {
    if (!fine || reduced || !box.current) return;
    box.current.querySelectorAll<HTMLElement>("[data-ch]").forEach((s) => {
      const r = s.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      const k = Math.max(0, 1 - d / 200);
      s.style.transform = `translateY(${-k * 18}px) scale(${1 + k * 0.12})`;
      s.style.color = k > 0.05 ? `color-mix(in srgb, var(--orange) ${Math.round(k * 100)}%, var(--text))` : "";
    });
  }
  function onLeave() {
    box.current?.querySelectorAll<HTMLElement>("[data-ch]").forEach((s) => {
      s.style.transform = "";
      s.style.color = "";
    });
  }

  return (
    <h2 ref={box} id={id} className={className} onPointerMove={onMove} onPointerLeave={onLeave}>
      <span className="sr-only">{text}</span>
      <motion.span
        key={text /* remonta ao trocar de idioma, para as letras novas também entrarem */}
        aria-hidden="true"
        initial={reduced ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ staggerChildren: 0.04 }}
        className="inline-block"
      >
        {chars.map((ch, i) =>
          ch === " " ? (
            <span key={i}> </span>
          ) : (
            <motion.span
              key={i}
              className="inline-block"
              variants={{ hidden: { y: "0.7em", opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }}
            >
              {/* a letra fica num span interno para o efeito do mouse não brigar com a entrada */}
              <span data-ch className="inline-block transition-[transform,color] duration-200 ease-out">
                {ch}
              </span>
            </motion.span>
          ),
        )}
      </motion.span>
    </h2>
  );
}
