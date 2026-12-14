import type { ReactNode } from "react";

// Card com borda e fundo padrão. (Na fase de microinterações ganha a inclinação 3D no hover.)
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-line bg-surface/70 transition-colors hover:border-orange/50 ${className}`}>
      {children}
    </div>
  );
}
