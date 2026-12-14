"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import { useMedia } from "@/lib/device";

// Cursor personalizado: um ponto laranja que acompanha o mouse e um anel azul que vem atrás, com atraso.
// O anel cresce sobre links e botões e vira uma etiqueta ("Abrir ↗") sobre elementos com data-cursor.
// Só aparece em computador com mouse e sem "reduzir movimento"; no toque, o cursor normal fica.
export function CustomCursor() {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const enabled = fine && !reduced;
  const { t } = useLocale();
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const openText = useRef(t.projects.open);
  useEffect(() => {
    openText.current = t.projects.open;
  }, [t.projects.open]);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");
    let mx = innerWidth / 2,
      my = innerHeight / 2,
      rx = mx,
      ry = my,
      raf = 0;

    const move = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    };
    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const over = (e: PointerEvent) => {
      const el = e.target as HTMLElement;
      const tagged = el.closest<HTMLElement>("[data-cursor]");
      const hot = el.closest("a, button, [role='button'], label");
      const r = ring.current;
      if (!r) return;
      r.dataset.state = tagged ? "label" : hot ? "hot" : "";
      if (tagged && label.current) label.current.textContent = tagged.dataset.cursor || openText.current;
    };
    const down = () => ring.current?.setAttribute("data-press", "");
    const up = () => ring.current?.removeAttribute("data-press");
    const leave = () => document.documentElement.classList.add("cursor-out");
    const enter = () => document.documentElement.classList.remove("cursor-out");

    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    addEventListener("pointerdown", down);
    addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    raf = requestAnimationFrame(loop);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true">
        <span ref={label} />
      </div>
    </>
  );
}
