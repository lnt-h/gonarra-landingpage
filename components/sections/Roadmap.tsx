import { MapPin } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function Roadmap({ dict }: { dict: Dictionary["roadmap"] }) {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} />
        <ul className="mx-auto mt-14 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {dict.cities.map((c, i) => (
            <Reveal
              as="li"
              key={c.name}
              delay={i * 0.06}
              className={`relative rounded-3xl p-5 ${
                c.live ? "bg-navy text-white shadow-xl shadow-navy/20" : "border border-dashed border-hairline bg-white text-ink"
              }`}
            >
              <MapPin className={`size-5 ${c.live ? "text-sun" : "text-subtle"}`} />
              <p className="mt-6 font-display text-lg font-bold">{c.name}</p>
              <p className={`mt-1 inline-flex items-center gap-1.5 text-sm font-medium ${c.live ? "text-teal-light" : "text-subtle"}`}>
                {c.live && (
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal-light opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-teal-light" />
                  </span>
                )}
                {c.status}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
