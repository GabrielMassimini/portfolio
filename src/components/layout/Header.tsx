"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import { sections } from "@/data/site";
import { LangToggle } from "@/components/ui/LangToggle";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import dynamic from "next/dynamic";

// o menu animado do celular só é baixado quando for aberto pela primeira vez
const MobileMenu = dynamic(() => import("./MobileMenu"), { ssr: false });

// Barra fixa no topo: logo, links das seções, idioma e tema. No celular, os links viram um menu.
export function Header() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const [menuLoaded, setMenuLoaded] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const labels: Record<(typeof sections)[number], string> = {
    sobre: t.nav.about,
    "o-que-eu-faco": t.nav.do,
    projetos: t.nav.projects,
    trajetoria: t.nav.journey,
    contato: t.nav.contact,
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "border-line bg-bg/80 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#inicio" className="font-display text-xl font-bold tracking-tight" aria-label={t.a11y.home}>
          gabriel<span className="text-orange">.</span>
        </a>

        <nav aria-label={t.a11y.sections} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {sections.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="rounded-full px-3.5 py-2 text-sm text-muted transition-colors hover:bg-surface-2 hover:text-text"
                >
                  {labels[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle labels={{ toLight: t.a11y.toLight, toDark: t.a11y.toDark }} />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line-strong md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? t.a11y.menuClose : t.a11y.menuOpen}
            onClick={() => {
              setMenuLoaded(true);
              setOpen((v) => !v);
            }}
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-0.5 w-4 bg-text transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-0.5 w-4 bg-text transition-transform ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
            </span>
          </button>
        </div>
      </div>

      {menuLoaded && (
        <MobileMenu
          open={open}
          label={t.a11y.sections}
          items={sections.map((id) => ({ id, label: labels[id] }))}
          onPick={() => setOpen(false)}
        />
      )}
    </header>
  );
}
