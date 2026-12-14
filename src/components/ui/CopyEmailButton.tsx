"use client";

import { useState } from "react";

// Copia o e-mail para a área de transferência e confirma na própria etiqueta do botão.
// Se o navegador bloquear a cópia, abre o aplicativo de e-mail.
export function CopyEmailButton({ email, label, done }: { email: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center rounded-full border border-line-strong px-6 py-3.5 text-[15px] font-semibold transition-colors hover:border-orange"
      >
        {copied ? done : label}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? done : ""}
      </span>
    </>
  );
}
