"use client";

import { usePathname, useRouter } from "next/navigation";
import { BASE_PATH } from "@/lib/site";

const LOCALES = [
  { code: "vi", label: "VI" },
  { code: "en", label: "EN" },
] as const;

export function LocaleSwitch({ current, label, tone = "light" }: { current: string; label: string; tone?: "light" | "dark" }) {
  const pathname = usePathname();
  const router = useRouter();

  const hrefFor = (code: string) => {
    const parts = pathname.split("/");
    parts[1] = code;
    return parts.join("/") || `/${code}`;
  };

  const go = (code: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.cookie = `NEXT_LOCALE=${code}; path=/; max-age=31536000; samesite=lax`;
    router.push(hrefFor(code) + window.location.hash, { scroll: false });
  };

  const dark = tone === "dark";
  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex rounded-full p-0.5 text-xs font-semibold ${dark ? "bg-white/10" : "bg-surface ring-1 ring-hairline"}`}
    >
      {LOCALES.map(({ code, label: l }) => {
        const active = code === current;
        return (
          <a
            key={code}
            href={BASE_PATH + hrefFor(code)}
            hrefLang={code}
            lang={code}
            onClick={go(code)}
            aria-current={active ? "true" : undefined}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              active
                ? dark
                  ? "bg-white text-navy"
                  : "bg-white text-ink shadow-sm"
                : dark
                  ? "text-white/70 hover:text-white"
                  : "text-subtle hover:text-ink"
            }`}
          >
            {l}
          </a>
        );
      })}
    </div>
  );
}
