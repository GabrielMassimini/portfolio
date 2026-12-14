import { en } from "./en";
import { pt, type Dictionary } from "./pt";
import type { Locale } from "./LocaleProvider";

// Dicionário de cada idioma e o endereço de cada versão do site.
export const dictionaries: Record<Locale, Dictionary> = { pt, en };
export const localePath: Record<Locale, string> = { pt: "/", en: "/en" };
export type { Dictionary, Locale };
