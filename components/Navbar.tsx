"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { LocaleSwitch } from "./LocaleSwitch";
import type { Dictionary } from "@/app/[lang]/dictionaries";

type Props = { dict: Dictionary["nav"]; lang: string };

export function Navbar({ dict, lang }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#features", label: dict.features },
    { href: "#how", label: dict.how },
    { href: "#trust", label: dict.trust },
    { href: "#faq", label: dict.faq },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-hairline/80 bg-white/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href={`/${lang}`} aria-label={dict.home} className="shrink-0">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-8 text-sm font-medium text-muted md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <LocaleSwitch current={lang} label={dict.language} />
          <a
            href="#waitlist"
            className="hidden rounded-btn bg-teal px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-teal/20 transition hover:bg-teal-dark sm:inline-flex"
          >
            {dict.cta}
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.close : dict.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-hairline bg-white px-5 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-hairline py-3.5 text-base font-medium text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#waitlist"
            onClick={() => setOpen(false)}
            className="mt-5 flex w-full justify-center rounded-btn bg-teal px-4 py-3 text-base font-semibold text-white"
          >
            {dict.cta}
          </a>
        </div>
      )}
    </header>
  );
}
