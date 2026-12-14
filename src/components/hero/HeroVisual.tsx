"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import { useCan3D, useLowPower } from "@/lib/device";
import type { Aim, SceneApi } from "./AvatarScene";

// O 3D só é baixado no navegador e só quando o aparelho aguenta (carregamento "preguiçoso").
const AvatarScene = dynamic(() => import("./AvatarScene"), { ssr: false });

// Área do avatar no hero: mostra a imagem estática primeiro e troca pelo 3D quando ele carrega.
// Em celular fraco ou com "reduzir movimento", fica só a imagem.
export function HeroVisual() {
  const { t } = useLocale();
  const can3D = useCan3D();
  const low = useLowPower();
  const stage = useRef<HTMLDivElement>(null);
  const aim = useRef<Aim>({ x: 0, y: 0 });
  const api = useRef<SceneApi | null>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const [bubble, setBubble] = useState<string | null>(null);
  const lineIdx = useRef(0);
  const bubbleTimer = useRef<number | undefined>(undefined);

  const say = useCallback((text: string, ms = 2600) => {
    setBubble(text);
    window.clearTimeout(bubbleTimer.current);
    bubbleTimer.current = window.setTimeout(() => setBubble(null), ms);
  }, []);

  const onReady = useCallback(
    (a: SceneApi) => {
      api.current = a;
      setReady(true);
      window.setTimeout(() => say(t.hero.bubble), 900);
    },
    [say, t.hero.bubble],
  );

  // a cabeça segue o mouse em qualquer lugar da página; parado, ele olha em volta sozinho
  useEffect(() => {
    let last = performance.now();
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const el = stage.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      aim.current.x = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.5);
      aim.current.y = (e.clientY - (r.top + r.height * 0.3)) / (window.innerHeight * 0.5);
      last = performance.now();
    };
    const idle = (now: number) => {
      if (now - last > 3500) {
        const s = now / 1000;
        aim.current.x = Math.sin(s * 0.45) * 0.45;
        aim.current.y = Math.sin(s * 0.3) * 0.15 - 0.05;
      }
      raf = requestAnimationFrame(idle);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(idle);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // pausa o 3D quando sai da tela (economiza bateria e processador)
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), { threshold: 0.01 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function onClick() {
    if (!api.current) return;
    api.current.hop();
    const lines = t.hero.lines;
    say(lines[lineIdx.current++ % lines.length] ?? "");
  }

  return (
    <div ref={stage} className="relative size-full">
      {/* halo atrás do avatar */}
      <div className="absolute left-1/2 top-[46%] aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(47_109_255/0.35),rgb(47_109_255/0.08)_45%,transparent_70%)]" aria-hidden="true" />
      <div className="absolute left-1/2 top-[46%] aspect-square w-[66%] -translate-x-1/2 -translate-y-1/2 animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-orange/30" aria-hidden="true" />

      <Image
        src="/img/avatar.png"
        alt={can3D ? "" : t.a11y.avatar}
        fill
        priority
        sizes="(min-width: 1024px) 45vw, 90vw"
        className={`object-contain object-bottom transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}
      />

      {can3D && (
        <button
          type="button"
          aria-label={t.a11y.avatar}
          onClick={onClick}
          className={`absolute inset-0 block cursor-pointer rounded-3xl transition-opacity duration-700 [mask-image:linear-gradient(180deg,#000_75%,transparent_98%)] ${ready ? "opacity-100" : "opacity-0"}`}
        >
          <AvatarScene aim={aim} docked={false} low={low} active={visible} onReady={onReady} />
        </button>
      )}

      <p
        aria-live="polite"
        className={`pointer-events-none absolute right-[4%] top-[8%] max-w-[220px] rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-sm font-semibold text-[#0b1224] shadow-xl transition-all duration-300 ${
          bubble ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        {bubble}
      </p>
    </div>
  );
}
