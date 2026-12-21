# AGENTS.md

This file provides guidance to Codex (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev        # start dev server
pnpm build      # production build
pnpm lint       # eslint
```

No test suite is configured.

## Direction

NVSBL.SYSTEMS is the standards-to-agents business: read `MISSION.md`, `docs/2026-11-27-open-registry.md` and `docs/2026-11-27-pivot-plan.md` first.

- **This repo is the marketing site** (and, later, the open specs and conformance cases for open standards). It sells the products; it doesn't contain them.
- **Each product is built in its own repo** (for example the CVE triage product). A product's page here links to it once it exists.
- **Business model, pricing and agents** live in the private `nvsbl-systems-agents` repo. Keep them out of this public one.
- **Copy:** "we", direct and specific (see `DESIGN.md` › Voice). Describe what a product will do; never invent customers, results or prices.

## Architecture

A Next.js 16 App Router project deploying to Vercel. It's a static/SSG site with no database and no CMS. The only server code is the contact form's server action (`app/contact/actions.ts`, sends via Resend).


**The public site is one page for now.** `/` is the only content page; `/products`, `/approach` and `/contact` still exist but redirect to `/` (see `next.config.mjs`). Keep `/` high level: no product names or detail until we choose to show them.

### Routing

| Route | File | Notes |
|---|---|---|
| `/` | `app/page.tsx` | Home: the problem, how it works, where this fits, the product list, custom agents |
| `/products` | `app/products/page.tsx` | Product catalogue and what each state means |
| `/products/[slug]` | `app/products/[slug]/page.tsx` | One product: standards, what the agent does, where it runs, early-access CTA |
| `/approach` | `app/approach/page.tsx` | The method: choose, compile, test, run, keep current; `#states` anchor |
| `/contact` | `app/contact/page.tsx` | Form + Cal.com; `?interest=<product slug>\|custom\|other` preselects the topic |
| `/privacy`, `/terms` | respective `app/*/page.tsx` | Static pages |

`/services`, `/work` and `/about` (the old agency pages) 301 via `redirects()` in `next.config.mjs`.

Dynamic routes use `generateStaticParams()`. The `params` prop is `Promise<{ slug: string }>` and must be awaited.

### Content model

Products are typed entries in `lib/products.ts`, shared by the home page, the catalogue, the product pages, the footer and the contact form. To add a product, add an entry; its page appears automatically. Its `state` (`spotted → assessed → codified → tested → live`) drives the pill and the call to action ("Request early access" until live). `INTERESTS` there is also the server-side allowlist for the contact form's topic field.

### Component layers

- `components/layout/` — `Header` and `Footer`, both Server Components except Header is `'use client'` (scroll state + mobile menu)
- `components/products/` — `ProductList` and `StatePill`, used on the home and catalogue pages
- `components/ui/` — shadcn/ui components (new-york style) plus:
  - `motion.tsx` — `AnimatedSection`, `StaggerContainer`, `AnimatedItem` are now plain `div` wrappers (the design system has no entrance animations). Don't add new uses; remove them as pages are rewritten.
- `components/layout/theme-toggle.tsx` — light/dark toggle in the footer; pairs with the inline theme script in `app/layout.tsx`

### Styling

**Read `DESIGN.md` first.** NVSBL.SYSTEMS is a sibling of monospace.studio and shares its design system: PT Mono for body and labels, Libre Baskerville for H1/H2, ink on paper, hairlines instead of shadows, no icons except the arrows `↗ → ↑ ↓`, no decorative motion. The NVSBL accent is teal (`text-brand`), used sparingly. shadcn's `primary` maps to ink.

Tailwind v4 (`@import "tailwindcss"` in `app/globals.css` — no `tailwind.config.js`). Light and dark follow `prefers-color-scheme`; the footer toggle overrides it via `data-theme` on `<html>`. The `dark:` variant honours both.

Custom utilities in `app/globals.css`: `.container-site`, `.meta`, `.pull`, `.prose-link`, `.pill` (see `DESIGN.md`). Spacing and type tokens are CSS variables (`--space-*`, `--type-*`), used as `py-[var(--space-9)]`, `text-[length:var(--type-h2)]`.

Use `cn()` from `@/lib/utils` for conditional class merging. Path alias `@/` maps to the project root.

### Notable config

`next.config.mjs` has `typescript.ignoreBuildErrors: true` — TypeScript errors won't fail CI builds. Fix type errors anyway; the flag is a build escape hatch, not a policy.
