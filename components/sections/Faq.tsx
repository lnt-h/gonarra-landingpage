import { ArrowUpRight, Plus } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { docsPage } from "@/lib/site";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function Faq({ dict }: { dict: Dictionary["faq"] }) {
  return (
    <section id="faq" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} align="left" />
          <a
            href={docsPage("app/faq")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 font-semibold text-teal hover:text-teal-dark"
          >
            {dict.docsLink} <ArrowUpRight className="size-4" />
          </a>
        </div>

        <Reveal className="divide-y divide-hairline rounded-[1.75rem] bg-white px-6 ring-1 ring-hairline sm:px-8">
          {dict.items.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-6 text-left font-display text-[17px] font-semibold text-navy">
                {item.q}
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface text-navy transition-transform duration-300 group-open:rotate-45 group-open:bg-teal group-open:text-white">
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="mt-3 pr-12 text-pretty leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
