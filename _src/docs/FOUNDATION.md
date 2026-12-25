# Phademy foundation: how the site is put together now

This document explains, in plain language, the first step of rebuilding
Phademy's foundations so it can grow from SS1–SS3 lessons and calculators
into a student- and community-friendly platform that also reaches university
level. Nothing here changes any page address (URL), and nothing goes live
until the owner approves it.

## What was wrong

Phademy grew in two phases, and both are still visible in the code:

- **Phase 1** was calculators, originally under a different design
  ("Toolora"). Those pages use `phademy.css` and `phademy.js` (82 pages).
- **Phase 2** added the student platform — lessons, practise, library,
  planner. Those pages use `platform.css` and `platform.js` (114 pages).

Every one of the 196 pages was a finished, squeezed-down (minified) HTML
file with the menu, footer and design copied into it by hand. Changing the
menu meant editing 196 files, and missing a few made pages look different
from each other — which is why calculator pages and lesson pages felt like
two different products. Two old files, `toolora.css` and `toolora.js`, are
no longer used by any page at all.

## The new structure

Think of it like a printing press instead of hand-copying every page:

- `_src/partials/` — the shared building blocks, written once:
  the page head (title/meta for Google), the icon set, the top menu bar,
  the slide-in menu, the footer and the bottom navigation for platform
  pages; and the head, header and footer for calculator pages.
- `_src/pages/` — one readable source file per page, in the same folder
  shape as the live site. Each starts with a small header (title,
  description, web address, which menu item is active, which scripts the
  page needs) and then contains only that page's own content, pulling in
  the shared blocks with lines like `{{> platform-topbar}}`.
- `_src/build.py` — a small build script using only Python's standard
  library (nothing to install). It combines sources + shared blocks and
  writes the finished HTML pages to exactly the same paths as today.

GitHub Pages keeps working exactly as before, because the generated HTML
files are still committed to the repository. The build script only runs on
a developer's computer, never on the live site.

### How to build

```
python3 _src/build.py           # regenerate every migrated page
python3 _src/build.py --check   # report what would change, write nothing
```

Running it twice changes nothing the second time, and it refuses to write
outside the repository or to anything that is not an `.html` file.

## The migration (done)

Nine pages covering every page type were migrated first as a pilot,
rather than rewriting all 196 at once:

| Page | Type |
| --- | --- |
| `index.html` | Home |
| `learn.html` | Platform index |
| `practise.html` | Platform + CBT script |
| `calculators.html` | Platform index of calculators |
| `learn/chemistry/index.html` | Subject index (two folders deep) |
| `learn/chemistry/chapter-11-….html` | Lesson page |
| `about.html`, `contact.html` | Plain pages on the calculator shell |
| `mole-calculator.html` | Calculator page (logic lives in `phademy.js`) |

Each generated page keeps its URL, title, description, canonical address,
social-sharing tags, main content, links and interactive behaviour (theme
toggle, menu drawer, search form, calculator form). The visible differences
are only formatting of the underlying code, plus three fixes:

1. **Clipped hero subtitle** — on platform pages the first card overlapped
   the coloured header by more than the space reserved, cutting off the
   bottom of the subtitle. Fixed in `platform.css` (`.hero.slim` now
   reserves enough room), which helps every platform page, migrated or not.
2. **Unreadable eyebrow labels** — small labels like "About Phademy" were
   white text on a near-white pill. Fixed in `phademy.css` with a readable
   teal treatment (plus a dark-mode variant); labels inside a coloured
   hero keep the white style.
3. **About page wording** — it described Phademy as a calculator "toolbox".
   It now describes the student platform, and the calculator footer tagline
   matches the platform one ("Learn. Practise. Prepare. Progress.").

Migrated platform pages load `platform.css?v=b7` and calculator-shell pages
load `phademy.css?v=foundation1` so browsers fetch the fixed styles instead
of a cached copy.

The remaining 187 pages then migrated in two batches, each checked the
same way as the pilot (visible text, links, ids, titles and addresses
compared page by page against the originals):

1. **Platform pages** (108: library, planner, search, account, subject
   indexes, all lessons). The only content change: the three oldest
   chemistry lessons (chapters 1–3) were on older `b5` scripts and their
   footer was missing the standard disclaimer; both are now standard.
   (An earlier draft of this document said two of those lessons were
   missing the slide-in menu; they were not — the menu was present, just
   in an older format.)
2. **Calculator-shell pages** (79: all calculators, the
   maths/physics/chemistry tool indexes, privacy, terms, 404). The footer
   tagline now matches the student platform on every page, and
   `chemistry.html` gained the standard footer links (its footer was
   truncated and its "Physics" link pointed at the chemistry page).

