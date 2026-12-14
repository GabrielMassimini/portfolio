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

// A página única do portfólio, montada seção por seção na ordem combinada.
export default function Home() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="conteudo">
        <Hero />
        <Stats />
        <About />
        <Services />
        <Projects />
        <Journey />
        <Stack />
        <OffCode />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
