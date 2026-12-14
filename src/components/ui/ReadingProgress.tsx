"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useLocale } from "@/i18n/LocaleProvider";

// Barra fina no topo da tela que enche conforme a pessoa lê a página.
export function ReadingProgress() {
  const { t } = useLocale();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      title={t.a11y.progress}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-blue via-blue-soft to-orange"
      style={{ scaleX }}
    />
  );
}
