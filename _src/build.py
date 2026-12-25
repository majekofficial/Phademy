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
     "scripts": ["consent.js?v=b6", "platform.js?v=b6"],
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

    scripts = "\n".join(
        '<script src="%s%s" defer></script>' % (root, s) for s in meta.get("scripts", [])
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
