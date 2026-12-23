# Mercury Stories website — guide for AI assistants (and humans)

Static site built with [Eleventy](https://www.11ty.dev/). Content lives in Markdown and YAML;
GitHub Actions builds it and publishes to GitHub Pages on every push to `main`.
**Most edits only touch files under `src/`, never templates or CSS.**

## Where things live

| To change…                                   | Edit                                          |
|----------------------------------------------|-----------------------------------------------|
| Home page intro text, nav, the 4 home cards, footer, buy/open-access links | `src/_data/site.yml` |
| About the Authors                            | `src/about-authors.md`                        |
| Sample chapters page                         | `src/sample-chapters.md`                      |
| A "story behind the story" post              | `src/stories/<slug>.md`                       |
| News and media coverage cards                | `src/_data/media.yml` (add at the **top**)    |
| An event (talk, seminar)                     | `src/events/<slug>.md`                        |
| Videos on the Resources page                 | `src/_data/presentations.yml`                 |
| Teaching resource cards on Resources page    | `src/_data/teaching.yml`                      |
| HTE framework / Mercury Game / case studies  | `src/hte-framework.md`, `src/the-mercury-game.md`, `src/singleuse-plastics.md`, `src/ag-and-air-pollution-in-punjab.md`, `src/irrigation-in-the-indus.md` |
| Colors / fonts                               | `:root` block at top of `src/assets/css/style.css` |
| Old-URL redirects                            | `src/_data/redirects.yml`                     |

Downloadable files (PDFs, zips) go in `src/files/` and are linked as `/files/name.pdf`.
Images go in `src/assets/images/<stories|events|news|resources|site>/`.

## Recipes

**New event** — `src/events/short-slug.md`. Events dated today or later appear under
"Upcoming Events", older ones under "Past Events" (decided when the site is built).
```markdown
---
title: "University of X seminar (Virtual): Noelle"
date: 2027-03-04
image: /assets/images/events/short-slug.png   # optional
---

One or two short paragraphs, with a [link](https://example.com).
```

**New news item** — add to the top of `src/_data/media.yml`:
```yaml
- title: "Headline"
  date: "2027-01-15"
  url: "https://..."                      # where the card links (optional)
  image: "/assets/images/news/slug.jpg"   # optional
  text: "One sentence. *Italics* work."
```

**New story post** — `src/stories/slug.md` with `title`, `date`, `author`, optional `chapter`
(number, sets the order) and `image` (card thumbnail). Figures with captions:
`<figure><img src="/assets/images/stories/x.jpg" alt="..."><figcaption>Caption</figcaption></figure>`

**Video embed** (YouTube): `<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="..." allowfullscreen></iframe></div>`

**Button:** `<p><a class="btn btn-primary" href="/files/x.pdf">Download</a></p>`

## Checking your work

```bash
npm install        # first time only
npm start          # live preview at http://localhost:8080
npm run build      # must finish without errors before committing
```
Then commit and push to `main`; the site updates in ~1 minute.

## Rules for AI edits
- Edit content files; don't restructure templates unless asked.
- Preserve YAML validity (indentation, quotes). Run `npm run build` to verify.
- Don't invent facts (dates, titles, citations). Ask if unsure.
- Use descriptive commit messages, e.g. "Add Regina seminar to events".
