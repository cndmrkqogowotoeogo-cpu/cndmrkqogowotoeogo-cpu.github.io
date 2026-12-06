# Design System — Hamzaei Media

Status: approved visual direction; implementation not started.

## Brand
- Persian name: رسانه محمدمهدی حمزه‌ای
- English name: Mohammadmahdi Hamzaei Media
- Persian tagline: خبر، دانش، بینش
- English tagline: News, Knowledge, Insight
- Focus: education, media literacy, critical thinking, technology, and society.

## Approved color palette
| Token | Hex | Usage |
|---|---|---|
| Background | #F8FAFC | Main light background |
| Text | #111827 | Primary text |
| Primary | #635BFF | Main actions, links, highlights |
| Secondary | #14B8A6 | Supporting accents and status |
| Surface | #FFFFFF | Cards and panels |
| Dark background | #0B1220 | Dark theme surfaces |

## Visual principles
- Modern, minimal, editorial, and internationally legible.
- Generous whitespace and clear typographic hierarchy.
- Rounded cards with restrained shadows.
- Gradients only as subtle accents.
- Avoid dominant navy-and-gold styling.
- Provide light and dark themes with accessible contrast.
- Respect prefers-reduced-motion.

## Typography
- Persian: Vazirmatn.
- English: Inter.
- Use semantic heading hierarchy and readable line lengths.

## Layout and interaction
- Mobile-first responsive layouts for phone, tablet, and desktop.
- Persian pages use RTL; English pages use LTR.
- Shared header, navigation, search, article cards, breadcrumbs, newsletter component, and footer.
- Search, language switcher, theme toggle, and subscription UI must only be presented as functional after implementation and testing.

## Content and trust
- Articles must carry author, publication date, update date, category, reading time, and sources where applicable.
- No fabricated news or placeholder claims presented as real.
- Personal portrait may appear only on the About page.
- English versions require reviewed translations.

## Technical direction (proposed)
- Astro for the website.
- Sanity CMS, subject to final schema and account setup.
- Cloudflare Pages for hosting.
- GitHub repository remains under the user's ownership.
- New implementation stays isolated from the existing published site until reviewed and approved.

## Quality targets
- Lighthouse 90+ in Performance, Accessibility, Best Practices, and SEO as targets, not guarantees.
- WCAG 2.2 AA accessibility target.
- Validate Core Web Vitals, metadata, canonical URLs, hreflang, sitemap, robots, RSS, structured data, and security headers before launch.

## Current scope
This document records the approved visual direction only. It does not claim that Astro, Sanity, bilingual routes, hosting, analytics, or production features have been implemented.
