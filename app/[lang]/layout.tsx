import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Hanken_Grotesk } from "next/font/google";
import { getDictionary, getLocale, locales } from "./dictionaries";
import { SITE_URL } from "@/lib/site";
import "../globals.css";

const heading = Be_Vietnam_Pro({
  variable: "--font-heading",
  weight: ["600", "700", "800"],
  subsets: ["latin", "latin-ext", "vietnamese"],
  display: "swap",
});

const body = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin", "latin-ext", "vietnamese"],
  display: "swap",
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#0B7A75",
};

export async function generateMetadata(): Promise<Metadata> {
  const [dict, locale] = await Promise.all([getDictionary(), getLocale()]);
  return {
    metadataBase: new URL(SITE_URL),
    title: dict.meta.title,
    description: dict.meta.description,
    applicationName: "Gonarra",
    alternates: {
      canonical: `${SITE_URL}/${locale}/`,
      languages: { vi: `${SITE_URL}/vi/`, en: `${SITE_URL}/en/`, "x-default": `${SITE_URL}/` },
    },
    openGraph: {
      type: "website",
      siteName: "Gonarra",
      title: dict.meta.title,
      description: dict.meta.description,
      url: `${SITE_URL}/${locale}/`,
      locale: locale === "vi" ? "vi_VN" : "en_US",
      images: [{ url: `${SITE_URL}/images/og.jpg`, width: 1200, height: 630, alt: dict.meta.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [`${SITE_URL}/images/og.jpg`],
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={`${heading.variable} ${body.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
