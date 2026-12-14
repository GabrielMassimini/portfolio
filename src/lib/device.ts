"use client";

import { useCallback, useSyncExternalStore } from "react";

// Ganchos para saber o que o aparelho aguenta. No servidor tudo volta "false",
// então a primeira renderização é sempre a versão leve (imagem estática).

const noop = () => () => {};

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

let cached3D: boolean | null = null;
function canRender3D() {
  if (cached3D !== null) return cached3D;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const weak = (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2 || !!nav.connection?.saveData;
  cached3D = !reduced && !weak && hasWebGL();
  return cached3D;
}

/** true quando vale a pena carregar o 3D (sem "reduzir movimento", aparelho razoável e com WebGL) */
export function useCan3D() {
  return useSyncExternalStore(noop, canRender3D, () => false);
}

/** true em aparelhos mais modestos ou telas pequenas: usa uma versão mais leve do 3D */
export function useLowPower() {
  return useSyncExternalStore(
    noop,
    () => matchMedia("(max-width: 860px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4,
    () => true,
  );
}

function subscribeMedia(query: string) {
  return (cb: () => void) => {
    const m = matchMedia(query);
    m.addEventListener("change", cb);
    return () => m.removeEventListener("change", cb);
  };
}

/** acompanha uma media query (ex.: mouse de precisão, reduzir movimento) */
export function useMedia(query: string) {
  const subscribe = useCallback((cb: () => void) => subscribeMedia(query)(cb), [query]);
  return useSyncExternalStore(
    subscribe,
    () => matchMedia(query).matches,
    () => false,
  );
}
