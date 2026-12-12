import { Check, Quote } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

const AVATAR = ["bg-coral text-white", "bg-indigo text-white"];

export function Personas({ dict }: { dict: Dictionary["personas"] }) {
  return (
    <section className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} />
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {dict.items.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="flex flex-col rounded-[1.75rem] bg-white p-7 ring-1 ring-hairline sm:p-9">
              <Quote className="size-8 text-teal/25" />
              <blockquote className="mt-4 text-pretty font-display text-xl font-semibold leading-snug text-navy sm:text-2xl">
                {p.quote}
              </blockquote>
              <div className="mt-8 flex items-center gap-3.5">
                <span className={`flex size-11 items-center justify-center rounded-full font-display text-lg font-bold ${AVATAR[i % 2]}`}>
                  {p.initial}
                </span>
                <span>
                  <span className="block font-semibold text-ink">{p.name}</span>
                  <span className="block text-sm text-subtle">{p.meta}</span>
                </span>
              </div>
              <ul className="mt-7 flex flex-wrap gap-2 border-t border-hairline pt-6">
                {p.helps.map((h) => (
                  <li key={h} className="inline-flex items-center gap-1.5 rounded-full bg-teal-soft px-3 py-1.5 text-sm font-medium text-teal-dark">
                    <Check className="size-3.5" strokeWidth={2.5} />
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-subtle">{dict.note}</p>
      </div>
    </section>
  );
}
