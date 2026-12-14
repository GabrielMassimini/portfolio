"use client";

// Diz se vale ligar efeitos de mouse (computador com mouse e sem "reduzir movimento").
// Lido na hora do evento, sem estado do React, para não pesar no carregamento.
export function fineMotion() {
  return matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
}
