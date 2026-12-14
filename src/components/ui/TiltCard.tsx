"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useMedia } from "@/lib/device";

// Card que inclina em 3D seguindo o mouse e ganha uma luz (laranja e azul) no ponto do cursor.
// Sem mouse ou com "reduzir movimento", é um card normal com borda que acende no hover.
export function TiltCard({ children, className = "", max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const on = fine && !reduced;
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });
  const mx = useMotionValue(-999);
  const my = useMotionValue(-999);
  const glow = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, rgb(255 122 26 / 0.14), rgb(47 109 255 / 0.08) 40%, transparent 70%)`;

  return (
    <motion.div
      ref={ref}
      style={on ? { rotateX: rx, rotateY: ry, transformPerspective: 900 } : undefined}
      onPointerMove={(e) => {
        if (!on || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * max);
        rx.set((0.5 - py) * max);
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
        mx.set(-999);
        my.set(-999);
      }}
      className={`group relative overflow-hidden rounded-2xl border border-line bg-surface/70 transition-[border-color,box-shadow] duration-300 hover:border-orange/50 hover:shadow-[0_24px_50px_-24px_rgb(47_109_255/0.55)] ${className}`}
    >
      {on && <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: glow }} />}
      <div className="relative">{children}</div>
    </motion.div>
  );
}
