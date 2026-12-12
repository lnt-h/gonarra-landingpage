import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/privacy", "/terms"];
  return paths.flatMap((path) =>
    (["vi", "en"] as const).map((lang) => ({
      url: `${SITE_URL}/${lang}${path}/`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.3,
      alternates: { languages: { vi: `${SITE_URL}/vi${path}/`, en: `${SITE_URL}/en${path}/` } },
    })),
  );
}
