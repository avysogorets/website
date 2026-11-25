Visit [artem.vysogorets.org](https://artem.vysogorets.org)!

## How this site is built

The HTML pages at the top level of this repo are **generated** by `build.py`; the
nginx server keeps serving them exactly as before. Edit the sources in `src/` and rebuild:

```bash
pip install -r requirements.txt   # once: jinja2, markdown, pyyaml
python3 build.py                  # regenerate the site in place
python3 build.py --preview        # browsable copy in _preview/ (includes drafts)
```

Each generated page starts with a comment naming its source file.

```
src/
  site.yml              navigation, social links, analytics id, blog section order
  publications.yml      the publications list
  pages/                one file per page, same path as the output
                        (src/pages/blog/algorithms/etudes.html -> blog/algorithms/etudes.html)
  brainteasers/         one Markdown file per brainteaser
  templates/            page layouts (Jinja2)
style.css, site.js      shared styles and behaviour (hand-written, not generated)
```

### Adding a brainteaser

Create a file in `src/brainteasers/<section>/`, e.g. `src/brainteasers/logic/11-bridge.md`:

```markdown
---
title: Crossing the bridge
---
Four people need to cross a bridge at night... with \(n\) people...

## Solution

Send the two fastest first... \[T = a + 3b + d\] ∎
```

- Problems are numbered automatically in filename order; the part after the number
  (`bridge`) is the link anchor: `/blog/mathematics/brainteasers#bridge`.
- Leave out `## Solution` and the page shows "No solution posted yet".
- Math uses `\( ... \)` inline and `\[ ... \]` for display, exactly as before. Markdown
  never touches what's inside them, so `_` and `*` in formulas are safe.
- `∎` renders as the end-of-proof square.
- Link to another problem with `[text](#cycles)`; add a figure with
  `![description](/blog/imgs/pic.webp){: .figure-float }`.
- Sections and their order are in `src/brainteasers/sections.yml`.

### Adding a note or page

Add `src/pages/blog/<topic>/<name>.md` (or `.html`) with front matter:

```yaml
---
title: Linear Algebra
layout: note           # note = contents sidebar + reading layout
section: Mathematics   # puts it on /blog under this heading
order: 4               # position within the section
math: true             # load MathJax
code: true             # load syntax highlighting (optional)
draft: true            # optional: not published, but visible in --preview. Add
                       # `listed: true` to show its title on /blog as a locked "Coming soon" chip.
---
```

The contents sidebar is built from the `<h2 id="...">` headings (in Markdown:
`## Heading {: #anchor }`). Collapsible proofs are plain
`<details><summary>Proof.</summary> ... </details>`. HTML comments in sources are private
notes and are stripped from the output.

### Adding a publication

Append an entry to `src/publications.yml`. For the cover, export the first page as an
image and shrink it, e.g. `cwebp -q 82 -resize 360 0 page.png -o imgs/papers/name.webp`.
