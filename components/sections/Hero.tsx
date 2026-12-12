import { HeartPulse, MapPin, Sparkles } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { PhoneMockup } from "../PhoneMockup";
import { WaitlistForm } from "../WaitlistForm";
import { StoreBadges } from "../StoreBadges";
import { TypingPrompt } from "../TypingPrompt";

export function Hero({ dict, lang }: { dict: Dictionary; lang: string }) {
  const h = dict.hero;
  return (
    <section id="waitlist" className="relative overflow-hidden pt-28 sm:pt-36">
      {/* Sky gradient + soft sun glow, from the app's onboarding palette */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-sky via-sky-soft to-white" />
      <div aria-hidden className="absolute -right-32 -top-32 -z-10 size-[520px] rounded-full bg-sun/25 blur-3xl" />
      <div aria-hidden className="absolute -left-40 top-40 -z-10 size-[420px] rounded-full bg-teal-light/20 blur-3xl" />

      <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
        <div className="animate-fade-up" style={{ animationDelay: "0ms" }}>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-navy shadow-sm ring-1 ring-hairline backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-teal" />
            </span>
            {h.pill}
          </span>
        </div>

        <div className="animate-fade-up" style={{ animationDelay: "50ms" }}>
          <h1 className="mx-auto mt-6 max-w-5xl text-balance font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-navy sm:text-6xl lg:text-7xl">
            {h.titleA} <br className="hidden sm:block" />
            <span className="text-teal">{h.titleB}</span>
          </h1>
        </div>

        <div className="animate-fade-up" style={{ animationDelay: "100ms" }}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted sm:text-xl">{h.subtitle}</p>
        </div>

        <div className="animate-fade-up mx-auto mt-9 max-w-lg" style={{ animationDelay: "150ms" }}>
          <WaitlistForm dict={dict.waitlist} lang={lang} source="hero" />
          <StoreBadges dict={dict.waitlist} className="mt-3 justify-center" />
          <p className="mt-5 text-sm text-subtle">{h.micro.join(" · ")}</p>
        </div>
      </div>

      {/* Device stage */}
      <div className="relative mx-auto mt-16 max-w-6xl px-5 sm:mt-20 sm:px-8">
        <div className="relative mx-auto flex max-w-4xl items-end justify-center">
          <div className="animate-fade-up relative z-0 -mr-16 hidden w-[230px] sm:block lg:w-[250px]" style={{ animationDelay: "200ms" }}>
            <div className="translate-y-10 -rotate-6">
              <PhoneMockup src={h.shots.left} alt={h.shots.leftAlt} sizes="250px" />
            </div>
          </div>

          <div className="animate-fade-up relative z-10 w-[250px] sm:w-[280px] lg:w-[300px]" style={{ animationDelay: "100ms" }}>
            <PhoneMockup src={h.shots.center} alt={h.shots.centerAlt} priority sizes="(min-width: 1024px) 300px, 280px" />
          </div>

          <div className="animate-fade-up relative z-0 -ml-16 hidden w-[230px] sm:block lg:w-[250px]" style={{ animationDelay: "250ms" }}>
            <div className="translate-y-10 rotate-6">
              <PhoneMockup src={h.shots.right} alt={h.shots.rightAlt} sizes="250px" />
            </div>
          </div>

          {/* Floating cards */}
          <div className="absolute -left-2 top-10 z-20 hidden w-72 animate-float rounded-2xl bg-white/95 p-4 text-left shadow-xl shadow-navy/10 ring-1 ring-hairline backdrop-blur md:block lg:-left-10">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-violet">
              <Sparkles className="size-3.5" /> {h.promptLabel}
            </p>
            <p className="mt-2 text-[15px] font-medium leading-snug text-ink">
              <TypingPrompt text={h.prompt} />
            </p>
          </div>

          <div className="absolute -right-2 top-24 z-20 hidden animate-float-slow items-center gap-3 rounded-2xl bg-white/95 p-3 pr-4 text-left shadow-xl shadow-navy/10 ring-1 ring-hairline backdrop-blur md:flex lg:-right-8">
            <span className="flex size-10 items-center justify-center rounded-xl bg-sun-soft text-[#9a6a00]">
              <HeartPulse className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-ink">{h.chipHealth}</span>
              <span className="block text-xs text-muted">{h.chipHealthSub}</span>
            </span>
          </div>

          <div className="absolute bottom-24 right-4 z-20 hidden animate-float items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 text-xs font-semibold text-ink shadow-xl shadow-navy/10 ring-1 ring-hairline backdrop-blur lg:flex lg:right-0">
            <MapPin className="size-3.5 text-teal" /> {h.chipSource}
          </div>

          <div className="absolute bottom-32 left-6 z-20 hidden items-center gap-3 rounded-2xl bg-navy p-3 pr-4 text-left text-white shadow-xl shadow-navy/30 lg:flex lg:left-2">
            <span className="flex size-9 items-center justify-center rounded-xl bg-white/10">
              <Sparkles className="size-4 text-sun" />
            </span>
            <span>
              <span className="block text-sm font-semibold">{h.chipPlanning}</span>
              <span className="block text-xs text-white/70">{h.chipPlanningSub}</span>
            </span>
          </div>
        </div>
        {/* fade the bottom of the phones into the page */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-40 bg-gradient-to-t from-white to-transparent" />
      </div>
    </section>
  );
}
