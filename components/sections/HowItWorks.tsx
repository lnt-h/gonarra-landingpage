import { MessageSquareText, PenLine, Save } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

const ICONS = [MessageSquareText, PenLine, Save];

export function HowItWorks({ dict }: { dict: Dictionary["how"] }) {
  return (
    <section id="how" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow={dict.eyebrow} title={dict.title} />
        <div className="relative mt-16">
          <div aria-hidden className="absolute left-[16%] right-[16%] top-[3.25rem] hidden border-t-2 border-dashed border-teal/25 md:block" />
          <ol className="relative grid gap-5 md:grid-cols-3">
          {dict.steps.map((step, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal as="li" key={step.title} delay={i * 0.08} className="relative rounded-[1.75rem] bg-white p-7 ring-1 ring-hairline">
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-teal text-white shadow-lg shadow-teal/25">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-display text-5xl font-extrabold text-navy/[0.07]">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-pretty leading-relaxed text-muted">{step.body}</p>
              </Reveal>
            );
          })}
          </ol>
        </div>
      </div>
    </section>
  );
}
