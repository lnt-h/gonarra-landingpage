import { getDictionary, getLocale } from "./dictionaries";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Features } from "@/components/sections/Features";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { AiRules } from "@/components/sections/AiRules";
import { Bento } from "@/components/sections/Bento";
import { Personas } from "@/components/sections/Personas";
import { Roadmap } from "@/components/sections/Roadmap";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";

export default async function Home() {
  const [dict, lang] = await Promise.all([getDictionary(), getLocale()]);
  return (
    <>
      <Navbar dict={dict.nav} lang={lang} />
      <main>
        <Hero dict={dict} lang={lang} />
        <TrustStrip dict={dict.trust} />
        <Features dict={dict.features} />
        <HowItWorks dict={dict.how} />
        <AiRules dict={dict.ai} />
        <Bento dict={dict.bento} />
        <Personas dict={dict.personas} />
        <Roadmap dict={dict.roadmap} />
        <Faq dict={dict.faq} />
        <FinalCta dict={dict} lang={lang} />
      </main>
      <Footer dict={dict} lang={lang} />
    </>
  );
}
