#!/usr/bin/env python3
"""Generate subject hub pages from topic lists in _src/topics/*.json.

Phademy lessons are organised by textbook topic order, not SS1-SS3 classes:
Subject -> Topic areas -> Lessons. Class level and exams are small tags on
each lesson. To change the order, edit _src/topics/<subject>.json (this is
where Ibrahim's textbook topic lists go), then run:

    python3 _src/build_subject_indexes.py
    python3 _src/build.py

Lesson files and URLs never change when topics are reordered.
"""
import html, json, os, re, sys

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOPICS = os.path.join(REPO, "_src", "topics")

def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")

def lesson_title(slug, fname):
    path = os.path.join(REPO, "_src", "pages", "learn", slug, fname)
    if os.path.isfile(path):
        m = re.search(r"<h1>(.*?)</h1>", open(path, encoding="utf-8").read(), re.S)
        if m:
            return re.sub(r"<[^>]+>", "", m.group(1)).strip()
    return fname

def normalize(d):
    """Accept Ibrahim's textbook format (topics + extras) as well as areas."""
    if "areas" in d:
        return d
    slug = d["slug"]
    areas = []
    def entry(t):
        files = t.get("existing") or []
        anchors = t.get("anchors") or {}
        also = [{"file": f, "anchor": anchors.get(f, ""), "label": lesson_title(slug, f)}
                for f in files[1:]]
        return {"n": t.get("n", ""), "title": t["title"],
                "file": files[0] if files else None,
                "anchor": anchors.get(files[0], "") if files else "",
                "also": also, "level": t.get("level", ""),
                "exams": t.get("exams", ["WAEC", "NECO", "UTME"]),
                "blurb": t.get("blurb") or ", ".join(t.get("subtopics", [])[:4])}
    for book in ["Book One", "Book Two", "Book Three"]:
        lessons = [entry(t) for t in d["topics"] if t.get("book") == book]
        if lessons:
            areas.append({"name": book, "lessons": lessons})
    if not areas and d.get("topics"):
        # Subjects with no book divisions (e.g. Biology chapters 1-25).
        areas.append({"name": d.get("area_name", "Textbook chapters"),
                      "lessons": [entry(t) for t in d["topics"]]})
    for extra in d.get("extras", []):
        areas.append({"name": "Practicals", "lessons": [entry(extra)]})
    d = dict(d); d["areas"] = areas
    return d

