import type { Dictionary } from "@/app/[lang]/dictionaries";

function Badge({ store, soon, glyph, tone }: { store: string; soon: string; glyph: React.ReactNode; tone: "light" | "dark" }) {
  return (
    <div
      aria-disabled="true"
      className={`inline-flex cursor-default select-none items-center gap-2.5 rounded-xl px-3.5 py-2 ${
        tone === "dark" ? "bg-white/10 text-white ring-1 ring-white/15" : "bg-ink text-white"
      }`}
    >
      {glyph}
      <span className="flex flex-col leading-none">
        <span className="text-[10px] font-medium uppercase tracking-wider opacity-70">{soon}</span>
        <span className="mt-1 text-sm font-semibold">{store}</span>
      </span>
    </div>
  );
}

const PhoneGlyph = (
  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="6" y="2.5" width="12" height="19" rx="3" />
    <path d="M10.5 18.5h3" strokeLinecap="round" />
  </svg>
);

const PlayGlyph = (
  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M7 4.5v15l12-7.5-12-7.5Z" strokeLinejoin="round" />
  </svg>
);

export function StoreBadges({ dict, tone = "light", className = "" }: { dict: Dictionary["waitlist"]; tone?: "light" | "dark"; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      <Badge store={dict.appStore} soon={dict.comingSoon} glyph={PhoneGlyph} tone={tone} />
      <Badge store={dict.googlePlay} soon={dict.comingSoon} glyph={PlayGlyph} tone={tone} />
    </div>
  );
}
