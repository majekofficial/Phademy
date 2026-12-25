#!/usr/bin/env python3
"""Regenerate sitemap.xml from the real, indexable pages in the repo.

Usage: python3 _src/build_sitemap.py

Includes every .html page except noindex pages (404, account, search)
and anything under _src/ or data/. Each URL is the page's own canonical
link, and lastmod is the date the file last changed in git.
"""
import datetime
import os
import re
import subprocess

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main():
    pages = []
    for dirpath, dirnames, files in os.walk(REPO):
        dirnames[:] = [d for d in dirnames if d not in (".git", "_src", "data")]
        for name in files:
            if name.endswith(".html"):
                pages.append(os.path.relpath(os.path.join(dirpath, name), REPO))

    urls = []
    for page in sorted(pages):
        with open(os.path.join(REPO, page), encoding="utf-8", errors="ignore") as fh:
            head = fh.read()
        if re.search(r'<meta name="robots" content="[^"]*noindex', head):
            continue
        canonical = re.search(r'<link rel="canonical" href="([^"]*)"', head).group(1)
        date = subprocess.run(
            ["git", "log", "-1", "--format=%cs", "--", page],
            cwd=REPO, capture_output=True, text=True,
        ).stdout.strip() or datetime.date.today().isoformat()
        urls.append((canonical, date, page))

    urls.sort(key=lambda item: (item[2] != "index.html", item[0]))
    lines = [
        "<?xml version='1.0' encoding='utf-8'?>",
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for url, date, _page in urls:
        lines.append("<url><loc>%s</loc><lastmod>%s</lastmod></url>" % (url, date))
    lines.append("</urlset>")
    with open(os.path.join(REPO, "sitemap.xml"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")
    print("%d urls written to sitemap.xml" % len(urls))


if __name__ == "__main__":
    main()
