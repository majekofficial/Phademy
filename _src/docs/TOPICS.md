# Lesson order: textbook topics, not class levels

Ibrahim's decision (2026-12-24): Phademy lessons should follow **textbook
topic order**, not SS1/SS2/SS3 class levels. He will share the topic lists
himself. Class level and exam stay as small tags/filters on lessons only.

## The new structure

```
Subject  ->  Topic areas  ->  Lessons (textbook order)
                              tags: SS1/SS2/SS3 · WAEC · NECO · UTME
```

Example: Mathematics -> Number and Algebra -> Number Bases (tag: SS1).

## Where Ibrahim's topic lists go

One file per subject in `_src/topics/`:

- `_src/topics/mathematics.json` (provisional, awaiting Ibrahim's list)
- `_src/topics/chemistry-textbook-order.json` (applied)
- `_src/topics/physics-textbook-order.json` (applied)
- `_src/topics/biology-textbook-order.json` (applied)
- (add `english.json` the same way when his list arrives)

Each file lists topic areas in order, and lessons inside each area in
order. A lesson entry looks like:

```json
{"title": "Number Bases", "file": "chapter-1-number-bases.html",
 "level": "SS1", "exams": ["WAEC", "NECO", "UTME"],
 "blurb": "Binary, octal and hexadecimal"}
```

- `"file": null` = planned topic, shown marked "Planned", not a link.
- Reordering topics = moving lines in the JSON. Lesson files and web
  addresses never change, so Google links and bookmarks keep working.
- After editing a topics file, regenerate the subject hub and the site:

```
python3 _src/build_subject_indexes.py
python3 _src/build.py
```

## Current state

Chemistry, Physics and Biology hubs now follow Ibrahim's textbook order
(applied 2026-12-24): Chemistry Book One–Three (36 topics, all live),
Physics Book One–Three (41 topics; 1–4 live, rest planned in order),
Biology Chapters One to Twenty-Five + Practical (all live). Partial
topics link to their section inside combined lessons. Lesson URLs were
kept unchanged throughout.

Mathematics still uses the provisional topic order until Ibrahim's list
arrives; English still uses the old SS1/SS2/SS3 sections for the same
reason. Converting either is an index-page change only.
