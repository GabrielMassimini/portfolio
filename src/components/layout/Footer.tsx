"use client";

import { useLocale } from "@/i18n/LocaleProvider";

// Rodapé com créditos (inclusive do modelo 3D, exigido pela licença CC BY).
export function Footer() {
  const { t } = useLocale();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-10 text-sm text-muted sm:px-8 md:flex-row md:justify-between">
        <p>© 2026 Gabriel Massimini Junqueira · {t.footer.made}</p>
        <p>
          <a
            href="https://sketchfab.com/3d-models/boneco-2dd8e66fe41f4a5090a35cdb320b89bf"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-line-strong underline-offset-4 hover:text-text"
          >
            {t.footer.credit}
          </a>
        </p>
      </div>
    </footer>
  );
}
