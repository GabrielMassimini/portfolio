"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import { useCan3D, useLowPower } from "@/lib/device";
import type { Aim, SceneApi } from "./AvatarScene";

// O 3D só é baixado no navegador e só quando o aparelho aguenta (carregamento "preguiçoso").
const AvatarScene = dynamic(() => import("./AvatarScene"), { ssr: false });

// Em que ponto da tela o boneco fica quando a página chega em cada seção (x e y de 0 a 1).
const SPOTS: Record<string, [number, number]> = {
  numeros: [1, 1],
  sobre: [1, 0.55],
  "o-que-eu-faco": [0, 1],
  projetos: [1, 1],
  trajetoria: [1, 0],
  stack: [0, 1],
  contato: [0, 0.55],
};

// Área do avatar no hero. Mostra a imagem estática primeiro e troca pelo 3D quando ele carrega.
// Ao sair do topo, o boneco vira uma bolinha que acompanha o scroll e muda de lugar a cada seção;
// ao voltar ao topo, ele volta para o hero. Em celular fraco ou com "reduzir movimento", fica só a imagem.
export function HeroVisual({ fallback }: { fallback: ReactNode }) {
  const { t } = useLocale();
  const can3D = useCan3D();
  const low = useLowPower();
  const holder = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const aim = useRef<Aim>({ x: 0, y: 0 });
  const api = useRef<SceneApi | null>(null);
  const [ready, setReady] = useState(false);
  const [start3D, setStart3D] = useState(false);
  const [visible, setVisible] = useState(true);
  const [docked, setDocked] = useState(false);
  const [dockLeft, setDockLeft] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);
  const lineIdx = useRef(0);
  const bubbleTimer = useRef<number | undefined>(undefined);
  const lines = useRef(t.hero);
  useEffect(() => {
    lines.current = t.hero;
  }, [t.hero]);

  const say = useCallback((text: string, ms = 2600) => {
    setBubble(text);
    window.clearTimeout(bubbleTimer.current);
    bubbleTimer.current = window.setTimeout(() => setBubble(null), ms);
  }, []);

  const onReady = useCallback(
    (a: SceneApi) => {
      api.current = a;
      setReady(true);
      window.setTimeout(() => say(lines.current.bubble), 900);
    },
    [say],
  );

  // a cabeça segue o mouse em qualquer lugar da página; parado, ele olha em volta sozinho.
  // Rolando a página, ele olha para baixo (ou para cima, se a pessoa sobe).
  useEffect(() => {
    let last = performance.now(),
      lastY = window.scrollY,
      vel = 0,
      raf = 0,
      prev = performance.now();
    const mouse = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const el = stage.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      mouse.x = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.5);
      mouse.y = (e.clientY - (r.top + r.height * 0.3)) / (window.innerHeight * 0.5);
      last = performance.now();
    };
    const onScroll = () => {
      vel += (window.scrollY - lastY) * 0.02;
      lastY = window.scrollY;
    };
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      vel *= Math.exp(-dt * 4);
      const idle = now - last > 3500;
      const s = now / 1000;
      aim.current.x = idle ? Math.sin(s * 0.45) * 0.45 : mouse.x;
      aim.current.y = (idle ? Math.sin(s * 0.3) * 0.15 - 0.05 : mouse.y) + Math.max(-0.9, Math.min(0.9, vel));
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // o 3D (three.js + modelo) só começa a baixar depois que a página carregou e o navegador ficou livre,
  // para não disputar banda e processador com a primeira tela
  useEffect(() => {
    if (!can3D) return;
    const go = () => setStart3D(true);
    // requestIdleCallback ainda não existe no Safari: lá usamos um atraso simples
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(go, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(go, 1200);
    return () => window.clearTimeout(timer);
  }, [can3D]);

  // pausa o 3D quando ele não está na tela (economiza bateria e processador)
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), { threshold: 0.01 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // acopla no canto quando o topo sai da tela e passeia de seção em seção
  useEffect(() => {
    if (!ready) return;
    let current = "numeros",
      queued = false,
      isDocked = false;
    const said = new Set<string>();
    let pending: number | undefined;

    const place = (id: string) => {
      current = id;
      const el = stage.current;
      if (!el) return;
      const [fx, fy] = SPOTS[id] ?? [1, 1];
      const small = window.innerWidth < 860;
      const size = small ? 92 : 132,
        pad = small ? 14 : 22,
        top = 80;
      el.style.setProperty("--dx", `${pad + fx * (window.innerWidth - size - pad * 2)}px`);
      el.style.setProperty("--dy", `${top + fy * (window.innerHeight - size - pad - top)}px`);
      setDockLeft(fx < 0.5);
    };
    const check = () => {
      queued = false;
      const h = holder.current;
      if (!h) return;
      const dock = h.getBoundingClientRect().bottom < window.innerHeight * 0.35;
      if (dock === isDocked) return;
      isDocked = dock;
      if (dock) place(current);
      setDocked(dock);
      setBubble(null);
      if (!dock) {
        window.clearTimeout(pending);
        api.current?.hop();
        say(lines.current.home, 1800);
      }
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(check);
      }
    };
    const spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = e.target.id;
          if (!isDocked) {
            current = id;
            continue;
          }
          if (id !== current) {
            place(id);
            api.current?.hop();
          }
          if (said.has(id)) continue;
          said.add(id);
          const line = lines.current.sectionLines[id];
          window.clearTimeout(pending);
          if (line)
            pending = window.setTimeout(() => {
              if (!isDocked) return;
              say(line, 2800);
              api.current?.nod();
            }, 700);
        }
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));
    const onResize = () => {
      if (isDocked) place(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    requestAnimationFrame(check); // a página pode abrir já rolada
    return () => {
      spy.disconnect();
      window.clearTimeout(pending);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [ready, say]);

  function onClick() {
    if (!api.current) return;
    api.current.hop();
    const l = lines.current.lines;
    say(l[lineIdx.current++ % l.length] ?? "");
  }

  return (
    <div ref={holder} className="relative size-full">
      {/* halo atrás do avatar */}
      <div
        className="absolute left-1/2 top-[46%] aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(47_109_255/0.35),rgb(47_109_255/0.08)_45%,transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="absolute left-1/2 top-[46%] aspect-square w-[66%] -translate-x-1/2 -translate-y-1/2 animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-orange/30"
        aria-hidden="true"
      />

      {/* imagem estática (vem pronta do servidor); some quando o 3D fica pronto */}
      <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}>{fallback}</div>

      <div ref={stage} className={docked ? "avatar-dock" : "absolute inset-0"} data-left={dockLeft || undefined}>
        {can3D && start3D && (
          <button
            type="button"
            aria-label={t.a11y.avatar}
            onClick={onClick}
            className={`absolute inset-0 block cursor-pointer overflow-hidden transition-opacity duration-700 ${
              docked ? "rounded-full" : "rounded-3xl [mask-image:linear-gradient(180deg,#000_75%,transparent_98%)]"
            } ${ready ? "opacity-100" : "opacity-0"}`}
          >
            <AvatarScene aim={aim} docked={docked} low={low} active={visible || docked} onReady={onReady} />
          </button>
        )}

        <p
          aria-live="polite"
          className={`avatar-bubble pointer-events-none absolute z-10 w-max max-w-[240px] rounded-2xl bg-white px-4 py-2.5 text-sm font-semibold text-[#0b1224] shadow-xl transition-all duration-300 ${
            bubble ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          {bubble}
        </p>
      </div>
    </div>
  );
}
