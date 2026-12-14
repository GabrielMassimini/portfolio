"use client";

import { motion, useReducedMotion } from "framer-motion";

// Texto que aparece letra por letra (cada letra sobe e ganha opacidade, uma após a outra).
// O leitor de tela lê a frase inteira de uma vez (texto escondido); as letras soltas ficam ocultas para ele.
type Props = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** "mount": anima ao carregar; "view": anima quando entra na tela */
  trigger?: "mount" | "view";
};

export function RevealText({ text, className = "", delay = 0, stagger = 0.035, trigger = "view" }: Props) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  let i = 0;

  const anim = trigger === "mount" ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "-10% 0px" } };

  return (
    <motion.span key={text} className={className} initial={reduced ? false : "hidden"} {...anim}>
      <span className="sr-only">{text}</span>
      {words.map((w, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden="true">
          {[...w].map((ch) => {
            const idx = i++;
            return (
              <motion.span
                key={idx}
                className="inline-block will-change-transform"
                variants={{
                  hidden: { y: "0.6em", opacity: 0, rotate: 6 },
                  show: { y: 0, opacity: 1, rotate: 0, transition: { delay: delay + idx * stagger, duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
                }}
              >
                {ch}
              </motion.span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </motion.span>
  );
}