def render(d):
    d = normalize(d)
    subject, slug, icon = d["subject"], d["slug"], d["icon"]
    total = sum(len(a["lessons"]) for a in d["areas"])
    live = sum(1 for a in d["areas"] for l in a["lessons"] if l.get("file"))
    meta = {"output": f"learn/{slug}/index.html", "nav": "learn",
            "scripts": ["consent.js?v=r4", "platform.js?v=r4"],
            "title": f"{subject} Notes by Topic: Lessons and Review Questions | Phademy",
            "description": d["description"],
            "canonical": f"https://www.phademy.com/learn/{slug}/index.html",
            "robots": "index,follow"}
    ld = {"@context": "https://schema.org", "@type": "Course",
          "name": f"{subject} lessons by topic", "description": d["description"],
          "url": meta["canonical"],
          "provider": {"@type": "Organization", "name": "Progress Hub Academy (Phademy)",
                       "url": "https://www.phademy.com/"}}
    out = ["<!--phademy", json.dumps(meta, indent=1), "-->",
           "<!--extra-head-->",
           '<script type="application/ld+json">' + json.dumps(ld) + "</script>",
           "<!--/extra-head-->", "{{> platform-head}}",
           '<body data-page="subject">', "{{> platform-icons}}",
           '<a class="skip" href="#main">Skip to content</a><div id="rp"></div>',
           '<header class="hero slim">', '  <div class="wrap">', "{{> platform-topbar}}",
           '    <div class="ph">', '      <div class="crumbs">',
           f'        <a href="../../index.html">Home</a> / <a href="../../learn.html">Learn</a> / {subject}',
           '      </div>', f'      <h1>{subject} by topic</h1>', f'      <p>{d["blurb"]}</p>',
           '    </div>', '  </div>', '</header>', "{{> platform-drawer}}",
           '<main id="main">', '  <div class="wrap stack pull">',
           '    <section class="card copy">',
           '      <p style="margin:0">' + d.get("intro", f'Lessons follow <strong>textbook topic order</strong>, not class levels. Class (SS1–SS3) is shown as a small tag on each lesson. <strong>{live} lessons are live now</strong>; the topic map below shows what is planned next. Planned topics are marked and are not links yet.') + '</p>',
           '    </section>']
    for area in d["areas"]:
        aid = slugify(area["name"])
        live_area = sum(1 for l in area["lessons"] if l.get("file"))
        tag = f'{live_area} of {len(area["lessons"])} lessons live' if live_area else f'{len(area["lessons"])} topics planned'
        out += [f'    <section class="card" aria-labelledby="{aid}">', '      <div class="sec-h">',
                f'        <h2 id="{aid}">{area["name"]}</h2>', f'        <span class="tag">{tag}</span>', '      </div>']
        for i, l in enumerate(area["lessons"], 1):
            # Rebuild round 3 (2026-12-26): compact chapter card. Title,
            # slim tags and Read stay visible; chapter content (subtopics
            # and "Also in" links) hides in a "View content" bar, same
            # style as the Example/Introduction bars in lessons.
            tags = " · ".join(x for x in [l.get("level", "")] + l.get("exams", []) if x)
            num = l.get("n", i)
            content = ""
            if l.get("blurb") or l.get("also"):
                body = ""
                if l.get("blurb"):
                    body += f'<p>{html.escape(l["blurb"], quote=False)}</p>'
                if l.get("also"):
                    also = " · ".join(
                        f'<a href="{a["file"] + ("#" + a["anchor"] if a.get("anchor") else "")}">{html.escape(a["label"], quote=False)}</a>'
                        for a in l["also"])
                    body += f'<p class="also">Also in: {also}</p>'
                content = ('<details class="fold bar view-content"><summary>'
                           '<span class="fold-t">View content</span>'
                           '<span class="fold-chev" aria-hidden="true">▾</span>'
                           f'</summary><div class="fold-body">{body}</div></details>')
            tags_html = f'<p class="ch-tags">{tags}</p>' if tags else ""
            if l.get("file"):
                href = l["file"] + ("#" + l["anchor"] if l.get("anchor") else "")
                out.append(
                    f'      <div class="row chapter" data-u="learn/{slug}/{l["file"]}">'
                    f'<span class="num">{num}</span><div class="ch-main">'
                    f'<div class="ch-top"><strong><a href="{href}">'
                    f'{html.escape(l["title"], quote=False)}</a></strong>'
                    f'<a class="tag read" href="{href}">Read</a></div>'
                    f'{tags_html}{content}</div></div>')
            else:
                out.append(
                    f'      <div class="row chapter planned">'
                    f'<span class="num">{num}</span><div class="ch-main">'
                    f'<div class="ch-top"><strong>'
                    f'{html.escape(l["title"], quote=False)}</strong>'
                    f'<span class="tag soon">Planned</span></div>'
                    f'{tags_html}{content}</div></div>')
        out.append('    </section>')
    calc = {"mathematics": ("mathematics.html", "Mathematics calculators"),
            "physics": ("physics.html", "Physics calculators"),
            "chemistry": ("chemistry.html", "Chemistry calculators")}.get(slug, ("calculators.html", "Calculators"))
    out += ['    <section class="card">', '      <div class="sec-h">',
            f'        <h2>Practise {subject}</h2>', '        <span class="tag soon">' + d.get("practise_tag", "Coming soon") + '</span>', '      </div>',
            '      <p class="copy" style="margin:0;color:var(--muted)">' + d.get("practise_text", "Topic quizzes and CBT for this subject are being built. Each live lesson already ends with review questions and worked answers you can use now.") + '</p>', '    </section>',
            '    <section class="card">', '      <div class="sec-h">', f'        <h2>{subject} calculators</h2>', '      </div>',
            f'      <a class="row" href="../../{calc[0]}"><span class="ic"><svg class="i" aria-hidden="true"><use href="#{icon}"/></svg></span><div><strong>{calc[1]}</strong><small>Step-by-step working for the topics above.</small></div><svg class="i chev" aria-hidden="true"><use href="#chev"/></svg></a>',
            '    </section>', '  </div>', "{{> platform-footer}}", '</main>', "{{> platform-bnav}}", "{{scripts}}", '</body>', '</html>', '']
    return "\n".join(out)

def main():
    check = "--check" in sys.argv
    changed = 0
    for name in sorted(os.listdir(TOPICS)):
        if not name.endswith(".json"):
            continue
        d = json.load(open(os.path.join(TOPICS, name), encoding="utf-8"))
        path = os.path.join(REPO, "_src", "pages", "learn", d["slug"], "index.html")
        text = render(d)
        old = open(path, encoding="utf-8").read() if os.path.isfile(path) else None
        if old != text:
            changed += 1
            if not check:
                os.makedirs(os.path.dirname(path), exist_ok=True)
                open(path, "w", encoding="utf-8").write(text)
            print(("would update " if check else "updated ") + os.path.relpath(path, REPO))
    print(f"{changed} subject hub(s) {'would change' if check else 'updated'}")
    return 1 if check and changed else 0

if __name__ == "__main__":
    sys.exit(main())
