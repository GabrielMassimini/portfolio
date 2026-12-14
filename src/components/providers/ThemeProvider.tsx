"use client";

import { ThemeProvider as NextThemes } from "next-themes";
import type { ReactNode } from "react";

// Guarda a escolha de tema (escuro/claro) e aplica a classe no <html> antes da página aparecer,
// para não piscar o tema errado. O escuro é o padrão, independente do sistema.
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemes attribute="class" defaultTheme="dark" themes={["dark", "light"]} enableSystem={false} disableTransitionOnChange>
      {children}
    </NextThemes>
  );
}
