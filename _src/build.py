#!/usr/bin/env python3
"""Phademy foundation build script (zero dependencies, Python 3 standard library only).

What it does
------------
Reads the readable page sources in ``_src/pages/`` plus the shared building
blocks in ``_src/partials/`` and writes the finished HTML pages to exactly the
same paths (URLs) the site uses today. GitHub Pages keeps serving the
generated files as before; this script only runs on a developer's computer.

Usage
-----
    python3 _src/build.py           # regenerate every migrated page
    python3 _src/build.py --check   # report pages that would change, write nothing

Page source format
------------------
Each file in ``_src/pages/`` mirrors its output path and starts with a small
JSON header inside an HTML comment:

    <!--phademy
    {"output": "learn.html", "nav": "learn",
     "scripts": ["consent.js?v=r4", "platform.js?v=r4"],
     "title": "...", "description": "...",
     "canonical": "https://www.phademy.com/learn.html",
     "robots": "index,follow"}
    -->

An optional ``<!--extra-head--> ... <!--/extra-head-->`` block is inserted
into the <head> (used for structured data). In the body, ``{{> name}}``
includes ``_src/partials/name.html``. Placeholders available everywhere:
``{{root}}`` ("" at the top level, "../../" two folders deep, ...),
``{{title}}``, ``{{og_title}}`` (defaults to the title),
``{{description}}``, ``{{canonical}}``, ``{{robots_meta}}``,
``{{extra_head}}``, ``{{scripts}}`` and ``{{current:learn}}`` style markers
that become ``aria-current="page"`` on the active navigation link.

Safety: the script refuses to write outside the repository or to any path
that is not an .html file, and it only rewrites a page when the generated
output actually differs, so running it twice changes nothing the second time.
"""

import html
import json
import os
import re
import sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES_DIR = os.path.join(REPO, "_src", "pages")
PARTIALS_DIR = os.path.join(REPO, "_src", "partials")

FRONT_MATTER = re.compile(r"\A<!--phademy\s*(\{.*?\})\s*-->\n", re.S)
EXTRA_HEAD = re.compile(r"<!--extra-head-->\n(.*?)\n<!--/extra-head-->\n", re.S)
INCLUDE = re.compile(r"\{\{>\s*([a-z0-9-]+)\}\}")
CURRENT = re.compile(r"\{\{current:([a-z]+)\}\}")


def load_partial(name, seen=()):
    if name in seen:
        raise SystemExit("Circular include: " + " -> ".join(seen + (name,)))
    path = os.path.join(PARTIALS_DIR, name + ".html")
    if not os.path.isfile(path):
        raise SystemExit("Missing partial: _src/partials/%s.html" % name)
    with open(path, encoding="utf-8") as fh:
        text = fh.read()
    return INCLUDE.sub(lambda m: load_partial(m.group(1), seen + (name,)).rstrip("\n"), text)


# --- Rebuild round 1 transforms (2026-12-26, Ibrahim's spec) -----------------
# Lessons keep only the chapter teaching the topic/subtopics. Learning
# objectives, common mistakes, examination notes, standalone worked-example
# headings and end-of-lesson questions/answers are removed at build time.
# Introduction, each Example and Chapter Summary become slim rectangular
# collapsible bars labelled only with that word (no "tap to view").
# Every lesson ends with a "Practice this topic" card.

REMOVE_HEADING = re.compile(
    r"^(learning objectives|common mistakes( and .*)?|examination notes|"
    r"(part [a-c]: )?(mixed )?review questions|"
    r"(part [a-c]: )?answers( and explanations)?|answers to .*|"
    r"sample practice questions.*)$", re.I)
INTRO_HEADING = re.compile(r"^introduction$", re.I)
SUMMARY_HEADING = re.compile(r"^(part [a-c]: )?chapter summary( map)?$", re.I)
WORKED_HEADING = re.compile(r"^worked examples?( \(.*\))?$|^worked example:.*$", re.I)
H2_RE = re.compile(r"<h2([^>]*)>(.*?)</h2>", re.S)
EXAMPLE_P_RE = re.compile(r"<p>\s*<strong>\s*Example\b.*?</p>", re.S)


def _text(fragment):
    return " ".join(re.sub(r"<[^>]+>", " ", fragment).split())


def _bare(heading):
    return re.sub(r"^[\d.]+\s*", "", _text(heading)).strip()


