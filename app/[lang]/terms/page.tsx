import type { Metadata } from "next";
import { getDictionary, getLocale } from "../dictionaries";
import { LegalPage } from "@/components/LegalPage";
import { SITE_URL } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const [dict, lang] = await Promise.all([getDictionary(), getLocale()]);
  return {
    title: `${dict.legal.terms.title} · Gonarra`,
    alternates: { canonical: `${SITE_URL}/${lang}/terms/`, languages: { vi: `${SITE_URL}/vi/terms/`, en: `${SITE_URL}/en/terms/` } },
  };
}

export default async function Page() {
  const [dict, lang] = await Promise.all([getDictionary(), getLocale()]);
  return <LegalPage dict={dict} lang={lang} page="terms" />;
}
