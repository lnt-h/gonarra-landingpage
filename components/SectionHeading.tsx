import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({ eyebrow, title, subtitle, align = "center", tone = "light", className = "" }: Props) {
  const dark = tone === "dark";
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      <p className={`text-xs font-bold uppercase tracking-[0.16em] ${dark ? "text-teal-light" : "text-teal"}`}>{eyebrow}</p>
      <h2
        className={`mt-3 text-balance font-display text-3xl font-bold tracking-tight sm:text-[2.75rem] sm:leading-[1.1] ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {subtitle && <p className={`mt-4 text-pretty text-lg ${dark ? "text-white/70" : "text-muted"}`}>{subtitle}</p>}
    </Reveal>
  );
}