def _bar(label, body, element_id=None):
    id_attr = ' id="%s"' % element_id if element_id else ""
    return ('<details class="fold bar"%s><summary><span class="fold-t">%s</span>'
            '<span class="fold-chev" aria-hidden="true">▾</span></summary>'
            '<div class="fold-body">%s</div></details>\n'
            % (id_attr, label, body.strip()))


def _examples_to_bars(body):
    """Wrap each Example chunk in a slim bar; keep any preamble open."""
    starts = [m.start() for m in EXAMPLE_P_RE.finditer(body)]
    if not starts:
        return _bar("Example", body)
    out = [body[:starts[0]]]
    for i, start in enumerate(starts):
        end = starts[i + 1] if i + 1 < len(starts) else len(body)
        out.append(_bar("Example", body[start:end]))
    return "".join(out)


def _inline_examples_to_bars(text):
    """Wrap inline <p><strong>Example…</strong>…</p> + following list/table/
    working block in an Example bar (teaching sections only)."""
    pattern = re.compile(
        r"(<p>\s*<strong>\s*(?:Worked [Ee]xample|Example)\b.*?</p>\s*"
        r"(?:<(ul|ol|table|blockquote)\b.*?</\2>\s*)?"
        r"(?:<div class=\"working\">.*?</div>\s*)?)", re.S)
    return pattern.sub(lambda m: _bar("Example", m.group(1)), text)


def _question_counts():
    counts = {}
    data_dir = os.path.join(REPO, "data", "questions")
    if os.path.isdir(data_dir):
        for name in os.listdir(data_dir):
            if name.endswith(".json") and name != "index.json":
                with open(os.path.join(data_dir, name), encoding="utf-8") as fh:
                    for question in json.load(fh):
                        url = question.get("u", "")
                        counts[url] = counts.get(url, 0) + 1
    return counts


QUESTION_COUNTS = None


def _flatten_fold_bars(text):
    """Round 3: one click must show the worked solution. Existing fold
    cards labelled "Example 2.1 ..." wrap an inline Example chunk that
    the transforms above wrap again, giving Example bars nested inside
    Example bars (and some empty outer bars). Drop empty bars and
    unwrap any bar whose whole body is a single inner bar, keeping the
    inner label ("Example") and any outer id (anchors keep working)."""
    # Strict summaries: tempered so a match can never span past its own
    # </summary> into later bars (a loose .*? here would swallow whole
    # sections between a full bar and a later empty one).
    summary = r'<summary>(?:(?!</summary>).)*</summary>'
    empty = re.compile(
        r'<details class="fold bar"(?: id="[^"]*")?>\s*' + summary +
        r'\s*<div class="fold-body">\s*</div></details>\s*', re.S)
    nested = re.compile(
        r'<details class="fold bar"( id="[^"]*")?>\s*' + summary +
        r'\s*<div class="fold-body">\s*'
        r'(<details class="fold bar">(?:(?!</details>).)*</details>)'
        r'\s*</div></details>', re.S)

    def unwrap(match):
        inner = match.group(2)
        if match.group(1):
            inner = inner.replace('<details class="fold bar">',
                                  '<details class="fold bar"%s>' % match.group(1), 1)
        return inner

    while True:
        new = nested.sub(unwrap, empty.sub("", text))
        if new == text:
            text = new
            break
        text = new

    # Remaining nests: an Example bar whose body starts with an inner
    # Example bar but has more working after it. Keep the outer bar,
    # strip inner bars down to their body content, and label every
    # example bar simply "Example".
    text = re.sub(r'(<span class="fold-t">)Example[^<]*(</span>)',
                  r'\1Example\2', text)
    tag_re = re.compile(r'<details\b[^>]*>|</details>')
    while True:
        stack, spans = [], []
        for match in tag_re.finditer(text):
            if match.group(0).startswith("</"):
                if stack:
                    start, is_fold, depth = stack.pop()
                    if is_fold:
                        spans.append((start, match.end(), depth))
            else:
                is_fold = 'class="fold bar"' in match.group(0)
                depth = sum(1 for _, fold, _ in stack if fold)
                stack.append((match.start(), is_fold, depth))
        # Innermost nested fold bars: inside another fold, no fold inside.
        targets = [(s, e) for s, e, d in spans if d > 0 and not any(
            s < s2 and e2 < e for s2, e2, _ in spans)]
        if not targets:
            break
        for start, end in sorted(targets, reverse=True):
            chunk = text[start:end]
            body = re.search(
                r'</summary>\s*<div class="fold-body">(.*)</div>\s*</details>$',
                chunk, re.S)
            if not body:
                continue
            replacement = body.group(1)
            id_match = re.match(r'<details class="fold bar" id="([^"]+)"', chunk)
            if id_match:
                replacement = '<div id="%s">%s</div>' % (
                    id_match.group(1), replacement)
            text = text[:start] + replacement + text[end:]

    # Flattening can leave several numbered examples merged in one bar
    # (e.g. Examples 2.1 to 2.5). Split such bars so each example gets
    # its own bar again.
    stack, spans = [], []
    for match in tag_re.finditer(text):
        if match.group(0).startswith("</"):
            if stack:
                start, is_fold, depth = stack.pop()
                if is_fold:
                    spans.append((start, match.end(), depth))
        else:
            is_fold = 'class="fold bar"' in match.group(0)
            depth = sum(1 for _, fold, _ in stack if fold)
            stack.append((match.start(), is_fold, depth))
    for start, end, depth in sorted(spans, reverse=True):
        if depth:
            continue
        chunk = text[start:end]
        if '<span class="fold-t">Example</span>' not in chunk:
            continue
        body_match = re.search(
            r'</summary>\s*<div class="fold-body">(.*)</div>\s*</details>$',
            chunk, re.S)
        if not body_match:
            continue
        body = body_match.group(1)
        starts = [m.start() for m in re.finditer(
            r'<p>\s*<strong>\s*(?:Worked [Ee]xample|Example)\b', body)]
        if len(starts) < 2:
            continue
        id_match = re.match(r'<details class="fold bar" id="([^"]+)"', chunk)
        chunks = [body[:starts[1]]] + [
            body[s:starts[i + 1] if i + 1 < len(starts) else len(body)]
            for i, s in enumerate(starts) if i]
        replacement = "".join(
            _bar("Example", part,
                 id_match.group(1) if id_match and i == 0 else None)
            for i, part in enumerate(chunks))
        text = text[:start] + replacement + text[end:]
    return text


