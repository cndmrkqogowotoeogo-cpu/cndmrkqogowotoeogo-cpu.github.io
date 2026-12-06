# Article Metadata Audit — Hamzaei Media

Audit date: 2026-12-07
Scope: nine article HTML files fetched from the repository default branch.
Method: source inspection only; no live-browser or search-engine validation.

## Results

All nine inspected article pages have a non-empty HTML title, a meta description, a canonical URL, and exactly one H1. None of the nine fetched source files contains an `application/ld+json` block.

| File | HTML title | Meta description | Canonical | H1 count | Article JSON-LD |
|---|---|---|---|---:|---|
| articles/active-learning.html | Present | Present | Present | 1 | Not found |
| articles/ai-verification.html | Present | Present | Present | 1 | Not found |
| articles/account-security.html | Present | Present | Present | 1 | Not found |
| articles/constructive-dialogue.html | Present | Present | Present | 1 | Not found |
| articles/correlation-causation.html | Present | Present | Present | 1 | Not found |
| articles/history-sources.html | Present | Present | Present | 1 | Not found |
| articles/inflation-purchasing-power.html | Present | Present | Present | 1 | Not found |
| articles/realistic-planning.html | Present | Present | Present | 1 | Not found |
| articles/sustainable-development.html | Present | Present | Present | 1 | Not found |

## Verified article titles

1. چگونه مطالعه را به یادگیری ماندگار تبدیل کنیم؟
2. هوش مصنوعی؛ فرصت‌ها و ضرورت راستی‌آزمایی
3. چند اصل ساده برای حفاظت از حساب‌های آنلاین
4. گفت‌وگوی سازنده در زمان اختلاف‌نظر
5. تفاوت همبستگی و رابطه علت‌ومعلولی چیست؟
6. چرا بررسی چند منبع در تاریخ اهمیت دارد؟
7. تورم و قدرت خرید؛ دو مفهوم مرتبط اما متفاوت
8. برنامه‌ریزی واقع‌بینانه؛ از هدف تا اقدام
9. توسعه پایدار و مسئولیت ما در برابر آینده

## Metadata not confirmed

The source patterns inspected did not establish a consistent author field or publication/modification date for the nine articles. Do not invent these values. Before adding Article/BlogPosting structured data or displaying bylines and dates, confirm the actual author and dates with the site owner or reliable publication records.

Reading time was not calculated in this source-only pass. Calculate it from visible article body text before displaying it.

## Recommended next actions

1. Confirm the publisher/author name to use consistently.
2. Confirm publication and last-modified dates for each article, or omit dates that cannot be verified.
3. Calculate reading time from article body text.
4. Add Article or BlogPosting JSON-LD using only verified values; validate the JSON-LD syntax and required properties.
5. Keep existing canonical URLs unchanged unless redirects are prepared and tested.
6. Re-run the audit after implementation and perform browser-based validation.

## Limitations

This report does not claim that pages are indexed, that structured data is eligible for rich results, or that performance/accessibility has been tested. It is an inventory of fetched source files only.
