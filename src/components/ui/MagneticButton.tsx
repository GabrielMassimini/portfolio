"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ComponentProps } from "react";
import { useMedia } from "@/lib/device";
import { Button } from "./Button";

// Botão "magnético": quando o mouse chega perto, ele é puxado levemente na direção do cursor
// e volta com efeito de mola ao sair. Só funciona com mouse e sem "reduzir movimento".
export function MagneticButton({ strength = 0.3, ...props }: ComponentProps<typeof Button> & { strength?: number }) {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.4 });
  const on = fine && !reduced;

  return (
    <motion.span
      ref={ref}
      className="inline-flex"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (!on || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength * 1.3);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <Button {...props} />
    </motion.span>
  );
}
