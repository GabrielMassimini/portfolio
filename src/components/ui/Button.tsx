import type { AnchorHTMLAttributes, ReactNode } from "react";

// Botão em forma de link (todos os botões do site levam a algum lugar).
// "primary" é laranja e chama a ação principal; "ghost" é contornado, para ações secundárias.
type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
  children: ReactNode;
};

export function Button({ variant = "primary", size = "md", className = "", children, ...rest }: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,border-color,color,box-shadow] duration-200";
  const sizes = size === "md" ? "px-6 py-3.5 text-[15px]" : "px-4 py-2 text-sm";
  const variants =
    variant === "primary"
      ? "bg-orange text-on-orange shadow-[0_12px_32px_-12px_rgba(255,122,26,0.75)] hover:shadow-[0_16px_40px_-10px_rgba(255,122,26,0.9)]"
      : "border border-line-strong bg-surface/40 text-text hover:border-orange";
  return (
    <a className={`${base} ${sizes} ${variants} ${className}`} {...rest}>
      {children}
    </a>
  );
}
