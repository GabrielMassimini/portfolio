import type { ReactNode } from "react";
import { RootShell, buildMetadata } from "../RootShell";
import "../globals.css";

// Layout da versão em inglês (rota "/en").
export const metadata = buildMetadata("en");
export { viewport } from "../RootShell";

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
