# Existing Content and SEO Inventory

Audit basis: source files fetched from the repository default branch. This is a source-code inspection, not a live-browser, Lighthouse, or production-header test.

## Pages checked
- `index.html`
- `about.html`
- `archive.html`
- `contact.html`
- `editorial.html`
- `privacy.html`
- `news.html`
- `articles/active-learning.html`
- `articles/ai-verification.html`
- `articles/account-security.html`

## Confirmed observations
- The repository already contains a working static HTML site with Persian content and separate article pages.
- The homepage has a title, canonical link, and one H1 in the inspected source.
- The three inspected article pages each have a title, meta description, canonical link, and one H1.
- The three inspected article pages did not contain an `application/ld+json` block in the fetched source.
- The contact page has a WebPage JSON-LD block and canonical link.
- The About, Archive, Contact, Editorial, and News pages inspected each expose more than one H1 in source (a site/brand H1 plus a page heading); review heading hierarchy during redesign.
- The Privacy page inspected had no canonical link and no JSON-LD block.
- The repository already has a number of supporting static files and article pages; preserve useful content and URLs where possible.

## Scope limits
- No live browser rendering was inspected in this audit.
- No Lighthouse scores, Core Web Vitals, HTTP response headers, security headers, or real-world accessibility behavior were measured.
- Presence of a metadata tag in source does not prove that search engines have indexed a page.
- A source-level match for a Schema.org term is not proof of a valid structured-data block; JSON-LD must be parsed and tested separately.

## Recommended migration priorities
1. Preserve existing article URLs or add verified redirects if URLs change.
2. Normalize article metadata: author, publication date, modification date, category, reading time, and source list.
3. Add and validate Article/BlogPosting JSON-LD to article pages with truthful values.
4. Add a canonical URL to the Privacy page and check canonical URLs across all pages.
5. Establish one H1 per page and a logical H2/H3 hierarchy.
6. Confirm whether contact details are intentionally public and add only verified contact channels.
7. Add a Terms of Use page if the publication will need one.
8. Validate sitemap, robots, and RSS against the final URL structure.
9. Run browser-based accessibility, responsive, performance, and security checks after implementation.

## Migration rule
Do not overwrite or delete the current production site during development. Implement the redesign in a separate branch, compare old and new content, test the result, and only then prepare a reviewed release.


### نتیجه کنترل ساختاری صفحات نقشه سایت — ۷ دسامبر ۲۰۲۶
- ۲۹ نشانی یکتا از نقشه سایت استخراج شد؛ نشانی تکراری یا مسیر 404 در فایل دیده نشد.
- هر ۲۹ فایل متناظر در مخزن بررسی شد: هر صفحه دقیقاً یک H1، canonical و meta description دارد.
- در صفحات بررسی‌شده، handlerهای رویداد inline مانند `onclick` پیدا نشد و پیوندی با `target="_blank"` بدون `noopener/noreferrer` مشاهده نشد.
- فایل‌های HTML بررسی‌شده اسکریپت خارجی بارگذاری نمی‌کنند. فونت Vazirmatn از Google Fonts بارگیری می‌شود؛ این وابستگی بیرونی باید در تصمیم نهایی حریم خصوصی و عملکرد لحاظ شود.
- RSS دارای ۹ آیتم است و هر آیتم title، link، guid و pubDate دارد.
- این کنترل‌ها بررسی ایستای سورس‌اند؛ اعتبارسنجی رسمی XML/RSS و دسترسی زنده URLها انجام نشده است. تلاش برای بازکردن صفحه اصلی از ابزار مرور وب در این نوبت ناموفق بود، بنابراین وضعیت انتشار زنده یا هدرهای HTTP تأیید نمی‌شود.

