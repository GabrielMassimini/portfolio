"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { en } from "./en";
import { pt, type Dictionary } from "./pt";

export type Locale = "pt" | "en";
const dictionaries: Record<Locale, Dictionary> = { pt, en };
const KEY = "locale";

// Pequena "loja" do idioma: guarda a escolha no navegador e avisa quem estiver ouvindo.
// O servidor sempre renderiza em português (bom para SEO); a troca acontece no navegador.
const listeners = new Set<() => void>();
let memory: Locale | null = null; // usado se o navegador bloquear o localStorage
function read(): Locale {
  if (memory) return memory;
  try {
    return localStorage.getItem(KEY) === "en" ? "en" : "pt";
  } catch {
    return "pt";
  }
}
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

type Ctx = { locale: Locale; t: Dictionary; setLocale: (l: Locale) => void };
const LocaleContext = createContext<Ctx | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, read, () => "pt" as Locale);

  const setLocale = useCallback((l: Locale) => {
    memory = l;
    try {
      localStorage.setItem(KEY, l);
    } catch {
      /* navegador sem armazenamento: a troca vale só nesta visita */
    }
    listeners.forEach((fn) => fn());
  }, []);

  // mantém o atributo lang e o título da aba no idioma escolhido
  useEffect(() => {
    document.documentElement.lang = locale === "en" ? "en" : "pt-BR";
    document.title = dictionaries[locale].meta.title;
  }, [locale]);

  const value = useMemo(() => ({ locale, t: dictionaries[locale], setLocale }), [locale, setLocale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale precisa estar dentro de <LocaleProvider>");
  return ctx;
}
