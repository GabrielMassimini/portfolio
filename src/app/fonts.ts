import localFont from "next/font/local";

// Fontes servidas pelo próprio site (sem depender do Google em tempo de execução).
// Cada uma vira uma variável CSS usada no tema do Tailwind (globals.css).

export const display = localFont({
  src: "../fonts/SpaceGrotesk.woff2",
  variable: "--font-display",
  weight: "300 700",
  display: "swap",
});

export const sans = localFont({
  src: "../fonts/Inter.woff2",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

export const mono = localFont({
  src: "../fonts/JetBrainsMono.woff2",
  variable: "--font-mono",
  weight: "100 800",
  display: "swap",
  preload: false, // usada só em detalhes pequenos: não precisa disputar o carregamento inicial
});
