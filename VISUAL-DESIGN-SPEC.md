# Visual Design Specification — Hamzaei Media

Status: visual direction specified; rendered mockup and implementation are not yet approved.
Branch: design/modern-visual-system

## 1. Design direction
A modern editorial learning publication: calm, credible, spacious, and technology-aware. The interface should feel like a digital magazine rather than a corporate landing page. Avoid visual clutter, excessive gradients, stock-photo hero banners, and decorative elements that compete with article titles.

## 2. Brand system
- Persian name: رسانه محمدمهدی حمزه‌ای
- English name: Mohammadmahdi Hamzaei Media
- Tagline: خبر، دانش، بینش / News, Knowledge, Insight
- Primary: #635BFF
- Secondary: #14B8A6
- Page background: #F8FAFC
- Text: #111827
- Card: #FFFFFF
- Dark background: #0B1220
- Persian font: Vazirmatn
- English font: Inter
- Corner radius: 12–20px; use consistently.
- Content width: 1120px maximum; reading column: 720px maximum.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 80px.

## 3. Homepage composition
### Header
- Height target: 76px desktop; compact 64px mobile.
- Wordmark at the inline-start edge, navigation centered or adjacent, utilities at inline-end.
- Navigation: خانه، مقاله‌ها، دسته‌بندی‌ها، درباره، تماس.
- Language and theme controls must have accessible names and visible focus.
- Mobile: replace the full navigation with a menu button and an accessible expanded/collapsed state.

### Hero
- Desktop: two-column layout, approximately 55/45; text on the right for Persian RTL, illustration on the left.
- Mobile: single column; text first, illustration second.
- Eyebrow: «خبر، دانش، بینش»
- H1: «یادگیری عمیق‌تر، نگاه دقیق‌تر»
- Supporting copy: «فضایی برای یادگیری، سواد رسانه‌ای، تفکر نقادانه و شناخت بهتر دنیای فناوری و جامعه.»
- Primary action: «مطالعه مقاله‌ها»; secondary action: «آشنایی با رسانه».
- Illustration: abstract open book + editorial content cards + subtle speech bubble. Use geometric vector shapes, not a personal portrait or generic business stock photography.
- Background: soft neutral surface with a restrained violet/teal accent; no low-contrast text over gradients.

### Featured articles
- Section heading and a concise archive link.
- Three cards on wide screens; two on medium screens; one per row on narrow screens.
- Each card: category label, real article title, short excerpt, author/date only when verified, and reading time only when calculated.
- Card title and action must link to the actual article URL. Do not invent article metadata.

### Topics
- Four topic tiles: آموزش، سواد رسانه‌ای، تفکر نقادانه، فناوری و جامعه.
- Use simple line icons with text labels; color must not be the only distinguishing cue.

### Mission strip
- One short paragraph describing the publication's educational purpose.
- Link to the existing About page; keep the owner's portrait confined to that page.

### Footer
- Publication name and tagline.
- Links to About, Contact, Editorial Principles, Privacy, and Terms (only show Terms after the page exists).
- No fake social links or unverified contact details.

## 4. Article page visual rules
- Reading column max-width 720px.
- Clear title, verified author and dates, category, and reading-time metadata.
- Table of contents only when headings justify it.
- Sources and related articles separated from the main body.
- Comfortable line-height (around 1.8 for Persian body text), clear H2/H3 hierarchy, and readable link styling.
- Preserve current article URLs during redesign unless verified redirects are added.

## 5. Responsive breakpoints
- Small: up to 639px — one-column content, compact header, full-width primary action where useful.
- Medium: 640–959px — two-column article/topic grids where they remain readable.
- Large: 960px and above — full navigation and spacious hero composition.
- Avoid horizontal overflow at all widths; test at 320px, 375px, 768px, 1024px, and 1440px.

## 6. Interaction and accessibility
- Theme toggle must expose state and persist the user's choice.
- Mobile menu must support keyboard operation, Escape to close, and correct aria-expanded.
- Respect prefers-reduced-motion; no essential content may depend on animation.
- Use semantic landmarks, one H1 per page, logical heading order, visible focus, descriptive link text, and meaningful alt text.
- Target WCAG 2.2 AA contrast and keyboard accessibility.
- Do not display search, newsletter, language, or theme controls as functional until each has been implemented and tested.

## 7. Approval and implementation gate
This document specifies the visual direction; it is not a rendered Figma file, screenshot, or deployed redesign. Before implementation, the owner must approve a visual mockup of the homepage. After approval, implement on a separate branch, preserve existing content and URLs, test mobile/desktop and accessibility, then prepare a reviewable pull request. Do not replace the live homepage as part of this design-specification step.

## 8. Acceptance checklist
- [ ] Owner approves rendered homepage mockup.
- [ ] Persian RTL and English LTR layouts are reviewed.
- [ ] Mobile menu, theme control, and navigation work.
- [ ] All displayed article metadata is verified from source content.
- [ ] Existing article URLs remain valid.
- [ ] No placeholder links or invented contact/social details.
- [ ] Keyboard, contrast, reduced-motion, and screen-reader checks completed.
- [ ] Browser-based responsive and performance tests recorded.
