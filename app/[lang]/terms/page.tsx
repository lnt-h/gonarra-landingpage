import type { Metadata } from "next";
import { getDictionary, getLocale } from "../dictionaries";
import { LegalPage } from "@/components/LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  const [dict, lang] = await Promise.all([getDictionary(), getLocale()]);
  return {
    title: `${dict.legal.terms.title} · Gonarra`,
    alternates: { canonical: `/${lang}/terms`, languages: { vi: "/vi/terms", en: "/en/terms" } },
  };
}

export default async function Page() {
  const [dict, lang] = await Promise.all([getDictionary(), getLocale()]);
  return <LegalPage dict={dict} lang={lang} page="terms" />;
}
