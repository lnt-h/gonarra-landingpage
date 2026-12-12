import type { Dictionary } from "@/app/[lang]/dictionaries";

export function TrustStrip({ dict }: { dict: Dictionary["trust"] }) {
  return (
    <section aria-label={dict.eyebrow} className="relative z-40 pb-8 pt-10">
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-subtle">{dict.eyebrow}</p>
        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {dict.sources.map((s) => (
            <li key={s} className="font-display text-lg font-semibold tracking-tight text-navy/45 sm:text-xl">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
