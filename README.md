# Gonarra landing page

Marketing site for **Gonarra**, the bilingual (Vietnamese/English) AI trip planner and local guide for Đà Nẵng and Hội An.

Built with Next.js 16 (App Router, static export), Tailwind CSS v4 and `lucide-react`. Scroll reveals use CSS scroll-driven animations (no JS).

## Develop

```bash
npm install
cp .env.example .env.local   # optional
npm run dev                  # http://localhost:3000 → redirects to /vi or /en
```

## Structure

| Path | What |
| --- | --- |
| `app/[lang]/` | Root layout, landing page, `privacy`, `terms`; `dictionaries.ts` loads copy per locale via `next/root-params` |
| `dictionaries/{vi,en}.json` | All page copy. Vietnamese is written in full, not translated word for word |
| `components/sections/` | One file per landing section (Hero, Features, AiRules, Bento, Faq, …) |
| `components/` | Shared UI: `Navbar`, `LocaleSwitch`, `WaitlistForm`, `PhoneMockup`, `Reveal` |
| `public/index.html` | Static root page that redirects to `vi/` or `en/` (cookie, then browser language) |
| `public/screens/` | App screenshots from `fyp_dana/.handoff/ui-audit-shots` (dev-tools overlay removed) |

## Content rules

Copy follows `gonarra-docs/AGENTS.md`: never claim AI writes descriptions, hours, prices or distances; only Đà Nẵng/Hội An is available; no fake ratings or download counts.

## Waitlist

Set `NEXT_PUBLIC_WAITLIST_ENDPOINT` to any endpoint accepting `POST` JSON `{ email, locale, source }` (e.g. Formspree). Without it the form only simulates success.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the static export (`out/`) and publishes it to GitHub Pages at https://lnt-h.github.io/gonarra-landingpage/. The workflow sets `NEXT_PUBLIC_BASE_PATH` and `NEXT_PUBLIC_SITE_URL` from the Pages config. Optional repo variables: `NEXT_PUBLIC_DOCS_URL`, `NEXT_PUBLIC_WAITLIST_ENDPOINT`.

Preview the export locally under the same base path:

```bash
NEXT_PUBLIC_BASE_PATH=/gonarra-landingpage npm run build
mkdir -p /tmp/site && ln -sfn "$PWD/out" /tmp/site/gonarra-landingpage
python3 -m http.server 3000 --directory /tmp/site   # open http://localhost:3000/gonarra-landingpage/
```
