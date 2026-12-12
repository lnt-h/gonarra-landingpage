import type { Metadata } from "next";
import { getDictionary, getLocale } from "../dictionaries";
import { LegalPage } from "@/components/LegalPage";
import { SITE_URL } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const [dict, lang] = await Promise.all([getDictionary(), getLocale()]);
  return {
    title: `${dict.legal.privacy.title} · Gonarra`,
    alternates: { canonical: `${SITE_URL}/${lang}/privacy/`, languages: { vi: `${SITE_URL}/vi/privacy/`, en: `${SITE_URL}/en/privacy/` } },
  };
}

export default async function Page() {
  const [dict, lang] = await Promise.all([getDictionary(), getLocale()]);
  return <LegalPage dict={dict} lang={lang} page="privacy" />;
}
