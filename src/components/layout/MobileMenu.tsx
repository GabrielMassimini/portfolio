"use client";

import { AnimatePresence, LazyMotion, domAnimation, m } from "framer-motion";

// Menu do celular, com abertura animada pelo Framer Motion (desliza e aparece; os links entram em sequência).
// Este arquivo só é baixado quando a pessoa abre o menu pela primeira vez.
type Props = { open: boolean; items: { id: string; label: string }[]; label: string; onPick: () => void };

export default function MobileMenu({ open, items, label, onPick }: Props) {
  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence>
        {open && (
          <m.nav
            id="menu-mobile"
            aria-label={label}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-line bg-bg/95 backdrop-blur-md md:hidden"
          >
            <m.ul
              className="mx-auto flex max-w-6xl flex-col px-5 py-3"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            >
              {items.map((it) => (
                <m.li key={it.id} variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}>
                  <a href={`#${it.id}`} onClick={onPick} className="block rounded-xl px-3 py-3 text-base text-text hover:bg-surface-2">
                    {it.label}
                  </a>
                </m.li>
              ))}
            </m.ul>
          </m.nav>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
