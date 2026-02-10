# CLAUDE.md — AI Assistant Guide for Mr.net

This file provides essential context for AI assistants working on this repository.

## Project Overview

**Mr.net** is a premium IT services company website for a Brussels-based business. The site is built as a Next.js 16 application using the App Router, written in TypeScript with React 19, and styled with Tailwind CSS 4. All user-facing content is in **French (fr_BE locale)**.

The site showcases IT services (web creation, Mac/PC troubleshooting, remote support, network installation, preventive maintenance) with pricing, a contact/quote form, a blog section, and legal/GDPR compliance pages.

## Repository Structure

```
Mr.net/
└── mrnet-site/              # Main Next.js project root
    ├── app/                 # Next.js App Router pages
    │   ├── layout.tsx       # Root layout (Header, Footer, Inter font, metadata)
    │   ├── page.tsx         # Home page (hero, services grid, about teaser, blog preview)
    │   ├── globals.css      # Tailwind directives + custom component classes
    │   ├── services/page.tsx
    │   ├── about/page.tsx
    │   ├── contact/page.tsx
    │   ├── blog/page.tsx
    │   └── legal/page.tsx
    ├── components/          # Shared React components
    │   ├── Header.tsx       # Sticky nav with mobile menu ('use client')
    │   ├── Footer.tsx       # Multi-column footer with contact info
    │   ├── Logo.tsx         # SVG logo with 3 color variants
    │   └── CTA.tsx          # Call-to-action section + compact variant
    ├── package.json
    ├── tsconfig.json
    ├── next.config.js
    ├── tailwind.config.ts
    ├── postcss.config.js
    ├── .eslintrc.json
    ├── README.md            # Project documentation (French)
    └── GUIDE_DEMARRAGE.md   # Getting started guide (French)
```

There are no `public/`, `lib/`, `utils/`, or `api/` directories yet. No test files, CI/CD config, or environment files exist.

## Technology Stack

| Tool            | Version  | Purpose                          |
|-----------------|----------|----------------------------------|
| Next.js         | 16.1.6   | Framework (App Router)           |
| React           | 19.2.4   | UI library                       |
| TypeScript      | 5.9.3    | Language (strict mode)           |
| Tailwind CSS    | 4.1.18   | Utility-first CSS                |
| PostCSS         | 8.5.6    | CSS processing (Tailwind + Autoprefixer) |
| ESLint          | 9.39.2   | Linting (next/core-web-vitals)   |
| Inter           | —        | Primary font (via next/font)     |

## Development Commands

All commands must be run from the `mrnet-site/` directory:

```bash
npm run dev      # Start dev server on localhost:3000
npm run build    # Production build
npm start        # Serve production build
npm run lint     # Run ESLint
```

There is no test runner, formatter (Prettier), or pre-commit hook configured.

## Architecture & Code Conventions

### Server vs Client Components

- **Server components by default.** Pages in `app/` are server components unless they need interactivity.
- **`'use client'` only when required** — used in `Header.tsx` (scroll events, mobile menu toggle), `contact/page.tsx` (form state), and `Footer.tsx`.
- Keep state and browser APIs confined to client components.

### TypeScript

- Strict mode is enabled in `tsconfig.json`.
- Define `interface` types for component props (not `type` aliases).
- Path alias: `@/*` maps to the project root (`./`). Use it for imports.
- Do not use `any`. All types should be explicit.

### Routing

- Uses Next.js App Router (`app/` directory). Each route is a `page.tsx` file.
- Internal links use `next/link` — never raw `<a>` tags for internal navigation.
- In-page sections use URL hash anchors (e.g., `/services#web`, `/services#depannage`).
- Each page exports a `metadata` object for SEO (title, description).

### Styling

- **Utility-first Tailwind CSS.** Avoid writing custom CSS; use Tailwind classes.
- Reusable component classes are defined in `app/globals.css` using `@layer components`:
  - `.section-container` — max-w-7xl centered container
  - `.heading-xl`, `.heading-lg`, `.heading-md` — typography presets
  - `.btn-primary`, `.btn-secondary` — button styles
  - `.card`, `.card-glass` — card components
  - `.mesh-gradient` — decorative background
- **Color system:** Two custom palettes defined in `tailwind.config.ts`:
  - `sage` (green, primary brand): shades 50–900
  - `pearl` (gray, secondary): shades 50–900
- Use `sage-*` and `pearl-*` color classes. Do not introduce other color palettes.
- **Responsive breakpoints:** mobile-first; use `sm:`, `md:`, `lg:` prefixes.
- **Animations:** `animate-fade-in` and `animate-slide-up` are defined in Tailwind config.

