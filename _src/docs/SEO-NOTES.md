# Phademy search indexing — what we found and fixed

## Short version

There is no single "block Google" switch in the code. `robots.txt` allows
everyone, canonicals point to `https://www.phademy.com/...`, titles and
descriptions are unique on all 205 pages, internal links are healthy
(every page reachable within 2 clicks of home, no broken links, no orphan
pages except the 404), and the sitemap's 202 URLs all match real,
indexable pages.

So the deindexing is most likely a trust/authority and discovery problem,
not a code block:

1. **New domain, low authority.** Phademy is young and probably has few
   links from other websites. Google often indexes a new site, then drops
   most pages to "crawled — currently not indexed" until the site earns
   more trust. This is the most common reason and matches "indexed at
   first, then gone weeks later".
2. **Many pages published at once.** Around 200 calculator/lesson pages
   with similar layouts appeared in a short period (November 2026 dates in
   the old sitemap). Google rations crawling on new sites and keeps only
   the pages it judges most valuable.
3. **www vs non-www confusion.** The site's canonical home is
   `www.phademy.com` (see `CNAME`). If Search Console was verified for
   `phademy.com` only, or the bare domain does not redirect to `www`,
   Google may split signals between two versions.
4. **Duplicate public copies (fixed now, see below).** Working files were
   sitting where GitHub Pages would publish them as extra public pages.

## Fixed in code (branch `foundation-templates`)

- **Source files no longer publish.** `src/` is now `_src/` — GitHub Pages
  (Jekyll) does not serve folders starting with an underscore, so the 205
  readable page sources and partials will not become duplicate public
  pages. `FOUNDATION.md`, `TOPICS.md`, the sample lessons, `DEPLOY.md`
  and `GO-LIVE-GUIDE.md` moved into `_src/docs/` for the same reason
  (Jekyll turns loose `.md` files into public web pages; `DEPLOY.md` and
  `GO-LIVE-GUIDE.md` were already public this way). Build commands are now
  `python3 _src/build.py` etc.
- **Sitemap regenerated** from the real indexable pages
  (`python3 _src/build_sitemap.py`): 202 URLs, no noindex pages
  (404/account/search excluded), every URL matches its page's canonical,
  `lastmod` refreshed. Note: all dates show the template-migration date
  because every page genuinely changed then — do not fake newer dates
  later; Google ignores lastmod it does not trust.
- **404 page canonical fixed** — it pointed at the About page; it now
  points at itself (it stays `noindex`, as it should).
- **Robots meta added** to About, Contact, Privacy and Terms
  (`index,follow`; they had none, which was harmless but inconsistent),
  and their very short descriptions were lengthened.
- **Structured data added** to the 17 hub/info/subject pages that had none
  (Learn, Library, Practise, Calculators, subject tool pages, About,
  Contact, Privacy, Terms, Planner). All structured data on the site
  parses as valid JSON.
- **Orphaned Toolora icons removed** (no page referenced them).

Checked and already fine: unique titles/descriptions (0 duplicates),
one self-canonical per page, complete Open Graph tags, no
`http://` or bare-domain URLs anywhere in the code, no exact duplicate
page content, calculator pages are substantial (median ~2,300 words),
lesson pages likewise.

## What only Ibrahim can do — Google Search Console

Do these in order; they tell us the real reason instead of guessing.

1. **Verify both properties.** In Search Console add a Domain property
   for `phademy.com` (covers www and non-www, http and https) and check
   the `https://www.phademy.com/` URL-prefix property too. Confirm in
   GitHub Pages settings that "Enforce HTTPS" is on, and that typing
   `phademy.com` (no www) redirects to `www.phademy.com`.
2. **Read the Pages report** (Indexing → Pages) and note the exact
   reasons and counts: "Crawled — currently not indexed" (trust/quality),
   "Duplicate without user-selected canonical" (www/non-www or .html
   duplication), "Soft 404", "Excluded by noindex", "Alternate page with
   proper canonical tag". Also check Security & Manual Actions — a manual
   action or security issue would explain a sudden full drop.
3. **Submit the sitemap** (`https://www.phademy.com/sitemap.xml`) under
   Sitemaps, then use URL Inspection → "Request indexing" for the
   homepage and 5–10 most important pages (Learn, Calculators, top
   lessons). Do not request all 202; Google ignores bulk requests.
4. **Earn a few real links** — school/teacher WhatsApp and Facebook
   groups, Nigerian education blogs/forums, YouTube descriptions. For a
   new domain this moves indexing more than any code change.
5. Re-check the Pages report after 2–4 weeks; indexing recovery on a new
   domain is gradual, not instant.
