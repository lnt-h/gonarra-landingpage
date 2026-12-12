import Link from "next/link";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { DOCS_URL, GITHUB_URL, docsPage } from "@/lib/site";
import { Logo, LogoMark } from "../Logo";
import { LocaleSwitch } from "../LocaleSwitch";

export function Footer({ dict, lang }: { dict: Dictionary; lang: string }) {
  const f = dict.footer;
  const home = `/${lang}`;
  const columns = [
    {
      title: f.product,
      links: [
        { label: dict.nav.features, href: `${home}#features` },
        { label: dict.nav.how, href: `${home}#how` },
        { label: dict.nav.trust, href: `${home}#trust` },
        { label: dict.nav.faq, href: `${home}#faq` },
      ],
    },
    {
      title: f.resources,
      links: [
        { label: f.docs, href: DOCS_URL, external: true },
        { label: f.quickstart, href: docsPage("quickstart"), external: true },
        { label: f.sources, href: docsPage("app/sources-and-trust"), external: true },
        { label: f.github, href: GITHUB_URL, external: true },
      ],
    },
    {
      title: f.legal,
      links: [
        { label: f.privacy, href: `${home}/privacy` },
        { label: f.terms, href: `${home}/terms` },
      ],
    },
  ];

  return (
    <footer className="pb-10 pt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-teal">{f.tagline}</p>
            <p className="mt-4 max-w-xs text-pretty text-[15px] leading-relaxed text-muted">{f.blurb}</p>
            <div className="mt-6">
              <LocaleSwitch current={lang} label={dict.nav.language} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-sm font-semibold text-ink">{col.title}</p>
                <ul className="mt-4 space-y-3 text-[15px] text-muted">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {"external" in l && l.external ? (
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-teal">
                          {l.label}
                        </a>
                      ) : (
                        <Link href={l.href} className="hover:text-teal">
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 self-start rounded-3xl bg-surface p-4 ring-1 ring-hairline">
            <div className="flex size-20 shrink-0 items-center justify-center rounded-2xl bg-navy">
              <LogoMark className="h-10 w-auto" stroke="#FFFFFF" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-navy">{f.qrTitle}</p>
              <p className="mt-1 text-sm leading-snug text-muted">{f.qrBody}</p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-hairline pt-8 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Gonarra. {f.rights} {f.built}
          </p>
          <p>{f.fyp}</p>
        </div>
      </div>
    </footer>
  );
}
