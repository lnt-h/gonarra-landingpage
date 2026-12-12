import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { Navbar } from "./Navbar";
import { Footer } from "./sections/Footer";

type Props = { dict: Dictionary; lang: string; page: "privacy" | "terms" };

export function LegalPage({ dict, lang, page }: Props) {
  const content = dict.legal[page];
  return (
    <>
      <Navbar dict={dict.nav} lang={lang} />
      <main className="bg-gradient-to-b from-sky-soft to-white pb-16 pt-32">
        <article className="mx-auto max-w-2xl px-5 sm:px-8">
          <Link href={`/${lang}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:text-teal-dark">
            <ArrowLeft className="size-4" /> {dict.legal.back}
          </Link>
          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">{content.title}</h1>
          <p className="mt-3 text-sm text-subtle">{dict.legal.updated}</p>
          <p className="mt-8 rounded-2xl bg-sun-soft p-4 text-[15px] leading-relaxed text-ink ring-1 ring-sun/30">{dict.legal.draft}</p>
          <div className="mt-10 space-y-9">
            {content.sections.map((s) => (
              <section key={s.h}>
                <h2 className="font-display text-xl font-bold text-navy">{s.h}</h2>
                <p className="mt-2 text-pretty leading-relaxed text-muted">{s.p}</p>
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer dict={dict} lang={lang} />
    </>
  );
}