def transform_lesson(text, output):
    global QUESTION_COUNTS
    if QUESTION_COUNTS is None:
        QUESTION_COUNTS = _question_counts()

    # Existing fold cards: relabel, drop hints ("tap to view" etc.).
    def relabel(match):
        title = _bare(match.group(1))
        if INTRO_HEADING.match(title):
            label = "Introduction"
        elif re.match(r"worked example", title, re.I):
            label = "Example"
        elif SUMMARY_HEADING.match(title):
            label = "Chapter Summary"
        else:
            label = title
        return ('<summary><span class="fold-t">%s</span>'
                '<span class="fold-chev" aria-hidden="true">▾</span></summary>'
                % label)
    text = re.sub(
        r'<summary><span class="fold-t">(.*?)</span>'
        r'(?:<span class="fold-hint">.*?</span>)?'
        r'<span class="fold-chev"[^>]*>.*?</span></summary>',
        relabel, text, flags=re.S)
    text = text.replace('<details class="fold"', '<details class="fold bar"')

    # Section-level transform over <h2> segments.
    matches = list(H2_RE.finditer(text))
    removed_ids, bar_ids = set(), {}
    segments = []
    for i, match in enumerate(matches):
        start = match.start()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        for boundary in ('<section class="side">', '<section class="card side">'):
            pos = text.find(boundary, match.end())
            if pos != -1:
                end = min(end, pos)
        segments.append((match, start, end))

    for match, start, end in reversed(segments):
        attrs, heading = match.group(1), match.group(2)
        bare = _bare(heading)
        id_match = re.search(r'id="([^"]+)"', attrs)
        element_id = id_match.group(1) if id_match else None
        body = text[match.end():end]
        # Trailing reader/article closers belong outside the segment.
        tail = ""
        tail_match = re.search(r"(\s*</div>\s*</article>.*)$", body, re.S)
        if tail_match and ("side" not in body):
            body, tail = body[:tail_match.start()], tail_match.group(1)
        if REMOVE_HEADING.match(bare):
            if element_id:
                removed_ids.add(element_id)
            # Keep any Example bars inside a removed section (round 2
            # examples sit just before Chapter Summary).
            kept = "".join(re.findall(
                r'<details class="fold bar">.*?</details>\n',
                _inline_examples_to_bars(body), re.S))
            text = text[:start] + kept + tail + text[end:]
        elif INTRO_HEADING.match(bare):
            if element_id:
                bar_ids[element_id] = "Introduction"
            text = text[:start] + _bar("Introduction", body, element_id) + tail + text[end:]
        elif SUMMARY_HEADING.match(bare):
            if element_id:
                bar_ids[element_id] = "Chapter Summary"
            text = text[:start] + _bar("Chapter Summary", body, element_id) + tail + text[end:]
        elif WORKED_HEADING.match(bare):
            if element_id:
                removed_ids.add(element_id)
            if re.match(r"worked example:", bare, re.I):
                replacement = _bar("Example", "<p><strong>%s</strong></p>%s"
                                   % (_text(heading), body))
            else:
                replacement = _examples_to_bars(body)
            text = text[:start] + replacement + tail + text[end:]

    # Inline examples inside teaching sections.
    text = _inline_examples_to_bars(text)

    # <h3>Worked Example …</h3> subsections become Example bars too; the
    # chunk runs to the next heading, bar or side section.
    h3_examples = list(re.finditer(
        r'<h3[^>]*>\s*Worked [Ee]xample.*?</h3>', text, re.S))
    for match in reversed(h3_examples):
        end = len(text)
        for boundary in (r"<h2\b", r"<h3\b", r'<details class="fold bar"',
                         r'<section class="side">', r'<section class="card side">'):
            found = re.search(boundary, text[match.end():])
            if found:
                end = min(end, match.end() + found.start())
        body = text[match.end():end]
        tail = ""
        tail_match = re.search(r"(\s*</div>\s*</article>.*)$", body, re.S)
        if tail_match:
            body, tail = body[:tail_match.start()], tail_match.group(1)
        text = (text[:match.start()] + _bar("Example", body) + tail
                + text[end:])

    # Table of contents: drop removed entries, relabel bars, recount.
    def toc_item(match):
        href, label = match.group(1), _bare(match.group(2))
        if href in removed_ids or REMOVE_HEADING.match(label) \
                or WORKED_HEADING.match(label):
            return ""
        if href in bar_ids:
            return match.group(0).replace(match.group(2), bar_ids[href])
        return match.group(0)
    text = re.sub(r'<li>\s*<a href="#([^"]+)">(.*?)</a>\s*</li>',
                  toc_item, text, flags=re.S)
    toc = re.search(r'(<details class="toc">.*?</details>)', text, re.S)
    if toc:
        count = toc.group(1).count('<a href="#')
        fixed = re.sub(r"On this page \(\d+ sections\)",
                       "On this page (%d sections)" % count, toc.group(1))
        text = text[:toc.start()] + fixed + text[toc.end():]

    # "Practice this topic" card replaces the old practise side-card.
    root = "../" * output.count("/")
    count = QUESTION_COUNTS.get(output, 0)
    if count:
        card = ('<section class="side"><div class="card practice-card">'
                '<h2>Practice this topic</h2>'
                '<p>%d practice question%s on this topic.</p>'
                '<a class="practice-btn" href="%spractise.html">Start practice</a>'
                '</div></section>\n'
                % (count, "s" if count != 1 else "", root))
    else:
        card = ('<section class="side"><div class="card practice-card">'
                '<h2>Practice this topic</h2>'
                '<p>Practice questions for this topic are coming soon.</p>'
                '</div></section>\n')
    practise = re.search(
        r'<section class="side">\s*<div class="card"[^>]*>\s*'
        r'<div class="sec-h">\s*<h2>\s*Practise this topic\s*</h2>.*?</section>',
        text, re.S)
    if practise:
        text = text[:practise.start()] + card + text[practise.end():]
    elif "</article>" in text:
        text = text.replace("</article>", "</article>\n" + card, 1)
    return _flatten_fold_bars(text)


