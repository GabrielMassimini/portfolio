import type { Metadata } from "next";
import type { ReactNode } from "react";
import { display, mono, sans } from "./fonts";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { LocaleProvider, type Locale } from "@/i18n/LocaleProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { dictionaries, localePath } from "@/i18n";
import { siteUrl } from "@/data/site";

// Estrutura comum às duas versões do site (português em "/" e inglês em "/en"):
// <html> com o idioma certo, fontes, tema, entradas animadas, scroll suave e cursor.
export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    // suppressHydrationWarning: o next-themes muda a classe do <html> antes do React assumir a página
    <html
      lang={locale === "en" ? "en" : "pt-BR"}
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <head>
        {/* marca que o JavaScript está ligado: só então os blocos começam escondidos para a animação de entrada */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <LocaleProvider locale={locale}>
            <SmoothScroll>
              <ReadingProgress />
              {children}
              <CustomCursor />
              <RevealObserver />
            </SmoothScroll>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

// Metadados de cada idioma: título, descrição, prévia ao compartilhar (Open Graph) e versões alternativas.
export function buildMetadata(locale: Locale): Metadata {
  const t = dictionaries[locale];
  const title = t.meta.title;
  const description = t.meta.description;
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    authors: [{ name: "Gabriel Massimini Junqueira" }],
    icons: { icon: "/icon.svg" },
    alternates: { canonical: localePath[locale], languages: { "pt-BR": "/", en: "/en" } },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : "pt_BR",
      alternateLocale: [locale === "en" ? "pt_BR" : "en_US"],
      url: localePath[locale],
      siteName: "Gabriel Massimini",
      title,
      description,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: t.meta.ogAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  };
}

export const viewport = { themeColor: "#070b16" };
