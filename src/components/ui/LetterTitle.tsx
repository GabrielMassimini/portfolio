"use client";

import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import { fineMotion } from "@/lib/pointer";

// Título grande do contato. As letras entram uma a uma quando a seção aparece (CSS, classe "in")
// e, com o mouse, as letras perto do cursor sobem e ficam laranja (efeito de "ímã").
export function LetterTitle({ text, id, className = "" }: { text: string; id: string; className?: string }) {
  const box = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { rootMargin: "-15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [text]);

  function onMove(e: PointerEvent<HTMLHeadingElement>) {
    if (!fineMotion()) return;
    e.currentTarget.querySelectorAll<HTMLElement>("[data-ch]").forEach((s) => {
      const r = s.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      const k = Math.max(0, 1 - d / 200);
      s.style.transform = `translateY(${-k * 18}px) scale(${1 + k * 0.12})`;
      s.style.color = k > 0.05 ? `color-mix(in srgb, var(--orange) ${Math.round(k * 100)}%, var(--text))` : "";
    });
  }
  function onLeave(e: PointerEvent<HTMLHeadingElement>) {
    e.currentTarget.querySelectorAll<HTMLElement>("[data-ch]").forEach((s) => {
      s.style.transform = "";
      s.style.color = "";
    });
  }

  return (
    <h2 ref={box} id={id} className={`reveal-on-view ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" key={text}>
        {[...text].map((ch, i) =>
          ch === " " ? (
            <span key={i}> </span>
          ) : (
            <span key={i} className="ch" style={{ "--i": i } as CSSProperties}>
              {/* a letra fica num span interno para o efeito do mouse não brigar com a entrada */}
              <span data-ch className="inline-block transition-[transform,color] duration-200 ease-out">
                {ch}
              </span>
            </span>
          ),
        )}
      </span>
    </h2>
  );
}
