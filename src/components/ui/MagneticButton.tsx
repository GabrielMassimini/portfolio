"use client";

import type { ComponentProps, PointerEvent } from "react";
import { fineMotion } from "@/lib/pointer";
import { Button } from "./Button";

// Botão "magnético": quando o mouse chega perto, ele é puxado levemente na direção do cursor
// e volta com efeito de mola ao sair (a mola é a curva da transição em CSS, .magnetic em globals.css).
export function MagneticButton({ strength = 0.3, ...props }: ComponentProps<typeof Button> & { strength?: number }) {
  function move(e: PointerEvent<HTMLSpanElement>) {
    if (!fineMotion()) return;
    const el = e.currentTarget,
      r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * strength}px, ${(e.clientY - (r.top + r.height / 2)) * strength * 1.3}px)`;
  }
  return (
    <span className="magnetic inline-flex" onPointerMove={move} onPointerLeave={(e) => (e.currentTarget.style.transform = "")}>
      <Button {...props} />
    </span>
  );
}
