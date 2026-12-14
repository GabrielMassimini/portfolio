"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { en } from "./en";
import { pt, type Dictionary } from "./pt";

export type Locale = "pt" | "en";

// Entrega o idioma da página (definido pela rota: "/" em português, "/en" em inglês)
// para os componentes interativos que rodam no navegador.
type Ctx = { locale: Locale; t: Dictionary };
const LocaleContext = createContext<Ctx | null>(null);

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value = useMemo(() => ({ locale, t: locale === "en" ? en : pt }), [locale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale precisa estar dentro de <LocaleProvider>");
  return ctx;
}
