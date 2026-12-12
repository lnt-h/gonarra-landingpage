/** Path prefix when served from a sub-path (GitHub Pages project site), e.g. "/gonarra-landingpage". */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

/** Full public URL of the site, including BASE_PATH. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lnt-h.github.io/gonarra-landingpage").replace(/\/$/, "");

/** Prefix a /public asset path with BASE_PATH (next/image does not do this). */
export const asset = (path: string) => `${BASE_PATH}${path}`;

/** Public docs site. Override with NEXT_PUBLIC_DOCS_URL once the Mintlify site has a domain. */
export const DOCS_URL = (process.env.NEXT_PUBLIC_DOCS_URL || "https://github.com/lnt-h/gonarra-docs").replace(/\/$/, "");
export const GITHUB_URL = "https://github.com/lnt-h/gonarra-docs";

export const docsPage = (path: string) =>
  DOCS_URL.includes("github.com") ? `${DOCS_URL}/blob/main/${path}.mdx` : `${DOCS_URL}/${path}`;
