# Chemistry topics mapping (APPLIED 2026-12-24)

Source: Ibrahim's scanned textbook contents (Book One topics 1–9, Book Two 10–26,
Book Three 27–36, plus Practicals). Full ordered list with subtopics:
`_src/topics/chemistry-textbook-order.json`. Ibrahim approved applying the order;
the Chemistry hub now follows it (see "Applied" below).

## Summary

- Textbook topics: **36** (+ Practicals).
- Already have a full lesson match: **21**. Partial match (topic is inside a
  combined lesson, or the existing lesson is a shallower/earlier treatment): **13**.
- Missing (no lesson): **2** — Phosphorus and Its Compounds (22),
  Chemistry of Earth & Space (36).
- Extra on the site: no orphan lessons — all 34 existing chapters map into his
  list. The site splits some textbook topics into two chapters (e.g.
  Electrolysis + Electrochemical Cells = his topic 25; Volumetric + Qualitative
  = his topic 27) and adds examination-skills material in chapter 34.

## Partial matches worth splitting or deepening later

Carbon and Its Compounds (8, inside Non-Metals II), Industrial Chemistry (9,
inside ch.34), Hydrogen (17) and Oxygen (18) (inside Water/Air chapters),
Halogens (19), Nitrogen (20), Sulphur (21), Silicon (23) (inside combined
Non-Metals chapters), Hydrocarbons and Crude Oil (28, inside Polymers and
Petroleum), Ethical/Legal/Social Issues (32, touched in ch.33/34), Orbitals
and Electronic Structure (33, deeper repeat of Atomic Structure), Nuclear
Chemistry (34, half of ch.33), Chemical Bonding (35, deeper repeat of ch.7).

Note the textbook itself revisits topics at greater depth (Atomic Structure
at 5 and 33; Chemical Combination at 5, Chemical Bonding at 35) — this fits
Phademy's "one topic, growing depth" plan: keep one lesson, add depth sections,
rather than duplicate chapters.

## Order differences (biggest moves)

- Periodic Table: textbook 10, site chapter 6.
- Rates / Energy / Equilibrium: textbook 11–13 (early Book Two), site 20/19/21.
- Mass and Volume (mole/stoichiometry): textbook 14, site 11–12.
- Water/Solution/Solubility: textbook 15, site 9–10.
- Air, Hydrogen, Oxygen, Halogens, Nitrogen, Sulphur: textbook 16–21,
  site scattered at 8, 9, 22, 23.
- Volumetric/Qualitative Analysis: textbook 27 (Book Three), site 15 and 26.
- Metals: textbook 29–30, site 24–25. Organic 1/2: textbook 26/31, site 27–32.

## Recommended apply plan

1. **Reorder the Chemistry hub only** into Book One / Book Two / Book Three
   topic order (his 1–36), displaying his topic numbers and titles, linking to
   the existing lesson files. Keep every URL exactly as it is.
2. **Do not renumber/rename chapter files or URLs.** Renumbering would change
   30+ URLs, break any Google indexing/bookmarks/backlinks, and force redirects
   for zero student benefit. Display order and numbers can change freely;
   addresses should not. (Lesson pages can show his topic number, e.g.
   "Topic 11 · Rates of Chemical Reactions", while the file stays chapter-20.)
3. Update prev/next lesson links to follow his order.
4. Write the 2 missing lessons (Phosphorus; Earth & Space), then split/deepen
   partial topics in his order as writing batches.
5. Keep SS1–SS3/WAEC/UTME as small tags on lessons, not the structure.

## Applied (2026-12-24)

- Chemistry hub (`learn/chemistry/index.html`) regenerated from
  `_src/topics/chemistry-textbook-order.json` by `_src/build_subject_indexes.py`:
  Book One (1–9), Book Two (10–26), Book Three (27–36), then Practicals,
  with Ibrahim's topic numbers/titles and small SS/WAEC/NECO/UTME tags.
- All existing lesson URLs unchanged (verified: URL list before/after differs
  only by the two new lessons). Prev/next pager links now follow his order
  across the 36 lessons.
- Partial topics link to the relevant section anchor inside the combined
  lesson (e.g. Carbon → Non-Metals II #carbon-and-its-allotropes; Nitrogen and
  Sulphur → their sections in Non-Metals I; Silicon → #silicon-and-phosphorus).
  Topics taught in two lessons show the second lesson as an "Also in:" link.
- Missing lessons written in house style (Ch.1–2 voice, collapsible
  introduction/worked examples, step-by-step working, summary + key terms):
  Topic 22 Phosphorus and Its Compounds
  (`learn/chemistry/topic-22-phosphorus-and-its-compounds.html`) and
  Topic 36 Chemistry of Earth & Space
  (`learn/chemistry/topic-36-chemistry-of-earth-and-space.html`).
- Search gained 56 entries (new lessons, their sections, and all 36 topic
  titles); sitemap regenerated (204 URLs).
- Still to deepen later: the 13 partial topics, in his order.