def transform_calculator_shell(text, root):
    """Calculator/tool pages wear the Phademy platform shell: same topbar,
    drawer, footer and bottom nav as Learn pages. Calculator body, IDs and
    JS hooks are untouched; the currency select (#cur) is kept compactly."""
    if 'class="site-header"' not in text:
        return text

    def partial(name):
        rendered = load_partial(name).replace("{{root}}", root)
        return CURRENT.sub(
            lambda m: ' aria-current="page"' if m.group(1) == "calculators" else "",
            rendered)

    topbar = partial("platform-topbar")
    topbar = topbar.replace('data-theme-toggle', 'id="theme" data-theme-toggle')
    topbar = topbar.replace(
        '<a class="iconbtn" href="%ssearch.html"' % root,
        '<select id="cur" class="cur-select" aria-label="Currency"></select>'
        '<a class="iconbtn" href="%ssearch.html"' % root, 1)
    header = ('%s\n<a class="skip" href="#main">Skip to content</a>\n'
              '<header class="hero slim"><div class="wrap">%s</div></header>\n%s\n'
              % (partial("platform-icons"), topbar, partial("platform-drawer")))
    text = re.sub(r'<header class="site-header">.*?</header>\n', header,
                  text, count=1, flags=re.S)
    footer = partial("platform-footer") + "\n" + partial("platform-bnav") + "\n"
    text = re.sub(r'<footer class="footer">.*?</footer>\n', footer,
                  text, count=1, flags=re.S)
    text = text.replace("<main>", '<main id="main">', 1)
    if "platform.js" not in text:
        text = text.replace(
            "</body>",
            '<script src="%sconsent.js?v=r4" defer></script>\n'
            '<script src="%splatform.js?v=r4" defer></script>\n</body>'
            % (root, root), 1)
    return text


