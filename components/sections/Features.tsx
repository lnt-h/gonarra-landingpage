import { CalendarDays, Check, HeartPulse, MessagesSquare, Navigation, Route, Sparkles, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { PhoneMockup } from "../PhoneMockup";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

const TONES: Record<string, { panel: string; pill: string; accent: string; glow: string }> = {
  violet: { panel: "bg-violet-soft", pill: "bg-violet/10 text-violet", accent: "text-violet", glow: "bg-violet/15" },
  teal: { panel: "bg-teal-soft", pill: "bg-teal/10 text-teal-dark", accent: "text-teal", glow: "bg-teal/15" },
  sun: { panel: "bg-sun-soft", pill: "bg-sun/25 text-[#8a5d00]", accent: "text-[#b07800]", glow: "bg-sun/30" },
  sky: { panel: "bg-sky-soft", pill: "bg-sky text-navy", accent: "text-teal", glow: "bg-sky" },
  coral: { panel: "bg-coral-soft", pill: "bg-coral/10 text-coral-text", accent: "text-coral-text", glow: "bg-coral/15" },
};

const ICONS: Record<string, LucideIcon> = {
  planner: Sparkles,
  proposal: Route,
  health: HeartPulse,
  guide: MessagesSquare,
  today: Navigation,
};

export function Features({ dict }: { dict: Dictionary["features"] }) {
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} />

        <div className="mt-20 flex flex-col gap-24 sm:gap-32">
          {dict.items.map((item, i) => {
            const tone = TONES[item.tone] ?? TONES.teal;
            const Icon = ICONS[item.id] ?? CalendarDays;
            const flip = i % 2 === 1;
            return (
              <article key={item.id} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                <Reveal className={flip ? "lg:order-2" : ""}>
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${tone.pill}`}>
                    <Icon className="size-4" />
                    {item.pill}
                  </span>
                  <h3 className="mt-5 text-balance font-display text-3xl font-bold leading-[1.1] tracking-tight text-navy sm:text-[2.6rem]">
                    {item.title}
                    <br />
                    <span className={tone.accent}>{item.titleAccent}</span>
                  </h3>
                  <p className="mt-5 max-w-lg text-pretty text-lg leading-relaxed text-muted">{item.body}</p>
                  <ul className="mt-7 space-y-3">
                    {item.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-[15px] font-medium text-ink">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-teal text-white">
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={0.1} className={flip ? "lg:order-1" : ""}>
                  <div className={`relative flex h-[480px] justify-center overflow-hidden rounded-[2rem] px-6 pt-12 sm:h-[560px] sm:rounded-[2.5rem] ${tone.panel}`}>
                    <div aria-hidden className={`absolute -right-16 -top-16 size-64 rounded-full blur-3xl ${tone.glow}`} />
                    <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(11,48,69,0.07)_1px,transparent_0)] [background-size:22px_22px]" />
                    <PhoneMockup
                      src={item.image}
                      alt={item.imageAlt}
                      className="relative w-[250px] shrink-0 self-start sm:w-[280px]"
                      sizes="280px"
                    />
                    <div
                      className={`absolute bottom-10 ${flip ? "right-5 sm:right-10" : "left-5 sm:left-10"} flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-ink shadow-lg shadow-navy/10 ring-1 ring-hairline sm:text-sm`}
                    >
                      <Icon className={`size-4 ${tone.accent}`} />
                      {item.badge}
                    </div>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
