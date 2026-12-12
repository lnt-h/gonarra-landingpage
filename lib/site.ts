export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://gonarra.app").replace(/\/$/, "");

/** Public docs site. Override with NEXT_PUBLIC_DOCS_URL once the Mintlify site has a domain. */
export const DOCS_URL = (process.env.NEXT_PUBLIC_DOCS_URL ?? "https://github.com/lnt-h/gonarra-docs").replace(/\/$/, "");
export const GITHUB_URL = "https://github.com/lnt-h/gonarra-docs";

export const docsPage = (path: string) =>
  DOCS_URL.includes("github.com") ? `${DOCS_URL}/blob/main/${path}.mdx` : `${DOCS_URL}/${path}`;
