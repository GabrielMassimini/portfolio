import { Suspense } from "react";
import { dictionaries, type Locale } from "@/i18n";
import { SkipLink } from "@/components/layout/SkipLink";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Journey } from "@/components/sections/Journey";
import { Stack } from "@/components/sections/Stack";
import { OffCode } from "@/components/sections/OffCode";
import { Contact } from "@/components/sections/Contact";

// A página única do portfólio, montada no servidor seção por seção, no idioma da rota.
// Só as partes interativas (3D, cenas de scroll, botões) rodam no navegador.
// Cada seção fica num <Suspense> próprio: assim o React "ativa" a página em pedaços menores,
// sem travar o navegador num bloco só (melhora a resposta ao toque no celular).
export function Portfolio({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <>
      <SkipLink t={t} />
      <Header />
      <main id="conteudo">
        <Hero t={t} />
        <Suspense>
          <Stats t={t} />
        </Suspense>
        <Suspense>
          <About t={t} />
        </Suspense>
        <Suspense>
          <Services t={t} />
        </Suspense>
        <Suspense>
          <Projects t={t} locale={locale} />
        </Suspense>
        <Suspense>
          <Journey t={t} />
        </Suspense>
        <Suspense>
          <Stack t={t} />
        </Suspense>
        <Suspense>
          <OffCode t={t} />
        </Suspense>
        <Suspense>
          <Contact t={t} />
        </Suspense>
      </main>
      <Suspense>
        <Footer t={t} />
      </Suspense>
    </>
  );
}
