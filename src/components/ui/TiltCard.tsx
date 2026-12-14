"use client";

import type { PointerEvent, ReactNode } from "react";
import { fineMotion } from "@/lib/pointer";

// Card que inclina em 3D seguindo o mouse e ganha uma luz (laranja e azul) no ponto do cursor.
// Sem mouse ou com "reduzir movimento", é um card normal com borda que acende no hover.
// O visual da luz e da inclinação está em .tilt-card (globals.css); aqui só atualizamos as variáveis.
export function TiltCard({ children, className = "", max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  function move(e: PointerEvent<HTMLDivElement>) {
    if (!fineMotion()) return;
    const el = e.currentTarget,
      r = el.getBoundingClientRect();
    const x = e.clientX - r.left,
      y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.setProperty("--rx", `${(0.5 - y / r.height) * max}deg`);
    el.style.setProperty("--ry", `${(x / r.width - 0.5) * max}deg`);
  }
  function leave(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  }
  return (
    <div
      onPointerMove={move}
      onPointerLeave={leave}
      className={`tilt-card relative overflow-hidden rounded-2xl border border-line bg-surface/70 hover:border-orange/50 ${className}`}
    >
      <div className="relative">{children}</div>
    </div>
  );
}
