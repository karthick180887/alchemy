# Alchemy Learnsoft website

Next.js 16 (App Router) + Tailwind CSS 4 rebuild of alchemylearnsoft.com.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000 (development)
npm run build && npm start   # production build
```

## Where things live

| What | File |
|---|---|
| Company facts, stats, services, FAQ, address, email/phone | `lib/site.ts` |
| Course catalog, technologies, domains, ordering, show/hide | `lib/catalog.ts` |
| Header + mega-menu | `components/Header.tsx`, `components/MainNav.tsx` |
| Enquiry form / delivery | `components/EnquiryForm.tsx`, `app/api/enquiry/route.ts` |
| Brand colors and fonts | `app/globals.css`, `app/layout.tsx` |
| Images | `public/images/` |

Search the code for `REVIEW` to find content that still needs a business decision.

## Catalog

- **Add a course:** append an entry to `courses` in `lib/catalog.ts` (unique `id` and `slug`).
  Its page, menu entry, technology page, domain pages and sitemap update automatically.
- **Reorder:** list course ids in the technology's `courseOrder`; technologies in `technologyOrder`.
  Anything not listed follows in source order.
- **Hide without deleting:** `visible: false`.

## Enquiry form delivery

Set `ENQUIRY_WEBHOOK_URL` to an endpoint that accepts a JSON POST (Zapier/Make/n8n webhook,
Google Apps Script, Slack incoming webhook, or a CRM). Without it, submissions are logged to the
console in development and **rejected with an error in production**, so leads are never silently lost.

## Notes

- Next.js 16 runs with Cache Components enabled: `params` are async, and calls such as `new Date()`
  in server-rendered markup break the build. See `node_modules/next/dist/docs/`.