### Component Patterns

- Functional components only. No class components.
- Props are typed with `interface` definitions.
- Components live in `components/` and are imported into pages.
- The `Logo` component accepts a `variant` prop: `'default'` (sage), `'white'`, or `'dark'`.
- The `CTA` component accepts a `variant` prop: `'sage'` or `'dark'`, plus a `CTACompact` export for sidebars.

### Form Handling

- The contact form (`contact/page.tsx`) uses `useState` for controlled inputs.
- Currently simulated: submission logs to console after a 1.5s delay.
- Form state tracks: `idle`, `success`, `error`.
- Future integration should use an API route (`app/api/`) or external service (EmailJS, Formspree).

## Design System

### Colors
- **Primary (sage green):** Buttons, headings, icons, accents — `sage-600` is the standard.
- **Secondary (pearl gray):** Body text, backgrounds, borders — `pearl-900` for text, `pearl-50`/`pearl-100` for backgrounds.
- **White backgrounds** for cards; sage/dark for CTA sections.

### Typography
- **Font:** Inter (loaded via `next/font/google` in `layout.tsx`).
- **Heading hierarchy:** Use the `.heading-xl`, `.heading-lg`, `.heading-md` utility classes.
- **Font weights:** 400 (normal), 600 (semibold), 700 (bold).

### Visual Effects
- Soft shadows: `shadow-sm`, `shadow-lg`, `shadow-xl`.
- Glassmorphism: `backdrop-blur` + semi-transparent backgrounds.
- Mesh gradients: Radial gradients with sage/pearl colors for backgrounds.
- Smooth transitions: 0.3s–0.6s ease-in-out.

### Layout
- Max container width: `max-w-7xl` (80rem).
- Standard padding: `px-6` (mobile), `px-8` (desktop).
- Grid layouts: 3-column (lg), 2-column (md), 1-column (mobile).

## Content Language

All user-facing text is in **French**. When adding or editing content:
- Write all UI text, headings, descriptions, and labels in French.
- Use French punctuation conventions (e.g., space before `:`, `?`, `!`, `;`).
- Currency: Euro (€). Prices shown as `€55/h`, `€85/h HT`.
- Business context is Belgian (Brussels region).

## Known Placeholders & Incomplete Items

- **Legal page:** Contains `[À compléter]` placeholders for enterprise number and publisher director name.
- **Blog:** Uses 6 hardcoded placeholder articles — no CMS integration yet.
- **Contact form:** Simulated submission (console.log). No backend or email service connected.
- **Social links:** LinkedIn and Facebook URLs are placeholders (`#`).
- **Images:** The site uses SVG icons/decorations. No raster images or `next/image` usage yet.

## Environment & Secrets

- No `.env` file exists. The `.gitignore` excludes `.env` and `.env*.local`.
- No API keys or secrets are required for the current build.
- When adding environment variables, create a `.env.local` file (gitignored) and document required vars in a `.env.example`.

## Testing

No testing framework is configured. If adding tests:
- Use Jest + React Testing Library for component tests.
- Use Cypress or Playwright for E2E tests.
- Add test scripts to `package.json`.

## Deployment

- **Recommended:** Vercel (auto-detects Next.js).
- **Alternatives:** Netlify, Railway, Render, AWS Amplify.
- Run `npm run build` to verify the production build succeeds before deploying.

## Key Files to Read First

When onboarding to this codebase, read these files in order:
1. `mrnet-site/app/layout.tsx` — Root layout, font setup, metadata
2. `mrnet-site/tailwind.config.ts` — Custom color palettes and animations
3. `mrnet-site/app/globals.css` — Reusable component classes
4. `mrnet-site/app/page.tsx` — Home page structure and patterns
5. `mrnet-site/components/Header.tsx` — Navigation and client component patterns

## Do's and Don'ts

**Do:**
- Run `npm run build` from `mrnet-site/` to verify changes compile.
- Run `npm run lint` to check for linting errors.
- Use the `sage-*` and `pearl-*` color palettes consistently.
- Write all user-facing content in French.
- Use server components by default; add `'use client'` only when needed.
- Use `next/link` for internal navigation.
- Use the `@/*` path alias for imports.

**Don't:**
- Don't add custom CSS files; use Tailwind utilities or extend `globals.css`.
- Don't introduce new color palettes without updating `tailwind.config.ts`.
- Don't use `any` types in TypeScript.
- Don't use raw `<a>` tags for internal links.
- Don't commit `.env` files or API keys.
- Don't add English content to user-facing pages (code comments in English are fine).
