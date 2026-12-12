import { ArrowUpRight, Cpu, PenLine, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { docsPage } from "@/lib/site";
import { PhoneMockup } from "../PhoneMockup";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

const ICONS: Record<string, LucideIcon> = { pen: PenLine, sparkles: Sparkles, cpu: Cpu, shield: ShieldCheck };

export function AiRules({ dict }: { dict: Dictionary["ai"] }) {
  return (
    <section id="trust" className="relative overflow-hidden bg-navy py-24 text-white sm:py-32">
      <div aria-hidden className="absolute -left-40 top-0 size-[500px] rounded-full bg-teal/25 blur-3xl" />
      <div aria-hidden className="absolute -right-40 bottom-0 size-[400px] rounded-full bg-sun/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <SectionHeading eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} tone="dark" align="left" />
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {dict.rules.map((rule, i) => {
                const Icon = ICONS[rule.icon] ?? Sparkles;
                return (
                  <Reveal
                    key={rule.title}
                    delay={i * 0.06}
                    className="rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10 transition-colors hover:bg-white/[0.09]"
                  >
                    <span
                      className={`flex size-10 items-center justify-center rounded-xl ${
                        rule.icon === "sparkles" ? "bg-violet/30 text-[#c4b5fd]" : "bg-teal/30 text-teal-light"
                      }`}
                    >
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold">{rule.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/70">{rule.body}</p>
                  </Reveal>
                );
              })}
            </div>
            <Reveal className="mt-8">
              <a
                href={docsPage("app/sources-and-trust")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-teal-light hover:text-white"
              >
                {dict.link} <ArrowUpRight className="size-4" />
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="relative mx-auto w-full max-w-sm">
            <PhoneMockup src={dict.image} alt={dict.imageAlt} className="mx-auto w-[270px] ring-1 ring-white/10" sizes="270px" />
            <div className="absolute -bottom-6 left-0 right-0 mx-auto w-[300px] rounded-2xl bg-white p-4 text-ink shadow-2xl shadow-black/30 sm:-left-8 sm:right-auto">
              <p className="flex items-center gap-2 font-display text-sm font-bold text-navy">
                <ShieldCheck className="size-4 text-teal" />
                {dict.sourcesTitle}
              </p>
              <p className="mt-1 text-sm leading-snug text-muted">{dict.sourcesBody}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
