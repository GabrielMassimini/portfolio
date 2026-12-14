import type { ReactNode } from "react";
import { RootShell, buildMetadata } from "../RootShell";
import "../globals.css";

// Layout da versão em português (rota "/").
export const metadata = buildMetadata("pt");
export { viewport } from "../RootShell";

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell locale="pt">{children}</RootShell>;
}
