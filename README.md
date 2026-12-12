# Gonarra landing page

Marketing site for **Gonarra**, the bilingual (Vietnamese/English) AI trip planner and local guide for Đà Nẵng and Hội An.

Built with Next.js 16 (App Router, Cache Components), Tailwind CSS v4, `motion` and `lucide-react`.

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
| `proxy.ts` | Redirects `/` to `/vi` or `/en` from cookie / `Accept-Language` |
| `public/screens/` | App screenshots from `fyp_dana/.handoff/ui-audit-shots` (dev-tools overlay removed) |

## Content rules

Copy follows `gonarra-docs/AGENTS.md`: never claim AI writes descriptions, hours, prices or distances; only Đà Nẵng/Hội An is available; no fake ratings or download counts.

## Waitlist

Set `NEXT_PUBLIC_WAITLIST_ENDPOINT` to any endpoint accepting `POST` JSON `{ email, locale, source }` (e.g. Formspree). Without it the form only simulates success.
