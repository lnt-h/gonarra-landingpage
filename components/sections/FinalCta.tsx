import Image from "next/image";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { LogoMark } from "../Logo";
import { Reveal } from "../Reveal";
import { asset } from "@/lib/site";
import { StoreBadges } from "../StoreBadges";
import { WaitlistForm } from "../WaitlistForm";

export function FinalCta({ dict, lang }: { dict: Dictionary; lang: string }) {
  const c = dict.cta;
  return (
    <section className="px-3 py-3 sm:px-5 sm:py-5">
      <div className="relative isolate overflow-hidden rounded-[2rem] px-5 py-24 text-center sm:rounded-[2.5rem] sm:py-32">
        <Image src={asset("/images/da-nang.jpg")} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/85 via-navy/75 to-navy/95" />

        <Reveal className="mx-auto max-w-2xl">
          <span className="mx-auto flex size-16 items-center justify-center rounded-[1.25rem] bg-navy shadow-2xl ring-1 ring-white/15">
            <LogoMark className="h-9 w-auto" stroke="#FFFFFF" />
          </span>
          <h2 className="mt-8 text-balance font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">{c.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-white/75">{c.subtitle}</p>
          <div className="mx-auto mt-9 max-w-lg">
            <WaitlistForm dict={dict.waitlist} lang={lang} source="footer-cta" tone="dark" />
            <StoreBadges dict={dict.waitlist} tone="dark" className="mt-3 justify-center" />
          </div>
          <p className="mt-6 text-sm text-white/60">{c.micro.join(" · ")}</p>
        </Reveal>

        <p className="absolute bottom-4 left-0 right-0 px-4 text-[11px] text-white/45">{c.credit}</p>
      </div>
    </section>
  );
}