**All 196 pages are now generated from `_src/pages/` + `_src/partials/`.**
The unused `toolora.css`/`toolora.js` have been deleted (verified: no
page, script or config referenced them). The next design step is merging
the two design systems into one so calculator pages get the same
navigation as lesson pages.

## How university content will fit

The source folders can mirror the structure students think in:

```
_src/pages/
  learn/                 SS1–SS3 subjects (today)
  university/
    science/             Faculty
      computer-science/  Department
        100/             Year (100–500)
          mth101-….html  Course topics
    engineering/
      …
```

Because each course topic is just a readable source file using the same
lesson template (shared header, footer, navigation), adding a faculty or
course means adding content files — not copying design code. The first
faculties planned are **Science** and **Engineering**. Calculator pages can
be linked from the courses that need them, the same way lessons already
link to related calculators.

## What still needs a backend later

GitHub Pages serves fixed files only, so anything that must remember a
student across devices needs a separate service added alongside it:

- student accounts and sign-in (today `account.html` is a placeholder and
  progress/planner data lives only in the visitor's browser storage);
- synced progress, streaks and planner data;
- community features: discussion under lessons/courses, study groups, Q&A,
  and moderation tools for them;
- an AI study helper.

The foundation above does not block any of that: the same generated pages
can later talk to a backend service from the browser.

## Honest risks

- **Search engines (SEO):** page addresses, titles, descriptions and
  canonical tags are preserved exactly, and the sitemap/robots files are
  untouched. The About page title/description changed on purpose (it now
  describes the student platform). Generated pages are larger files than
  the minified originals because the code is readable; if page weight ever
  matters, a minify step can be added to the build without changing the
  sources.
- **Service worker / app install:** `sw.js` does not cache pages for
  offline use; it clears old caches and always fetches fresh copies, so
  regenerated pages will be picked up normally. The style-version bumps
  above handle browser CSS caching for the pilot pages.
- **Calculator coupling:** calculator pages are shells — the real logic,
  tool list and form building live in the 390 KB `phademy.js`, keyed by
  each page's `data-slug`. Migrating a calculator page's shell is safe,
  but splitting `phademy.js` into per-calculator modules is a separate,
  later job and must be done carefully so no calculator breaks.
- **Two design systems remain for now.** The pilot proves the template
  approach on both shells; unifying the look (same navigation everywhere,
  one stylesheet) is the next design step, not part of this change.
- **Content is still hand-written HTML** inside the page sources. That is
  fine for now; a friendlier authoring format for lessons can come later
  without changing URLs.

## Lesson order

Lessons follow textbook topic order (Subject -> Topic areas -> Lessons),
not SS1-SS3 classes. See TOPICS.md; topic lists live in _src/topics/.

## Collapsible lesson cards

Introductions and worked examples sit in tappable cards so the lesson page
stays clean: the student sees the title row with a down-arrow and taps to
expand. Use the shared component (styles in platform.css) in lesson sources:

```html
<details class="fold" id="introduction">
  <summary><span class="fold-t">20.1 Introduction</span><span class="fold-hint">Tap to read the introduction</span><span class="fold-chev" aria-hidden="true">▾</span></summary>
  <div class="fold-body">
    ...introduction paragraphs...
  </div>
</details>

<details class="fold">
  <summary><span class="fold-t">Worked example 20.1</span><span class="fold-hint">Average rate from gas volume</span><span class="fold-chev" aria-hidden="true">▾</span></summary>
  <div class="fold-body">
    ...question and working...
  </div>
</details>
```

Rules: main teaching text stays open; only the introduction and each worked
example are folded. Keep the section id on the `<details>` element so table
of contents and search anchors still land on the card. It is native
`<details>/<summary>`, so it works without JavaScript, with keyboard and
screen readers, and in dark mode (theme variables only).

## Worked-example working layout

Never write a calculation everything on one straight line. Inside each
worked-example card, lay the working out step by step, textbook style:
formula first, then substitution (with units), then simplification, final
answer boxed. One step per line:

```html
<div class="working">
  <span class="step">Average rate</span>
  <span class="step cont">= <span class="frac"><span class="num">volume of gas collected</span><span class="den">time taken</span></span></span>
  <span class="step cont">= <span class="frac"><span class="num">36 cm<sup>3</sup></span><span class="den">30 s</span></span></span>
  <span class="step cont ans">= <strong>1.2 cm<sup>3</sup> s<sup>−1</sup></strong></span>
</div>
```

Rules: `.step` = first line of a calculation, `.step.cont` = continuation
lines starting with `=`, `≡` or `≈`, `.step.ans` = final answer (boxed).
Use `.frac` with `.num`/`.den` for stacked fractions instead of `a/b`.
Short explanations inside the working use `<span class="note">`. Carry units
through every line. Styles live in platform.css (`.working` block).
