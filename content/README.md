# Content

One folder per project. Each folder holds everything for that project: text and images together.

This folder is the working copy of the content. It sits outside `portfolio-site/`.

**On the website now:** every folder. `play/` is a page of its own (`/play`). When you edit a project's `content.md`, its case study page changes. `about/content.md` (heading, sentence, boxes and photos) is the About section on the home page.

## What is in a project folder

| File | What it is |
|---|---|
| `content.md` | The text, with each image in its place. This is the file to read and edit later. |
| `images/` | The original images at full size. The number in front is the order on the page. |

The first image in each folder is also the project's thumbnail.

## Projects

| Folder | Project on the site | Copied from | Images |
|---|---|---|---|
| `dell-workspace-tool/` | Single Source of Truth Workspace Tool at Dell Technologies | daeyoungkim.info/Single-Source-of-Truth-Workspace-Tool-in-Dell-Technologies | 47 |
| `dell-search-experience/` | Search experience in manufacturing labs at Dell Technologies | daeyoungkim.info/Search-experience-in-manufacturing-labs-at-Dell-tech | 57 |
| `insa/` | Insa: Conversation assistant app | daeyoungkim.info/Insa-Conversation-assistant-app | 27 |
| `nyc-foraging-guide/` | NYC: Stuyvesant Cove Park Foraging Guide | daeyoungkim.info/NYC-Stuyvesant-Cove-Park-Foraging-Guide | 30 |
| `for-your-reference/` | For Your Reference | daeyoungkim.info/For-Your-Reference | 24 |
| `termed/` | Termed | daeyoungkim.info/Termed-1 | 2, and a video in `portfolio-site/public/work/` |
| `about/` | The About section on the home page (not a project) | daeyoungkim.info/About and /Others | 26 |
| `play/` | The Play page (not a project). Its words, photos and photo order. | daeyoungkim.info/Arts | 14 |

Copied on 2026-12-24 (`about/` and the last three projects on 2026-12-25). The words are not edited, so old typos are still here on purpose. Exception: the About section (`about/content.md`) was edited on 2026-12-25. In each `content.md`, the project facts moved to the top part, and each image got a short description for screen readers. A few big text lines became normal headings or bold text, so the page outline stays clear.

## Side by side

To put parts next to each other, copy this. Keep the empty lines.

```html
<div class="columns">
<div>

Left part: text, or an image

</div>
<div>

Right part

</div>
</div>
```

Use `class="columns small"` for icons and portraits, and add `tight` for many narrow parts in one row (five icons, five phone screens). Add `wide-right` for a narrow left part and a wide right part, or `two` for never more than two across.

For other widths, add `style="--cols: 7fr 5fr"` to the columns. This means 7 parts and 5 parts of 12. Add `class="center"` to one part, a heading or a paragraph to center it.

For large images one at a time, with Previous and Next, use `<div class="slides" aria-label="Personas">` with one `<div>` per image.

To show an image smaller than full width, put it inside `<div class="sized">` (75%, centered). Add `left` or `right` to move it, or `style="--w: 64%"` for another width.

For a moving image, start its description with `Animation:` so it stands still in calm mode.

## Drawing in the project goal

A fact at the top of a project page can have a small before → after drawing. Put that fact first:

```
facts:
  - name: "Project Goal"
    drawing: apps
    value: |-
      The drawing in words
      Another goal
```

`drawing` is `apps` (windows into one platform), `clues` (search into a list), `talk` (two people into one conversation) or `merge` (threads into one band). The color of each project is in `portfolio-site/src/components/CaseStudyHead.astro`.
