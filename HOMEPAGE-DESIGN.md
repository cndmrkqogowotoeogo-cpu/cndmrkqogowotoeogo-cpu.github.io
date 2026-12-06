# Homepage UX Specification — Hamzaei Media

Status: design specification drafted; visual mockup and implementation pending approval.

## 1. Purpose
The homepage introduces the publication, communicates its editorial focus, and guides visitors to useful learning content. It must not imply that placeholder content, search, newsletter, or language controls are operational before they are implemented and tested.

## 2. Brand
- Persian: رسانه محمدمهدی حمزه‌ای
- English: Mohammadmahdi Hamzaei Media
- Persian tagline: خبر، دانش، بینش
- English tagline: News, Knowledge, Insight
- Topics: education, media literacy, critical thinking, technology, and society.

## 3. Design tokens
- Main background: #F8FAFC
- Main text: #111827
- Primary action: #635BFF
- Secondary accent: #14B8A6
- Card surface: #FFFFFF
- Dark surface: #0B1220
- Persian typeface: Vazirmatn
- English typeface: Inter

Use violet for primary calls to action and active states. Use teal sparingly for supporting labels, icons, and status indicators. Maintain accessible contrast; do not rely on color alone to convey meaning.

## 4. Desktop page order
1. Header: wordmark, primary navigation, language selector, theme control.
2. Hero: tagline, headline, short mission statement, primary and secondary calls to action, abstract editorial illustration.
3. Featured articles: three real published articles, each with category, title, excerpt, author/date metadata, and reading time.
4. Topic categories: Education, Media Literacy, Critical Thinking, Technology & Society.
5. About/mission strip: concise editorial purpose and link to the About page.
6. Footer: publication identity, navigation, editorial principles, privacy, terms, and contact links.

## 5. Hero content draft
Eyebrow: «خبر، دانش، بینش»
Headline: «یادگیری عمیق‌تر، نگاه دقیق‌تر»
Description: «فضایی برای یادگیری، سواد رسانه‌ای، تفکر نقادانه و شناخت بهتر دنیای فناوری و جامعه.»
Primary CTA: «مطالعه مقاله‌ها»
Secondary CTA: «آشنایی با رسانه»

Illustration direction: open book, layered editorial cards, and a speech bubble with restrained violet and teal geometry. Do not use the owner's personal portrait on the homepage.

## 6. Featured content
Candidate articles already present in the current repository:
- یادگیری فعال
- بررسی اطلاعات تولیدشده با هوش مصنوعی
- امنیت حساب‌های کاربری

Before display, verify each article's canonical title, category, author, publication date, update date, sources, and reading time from its actual page. Do not invent missing metadata.

## 7. Mobile behavior
- Compact header with accessible menu button.
- Hero content stacked vertically; illustration follows the text.
- Article cards in a single column.
- Category tiles in a two-column grid where space permits.
- Footer links grouped into readable sections.
- Touch targets should be comfortably sized and keyboard focus clearly visible.

## 8. Accessibility and motion
- Semantic landmarks and one clear H1.
- Logical heading order, visible focus, descriptive link text, and meaningful image alternatives.
- RTL for Persian and LTR for English.
- Respect prefers-reduced-motion.
- Theme control must expose its state accessibly.
- Verify contrast against WCAG 2.2 AA before launch.

## 9. Functional requirements
Do not present controls as working until tested:
- Navigation links must resolve to real pages.
- Search must return relevant articles and handle no-results states.
- Language selector must lead to reviewed translations.
- Theme toggle must persist sensibly and remain accessible.
- Newsletter form must only appear if a real provider and privacy notice are configured.

## 10. Acceptance checklist
- [ ] Desktop, tablet, and mobile layouts reviewed.
- [ ] Persian RTL and English LTR checked.
- [ ] All links and controls tested.
- [ ] Article metadata verified against source pages.
- [ ] Keyboard navigation and visible focus checked.
- [ ] Contrast and reduced-motion behavior checked.
- [ ] No personal portrait on homepage.
- [ ] No placeholder claims presented as real.
- [ ] Existing production site remains unchanged until approval.

## 11. Next gate
Create a visual mockup from this specification, review it with the owner, and obtain explicit approval before implementing the new homepage. The existing published site remains untouched.
