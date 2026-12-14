import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { display, mono, sans } from "./fonts";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import "./globals.css";

// Metadados básicos. Open Graph completo, sitemap e robots entram na fase de revisão (SEO).
export const metadata: Metadata = {
  title: "Gabriel Massimini · Tecnologia | IA Aplicada, Automação e Desenvolvimento",
  description:
    "Portfólio de Gabriel Massimini: IA aplicada, automação e desenvolvimento, com base em 3 anos de comunicação para clientes de tecnologia.",
};

export const viewport: Viewport = {
  themeColor: "#070b16",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: o next-themes muda a classe do <html> antes do React assumir a página
    <html lang="pt-BR" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <LocaleProvider>
            <SmoothScroll>
              <ReadingProgress />
              {children}
              <CustomCursor />
            </SmoothScroll>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