def render(source_path):
    with open(source_path, encoding="utf-8") as fh:
        text = fh.read()

    match = FRONT_MATTER.match(text)
    if not match:
        raise SystemExit("No <!--phademy {...} --> header in " + source_path)
    meta = json.loads(match.group(1))
    text = text[match.end():]

    extra_head = ""
    eh = EXTRA_HEAD.search(text)
    if eh:
        extra_head = "  " + eh.group(1).strip() + "\n"
        text = text[:eh.start()] + text[eh.end():]

    output = meta["output"]
    depth = output.count("/")
    root = "../" * depth

    text = INCLUDE.sub(lambda m: load_partial(m.group(1)).rstrip("\n"), text)

    # Cache-bust shared assets on every rebuild round: page meta still
    # carries old ?v= values, and phones kept serving stale CSS/JS
    # against new HTML (round 4 live-vs-preview mismatch). One version
    # for all shared assets, bumped here only.
    scripts = "\n".join(
        '<script src="%s%s" defer></script>' % (
            root, re.sub(r"\?v=[^\"']*$", "?v=r4", s))
        for s in meta.get("scripts", [])
    )
    robots_meta = ""
    if meta.get("robots"):
        robots_meta = '  <meta name="robots" content="%s">\n' % html.escape(meta["robots"], quote=True)

    values = {
        "root": root,
        "title": html.escape(meta.get("title", ""), quote=True),
        "og_title": html.escape(meta.get("og_title") or meta.get("title", ""), quote=True),
        "description": html.escape(meta.get("description", ""), quote=True),
        "canonical": html.escape(meta.get("canonical", ""), quote=True),
        "robots_meta": robots_meta,
        "extra_head": extra_head,
        "scripts": scripts,
    }
    for key, value in values.items():
        text = text.replace("{{%s}}" % key, value)

    nav = meta.get("nav")
    text = CURRENT.sub(
        lambda m: ' aria-current="page"' if m.group(1) == nav else "", text
    )

    if output.startswith("learn/") and not output.endswith("index.html"):
        text = transform_lesson(text, output)
    text = transform_calculator_shell(text, root)

    leftover = re.findall(r"\{\{[^}]+\}\}", text)
    if leftover:
        raise SystemExit("Unresolved placeholders %s in %s" % (leftover, source_path))

    if not text.endswith("\n"):
        text += "\n"
    return output, text


def main(argv):
    check_only = "--check" in argv
    sources = []
    for dirpath, _dirs, files in os.walk(PAGES_DIR):
        for name in sorted(files):
            if name.endswith(".html"):
                sources.append(os.path.join(dirpath, name))
    sources.sort()

    changed, unchanged = [], []
    for source in sources:
        output, rendered = render(source)
        if not output.endswith(".html") or output.startswith("/") or ".." in output.split("/"):
            raise SystemExit("Refusing unsafe output path: " + output)
        target = os.path.join(REPO, output)
        if os.path.commonpath([REPO, target]) != REPO:
            raise SystemExit("Refusing to write outside the repository: " + output)
        current = None
        if os.path.isfile(target):
            with open(target, encoding="utf-8") as fh:
                current = fh.read()
        if current == rendered:
            unchanged.append(output)
        else:
            changed.append(output)
            if not check_only:
                os.makedirs(os.path.dirname(target), exist_ok=True)
                with open(target, "w", encoding="utf-8") as fh:
                    fh.write(rendered)

    verb = "would change" if check_only else "regenerated"
    for output in changed:
        print("%s: %s" % (verb, output))
    print("%d page(s) %s, %d already up to date." % (len(changed), verb, len(unchanged)))
    return 1 if (check_only and changed) else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
